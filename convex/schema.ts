
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Tabelle originali con iniziale maiuscola
  Missioni: defineTable({
    nome: v.string(),
    descrizione: v.string(),
    numero: v.number(),
  }).index("by_numero", ["numero"]),

  Fasi: defineTable({
   id: v.optional(v.string()),
    descrizione: v.string(),
    missioneId: v.string(),
    nome: v.string(),
    numero: v.number(),
    ordine: v.number(),
    tipo: v.string(),
  })
    .index("by_numero", ["numero"])
    .index("by_missione", ["missioneId"])
    .index("by_missione_ordine", ["missioneId", "ordine"]),

  Personaggi: defineTable({
    nome: v.string(),
    ruolo: v.string(),
    descrizione: v.string(),
  }).index("by_nome", ["nome"]),

  // Tabelle minuscole già presenti
  missioni: defineTable({
    nome: v.string(),
    descrizione: v.string(),
    numero: v.number(),
  }).index("by_numero", ["numero"]),

  fasi: defineTable({
    id: v.string(),
    descrizione: v.string(),
    missioneId: v.string(),
    nome: v.string(),
    numero: v.number(),
    ordine: v.number(),
    tipo: v.string(),
  })
    .index("by_numero", ["numero"])
    .index("by_missione", ["missioneId"])
    .index("by_missione_ordine", ["missioneId", "ordine"]),

  personaggi: defineTable({
    nome: v.string(),
    ruolo: v.string(),
    descrizione: v.string(),
  }).index("by_nome", ["nome"]),

  incantesimi: defineTable({
    nome: v.string(),
    categoria: v.string(),
    descrizione: v.string(),
  }).index("by_nome", ["nome"]),

  nemici: defineTable({
    nome: v.string(),
    categoria: v.string(),
    descrizione: v.string(),
  }).index("by_nome", ["nome"]),

  oggetti: defineTable({
    nome: v.string(),
    categoria: v.string(),
    descrizione: v.string(),
  }).index("by_nome", ["nome"]),

  luoghi: defineTable({
    nome: v.string(),
    categoria: v.string(),
    descrizione: v.string(),
  }).index("by_nome", ["nome"]),

  dialoghi: defineTable({
    personaggio: v.string(),
    testo: v.string(),
    missione: v.string(),
    ordine: v.number(),
  })
    .index("by_missione", ["missione"])
    .index("by_ordine", ["ordine"]),

progressi: defineTable({
  giocatore: v.string(),
  missioneCorrente: v.string(),
  ultimaFaseCompletata: v.number(),
  missioniCompletate: v.number(),
  dataSalvataggio: v.string(),
  recordPunti: v.optional(v.number()),
  recordOndata: v.optional(v.number()),
}).index("by_giocatore", ["giocatore"]),
});
