import { unstable_rethrow } from "next/navigation";
import type { ActionResult } from "@/lib/action-result";

/**
 * Runs an action body and returns its failure as { error } (see lib/action-result.ts).
 * redirect()/notFound() still propagate. Not a "use server" file, so it isn't an endpoint.
 */
export async function attempt(fn: () => Promise<void>): Promise<ActionResult> {
  try {
    await fn();
  } catch (e) {
    unstable_rethrow(e);
    console.error("Server action failed", e);
    // Supabase errors are plain objects with a message, not always Error instances.
    const message = e && typeof e === "object" && "message" in e ? String(e.message) : "";
    return { error: message || "Something went wrong." };
  }
}
