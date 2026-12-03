import { WaitlistLoginForm } from "@/components/WaitlistLoginForm";

export default function WaitlistLoginPage() {
  return (
    <main className="waitlist-login-page">
      <a className="brand" href="/" aria-label="CitiRide waitlist home">
        <img src="/assets/citiride-logo.svg" alt="CitiRide" />
      </a>
      <section className="waitlist-login-card" aria-labelledby="waitlist-login-title">
        <span className="waitlist-login-card__eyebrow">CitiRide referral rewards</span>
        <h1 id="waitlist-login-title">Welcome back.</h1>
        <p>
          Enter the email address you used to join the waitlist to see your referrals, points, and leaderboard position.
        </p>
        <WaitlistLoginForm />
        <p className="waitlist-login-card__footer">
          New to CitiRide? <a href="/">Join the waitlist</a>
        </p>
      </section>
    </main>
  );
}
