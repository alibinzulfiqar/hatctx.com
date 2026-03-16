import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Housing Choice Vouchers" };

const steps = [
  { step: "1", title: "Check eligibility", desc: "Applicants must meet income and other eligibility requirements. Income limits are based on the Area Median Income (AMI) for the Austin-Round Rock metro area." },
  { step: "2", title: "Apply when waitlist opens", desc: "The HCV waitlist is not always open. When it opens, applicants must complete and submit the application within the specified time period." },
  { step: "3", title: "Waitlist placement", desc: "Eligible applicants are placed on the waitlist. HATC uses a lottery system or date-and-time-based selection to determine placement." },
  { step: "4", title: "Eligibility review", desc: "When your name is reached on the waitlist, you will be contacted for an eligibility review. You must provide all required documentation." },
  { step: "5", title: "Voucher issuance", desc: "Once determined eligible, you will be issued a Housing Choice Voucher and attend a briefing session to learn about the program." },
  { step: "6", title: "Find housing", desc: "You have a limited time to find suitable housing. The unit must pass an inspection and the landlord must agree to participate in the program." },
];

const moreInfoLinks = [
  "HCV Administrative Plan",
  "Payment Standards",
  "Income Limits",
  "Utility Allowances",
  "Voucher Holder Guide",
  "Request for Tenancy Approval (RFTA)",
  "Landlord Packet",
];

export default function HCVPage() {
  return (
    <>
      <PageHero
        title="Housing Choice Vouchers"
        subtitle="Federal rental assistance for very low-income families"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-text-body leading-relaxed mb-12">
            The Housing Choice Voucher (HCV) program is the federal government&apos;s primary program for
            assisting very low-income families, the elderly, and persons with disabilities to afford decent,
            safe, and sanitary housing in the private market.
          </p>

          {/* Steps */}
          <h2 className="text-2xl font-bold text-primary mb-8">Application process</h2>
          <div className="space-y-6">
            {steps.map((item, i) => (
              <div key={item.step} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-lg font-bold">
                    {item.step}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 h-full bg-border-light mx-auto mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <h3 className="font-semibold text-primary text-lg">{item.title}</h3>
                  <p className="text-text-muted mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Eligibility Review */}
          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-4">Eligibility review</h2>
            <p className="text-text-body">
              Eligibility for the HCV program is based on several factors including total annual gross
              income, family size, U.S. citizenship or eligible immigration status, and local preferences.
              HATC uses HUD-established income limits to determine eligibility. In general, the family&apos;s
              income may not exceed 50% of the Area Median Income (AMI).
            </p>
          </div>

          {/* More Information */}
          <div className="mt-12">
            <h2 className="text-xl font-bold text-primary mb-6">More information</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {moreInfoLinks.map((link) => (
                <div
                  key={link}
                  className="flex items-center gap-3 p-4 rounded-xl border border-border-light hover:border-accent transition-all"
                >
                  <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-sm text-text-body font-medium">{link}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            <Link
              href="/waitlists"
              className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Check waitlist status
            </Link>
            <Link
              href="/assistance/faqs"
              className="px-6 py-3 border border-primary text-primary rounded-xl font-medium hover:bg-primary hover:text-white transition-colors"
            >
              Frequently asked questions
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
