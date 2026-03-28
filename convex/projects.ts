import { v } from "convex/values";
import { mutation, query, type MutationCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel";

/** Clerk session must map to a synced `users` row before creating or joining projects. */
async function requireConvexUserId(ctx: MutationCtx): Promise<Id<"users">> {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
    .unique();
  if (!user) throw new Error("Complete your profile sync first");

  return user._id;
}

/** All projects for the dashboard; newest first. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    const projects = await ctx.db.query("projects").order("desc").collect();

    const creatorIds = [...new Set(projects.map((p) => p.createdBy))];
    const creators = await Promise.all(creatorIds.map((id) => ctx.db.get(id)));
    const creatorMap = Object.fromEntries(
      creatorIds.map((id, i) => [id, creators[i]])
    );

    const withCounts = await Promise.all(
      projects.map(async (p) => {
        const members = await ctx.db
          .query("project_members")
          .withIndex("by_project", (q) => q.eq("projectId", p._id))
          .collect();
        return {
          ...p,
          memberCount: members.length,
          creator: creatorMap[p.createdBy] ?? null,
        };
      })
    );

    return withCounts;
  },
});

/** Single project with creator + member list (user docs). */
export const get = query({
  args: { projectId: v.id("projects") },
  handler: async (ctx, { projectId }) => {
    const project = await ctx.db.get(projectId);
    if (!project) return null;

    const creator = await ctx.db.get(project.createdBy);
    const memberships = await ctx.db
      .query("project_members")
      .withIndex("by_project", (q) => q.eq("projectId", projectId))
      .collect();

    const memberUsers = await Promise.all(
      memberships.map((m) => ctx.db.get(m.userId))
    );

    const members = memberUsers.filter(
      (m): m is NonNullable<typeof m> => m !== null
    );

    return {
      project,
      creator,
      members,
      membershipIds: memberships.map((m) => m.userId),
    };
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    requiredSkills: v.array(v.string()),
    rolesNeeded: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await requireConvexUserId(ctx);

    const projectId = await ctx.db.insert("projects", {
      title: args.title.trim(),
      description: args.description.trim(),
      createdBy: userId,
      requiredSkills: args.requiredSkills.map((s) => s.trim()).filter(Boolean),
      rolesNeeded: args.rolesNeeded.map((s) => s.trim()).filter(Boolean),
    });

    // Creator is a member so team lists and join rules stay consistent.
    await ctx.db.insert("project_members", {
      projectId,
      userId,
    });

    return projectId;
  },
});

/**
 * Join flow: insert into project_members if not already present (duplicate guard via index lookup).
 */
export const join = mutation({
  args: { projectId: v.id("projects") },
  handler: async (ctx, { projectId }) => {
    const userId = await requireConvexUserId(ctx);

    const existing = await ctx.db
      .query("project_members")
      .withIndex("by_project_and_user", (q) =>
        q.eq("projectId", projectId).eq("userId", userId)
      )
      .unique();

    if (existing) {
      return { joined: false as const, reason: "already_member" as const };
    }

    await ctx.db.insert("project_members", {
      projectId,
      userId,
    });

    return { joined: true as const };
  },
});
