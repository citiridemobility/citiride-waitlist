import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { getSupabaseClient, getWaitlistTable } from "@/lib/server/supabase";
import {
  createWaitlistSession,
  WAITLIST_SESSION_COOKIE,
  waitlistSessionIsConfigured,
  waitlistSessionMaxAge,
} from "@/lib/server/waitlist-session";
import { waitlistLoginSchema } from "@/lib/server/validation";

export const runtime = "nodejs";

async function readJson(request: Request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const rateLimit = checkRateLimit(request, "waitlist-login");
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Please wait a moment and try again." },
      { headers: rateLimit.headers, status: 429 },
    );
  }

  const parsed = waitlistLoginSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter the valid email address you used to join the waitlist." },
      { headers: rateLimit.headers, status: 400 },
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase || !waitlistSessionIsConfigured()) {
    return NextResponse.json(
      { error: "Waitlist login is not configured yet. Please try again later." },
      { headers: rateLimit.headers, status: 503 },
    );
  }

  const { data: entry, error } = await supabase
    .from(getWaitlistTable())
    .select("id")
    .eq("email", parsed.data.email)
    .maybeSingle();

  if (error) {
    console.error("Waitlist login lookup failed", error);
    return NextResponse.json(
      { error: "We could not check your waitlist registration. Please try again." },
      { headers: rateLimit.headers, status: 500 },
    );
  }

  if (!entry) {
    return NextResponse.json(
      {
        error: "We could not find that email on the CitiRide waitlist.",
        code: "NOT_FOUND",
      },
      { headers: rateLimit.headers, status: 404 },
    );
  }

  const token = createWaitlistSession(entry.id as string);
  if (!token) {
    return NextResponse.json(
      { error: "Waitlist login is not configured yet. Please try again later." },
      { headers: rateLimit.headers, status: 503 },
    );
  }

  const response = NextResponse.json({ ok: true }, { headers: rateLimit.headers });
  response.cookies.set({
    httpOnly: true,
    maxAge: waitlistSessionMaxAge,
    name: WAITLIST_SESSION_COOKIE,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    value: token,
  });
  return response;
}
