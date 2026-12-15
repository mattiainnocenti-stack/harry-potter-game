
import { query } from "./_generated/server";

export const lista = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("oggetti")
      .withIndex("by_nome")
      .collect();
  },
});
