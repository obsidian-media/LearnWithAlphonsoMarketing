"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { track } from "@vercel/analytics";

type Status = "idle" | "loading" | "success" | "error";

const ERROR_ID = "waitlist-email-error";
const INVALID = "Enter a valid email address, like you@example.com.";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const input = useRef<HTMLInputElement>(null);

  function fail(text: string) {
    setStatus("error");
    setMessage(text);
    // Keep the keyboard user on the field the error is about.
    input.current?.focus();
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === "loading") return;
    // Checked here first, so an empty or malformed address never reaches the server.
    if (!input.current?.checkValidity() || !email.trim()) {
      fail(INVALID);
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const json = await res.json();
      if (!res.ok) {
        fail(json.error ?? "Something went wrong. Try again.");
        return;
      }
      setStatus("success");
      setMessage(json.alreadyJoined ? "You're already on the list!" : "You're on the list!");
      track("waitlist_submit");
    } catch {
      fail("Something went wrong. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="verdict ok"
      >
        {message}
      </motion.p>
    );
  }

  const invalid = status === "error";
  return (
    <form onSubmit={handleSubmit} className="field" noValidate>
      <label htmlFor="waitlist-email">Email address</label>
      <div className="row">
        <input
          ref={input}
          id="waitlist-email"
          name="email"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          spellCheck={false}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com…"
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? ERROR_ID : undefined}
        />
        {/* aria-disabled, not disabled: a disabled button drops keyboard focus to the page. */}
        <button type="submit" aria-disabled={status === "loading"} className="btn btn-quiet">
          {status === "loading" ? "Joining…" : "Notify me"}
        </button>
      </div>
      {invalid && (
        <p id={ERROR_ID} role="alert" className="field-error">
          {message}
        </p>
      )}
    </form>
  );
}
