
import { query } from "./_generated/server";

export const lista = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("Personaggi")
      .withIndex("by_nome")
      .collect();
  },
});
