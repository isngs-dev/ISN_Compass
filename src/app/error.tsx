"use client";

import { Button } from "@/components/ui/button";

export default function Error({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  // Server Component errors arrive with a hidden message plus a digest; the digest
  // matches the full error in the Vercel logs. Client-side errors have no digest.
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Something went wrong</h1>
      <p className="text-sm text-muted-foreground">
        {error.digest ? `Error ID: ${error.digest}` : error.message || "Unexpected error"}
      </p>
      {/* retry() re-fetches from the server; reset() only re-rendered the cached result. */}
      <Button className="mt-2" onClick={() => retry()}>Try again</Button>
    </div>
  );
}
