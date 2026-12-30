import { useRef, useState } from "react";
import type { FormEvent } from "react";

export type FormId = "contact" | "hosted" | "semantic" | "release";
export type FormStatus = "idle" | "sending" | "sent" | "failed";

const FALLBACK =
  "Something went wrong. Please try again, or write to info@reduct.store.";

/** Sends a form of the site to the function in `api/`, which puts it into
 * Pipedrive. The names of the inputs must match `api/src/lib/forms.js`. */
export function useSiteForm(id: FormId) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const busy = useRef(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const values: Record<string, FormDataEntryValue> = {};
    new FormData(event.currentTarget).forEach((value, name) => {
      values[name] = value;
    });
    setStatus("sending");
    setError("");

    let message = "";
    try {
      const response = await fetch(`/api/forms/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, page: window.location.pathname }),
      });
      if (!response.ok) {
        const answer = await response.json().catch(() => null);
        // Only mistakes in the input can be fixed by the visitor.
        message =
          response.status === 400 && answer?.error
            ? `${answer.error}.`
            : FALLBACK;
      }
    } catch {
      message = FALLBACK;
    }

    busy.current = false;
    setError(message);
    setStatus(message ? "failed" : "sent");
  };

  return { status, error, onSubmit };
}
