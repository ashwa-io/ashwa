import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage, LegalSection } from "@/components/legal-page";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Ashwa collects, uses and protects information across the Ashwa website, the Ashwa vehicle tracking platform and the Ashwa mobile app.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      badge="legal"
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what information Ashwa (&quot;we&quot;,
          &quot;us&quot;) handles when you use the ashwa.io website, the Ashwa
          vehicle tracking platform (the web dashboard and API), the Ashwa
          mobile app and the Ashwa School Parent app for Android and iOS
          (together, the &quot;Services&quot;).
        </p>
      }
    >
      <LegalSection id="who-we-are" title="Who we are">
        <p>
          Ashwa provides GPS vehicle tracking and fleet management for
          businesses in India. We are based in {CONTACT.address}. You can reach
          us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or{" "}
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
        </p>
        <p>
          The Services are used by organizations (our customers). When an
          organization uses Ashwa, it decides what data about its vehicles,
          drivers and staff goes into the platform, and we process that data on
          its behalf under our agreement with it.
        </p>
      </LegalSection>

      <LegalSection id="information" title="Information we handle">
        <p>
          <strong>Account information.</strong> Accounts are created by your
          organization&apos;s administrator. We store your username, a hashed
          password, your role, your organization code and, if provided, your
          name, email address and phone number.
        </p>
        <p>
          <strong>Fleet data.</strong> Vehicle details (such as plate number,
          make and model), GPS device identifiers, and the location, speed,
          heading and time reported by tracking devices fitted to vehicles. We
          use this to show live positions, routes and trip history.
        </p>
        <p>
          <strong>People data entered by your organization.</strong> Details
          your organization adds about its drivers, staff and technicians, such
          as names, phone numbers, email addresses and photos.
        </p>
        <p>
          <strong>Technical data.</strong> When you use the Services our servers
          and hosting providers receive standard request data such as IP
          address, device and browser type, and timestamps. We use it to keep
          the Services secure and working.
        </p>
      </LegalSection>

      <LegalSection id="mobile-app" title="The Ashwa mobile app">
        <ul>
          <li>
            You sign in with your organization code, username and password.
            These are sent over an encrypted connection to our API. Your
            password is not stored on your device.
          </li>
          <li>
            After sign-in the app keeps an access token and your basic profile
            (username, role, email, organization code) on your device so you
            stay signed in. Signing out removes them.
          </li>
          <li>
            The app shows your organization&apos;s vehicle data. It does not
            access your phone&apos;s location, contacts, camera, microphone or
            files.
          </li>
          <li>
            Maps are provided by the Google Maps SDK, which collects device and
            diagnostic information (such as device model, crash data, IP address
            and a pseudonymous SDK identifier) to operate and improve Google
            services. See{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google&apos;s Privacy Policy
            </a>
            .
          </li>
          <li>The app has no advertising and no third-party analytics.</li>
        </ul>
      </LegalSection>

      <LegalSection id="parent-app" title="The Ashwa School Parent app">
        <p>
          This app is for parents and guardians whose school uses Ashwa for its
          buses. The school decides who can use it and enters the details below.
          We handle them for the school.
        </p>
        <ul>
          <li>
            <strong>About you:</strong> your name, phone number and, if the
            school gave it, your email address.
          </li>
          <li>
            <strong>About your child:</strong> name, class, school, bus route,
            stop and pickup and drop times. The app does not ask for a photo of
            your child.
          </li>
          <li>
            <strong>Signing in:</strong> you use a 6-digit PIN or Google. Your
            school gives you a first PIN and can see it until you choose your
            own; the PIN you choose is stored only in hashed form. With Google we use your email address
            only to find the school that listed it.
          </li>
          <li>
            <strong>What you send:</strong> the days you say your child is not
            riding, and the names you give to share links.
          </li>
          <li>
            <strong>Alerts:</strong> if you allow notifications we keep a
            notification token for your phone and send alerts through Google
            Firebase Cloud Messaging. Signing out stops them.
          </li>
          <li>
            <strong>Bus location:</strong> the app shows where the school bus is
            during its trip. It does not read the location of your phone or of
            your child.
          </li>
          <li>
            <strong>Share links:</strong> a link you share shows the bus during
            its trip to anyone who has the link. It does not show your
            child&apos;s name, class or any phone number. You can stop a link at
            any time in the app.
          </li>
          <li>
            Maps are provided by the Google Maps SDK, as described above for the
            Ashwa mobile app. The app has no advertising and no third-party
            analytics.
          </li>
        </ul>
        <p>
          Your school and its transport staff can see these details. To correct
          or remove them, ask your school or write to us.
        </p>
      </LegalSection>

      <LegalSection id="website" title="This website">
        <p>
          The ashwa.io website does not show advertising. It uses Google
          Analytics to count visits and see which pages and buttons are used;
          this sets cookies and sends usage data such as pages viewed, device
          type and approximate location to Google. What you type into the free
          tools stays in your browser and is not sent. The site is hosted on
          Cloudflare, which processes request data such as IP addresses to
          deliver and protect the site. The enquiry form opens your own email
          app with the details you entered, and they reach us only if you send
          that email. We use them, and any email you write to us, only to reply
          to your enquiry.
        </p>
      </LegalSection>

      <LegalSection id="use" title="How we use information">
        <ul>
          <li>To provide the Services: sign-in, live tracking, history and reports.</li>
          <li>To secure the Services, prevent misuse and fix problems.</li>
          <li>To support customers and respond to requests.</li>
          <li>To meet legal obligations.</li>
        </ul>
        <p>We do not sell personal information or use it for advertising.</p>
      </LegalSection>

      <LegalSection id="sharing" title="Who we share it with">
        <ul>
          <li>
            <strong>Your organization</strong>, whose administrators can see
            data in their account.
          </li>
          <li>
            <strong>Service providers</strong> that host and run the Services
            for us, such as cloud hosting, maps and email providers, under
            confidentiality and security obligations.
          </li>
          <li>
            <strong>Authorities</strong>, when required by law or to protect
            the rights and safety of people and the Services.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="retention" title="How long we keep it">
        <p>
          We keep account and fleet data while your organization uses Ashwa, or
          for the period set out in its agreement with us. When an account is
          deleted we remove its personal data within 30 days, except where we
          must keep records by law. Backups are overwritten within 90 days.
        </p>
      </LegalSection>

      <LegalSection id="security" title="Security">
        <p>
          All traffic to the Services uses HTTPS. Passwords are stored hashed,
          and access to data is limited to your organization and authorized
          Ashwa staff who need it to run the Services.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="Your rights">
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 and
          other applicable law, you can ask to access, correct or erase your
          personal data, withdraw consent, and raise a grievance. Because your
          organization manages your account, we may pass your request to it.
          To delete your account, follow the steps on our{" "}
          <Link href="/delete-account">Delete Account</Link> page.
        </p>
        <p>
          For any privacy question or grievance, email{" "}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. We respond
          within 30 days.
        </p>
      </LegalSection>

      <LegalSection id="children" title="Children">
        <p>
          The Services are for organizations and, in the Ashwa School Parent
          app, for parents and guardians. They are not meant to be used by anyone
          under 18, and we do not knowingly collect personal data directly from
          children.
        </p>
        <p>
          When a school uses Ashwa for its buses, it gives us limited details
          about its students: name, class, route and stop. The school is
          responsible for having the consent of a parent or guardian. We use
          these details only to run the school&apos;s bus service and to show a
          child&apos;s bus to their own parents and the school. We do not use
          them for advertising or profiling, and we do not sell them.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to this policy">
        <p>
          We will post changes on this page and update the date above. If a
          change is significant, we will notify organization administrators.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
