import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * Convex schema for the Student Collaboration Platform.
 * - users: profile synced from Clerk + editable fields (skills, university)
 * - projects: team projects with skills/roles metadata
 * - project_members: many-to-many join; prevents duplicate (projectId, userId) via index
 */
export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    name: v.string(),
    email: v.string(),
    skills: v.array(v.string()),
    university: v.string(),
  }).index("by_clerk_id", ["clerkId"]),

  projects: defineTable({
    title: v.string(),
    description: v.string(),
    createdBy: v.id("users"),
    requiredSkills: v.array(v.string()),
    rolesNeeded: v.array(v.string()),
  }).index("by_creator", ["createdBy"]),

  project_members: defineTable({
    projectId: v.id("projects"),
    userId: v.id("users"),
  })
    .index("by_project", ["projectId"])
    .index("by_user", ["userId"])
    .index("by_project_and_user", ["projectId", "userId"]),
});

/*
 * Phase 2 (planned — not implemented in MVP):
 * - chatMessages: projectId, userId, body, createdAt (real-time via Convex subscriptions)
 * - contributions: projectId, userId, description, date (portfolio / activity feed)
 * - Optional OpenAI action: suggest teammates from requiredSkills + user profiles (Convex action + OPENAI_API_KEY)
 */
