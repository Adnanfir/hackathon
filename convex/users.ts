import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Resolve the Convex user document for the signed-in Clerk identity.
 */
export const current = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .unique();

    return user;
  },
});

/**
 * Upsert the user row after Clerk login so all app data keys off Convex user ids.
 */
export const syncCurrentUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    skills: v.optional(v.array(v.string())),
    university: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .unique();

    const skills = args.skills ?? existing?.skills ?? [];
    const university = args.university ?? existing?.university ?? "";

    if (existing) {
      await ctx.db.patch(existing._id, {
        name: args.name,
        email: args.email,
        skills,
        university,
      });
      return existing._id;
    }

    return await ctx.db.insert("users", {
      clerkId: identity.subject,
      name: args.name,
      email: args.email,
      skills,
      university,
    });
  },
});

export const updateProfile = mutation({
  args: {
    skills: v.array(v.string()),
    university: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .unique();
    if (!user) throw new Error("User not synced");

    await ctx.db.patch(user._id, {
      skills: args.skills,
      university: args.university,
    });
  },
});
