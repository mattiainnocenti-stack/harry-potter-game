
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const leggi = query({
  args: { giocatore: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("progressi")
      .withIndex("by_giocatore", (q) =>
        q.eq("giocatore", args.giocatore)
      )
      .first();
  },
});

export const salva = mutation({
  args: {
    giocatore: v.string(),
    missioneCorrente: v.string(),
    ultimaFaseCompletata: v.number(),
    missioniCompletate: v.number(),
    dataSalvataggio: v.string(),
    recordPunti: v.optional(v.number()),
    recordOndata: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const esistente = await ctx.db
      .query("progressi")
      .withIndex("by_giocatore", (q) =>
        q.eq("giocatore", args.giocatore)
      )
      .first();

    if (esistente) {
      await ctx.db.patch(esistente._id, args);
      return esistente._id;
    }

    return await ctx.db.insert("progressi", args);
  },
});