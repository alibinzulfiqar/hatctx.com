import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Frequently Asked Questions" };

const faqs = [
  { q: "What is the Housing Authority of Travis County (HATC)?", a: "HATC is a public housing authority that provides affordable housing and rental assistance to low-income families, the elderly, and persons with disabilities in Travis County, Texas." },
  { q: "What programs does HATC offer?", a: "HATC offers several programs including public housing, the Housing Choice Voucher (HCV) program, Continuum of Care (CoC) homelessness assistance, and the Family Self-Sufficiency (FSS) program." },
  { q: "How do I apply for housing assistance?", a: "You can apply when our waitlists are open. Visit our waitlists page to check current availability and follow the application instructions." },
  { q: "What are the income requirements?", a: "Income limits are based on the Area Median Income (AMI) for the Austin-Round Rock metro area and vary by family size. Generally, applicants must have incomes at or below 50% of AMI for HCV and 80% of AMI for public housing." },
  { q: "How long is the waitlist?", a: "Wait times vary depending on the program, funding availability, and applicant preferences. HATC processes applications as quickly as possible but wait times can be several months to years." },
  { q: "Can I choose where I live with a voucher?", a: "Yes, HCV participants can choose any housing that meets program requirements, including single-family homes, townhouses, and apartments anywhere in the program's jurisdiction." },
  { q: "What is Housing Quality Standards (HQS)?", a: "HQS are the minimum quality standards established by HUD for housing assisted under the HCV program. All units must pass an HQS inspection before assistance can begin." },
  { q: "How much rent will I pay?", a: "Generally, families pay approximately 30% of their adjusted monthly income toward rent and utilities. The voucher covers the remainder up to the payment standard." },
  { q: "Can I port my voucher to another area?", a: "Yes, HCV participants can use their voucher in any area where there is a housing authority administering the voucher program, subject to certain conditions." },
  { q: "What is the Family Self-Sufficiency (FSS) program?", a: "FSS is a voluntary 5-year program that helps HCV and public housing participants achieve economic independence through job training, education, financial counseling, and an escrow savings account." },
  { q: "How do I report fraud?", a: "You can report suspected fraud through our online fraud reporting form on the Reporting Fraud page, or by contacting HATC directly." },
  { q: "How do I make a maintenance request?", a: "Current public housing residents can submit maintenance requests through the resident portal or by contacting property management." },
  { q: "What documents do I need to apply?", a: "Typically you'll need photo identification, Social Security cards for all family members, birth certificates, proof of income, and other documentation as specified in the application." },
  { q: "How do I update my information?", a: "Contact HATC to report any changes in income, family composition, or contact information. Timely reporting is required under program rules." },
  { q: "What is the Moving to Work (MTW) program?", a: "MTW is a demonstration program that gives HATC flexibility to design and test innovative approaches to housing assistance that promote self-sufficiency and reduce costs." },
  { q: "Can I become a landlord with HATC?", a: "Yes! HATC partners with landlords throughout Travis County. Visit our Landlord Information page or contact our Landlord Liaison to get started." },
  { q: "Where is the HATC office located?", a: "HATC is located at 502 East Highland Mall Blvd, Suite 106-B, Austin, TX 78752." },
  { q: "What are HATC's office hours?", a: "Monday through Thursday: 8:00 AM to 12:00 PM and 1:00 PM to 4:00 PM. Friday: 8:00 AM to 12:00 PM. HATC is closed on Saturday, Sunday, and federal holidays." },
  { q: "How do I contact HATC?", a: "You can call us at (512) 854-8245, email us at help@hatctx.com, or visit our office during business hours." },
  { q: "What if I'm experiencing homelessness?", a: "If you are experiencing homelessness, contact ECHO (Ending Community Homelessness Coalition) or call 2-1-1 for a coordinated entry assessment. You may be eligible for HATC's Continuum of Care program." },
  { q: "Are there programs for the elderly?", a: "Yes, HATC's housing programs serve the elderly as a priority population. Both public housing and HCV programs provide housing options for elderly individuals." },
  { q: "What is a public housing authority?", a: "A public housing authority (PHA) is a government agency that manages and operates public housing and administers the Housing Choice Voucher program funded by HUD." },
  { q: "How is HATC funded?", a: "HATC is funded primarily through the U.S. Department of Housing and Urban Development (HUD) and rental income from residents." },
  { q: "Can I request public records from HATC?", a: "Yes, you can submit a public information request through our website. HATC is subject to the Texas Public Information Act." },
];

export default function FAQsPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about HATC programs and services"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-border-light hover:border-accent transition-all"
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

          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light text-center">
            <h3 className="font-semibold text-primary">Still have questions?</h3>
            <p className="text-sm text-text-muted mt-2">
              Contact us at{" "}
              <a href="tel:+15128548245" className="text-accent font-medium">(512) 854-8245</a>{" "}
              or{" "}
              <a href="mailto:help@hatctx.com" className="text-accent font-medium">help@hatctx.com</a>
            </p>
            <Link
              href="/staff"
              className="inline-block mt-4 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
