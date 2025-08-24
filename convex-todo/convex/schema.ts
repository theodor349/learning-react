import {defineSchema, defineTable} from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

const schema = defineSchema({
  ...authTables,
  todo: defineTable({
    title: v.string(),
    completed: v.boolean(),
    userId: v.id("users")
  })
    .index("by_user", ["userId"])
});

export default schema;