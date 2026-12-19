export interface ProductFaqItem {
  question: string;
  answer: string;
}

/**
 * General pre-sales & delivery FAQs for the /faq page.
 */
export const GENERAL_FAQS: readonly ProductFaqItem[] = [
  {
    question: "How does Kairologic build a system around our workflow?",
    answer:
      "We start with a 30-minute conversation about what your team does every day, with no forms or jargon. We map where records, responsibilities and reporting connect, configure a platform around your process, and validate it with your team before handover.",
  },
  {
    question: "Do you build from scratch or configure existing platforms?",
    answer:
      "We configure proven platforms (Kairologic Ops, Kairologic Lex, and Manufacturing Suite) around your exact workflow instead of coding from scratch. That is designed to mean faster rollout and fewer workarounds in spreadsheets.",
  },
  {
    question: "Do we need to install anything on our office computers?",
    answer:
      "No. Kairologic Lex, Kairologic Ops and Manufacturing Suite are web applications, so your team works from a modern browser on a PC, laptop, tablet or phone. They need an internet connection; nothing has to be installed.",
  },
  {
    question: "What happens after the system is handed over?",
    answer:
      "We hand over only after your own people confirm the setup matches how they actually work, and ongoing support continues as your operations grow.",
  },
  {
    question: "What devices or IT setup does our team need?",
    answer:
      "Kairologic Lex runs straight from your web browser, so you can upload documents, trigger OCR, and download portal dossiers on any desktop or tablet without installing anything. Kairologic Ops and Kairologic Manufacturing run equally well across all modern web browsers.",
  },
  {
    question: "How do pricing and rollout work?",
    answer:
      "Because every setup is configured around your workflow rather than sold as a rigid template, we share a clear rollout plan and pricing after a 30-minute discovery call covering your team size and requirements.",
  },
];

/**
 * Shared FAQ entries for Kairologic Ops (/technologies/workflow) used by both
 * the visible #faq accordion and schema.org FAQPage JSON-LD.
 */
export const OPS_FAQS: readonly ProductFaqItem[] = [
  {
    question:
      "What happens to case records if a team member is away or changes role?",
    answer:
      "Every case, document and update lives in one shared workspace with role-based access, not in one person’s spreadsheets or inbox. Another authorised team member can open the case and pick up from the exact next step.",
  },
  {
    question:
      "Can Kairologic Ops replace our scattered spreadsheets and email threads?",
    answer:
      "Yes. Spreadsheets, email threads, shared folders, property photos and status updates converge into one case record, so your team opens a case and sees the full picture.",
  },
  {
    question:
      "Which SARFAESI documents can Kairologic Ops prepare?",
    answer:
      "Kairologic Ops can be configured to prepare the Section 13(2) Demand Notice, Section 13(3A) reply, Section 13(4) Possession Notice, Section 14 application to the CMM or DM, Panchnama, Inventory, E-Auction Sale Notice and Sale Certificate from one case record, using your institution's approved formats.",
  },
  {
    question:
      "How does it track the 60-day demand notice period and Section 14 timelines?",
    answer:
      "Each account shows its current stage and the dates recorded against it, such as the demand notice service date, possession notice publication and Section 14 filing, hearing and order. This helps management see where attention is needed before a deadline slips.",
  },
  {
    question: "What platform is Kairologic Ops built on?",
    answer:
      "Kairologic Ops is built on Salesforce. Salesforce runs the underlying infrastructure and platform security, and we configure the case records, document templates, workflows, dashboards and role-based access around your team's process. Salesforce is a trademark of Salesforce, Inc. and is named here only to describe the platform Kairologic Ops runs on.",
  },
  {
    question: "Who can view or edit sensitive case files?",
    answer:
      "Access is defined by role. Each person sees and acts only on the cases, documents and approvals aligned to their responsibility.",
  },
  {
    question: "Do we have to change our existing process to fit the software?",
    answer:
      "No. We start by mapping your real process, then configure records, templates and workflows around how your team already works, instead of forcing you into fixed screens.",
  },
  {
    question: "How does onboarding and handover work?",
    answer:
      "We understand your process, configure the workspace around it, and test the setup with your team using real workflows so the handover is clear from day one.",
  },
];

/**
 * Shared FAQ entries for Kairologic Lex (/technologies/ecourt-filing) used by
 * both the visible #faq accordion and schema.org FAQPage JSON-LD.
 */
export const LEX_FAQS: readonly ProductFaqItem[] = [
  {
    question: "Do we need to install any heavy software or PDF drivers on our computers?",
    answer:
      "No installation is required. Kairologic Lex is a web application: open your browser on a laptop, tablet or phone, add your case files, and our own processing server handles merging, OCR, page numbering, seals, compression and splitting. Your files are not sent to third-party services.",
  },
  {
    question:
      "Where are my documents processed?",
    answer:
      "On Kairologic's own dedicated server, not on third-party PDF or OCR services. Heavy work such as OCR and compression runs there, so large case bundles do not slow down your own computer. Some checks, such as previewing pages, run directly in your browser.",
  },
  {
    question: "Does Kairologic Lex only work with SARFAESI and DRT papers?",
    answer:
      "No. Kairologic Lex works with the PDFs, scans and photos for the matters your team files, for courts that accept e-filing. You choose the papers, their order and the court's rules, such as size limits, margins and page numbering, and Lex prepares the bundle to match. For teams that handle recovery matters, ready-made checklists are available, for example: a Securitisation Application under Section 17 (with the Section 13(2) Demand Notice, Section 13(4) Possession Notice, affidavit and Vakalatnama), an Original Application under Section 19, and a Section 14 application before the CMM or DM. Checklists for other case types can be set up around your advocates' practice. Lex organises the papers; your advocate reviews and files them. Kairologic Lex is independent and not affiliated with eCourts, the DRT or any court.",
  },
  {
    question: "What happens to typed PDFs versus scanned pages?",
    answer:
      "Selective OCR detects pages that already have a text layer and leaves them untouched, while converting scanned pages into searchable text at the court-recommended 300 DPI resolution.",
  },
  {
    question: "Will splitting a large filing cut a document mid-way?",
    answer:
      "Kairologic Lex is designed to split the output at document boundaries, so each part stays within the portal's size limit. If a single document is larger than the limit, it has to be divided, and the written report shows where each part starts and ends.",
  },
  {
    question: "What steps run when we click RUN?",
    answer:
      "One click runs the routine you have set up: merging PDFs, scans and photos, adding an index cover page, running selective OCR, compressing to portal limits, numbering the pages, applying the bank seal, and splitting into parts sized for the portal.",
  },
  {
    question:
      "How do we verify the output before uploading to the e-court portal?",
    answer:
      "Lex checks page counts before and after processing and gives you a written report with file sizes, page splits and any issues it found. Your advocate reviews the output before uploading it.",
  },
];

export function buildFaqPageJsonLd(faqs: readonly ProductFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildProductPageJsonLd(opts: {
  siteUrl: string;
  path: string;
  name: string;
  serviceType: string;
  description: string;
  breadcrumbName: string;
  faqs: readonly ProductFaqItem[];
}) {
  const pageUrl = `${opts.siteUrl}${opts.path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: opts.name,
      serviceType: opts.serviceType,
      description: opts.description,
      provider: {
        "@type": "Organization",
        name: "Kairologic Technologies",
      },
      areaServed: "IN",
      url: pageUrl,
    },
    buildFaqPageJsonLd(opts.faqs),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Technologies",
          item: `${opts.siteUrl}/technologies`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: opts.breadcrumbName,
          item: pageUrl,
        },
      ],
    },
  ];
}

