import { trades, type Trade } from "./tradeIcons";

export const NAME_LIMIT = 26;

/** El nombre llega en una dirección que puede escribir cualquiera: solo letras, números y poco más. */
const clean = (text: string) =>
  text.replace(/[^\p{L}\p{N} &'’.,ºª+!-]/gu, "").replace(/\s+/g, " ").trim().slice(0, NAME_LIMIT).trim();

/** Lee `?para=Bar+La+Marea&tipo=bar`. */
export function readExample(search: string): { name: string; trade?: Trade } {
  const params = new URLSearchParams(search);
  return {
    name: clean(params.get("para") ?? ""),
    trade: trades.find((trade) => trade === params.get("tipo")),
  };
}

export function exampleLink(name: string, trade: Trade) {
  const url = new URL(window.location.pathname, window.location.origin);
  url.searchParams.set("para", clean(name));
  url.searchParams.set("tipo", trade);
  url.hash = "que-hago";
  return url.href;
}
