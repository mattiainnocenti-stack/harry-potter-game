
import { query } from "./_generated/server";

export const lista = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("Missioni")
      .withIndex("by_numero")
      .collect();
  },
});

export const dettagli = query({
  handler: async (ctx) => {
    return await ctx.db.query("Missioni").collect();
  },
});

export const fasiDiMissione = query({
  handler: async (ctx) => {
    const missioni = await ctx.db
      .query("Missioni")
      .withIndex("by_numero")
      .collect();

    const fasi = await ctx.db
      .query("Fasi")
      .withIndex("by_numero")
      .collect();

    return missioni.map((missione) => ({
      ...missione,
      fasi: fasi.filter(
        (fase) => fase.missioneId === missione._id
      ),
    }));
  },
});
