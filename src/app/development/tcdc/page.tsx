import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Travis County Development Corporation" };

const faqs = [
  { q: "What is TCDC?", a: "The Travis County Development Corporation (TCDC) is a public nonprofit housing development corporation organized under the Texas Local Government Code to support affordable housing development in Travis County." },
  { q: "Who governs TCDC?", a: "TCDC is governed by a board of directors that oversees development activities and strategic direction." },
  { q: "What does TCDC do?", a: "TCDC supports the development and preservation of affordable housing, applies for development funding, and partners with public and private organizations to advance housing goals." },
  { q: "How is TCDC different from TCFC?", a: "While both entities support affordable housing development, TCDC is organized as a development corporation under the Texas Local Government Code, while TCFC is a facilities corporation. They may work on different types of projects and have different governance structures." },
  { q: "How is TCDC funded?", a: "TCDC is funded through development partnerships, grants, and other funding sources dedicated to affordable housing development." },
  { q: "How can I learn more?", a: "Contact HATC at (512) 854-8245 or email help@hatctx.com for more information about TCDC and its projects." },
];

export default function TCDCPage() {
  return (
    <>
      <PageHero
        title="Travis County Development Corporation"
        subtitle="Supporting affordable housing development in Travis County"
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* About */}
          <h2 className="text-2xl font-bold text-primary mb-4">About TCDC</h2>
          <p className="text-text-body leading-relaxed">
            The Travis County Development Corporation (TCDC) is a public nonprofit housing
            development corporation organized under the Texas Local Government Code. TCDC supports
            the development and preservation of affordable housing in Travis County through
            partnerships with public and private organizations.
          </p>

          {/* What we do */}
          <h2 className="text-2xl font-bold text-primary mt-12 mb-4">What we do</h2>
          <p className="text-text-body leading-relaxed">
            TCDC identifies development opportunities, secures financing for affordable housing
            projects, and partners with developers and other organizations to expand affordable
            housing options. TCDC works closely with HATC and TCFC to achieve shared housing goals.
          </p>

          {/* Board */}
          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-3">TCDC Board</h2>
            <p className="text-sm text-text-muted">
              The TCDC Board of Directors provides oversight and strategic direction for the
              corporation&apos;s development activities and partnerships.
            </p>
          </div>

          {/* Documents */}
          <div className="mt-6 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-3">Documents</h2>
            <p className="text-sm text-text-muted">
              TCDC documents and records are available upon request. Contact HATC for more information.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-8">Frequently asked questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-border-light bg-white hover:border-accent transition-all"
              >
                <summary className="p-5 cursor-pointer font-medium text-primary flex items-center justify-between">
                  {faq.q}
                  <svg className="w-5 h-5 text-text-light group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 text-sm text-text-muted leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
