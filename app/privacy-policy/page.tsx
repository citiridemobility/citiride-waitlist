import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | CitiRide",
  description: "How CitiRide handles personal information across its website, waitlist and rider and driver apps.",
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    content: <>
      <p>CitiRide Mobility Network Ltd (&quot;CitiRide&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) provides a ride-hailing platform, including the CitiRide rider and driver apps, website and waitlist (together, the &quot;Services&quot;). This policy explains how we collect, use, share and handle personal information when you use them.</p>
      <p>Our Services connect riders and drivers. The information needed may differ depending on whether you are a rider, driver, waitlist member or website visitor.</p>
    </>,
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: <>
      <p>Depending on the Services you use, we collect information you provide and information created when you use the Services, including:</p>
      <ul>
        <li><strong>Account and contact details:</strong> your name, email address, phone or WhatsApp number, profile details, photo and account verification information.</li>
        <li><strong>Waitlist and referral details:</strong> your rider or driver category, city, state, vehicle access, referral code and referral activity; newsletter subscriptions include your email address.</li>
        <li><strong>Driver and vehicle details:</strong> information and documents submitted for driver registration, such as vehicle and insurance details and profile photographs.</li>
        <li><strong>Location and trip details:</strong> GPS coordinates, pickup and destination, routes, trip status, ride history and information needed to connect riders and drivers.</li>
        <li><strong>Wallet and payment information:</strong> wallet identifiers, transaction and fare records, funding information and bank details used for withdrawals. Payment processing partners may collect additional information under their own policies.</li>
        <li><strong>Communications and app information:</strong> messages, support requests, notifications, device and technical information, and records needed to secure and operate the Services.</li>
      </ul>
    </>,
  },
  {
    id: "location",
    title: "Location and permissions",
    content: <>
      <p>With device permission, we use location to help riders choose a pickup, find available drivers, calculate routes and show trip progress. Drivers&apos; location is used to make their availability visible, match trips and show their position to their assigned rider during a trip.</p>
      <p>We may request access to your camera, photo library or notifications for features such as profile photos and trip alerts. You can manage device permissions in your settings; disabling them may limit the associated features.</p>
    </>,
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    content: <>
      <p>We use information to create and secure accounts, verify users, operate the waitlist, match and manage rides, display routes and trip progress, administer wallets and payments, provide support, communicate service updates, and investigate safety concerns, fraud or misuse.</p>
      <p>We also use it to maintain and improve the Services, administer referral activities, meet legal obligations and, where appropriate, send updates you have requested. We process personal information as needed to provide the Services, comply with legal obligations, pursue legitimate operational interests, or with your consent where required by law.</p>
    </>,
  },
  {
    id: "sharing",
    title: "When information is shared",
    content: <>
      <p>To provide a trip, relevant information is shared between the rider and assigned driver, such as names, trip details and the driver&apos;s live location. Waitlist leaderboard entries may display a participant&apos;s first name, last initial, category and referral activity.</p>
      <p>We also use service providers to operate the Services. These include Google Firebase for authentication, storage and app infrastructure; Google Maps and location services for mapping and routes; Supabase for the waitlist; and Paystack for payment and wallet-related services. Other hosting, messaging and communications providers may process information on our behalf.</p>
      <p>We may disclose information where necessary to comply with law, respond to valid legal requests, address safety or fraud, or protect our users and the Services. Providers may process data outside your country where their infrastructure is located, subject to applicable legal safeguards.</p>
    </>,
  },
  {
    id: "retention-and-security",
    title: "Retention and security",
    content: <>
      <p>We retain information for as long as needed for the purposes described here, including providing the Services, resolving disputes, preventing fraud and meeting legal, accounting or regulatory obligations. Retention depends on the type of information and why it is needed.</p>
      <p>We use technical and organisational measures intended to protect personal information. No method of transmission or storage is completely secure. Please protect your account credentials and let us know if you suspect unauthorised access.</p>
    </>,
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    content: <>
      <p>Subject to applicable law, you may request access to, correction or deletion of your personal information, restrict or object to certain processing, or withdraw consent where processing depends on it. You may also raise a complaint with the Nigeria Data Protection Commission.</p>
      <p>To request account or data deletion, unsubscribe from updates, or ask a privacy question, email <a href="mailto:support@citiride.com.ng">support@citiride.com.ng</a>. Please identify the account and describe your request without sending passwords, PINs or payment credentials. We may need to verify your identity before acting on a request. Some information may need to be retained for legal, security, transaction or dispute purposes.</p>
    </>,
  },
  {
    id: "cookies",
    title: "Cookies and website sessions",
    content: <p>Our website uses a session cookie to keep you signed in to the waitlist referral dashboard. Your browser may allow you to control or delete cookies; doing so may prevent the dashboard session from working.</p>,
  },
  {
    id: "changes-and-contact",
    title: "Changes and contact",
    content: <>
      <p>We may update this policy as the Services or our practices change. The effective date at the top of this page identifies the current version. Where required, we will provide additional notice.</p>
      <p>For questions about this policy or our handling of personal information, contact <strong>CitiRide Mobility Network Ltd</strong> at <a href="mailto:support@citiride.com.ng">support@citiride.com.ng</a>.</p>
    </>,
  },
];

export default function PrivacyPolicyPage() {
  return <LegalPage label="Your privacy matters" title="Privacy Policy" description="A clear guide to the information we collect, how we use it, and the choices you have when you ride with CitiRide." sections={sections} otherDocument={{ href: "/terms-of-use", label: "Terms of Use" }} />;
}
