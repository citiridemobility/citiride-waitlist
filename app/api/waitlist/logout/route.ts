import { NextResponse } from "next/server";
import { WAITLIST_SESSION_COOKIE } from "@/lib/server/waitlist-session";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    httpOnly: true,
    maxAge: 0,
    name: WAITLIST_SESSION_COOKIE,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    value: "",
  });
  return response;
}
