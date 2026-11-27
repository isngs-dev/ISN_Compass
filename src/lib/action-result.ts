// Server actions return { error } instead of throwing: production builds replace a
// thrown action error's message with "Minified React error #441", hiding the reason.
// This file has no server imports so client components can use unwrap().

export type ActionResult = { error: string } | undefined;

/** Client side: turns a returned { error } back into a thrown Error for the caller's try/catch. */
export function unwrap(result: unknown) {
  if (result && typeof result === "object" && "error" in result && typeof result.error === "string") {
    throw new Error(result.error);
  }
}
