"use client";

import { FormEvent, useState } from "react";
import { Check, Copy, LogOut, Sparkles, Trophy, Users } from "lucide-react";
import type {
  ReferralLeaderboardEntry,
  WaitlistDashboard,
} from "@/lib/server/waitlist-dashboard";

type ReferralDashboardProps = {
  dashboard: WaitlistDashboard;
  referralLink: string;
};

function rankIcon(rank: number) {
  if (rank > 3) {
    return <span className="referral-rank">{rank}</span>;
  }
  return <Trophy aria-label={`Rank ${rank}`} className={`referral-rank referral-rank--${rank}`} size={18} />;
}

export function ReferralDashboard({
  dashboard,
  referralLink,
}: ReferralDashboardProps) {
  const [copied, setCopied] = useState<"code" | "link" | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function copyValue(value: string, kind: "code" | "link") {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // The value remains visible and selectable if clipboard permission is
      // unavailable in an in-app or embedded browser.
    }
  }

  async function logout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoggingOut(true);
    try {
      await fetch("/api/waitlist/logout", { method: "POST" });
    } finally {
      window.location.assign("/login");
    }
  }

  return (
    <main className="referral-dashboard">
      <header className="referral-dashboard__header">
        <a className="brand" href="/" aria-label="CitiRide waitlist home">
          <img src="/assets/citiride-logo.svg" alt="CitiRide" />
        </a>
        <form onSubmit={logout}>
          <button className="referral-dashboard__logout" disabled={isLoggingOut} type="submit">
            <LogOut aria-hidden="true" size={16} />
            {isLoggingOut ? "Logging out" : "Log out"}
          </button>
        </form>
      </header>

      <section className="referral-dashboard__hero" aria-labelledby="dashboard-title">
        <span className="referral-dashboard__eyebrow">CitiRide waitlist rewards</span>
        <h1 id="dashboard-title">Welcome back, {dashboard.firstName}.</h1>
        <p>
          Invite people to CitiRide, grow your points, and climb the waitlist leaderboard.
        </p>
      </section>

      <section className="referral-stats" aria-label="Your referral summary">
        <article>
          <span><Users aria-hidden="true" size={18} /> Referrals</span>
          <strong>{dashboard.referralCount}</strong>
          <small>Successful waitlist joins</small>
        </article>
        <article>
          <span><Sparkles aria-hidden="true" size={18} /> Points</span>
          <strong>{dashboard.referralPoints}</strong>
          <small>50 points per valid referral</small>
        </article>
        <article>
          <span><Trophy aria-hidden="true" size={18} /> Your rank</span>
          <strong>#{dashboard.rank}</strong>
          <small>{dashboard.category} waitlist member</small>
        </article>
      </section>

      <section className="referral-share-card" aria-labelledby="referral-share-title">
        <div>
          <span className="referral-dashboard__eyebrow">Share CitiRide</span>
          <h2 id="referral-share-title">Your unique referral</h2>
          <p>
            Each person who successfully joins through your link adds 50 points
            to your total.
          </p>
        </div>
        <div className="referral-share-card__values">
          <div className="referral-share-card__row">
            <span>Referral code</span>
            <div>
              <code>{dashboard.referralCode}</code>
              <button onClick={() => copyValue(dashboard.referralCode, "code")} type="button">
                {copied === "code" ? <Check size={16} /> : <Copy size={16} />}
                {copied === "code" ? "Copied" : "Copy code"}
              </button>
            </div>
          </div>
          <div className="referral-share-card__row">
            <span>Referral link</span>
            <div>
              <input aria-label="Your referral link" readOnly value={referralLink} />
              <button onClick={() => copyValue(referralLink, "link")} type="button">
                {copied === "link" ? <Check size={16} /> : <Copy size={16} />}
                {copied === "link" ? "Copied" : "Copy link"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="referral-leaderboard" aria-labelledby="leaderboard-title">
        <div className="referral-leaderboard__heading">
          <div>
            <span className="referral-dashboard__eyebrow">Community leaderboard</span>
            <h2 id="leaderboard-title">Top CitiRide referrers</h2>
          </div>
          <span>Points</span>
        </div>
        <ol>
          {dashboard.leaderboard.map((entry: ReferralLeaderboardEntry) => {
            const isCurrentUser = entry.referralCode === dashboard.referralCode;
            return (
              <li className={isCurrentUser ? "is-current-user" : undefined} key={entry.referralCode}>
                <div className="referral-leaderboard__member">
                  {rankIcon(entry.rank)}
                  <span>{entry.name}</span>
                  {isCurrentUser ? <em>You</em> : null}
                </div>
                <strong>{entry.points}</strong>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
