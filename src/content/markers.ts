// A marker is the visible stand-in for a text slot until Part 10 writes the copy.
// markers('H3', ['headline']) -> { headline: '[[H3.headline]]' }
export function marker(id: string, slot: string): string {
  return `[[${id}.${slot}]]`;
}

export function markers<const S extends readonly string[]>(
  id: string,
  slots: S,
): { readonly [K in S[number]]: string } {
  const out: Record<string, string> = {};
  for (const slot of slots) out[slot] = marker(id, slot);
  return out as { readonly [K in S[number]]: string };
}
