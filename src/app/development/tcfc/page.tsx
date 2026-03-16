import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Travis County Facilities Corporation" };

const faqs = [
  { q: "What is TCFC?", a: "The Travis County Facilities Corporation (TCFC) is a public nonprofit corporation created to assist HATC in providing affordable housing in Travis County." },
  { q: "Who governs TCFC?", a: "TCFC is governed by a board of directors appointed by the HATC Board of Commissioners." },
  { q: "What does TCFC do?", a: "TCFC develops, owns, and operates affordable housing properties. It can also issue bonds and apply for grants to finance housing development." },
  { q: "What properties does TCFC manage?", a: "TCFC is involved in the development and management of several affordable housing communities including Carson Creek." },
  { q: "What are the income tiers for TCFC properties?", a: "Income tiers typically include 30% AMI (extremely low income), 50% AMI (very low income), 60% AMI (low income), and 80% AMI (moderate income), depending on the specific property." },
  { q: "How is TCFC funded?", a: "TCFC is funded through a combination of HUD grants, Low-Income Housing Tax Credits (LIHTC), bonds, and rental income." },
  { q: "What is the difference between TCFC and TCDC?", a: "TCFC is primarily a facilities corporation focused on developing and operating properties, while TCDC is a development corporation focused on broader housing development initiatives." },
  { q: "How can I learn more about TCFC?", a: "Contact HATC at (512) 854-8245 or email help@hatctx.com for more information about TCFC and its programs." },
];

export default function TCFCPage() {
  return (
    <>
      <PageHero
        title="Travis County Facilities Corporation"
        subtitle="Developing affordable housing for Travis County"
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* About */}
          <h2 className="text-2xl font-bold text-primary mb-4">About TCFC</h2>
          <p className="text-text-body leading-relaxed">
            The Travis County Facilities Corporation (TCFC) is a public nonprofit corporation
            created to assist the Housing Authority of Travis County in developing, acquiring,
            and financing affordable housing. TCFC serves as the primary development arm for
            new construction projects and property acquisitions.
          </p>

          {/* What we do */}
          <h2 className="text-2xl font-bold text-primary mt-12 mb-4">What we do</h2>
          <p className="text-text-body leading-relaxed">
            TCFC develops and operates affordable housing communities, applies for and manages
            Low-Income Housing Tax Credits (LIHTC), issues bonds for housing development, and
            partners with other organizations to expand affordable housing options in Travis County.
          </p>

          {/* Why we exist */}
          <h2 className="text-2xl font-bold text-primary mt-12 mb-4">Why we exist</h2>
          <p className="text-text-body leading-relaxed">
            TCFC was created to address the growing need for affordable housing in Travis County.
            As housing costs in the Austin metro area continue to rise, TCFC plays a crucial role
            in developing and preserving affordable housing options for low-income families, the
            elderly, and persons with disabilities.
          </p>

          {/* Policy Statements */}
          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-3">Policy statements</h2>
            <p className="text-sm text-text-muted">
              TCFC policies and procedures are available upon request. Contact HATC for more information.
            </p>
          </div>

          {/* Board */}
          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-3">TCFC Board</h2>
            <p className="text-sm text-text-muted">
              The TCFC Board of Directors is appointed by the HATC Board of Commissioners and oversees
              all development activities and financial decisions of the corporation.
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
