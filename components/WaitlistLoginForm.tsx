"use client";

import { FormEvent, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { StatusModal } from "@/components/StatusModal";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistLoginForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showJoinPrompt, setShowJoinPrompt] = useState(false);
  const isValidEmail = useMemo(() => emailPattern.test(email.trim()), [email]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidEmail || isLoading) {
      return;
    }

    setError("");
    setShowJoinPrompt(false);
    setIsLoading(true);
    try {
      const response = await fetch("/api/waitlist/login", {
        body: JSON.stringify({ email: email.trim() }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const body = (await response.json().catch(() => null)) as
        | { code?: string; error?: string; ok?: boolean }
        | null;

      if (!response.ok) {
        if (response.status === 404 || body?.code === "NOT_FOUND") {
          setShowJoinPrompt(true);
          return;
        }
        setError(body?.error ?? "We could not log you in. Please try again.");
        return;
      }

      window.location.assign("/dashboard");
    } catch {
      setError("We could not log you in. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <form className="waitlist-login-form" onSubmit={handleSubmit}>
        <label htmlFor="waitlist-login-email">Email address</label>
        <input
          aria-describedby={error ? "waitlist-login-error" : undefined}
          autoComplete="email"
          id="waitlist-login-email"
          inputMode="email"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
          type="email"
          value={email}
        />
        {error ? (
          <p className="waitlist-login-form__error" id="waitlist-login-error" role="alert">
            {error}
          </p>
        ) : null}
        <button disabled={!isValidEmail || isLoading} type="submit">
          {isLoading ? <Loader2 className="spinner" size={18} /> : null}
          <span>{isLoading ? "Logging in..." : "Log in"}</span>
        </button>
      </form>

      {showJoinPrompt ? (
        <StatusModal
          actionHref="/"
          actionLabel="Join the waitlist"
          descriptionId="waitlist-login-not-found-description"
          message="This email is not on the CitiRide waitlist yet. Join today to receive your referral link and track your rewards."
          onClose={() => setShowJoinPrompt(false)}
          status="error"
          title="Join the waitlist first"
          titleId="waitlist-login-not-found-title"
        />
      ) : null}
    </>
  );
}
