"use client";

import { AlertCircle, Check, CheckCircle2, Copy, Loader2, X } from "lucide-react";
import { useState } from "react";

export type StatusModalType = "error" | "loading" | "success";

type StatusModalProps = {
  actionHref?: string;
  actionLabel?: string;
  descriptionId: string;
  message: string;
  onClose: () => void;
  referralCode?: string;
  referralLink?: string;
  status: StatusModalType;
  title: string;
  titleId: string;
};

export function StatusModal({
  actionHref,
  actionLabel,
  descriptionId,
  message,
  onClose,
  referralCode,
  referralLink,
  status,
  title,
  titleId,
}: StatusModalProps) {
  const canClose = status !== "loading";
  const [copied, setCopied] = useState<"code" | "link" | null>(null);
  const isExternalAction = actionHref?.startsWith("http");

  async function copyReferral(value: string, kind: "code" | "link") {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard availability varies on embedded browsers. The selectable
      // values remain visible so the member can still copy them manually.
    }
  }

  return (
    <div className="waitlist-status-modal__backdrop">
      <section
        aria-describedby={descriptionId}
        aria-labelledby={titleId}
        aria-live="polite"
        aria-modal="true"
        className={`waitlist-status-modal waitlist-status-modal--${status}`}
        role="dialog"
      >
        {canClose ? (
          <button
            aria-label="Close status modal"
            className="waitlist-status-modal__close"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" size={17} strokeWidth={2.4} />
          </button>
        ) : null}

        <div className="waitlist-status-modal__icon" aria-hidden="true">
          {status === "loading" ? (
            <Loader2 className="spinner" size={30} />
          ) : status === "success" ? (
            <CheckCircle2 size={34} />
          ) : (
            <AlertCircle size={34} />
          )}
        </div>

        <h3 id={titleId}>{title}</h3>
        <p id={descriptionId}>{message}</p>

        {status === "success" && referralCode && referralLink ? (
          <div className="waitlist-referral-card">
            <span>Your referral code</span>
            <div className="waitlist-referral-card__value">
              <code>{referralCode}</code>
              <button
                aria-label="Copy referral code"
                onClick={() => copyReferral(referralCode, "code")}
                type="button"
              >
                {copied === "code" ? <Check size={16} /> : <Copy size={16} />}
                {copied === "code" ? "Copied" : "Copy"}
              </button>
            </div>
            <span>Your referral link</span>
            <div className="waitlist-referral-card__value">
              <input aria-label="Your referral link" readOnly value={referralLink} />
              <button
                aria-label="Copy referral link"
                onClick={() => copyReferral(referralLink, "link")}
                type="button"
              >
                {copied === "link" ? <Check size={16} /> : <Copy size={16} />}
                {copied === "link" ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        ) : null}

        {canClose && actionHref ? (
          <a
            className="waitlist-status-modal__action"
            href={actionHref}
            rel={isExternalAction ? "noreferrer" : undefined}
            target={isExternalAction ? "_blank" : undefined}
          >
            {actionLabel ?? "Continue"}
          </a>
        ) : canClose ? (
          <button
            className="waitlist-status-modal__action"
            onClick={onClose}
            type="button"
          >
            {actionLabel ?? (status === "success" ? "Done" : "Try Again")}
          </button>
        ) : null}
      </section>
    </div>
  );
}
