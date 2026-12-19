"use client";

import { useEffect, useRef } from "react";

const FAQS = [
  {
    q: "Do we need to install any heavy software or PDF drivers on our computers?",
    a: "No installation is required. Kairologic Lex is a web application: open your browser on a laptop, tablet or phone, add your case files, and our own processing server handles merging, OCR, page numbering, seals, compression and splitting. Your files are not sent to third-party services.",
  },
  {
    q: "Where are my documents processed?",
    a: "On Kairologic's own dedicated server, not on third-party PDF or OCR services. Heavy work such as OCR and compression runs there, so large case bundles do not slow down your own computer. Some checks, such as previewing pages, run directly in your browser.",
  },
  {
    q: "Which case types and papers does Kairologic Lex handle?",
    a: "Kairologic Lex arranges, indexes and paginates the papers your team adds for three case types. Securitisation Application under Section 17 before the DRT: list of dates and synopsis, affidavit, Section 13(2) Demand Notice, Section 13(3A) objection and the bank's reply, Section 13(4) Possession Notice, newspaper publication, sale or auction notice, title documents, interim and delay condonation applications, Vakalatnama and court fee receipt. Original Application under Section 19 before the DRT: affidavit, loan and security documents, statement of account with BBE certificate, demand or recall notice, interim application, Vakalatnama and court fee receipt. Section 14 application before the CMM or DM: the authorised officer's affidavit and authorisation, loan and security documents, the Section 13(2), 13(3A) and 13(4) papers, statement of account and Vakalatnama. The checklist for each case type can be configured to your advocates' practice. Lex organises the papers; your advocate reviews and files them. Kairologic Lex is independent and not affiliated with eCourts or the DRT.",
  },
  {
    q: "What happens to typed PDFs versus scanned pages?",
    a: "Selective OCR detects pages that already have a text layer and leaves them untouched, while converting scanned pages into searchable text at the court-recommended 300 DPI resolution.",
  },
  {
    q: "Will splitting a large filing cut a document mid-way?",
    a: "Kairologic Lex is designed to split the output at document boundaries, so each part stays within the portal's size limit. If a single document is larger than the limit, it has to be divided, and the written report shows where each part starts and ends.",
  },
  {
    q: "What steps run when we click RUN?",
    a: "One click runs the routine you have set up: merging PDFs, scans and photos, adding an index cover page, running selective OCR, compressing to portal limits, numbering the pages, applying the bank seal, and splitting into parts sized for the portal.",
  },
  {
    q: "How do we verify the output before uploading to the e-court portal?",
    a: "Lex checks page counts before and after processing and gives you a written report with file sizes, page splits and any issues it found. Your advocate reviews the output before uploading it.",
  },
] as const;

export default function LexFaq() {
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="fq" id="n-faq">
      <div className="kw">
        <h2 className="kt" data-in ref={headRef}>
          Questions, <mark>answered.</mark>
        </h2>

        <div className="fl">
          {FAQS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
