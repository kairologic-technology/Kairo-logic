import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { SITE_CONFIG } from "@/lib/site-config";

const canonicalUrl = `${SITE_CONFIG.url}/privacy`;
const title = "Enquiry Privacy Notice | Kairologic Technologies";
const description =
  "How Kairologic Technologies handles, secures, and protects enquiry information submitted via our website.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: "Kairologic Technologies",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main" className="c-main c-shell c-prose">
        <p className="c-section-label">Your information</p>
        <h1>Enquiry privacy notice</h1>
        <p>
          When you submit an enquiry, we collect your name, email address,
          organisation (if supplied), message and permission to contact you.
        </p>
        <h2>How we use it</h2>
        <p>
          We use these details to review your request and respond about the
          workflow, implementation or demonstration you asked about. Submitting
          the form does not subscribe you to a marketing list.
        </p>
        <h2>Where it goes</h2>
        <p>
          This notice covers enquiries sent through this website only. Your
          enquiry is emailed to our team&apos;s mailbox and recorded in a
          private spreadsheet that only our team can open. Both are provided by
          Google (Gmail and Google Sheets). We do not display your enquiry
          publicly or sell it to anyone.
        </p>
        <h2>Abuse prevention</h2>
        <p>
          To limit automated or repeated submissions, the website briefly holds
          your network (IP) address in server memory. It is not written to the
          spreadsheet or the email. The form does not ask for a phone number.
        </p>
        <h2>Website analytics and performance</h2>
        <p>
          We use Vercel Web Analytics and Speed Insights to see which pages are
          visited and how fast they load, and Microsoft Clarity to understand
          how visitors use pages. Clarity may record clicks, scrolling and page
          interactions. Form fields such as your name, email address and message
          are not sent to these services.
        </p>
        <h2>How long we keep it</h2>
        <p>
          We keep enquiries for as long as needed to respond and follow up on
          your request, and delete them when you ask us to.
        </p>
        <h2>Keep the first message brief</h2>
        <p>
          Please do not include confidential files, sensitive identity documents
          or passwords in this form. We can discuss an appropriate way to
          exchange records separately.
        </p>
        <h2>Your rights and questions</h2>
        <p>
          You can ask to see, correct or delete the details you sent us, or
          withdraw your permission to be contacted. Submit an enquiry using the
          same email address and tell us what you would like us to do. We aim
          to respond within a reasonable time.
        </p>
        <a className="c-button" href="/contact">
          Return to the enquiry form
        </a>
      </main>
      <Footer />
    </>
  );
}
