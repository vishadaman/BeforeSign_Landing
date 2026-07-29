import * as React from "react";
import { isValidEmail } from "@/lib/utils";

export type SignupStatus = "idle" | "loading" | "success" | "error";

export function useEmailSignup(source: string) {
  const [status, setStatus] = React.useState<SignupStatus>("idle");
  const [error, setError] = React.useState<string | null>(null);

  const submit = React.useCallback(
    async (email: string, company?: string) => {
      if (!isValidEmail(email)) {
        setStatus("error");
        setError("Enter a valid email address.");
        return false;
      }

      setStatus("loading");
      setError(null);

      try {
        const response = await fetch("/api/early-access", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, source, company }),
        });

        if (!response.ok) {
          const data = (await response.json().catch(() => null)) as { error?: string } | null;
          throw new Error(data?.error ?? "Something went wrong. Please try again.");
        }

        setStatus("success");
        return true;
      } catch (err) {
        setStatus("error");
        setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
        return false;
      }
    },
    [source],
  );

  const reset = React.useCallback(() => {
    setStatus("idle");
    setError(null);
  }, []);

  return { status, error, submit, reset };
}
