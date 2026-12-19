"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { OPS_FAQS } from "@/lib/ops-lex-faqs";

export function OpsSections() {
  const rowsRef = useRef<HTMLDivElement>(null);
  const stpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Section 3 Row Observers
    const rowsEl = rowsRef.current;
    let rowIo: IntersectionObserver | null = null;
    if (rowsEl) {
      const rs = Array.from(rowsEl.querySelectorAll<HTMLElement>(".r2"));
      rowIo = new IntersectionObserver(
        (es) => es.forEach((e) => e.target.classList.toggle("on", e.isIntersecting)),
        { rootMargin: "-38% 0px -38% 0px" }
      );
      rs.forEach((r) => {
        rowIo?.observe(r);
        r.addEventListener("pointerenter", () => r.classList.add("on"));
      });
    }

    // Section 4 Step Observer
    const stpEl = stpRef.current;
    let stpIo: IntersectionObserver | null = null;
    if (stpEl) {
      const ss = Array.from(stpEl.querySelectorAll<HTMLElement>(".s3"));
      const triggerSteps = () => {
        ss.forEach((s, i) => setTimeout(() => s.classList.add("on"), i * 650));
        stpEl.style.setProperty("--p", "1");
      };

      if (reduced) {
        ss.forEach((s) => s.classList.add("on"));
        stpEl.style.setProperty("--p", "1");
      } else {
        stpIo = new IntersectionObserver(
          ([e], o) => {
            if (e.isIntersecting) {
              triggerSteps();
              o.disconnect();
            }
          },
          { threshold: 0.4 }
        );
        stpIo.observe(stpEl);
      }
    }

    return () => {
      rowIo?.disconnect();
      stpIo?.disconnect();
    };
  }, []);

  return (
    <>
      {/* SECTION 3: Connected details. Less repeated work. */}
      <section className="wrap wd" id="how-it-works">
        <h2>Connected details. Less repeated work.</h2>
        <div className="rows" id="rows" ref={rowsRef}>
          {/* Row 1: Connect */}
          <div className="r2">
            <div className="w2">Connect</div>
            <p>Loan account details, notices, property photos and field reports converge into one case record.</p>
            <svg viewBox="0 0 80 80" aria-hidden="true">
              <g className="bn" fill="#102A43">
                <path d="M8 10h17v18H8z" />
                <path d="M8 31h17v18H8z" />
                <path d="M8 52h17v18H8z" />
              </g>
              <path
                className="ar2"
                fill="#102A43"
                d="M28 34 51 10h19L43 40zM28 46l15-6 27 30H51z"
              />
              <path className="nd2" fill="#16876D" d="M27 33h14v14H27z" />
            </svg>
          </div>

          {/* Row 2: Prepare */}
          <div className="r2">
            <div className="w2">Prepare</div>
            <p>
              Borrower and security details fill the Section 13(2) Demand
              Notice, Section 13(4) Possession Notice and Panchnama templates,
              and keep the next action in view.
            </p>
            <svg viewBox="0 0 80 80" aria-hidden="true">
              <rect x="16" y="6" width="48" height="68" fill="#102A43" />
              <rect className="fl2" x="24" y="20" width="30" height="7" fill="#16876D" />
              <rect className="fl2" x="24" y="34" width="32" height="7" fill="#7FE0C3" />
              <rect className="fl2" x="24" y="48" width="20" height="7" fill="#16876D" />
            </svg>
          </div>

          {/* Row 3: See */}
          <div className="r2">
            <div className="w2">See</div>
            <p>See every account by stage, from demand notice to symbolic possession, Section 14 order, physical possession and auction, and where attention is needed.</p>
            <svg viewBox="0 0 80 80" aria-hidden="true">
              <g fill="#102A43">
                <rect className="b3" x="8" y="42" width="14" height="32" />
                <rect className="b3" x="26" y="28" width="14" height="46" />
                <rect className="b3" x="44" y="36" width="14" height="38" />
              </g>
              <rect className="b3" x="62" y="10" width="12" height="64" fill="#16876D" />
            </svg>
          </div>

          {/* Row 4: Control */}
          <div className="r2">
            <div className="w2">Control</div>
            <p>Permissions aligned to each team’s role, using Salesforce’s role-based access controls.</p>
            <svg viewBox="0 0 80 80" aria-hidden="true">
              <rect x="20" y="36" width="40" height="34" fill="#102A43" />
              <circle cx="40" cy="52" r="5" fill="#7FE0C3" />
              <path
                className="lk"
                d="M29 36V28a11 11 0 0 1 22 0v8"
                fill="none"
                stroke="#16876D"
                strokeWidth="6"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* SECTION 4: Built around your process. */}
      <section className="wrap hw" id="hw">
        <h2>Built around your process.</h2>
        <p className="sub">
          We configure the records, templates and workflows. Then test the setup
          with your team and make the handover clear.
        </p>
        <div className="stp" id="stp" ref={stpRef}>
          {/* Step 1: Understand */}
          <div className="s3">
            <i className="nd" />
            <svg className="ic" viewBox="0 0 80 80" aria-hidden="true">
              <g fill="none" stroke="#102A43" strokeWidth="2" strokeDasharray="4 3">
                <rect x="6" y="14" width="22" height="16" transform="rotate(-8 17 22)" />
                <rect x="32" y="8" width="22" height="16" transform="rotate(6 43 16)" />
                <rect x="12" y="46" width="22" height="16" transform="rotate(5 23 54)" />
              </g>
              <g className="mg" fill="none" stroke="#16876D" strokeWidth="4" strokeLinecap="round">
                <circle cx="52" cy="46" r="13" />
                <path d="M62 56l10 10" />
              </g>
            </svg>
            <h3>Understand</h3>
            <span>Process mapping</span>
          </div>

          {/* Step 2: Configure */}
          <div className="s3">
            <i className="nd" />
            <svg className="ic" viewBox="0 0 80 80" aria-hidden="true">
              <g className="bn" fill="#102A43">
                <path d="M8 10h17v18H8z" />
                <path d="M8 31h17v18H8z" />
                <path d="M8 52h17v18H8z" />
              </g>
              <path className="nd2" fill="#16876D" d="M27 33h14v14H27z" />
            </svg>
            <h3>Configure</h3>
            <span>Set up on Salesforce</span>
          </div>

          {/* Step 3: Handover */}
          <div className="s3">
            <i className="nd" />
            <svg className="ic" viewBox="0 0 80 80" aria-hidden="true">
              <path
                fill="#102A43"
                d="M8 10h17v18H8zM8 31h17v18H8zM8 52h17v18H8z"
              />
              <path
                className="ar2"
                fill="#102A43"
                d="M28 34 51 10h19L43 40zM28 46l15-6 27 30H51z"
              />
              <path fill="#16876D" d="M27 33h14v14H27z" />
            </svg>
            <h3>Handover</h3>
            <span>Team handover</span>
          </div>
        </div>
      </section>

      {/* SECTION 5: Questions, answered. */}
      <section className="wrap fq" id="faq">
        <h2>Questions, answered.</h2>
        <div className="fql">
          {OPS_FAQS.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* SECTION 6: Closing band */}
      <section className="cl">
        <div className="wrap">
          <div>
            <h2>What should work better?</h2>
            <p>
              Tell us about the work your team manages and where you want to
              improve it.
            </p>
            <div className="btns">
              <Link className="btn" href="/contact">
                Tell us about your project
              </Link>
              <a className="lnk" href="#faq">
                Browse FAQs
              </a>
            </div>
          </div>
          <div />
        </div>
      </section>
    </>
  );
}

export default OpsSections;

