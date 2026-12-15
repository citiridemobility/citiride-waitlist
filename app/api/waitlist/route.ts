import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/server/rate-limit";
import {
  getSupabaseClient,
  getWaitlistTable,
} from "@/lib/server/supabase";
import { waitlistEntrySchema } from "@/lib/server/validation";

export const runtime = "nodejs";

async function readJson(request: Request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function duplicateEmailMessage(category?: string) {
  const categoryText = category ? ` on the ${category.toLowerCase()} waitlist` : "";

  return `This email is already registered${categoryText}. An email address can only join one CitiRide waitlist category.`;
}

export async function POST(request: Request) {
  const rateLimit = checkRateLimit(request, "waitlist");

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { headers: rateLimit.headers, status: 429 },
    );
  }

  const parsed = waitlistEntrySchema.safeParse(await readJson(request));

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the form fields and try again.",
        fields: parsed.error.flatten().fieldErrors,
      },
      { headers: rateLimit.headers, status: 400 },
    );
  }

  const supabase = getSupabaseClient();

  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Waitlist storage is not configured yet. Add your Supabase environment variables.",
      },
      { headers: rateLimit.headers, status: 503 },
    );
  }

  const waitlistTable = getWaitlistTable();

  const { data: existingEntry, error: duplicateCheckError } = await supabase
    .from(waitlistTable)
    .select("category")
    .eq("email", parsed.data.email)
    .maybeSingle();

  if (duplicateCheckError) {
    console.error("Supabase waitlist duplicate check failed", duplicateCheckError);

    return NextResponse.json(
      { error: "We could not save your waitlist registration. Please try again." },
      { headers: rateLimit.headers, status: 500 },
    );
  }

  if (existingEntry) {
    return NextResponse.json(
      { error: duplicateEmailMessage(existingEntry.category) },
      { headers: rateLimit.headers, status: 409 },
    );
  }

  if (parsed.data.referralCode) {
    const { data: referrer, error: referrerError } = await supabase
      .from(waitlistTable)
      .select("id")
      .eq("referral_code", parsed.data.referralCode)
      .maybeSingle();

    if (referrerError) {
      console.error("Supabase referral lookup failed", referrerError);
      return NextResponse.json(
        { error: "We could not validate the referral code. Please try again." },
        { headers: rateLimit.headers, status: 500 },
      );
    }

    if (!referrer) {
      return NextResponse.json(
        { error: "That referral code is not valid. Please check the link and try again." },
        { headers: rateLimit.headers, status: 400 },
      );
    }
  }

  const record = {
    category: parsed.data.category,
    first_name: parsed.data.firstName,
    last_name: parsed.data.lastName,
    city: parsed.data.city,
    state: parsed.data.state,
    email: parsed.data.email,
    whatsapp_phone: parsed.data.whatsappPhone,
    vehicle_access:
      parsed.data.category === "Driver" ? parsed.data.vehicleAccess : null,
    referred_by_code: parsed.data.referralCode ?? null,
  };

  const { data, error } = await supabase
    .from(waitlistTable)
    .insert(record)
    .select("id, category, created_at, referral_code")
    .single();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        { error: duplicateEmailMessage() },
        { headers: rateLimit.headers, status: 409 },
      );
    }

    console.error("Supabase insert failed", error);

    return NextResponse.json(
      { error: "We could not save your waitlist registration. Please try again." },
      { headers: rateLimit.headers, status: 500 },
    );
  }

  return NextResponse.json(
    {
      entry: {
        id: data.id,
        category: data.category,
        createdAt: data.created_at,
        referralCode: data.referral_code,
      },
      message: `You're on the ${parsed.data.category.toLowerCase()} waitlist. We'll keep you posted.`,
      referralCode: data.referral_code,
    },
    { headers: rateLimit.headers, status: 201 },
  );
}
