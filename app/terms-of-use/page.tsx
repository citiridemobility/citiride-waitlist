import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use | CitiRide",
  description: "Terms for using CitiRide's website, waitlist and rider and driver services.",
};

const sections: LegalSection[] = [
  {
    id: "using-citiride",
    title: "Using CitiRide",
    content: <>
      <p>These Terms of Use (&quot;Terms&quot;) apply to your use of CitiRide Mobility Network Ltd&apos;s website, waitlist, rider and driver apps, and related services (the &quot;Services&quot;). By accessing or using the Services, you agree to these Terms. If you do not agree, please do not use the Services.</p>
      <p>Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle personal information. Additional terms may apply to particular features and will be presented where relevant.</p>
    </>,
  },
  {
    id: "accounts",
    title: "Accounts and eligibility",
    content: <>
      <p>You must be legally able to enter into an agreement and provide accurate, current information when registering. Keep your account details up to date and protect your login codes, passwords and wallet PINs. Do not share your credentials or allow another person to use your account without authorisation.</p>
      <p>You are responsible for activity on your account. Contact us promptly if you believe your account has been accessed without permission.</p>
    </>,
  },
  {
    id: "the-platform",
    title: "The CitiRide platform",
    content: <>
      <p>CitiRide provides tools that connect riders and drivers and support trip requests, navigation, communication and payments. Availability may vary by location, time and driver availability. A waitlist registration does not guarantee access to the Services or a ride.</p>
      <p>Riders should check trip details and treat drivers respectfully. Drivers are responsible for maintaining valid licences, vehicle documentation and insurance required for the services they provide, and for operating safely and in accordance with applicable law.</p>
    </>,
  },
  {
    id: "fares-and-wallets",
    title: "Fares, payments and wallets",
    content: <>
      <p>Fare estimates, final fares, available payment methods and applicable fees are shown in the Services where available. An estimate may change as a result of trip details or other factors communicated to you. Review the amount and payment method before confirming a payment.</p>
      <p>Wallet funding, payments and withdrawals may depend on identity checks, payment partners, transaction limits and applicable fees. Keep your wallet PIN private. If a payment appears incorrect, contact us with the relevant transaction details, but never share your PIN or password.</p>
    </>,
  },
  {
    id: "safe-and-fair-use",
    title: "Safe and fair use",
    content: <>
      <p>Use the Services lawfully and respectfully. Do not harass or discriminate against others, provide false information, impersonate another person, misuse another person&apos;s account, interfere with the Services, or attempt fraud or unauthorised access.</p>
      <p>Follow road and safety rules. Do not use the app while driving in a way that distracts from safe operation of the vehicle. In an emergency, contact local emergency services first.</p>
    </>,
  },
  {
    id: "referrals",
    title: "Referrals and promotions",
    content: <p>Referral programmes, rewards and promotions may have separate eligibility criteria, limits and dates, which will be communicated with the relevant offer. Do not create false accounts, refer yourself or use misleading or abusive methods to obtain a benefit. We may investigate and withhold or reverse benefits obtained through misuse, subject to applicable law and the offer terms.</p>,
  },
  {
    id: "suspension",
    title: "Suspension and termination",
    content: <p>You may stop using the Services at any time and may contact us to request account deletion. We may restrict or suspend access where reasonably necessary to protect users, investigate fraud or safety concerns, enforce these Terms or comply with law. Applicable rights and obligations that by their nature should continue may survive termination.</p>,
  },
  {
    id: "availability-and-responsibility",
    title: "Availability and responsibility",
    content: <>
      <p>We work to keep the Services available and accurate, but availability may be affected by maintenance, connectivity, mapping data, third-party providers or events outside our control. Maps, location and arrival estimates can be inaccurate and are not a substitute for observing road conditions.</p>
      <p>To the extent permitted by applicable law, the Services are provided as available. Nothing in these Terms excludes rights or liabilities that cannot lawfully be excluded.</p>
    </>,
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: <p>The CitiRide name, branding, app and website content are owned by CitiRide or its licensors. You may use the Services for their intended purpose, but may not copy, distribute or commercially exploit their content or branding without permission, except as permitted by law.</p>,
  },
  {
    id: "changes-and-contact",
    title: "Changes and contact",
    content: <>
      <p>We may update these Terms as the Services change. We will publish the updated version here and provide additional notice where required. These Terms are governed by applicable Nigerian law.</p>
      <p>For questions about the Services or these Terms, contact <strong>CitiRide Mobility Network Ltd</strong> at <a href="mailto:support@citiride.com.ng">support@citiride.com.ng</a>.</p>
    </>,
  },
];

export default function TermsOfUsePage() {
  return <LegalPage label="The journey, together" title="Terms of Use" description="The ground rules for a safer, smoother experience across the CitiRide community." sections={sections} otherDocument={{ href: "/privacy-policy", label: "Privacy Policy" }} />;
}
