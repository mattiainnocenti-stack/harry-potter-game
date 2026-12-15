/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as dialoghi from "../dialoghi.js";
import type * as incantesimi from "../incantesimi.js";
import type * as luoghi from "../luoghi.js";
import type * as missioni from "../missioni.js";
import type * as myFunctions from "../myFunctions.js";
import type * as nemici from "../nemici.js";
import type * as oggetti from "../oggetti.js";
import type * as personaggi from "../personaggi.js";
import type * as progressi from "../progressi.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  dialoghi: typeof dialoghi;
  incantesimi: typeof incantesimi;
  luoghi: typeof luoghi;
  missioni: typeof missioni;
  myFunctions: typeof myFunctions;
  nemici: typeof nemici;
  oggetti: typeof oggetti;
  personaggi: typeof personaggi;
  progressi: typeof progressi;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
