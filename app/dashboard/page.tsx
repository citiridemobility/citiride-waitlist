import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { ReferralDashboard } from "@/components/ReferralDashboard";
import { getWaitlistDashboard } from "@/lib/server/waitlist-dashboard";
import {
  readWaitlistSession,
  WAITLIST_SESSION_COOKIE,
} from "@/lib/server/waitlist-session";

export const dynamic = "force-dynamic";

function publicOrigin(headerList: Headers) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "https";
  return host ? `${protocol}://${host}` : "";
}

export default async function ReferralDashboardPage() {
  const cookieStore = await cookies();
  const session = readWaitlistSession(
    cookieStore.get(WAITLIST_SESSION_COOKIE)?.value,
  );
  if (!session) {
    redirect("/login");
  }

  const dashboard = await getWaitlistDashboard(session.entryId);
  if (!dashboard) {
    redirect("/login");
  }

  const headerList = await headers();
  const origin = publicOrigin(headerList);
  const referralLink = `${origin}/?ref=${encodeURIComponent(dashboard.referralCode)}`;

  return <ReferralDashboard dashboard={dashboard} referralLink={referralLink} />;
}
