import { getSupabaseClient, getWaitlistTable } from "@/lib/server/supabase";

/// A referral becomes valid only after the invited person has successfully
/// created a waitlist entry using the referrer's code.
const pointsPerValidReferral = 50;

type WaitlistRow = {
  category: "Driver" | "Rider";
  created_at: string;
  first_name: string;
  id: string;
  last_name: string;
  referral_code: string;
  referred_by_code: string | null;
};

export type ReferralLeaderboardEntry = {
  category: "Driver" | "Rider";
  name: string;
  points: number;
  rank: number;
  referralCode: string;
  referralCount: number;
};

export type WaitlistDashboard = {
  category: "Driver" | "Rider";
  firstName: string;
  leaderboard: ReferralLeaderboardEntry[];
  rank: number;
  referralCode: string;
  referralCount: number;
  referralPoints: number;
};

function displayName(row: WaitlistRow) {
  const lastInitial = row.last_name.trim().charAt(0).toUpperCase();
  return lastInitial ? `${row.first_name.trim()} ${lastInitial}.` : row.first_name.trim();
}

export async function getWaitlistDashboard(entryId: string) {
  const supabase = getSupabaseClient();
  if (!supabase || !entryId) {
    return null;
  }

  const table = getWaitlistTable();
  const { data: currentEntry, error: currentEntryError } = await supabase
    .from(table)
    .select(
      "id, first_name, last_name, category, referral_code, referred_by_code, created_at",
    )
    .eq("id", entryId)
    .maybeSingle();

  if (currentEntryError || !currentEntry?.referral_code) {
    if (currentEntryError) {
      console.error("Waitlist dashboard entry lookup failed", currentEntryError);
    }
    return null;
  }

  const { data: entries, error: leaderboardError } = await supabase
    .from(table)
    .select(
      "id, first_name, last_name, category, referral_code, referred_by_code, created_at",
    )
    .not("referral_code", "is", null);

  if (leaderboardError) {
    console.error("Waitlist referral leaderboard lookup failed", leaderboardError);
    return null;
  }

  const rows = (entries ?? []) as WaitlistRow[];
  const referralCounts = new Map<string, number>();
  for (const row of rows) {
    const referrer = row.referred_by_code?.trim();
    if (referrer) {
      referralCounts.set(referrer, (referralCounts.get(referrer) ?? 0) + 1);
    }
  }

  const rankedRows = rows
    .filter((row) => row.referral_code?.trim())
    .sort((first, second) => {
      const byReferrals =
        (referralCounts.get(second.referral_code) ?? 0) -
        (referralCounts.get(first.referral_code) ?? 0);
      if (byReferrals !== 0) {
        return byReferrals;
      }
      return first.created_at.localeCompare(second.created_at);
    });

  const currentCode = currentEntry.referral_code as string;
  const currentRank = Math.max(
    1,
    rankedRows.findIndex((row) => row.referral_code === currentCode) + 1,
  );
  const referralCount = referralCounts.get(currentCode) ?? 0;

  return {
    category: currentEntry.category as "Driver" | "Rider",
    firstName: currentEntry.first_name as string,
    leaderboard: rankedRows.slice(0, 10).map((row, index) => {
      const count = referralCounts.get(row.referral_code) ?? 0;
      return {
        category: row.category,
        name: displayName(row),
        points: count * pointsPerValidReferral,
        rank: index + 1,
        referralCode: row.referral_code,
        referralCount: count,
      };
    }),
    rank: currentRank,
    referralCode: currentCode,
    referralCount,
    referralPoints: referralCount * pointsPerValidReferral,
  } satisfies WaitlistDashboard;
}
