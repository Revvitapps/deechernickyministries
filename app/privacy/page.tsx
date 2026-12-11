import Link from "next/link";
import { ministry } from "@/data/ministry";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("privacy");

/**
 * Plain-English privacy notice. Keep it true to the code: Vercel Web Analytics
 * and GA4 load from app/layout.tsx (GA4 on production only, via
 * components/google-analytics.tsx and NEXT_PUBLIC_GA_ID); the service worker is
 * public/sw.js. The site has no forms, so it collects no names or messages.
 * Change `effective` whenever this page changes.
 */
const effective = "December 10, 2026";

export default function PrivacyPage() {
  const mail = <a href={`mailto:${ministry.email}`}>{ministry.email}</a>;
  return (
    <main id="main" className="legal">
      <div className="legal-inner">
        <p className="eyebrow">{ministry.name}</p>
        <h1>Privacy</h1>
        <p className="updated">Effective {effective}</p>

        <h2>What this site collects</h2>
        <p>This website has no forms and no accounts, so it does not ask for or store your name, email address, phone number or messages. If you email or call us using the links on the page, that happens in your own email or phone app, not on this site.</p>

        <h2>Analytics and cookies</h2>
        <p><strong>Vercel Web Analytics</strong> counts page views and visits. Vercel says it does this without cookies and without identifying you across sites.</p>
        <p><strong>Google Analytics 4</strong> measures how people find and use the site: pages viewed, time on page, rough location from IP address, device and browser. It sets cookies (names starting with <code>_ga</code>) to tell visits apart. Google explains how it uses this data at <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">policies.google.com/technologies/partner-sites</a>.</p>
        <p>Analytics data is kept under the retention settings of Vercel and Google.</p>

        <h2>Offline copy</h2>
        <p>The site uses a service worker so it can open without a connection. It stores a copy of the site&apos;s own pages and files in your browser. It does not store anything about you.</p>

        <h2>Links to other sites</h2>
        <p>The link to Dee&apos;s book opens Amazon, which has its own privacy policy.</p>

        <h2>How to opt out</h2>
        <ul>
          <li>Block or delete cookies in your browser settings. The site still works.</li>
          <li>Install Google&apos;s <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">Google Analytics opt-out browser add-on</a>.</li>
          <li>Clear this site&apos;s data in your browser to remove the offline copy.</li>
        </ul>

        <h2>Questions</h2>
        <p>Write to {mail} or {ministry.mail.oneLine}.</p>

        <p style={{ marginTop: 40 }}><Link href="/">Back to the home page</Link></p>
      </div>
    </main>
  );
}
