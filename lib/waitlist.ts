import type { WaitlistApiResponse, WaitlistEntryPayload } from "@/types/waitlist";

export async function submitWaitlistEntry(
  payload: WaitlistEntryPayload,
): Promise<WaitlistApiResponse> {
  const response = await fetch("/api/waitlist", {
    body: JSON.stringify(payload),
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  const body = (await response.json().catch(() => null)) as
    | {
        entry?: {
          category: WaitlistEntryPayload["category"];
          createdAt: string;
          id: string;
          referralCode: string;
        };
        error?: string;
        message?: string;
        referralCode?: string;
      }
    | null;

  if (!response.ok) {
    throw new Error(
      body?.error ?? "We could not submit your details. Please try again.",
    );
  }

  return {
    entry: body?.entry,
    message: body?.message ?? "Your waitlist registration has been received.",
    referralCode: body?.referralCode,
  };
}
