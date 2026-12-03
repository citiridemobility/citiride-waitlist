import { createHmac, timingSafeEqual } from "node:crypto";

export const WAITLIST_SESSION_COOKIE = "citiride_waitlist_session";
const SESSION_LIFETIME_SECONDS = 60 * 60 * 24 * 30;

type WaitlistSession = {
  entryId: string;
  expiresAt: number;
  version: 1;
};

function sessionSecret() {
  return process.env.WAITLIST_SESSION_SECRET?.trim() || null;
}

function signature(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function waitlistSessionIsConfigured() {
  return sessionSecret() !== null;
}

export function createWaitlistSession(entryId: string) {
  const secret = sessionSecret();
  if (!secret || !entryId) {
    return null;
  }

  const payload: WaitlistSession = {
    entryId,
    expiresAt: Math.floor(Date.now() / 1000) + SESSION_LIFETIME_SECONDS,
    version: 1,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encoded}.${signature(encoded, secret)}`;
}

export function readWaitlistSession(value: string | undefined) {
  const secret = sessionSecret();
  if (!secret || !value) {
    return null;
  }

  const [encoded, receivedSignature, extra] = value.split(".");
  if (!encoded || !receivedSignature || extra) {
    return null;
  }

  const expectedSignature = signature(encoded, secret);
  const received = Buffer.from(receivedSignature);
  const expected = Buffer.from(expectedSignature);
  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    return null;
  }

  try {
    const session = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as WaitlistSession;
    const now = Math.floor(Date.now() / 1000);
    if (
      session.version !== 1 ||
      typeof session.entryId !== "string" ||
      !session.entryId ||
      typeof session.expiresAt !== "number" ||
      session.expiresAt <= now
    ) {
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export const waitlistSessionMaxAge = SESSION_LIFETIME_SECONDS;
