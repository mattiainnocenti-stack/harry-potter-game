
import { query } from "./_generated/server";
import { v } from "convex/values";

export const lista = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("dialoghi")
      .withIndex("by_ordine")
      .collect();
  },
});

export const perMissione = query({
  args: { missione: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("dialoghi")
      .withIndex("by_missione", (q) =>
        q.eq("missione", args.missione)
      )
      .collect();
  },
});
