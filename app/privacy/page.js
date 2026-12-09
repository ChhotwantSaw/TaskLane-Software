import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { brand, email } from "@/lib/content";

// Privacy notice under India's Digital Personal Data Protection Act, 2023 (DPDP Act).
// Keep this in step with what the site actually does. If you add analytics, a CRM or a new
// form, update the lists below. Have it reviewed by a lawyer before relying on it.
const updated = "9 December 2026";
const retention = "24 months after our last contact";

export const metadata = {
  title: "Privacy notice",
  description: `How ${brand} collects, uses and protects the personal data you share through this website.`,
  alternates: { canonical: "/privacy" },
};

const h2 = "mt-10 text-xl font-bold";
const p = "mt-3 leading-relaxed text-muted";
const ul = "mt-3 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-muted";

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="py-16">
        <article className="mx-auto w-full max-w-3xl px-6">
          <h1 className="text-4xl font-bold tracking-tight">Privacy notice</h1>
          <p className="mt-2 text-sm text-muted">Last updated: {updated}</p>
          <p className={p}>
            {brand} (&ldquo;we&rdquo;) builds software, websites and automation for businesses in India. This notice explains what personal
            data we collect through this website, why, who helps us process it, and the rights you have under India&apos;s
            Digital Personal Data Protection Act, 2023.
          </p>

          <h2 className={h2}>What we collect</h2>
          <ul className={ul}>
            <li><strong className="text-ink">Call booking form:</strong> your name, email, phone number, company (optional), the topic, your message and the time you choose.</li>
            <li><strong className="text-ink">School demo form:</strong> the school&apos;s name and town, the contact person&apos;s name and mobile number, the number of students, what the school needs and any message.</li>
            <li><strong className="text-ink">Technical data:</strong> your IP address and basic request details, which our hosting and network providers record to keep the site secure and stop abuse.</li>
          </ul>
          <p className={p}>
            We do not use advertising or tracking cookies, and we do not sell or rent personal data. The school website sample and the test
            payment on our schools page use made-up data only and collect nothing about you.
          </p>

          <h2 className={h2}>Why we use it</h2>
          <ul className={ul}>
            <li>To reply to you, arrange the call or demo you asked for, and send you a confirmation.</li>
            <li>To prepare a proposal if you ask for one.</li>
            <li>To protect the website from spam and misuse.</li>
          </ul>
          <p className={p}>We use your data on the basis of the consent you give when you send a form. You can withdraw it at any time (see below).</p>

          <h2 className={h2}>Who processes it for us</h2>
          <ul className={ul}>
            <li><strong className="text-ink">Vercel</strong>: website hosting.</li>
            <li><strong className="text-ink">Cloudflare</strong>: network, security, bot protection and our email inbox routing.</li>
            <li><strong className="text-ink">Resend</strong>: sending the form emails to us and your confirmation email.</li>
            <li><strong className="text-ink">Google</strong>: a Google Sheet where we keep school demo requests, when we use it.</li>
          </ul>
          <p className={p}>Some of these providers may store data outside India. They process it only on our instructions and under their own security commitments.</p>

          <h2 className={h2}>How long we keep it</h2>
          <p className={p}>
            We keep enquiry details for up to {retention}, unless you become a client (then for as long as our contract and the law
            require) or you ask us to delete them sooner.
          </p>

          <h2 className={h2}>Your rights</h2>
          <p className={p}>Under the DPDP Act you can ask us to:</p>
          <ul className={ul}>
            <li>tell you what personal data we hold about you and how we use it;</li>
            <li>correct, complete or update it;</li>
            <li>delete it, and stop using it by withdrawing your consent;</li>
            <li>let someone you nominate exercise these rights for you in case of death or incapacity.</li>
          </ul>
          <p className={p}>
            Write to <a href={`mailto:${email}`} className="font-medium text-ink underline underline-offset-2">{email}</a> from the address
            you used, or tell us how to confirm it is you. We will reply as soon as we can and within the time the law requires. If you are not
            satisfied with our answer, you can complain to the Data Protection Board of India.
          </p>

          <h2 className={h2}>Security</h2>
          <p className={p}>
            The website runs only over encrypted connections (https). Form data goes straight to our email inbox and is not kept in a
            database on the website. Access to our accounts is limited to our team.
          </p>

          <h2 className={h2}>Children</h2>
          <p className={p}>This website is meant for business owners and is not directed at children. Please do not send us a child&apos;s personal data through these forms.</p>

          <h2 className={h2}>Contact</h2>
          <p className={p}>
            For any privacy question or complaint (our grievance contact), write to{" "}
            <a href={`mailto:${email}`} className="font-medium text-ink underline underline-offset-2">{email}</a>.
            If we change this notice, we will update the date at the top.
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
