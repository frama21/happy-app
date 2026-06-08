// Per-character substitution table that turns plain text into "alay" text.
// Keys are lowercase; lookups are case-insensitive. Characters with no entry
// (spaces, digits, punctuation) are passed through unchanged.
const ALAY_MAP: Record<string, string> = {
  a: "4",
  b: "3",
  c: "C",
  d: "d)",
  e: "3",
  f: "F",
  g: "9",
  h: "(-)",
  i: "!",
  j: "J",
  k: "I<",
  l: "I_",
  m: "111",
  n: "11",
  o: "()",
  p: "P",
  q: "Q",
  r: "12",
  s: "5",
  t: "7",
  u: "(_)",
  v: "\\/",
  w: "UU",
  x: "X",
  y: "Y",
  z: "Z"
}

/** Translate a string into alay text, one character at a time. */
export function toAlay(text: string): string {
  return Array.from(text)
    .map((char) => ALAY_MAP[char.toLowerCase()] ?? char)
    .join("")
}
