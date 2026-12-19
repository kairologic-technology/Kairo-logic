import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import OpsHeroDiagram from "@/components/ops-hero-diagram";
import OpsSections from "@/components/ops-sections";
import { buildProductPageJsonLd, OPS_FAQS } from "@/lib/ops-lex-faqs";
import { SITE_CONFIG } from "@/lib/site-config";
import "./ops.css";

const canonicalUrl = `${SITE_CONFIG.url}/technologies/workflow`;
const pageTitle = "SARFAESI Case Management Software for Banks & NBFCs | Kairologic Ops";
const pageDescription =
  "SARFAESI case management for banks, NBFCs and ARCs. Prepare the Section 13(2) Demand Notice, Section 13(4) Possession Notice, Section 14 application, Panchnama, Inventory and E-Auction Sale Notice from one case record, and track every account by stage.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: canonicalUrl,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function WorkflowProduct() {
  const jsonLd = buildProductPageJsonLd({
    siteUrl: SITE_CONFIG.url,
    path: "/technologies/workflow",
    name: "Kairologic Ops: SARFAESI Case Management Software",
    serviceType: "SARFAESI case management and notice preparation software",
    description: pageDescription,
    breadcrumbName: "Kairologic Ops",
    faqs: OPS_FAQS,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main" className="ops-page">
        <div className="wrap bc">
          <Link href="/technologies">Technologies</Link>
          <span>/</span>
          <b>SARFAESI Case Management (Kairologic Ops)</b>
        </div>

        <section className="wrap hero ops-hero">
          <div>
            <h1>
              SARFAESI cases, structured.
              <span>Your team, connected.</span>
            </h1>
            <p className="lead">
              One place for every SARFAESI account, from the Section 13(2)
              Demand Notice to symbolic possession, the Section 14
              application, physical possession and the e-auction. Borrower
              details, notices, property photos and field reports stay on one
              case record, with access defined by role.
            </p>
            <div className="btns">
              <Link className="btn" href="/contact">
                Discuss your workflow
              </Link>
              <a className="lnk" href="#s2">
                See how it works ↓
              </a>
            </div>
            <div className="chips">
              <span>Section 13(2) &amp; 13(4) notices</span>
              <span>Section 14 tracking</span>
              <span>Panchnama &amp; auction records</span>
            </div>
          </div>

          <OpsHeroDiagram />
        </section>

        <OpsSections />
      </main>
      <Footer />
    </>
  );
}
