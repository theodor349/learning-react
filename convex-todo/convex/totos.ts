import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getTodos = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId == null)
      return []

    const todos = await ctx.db
      .query("todo")
      .withIndex(("by_user"), q => q.eq("userId", userId))
      .collect();
    return todos
  },
});