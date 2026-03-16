import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Forms" };

const formCategories = [
  {
    title: "Administrative",
    forms: [
      "Reasonable Accommodation Request",
      "Informal Hearing Request",
      "Public Information Request",
    ],
  },
  {
    title: "Landlords",
    forms: [
      "Request for Tenancy Approval (RFTA)",
      "W-9 Form",
      "Direct Deposit Authorization",
      "Lead-Based Paint Disclosure",
      "Owner Certification",
    ],
  },
  {
    title: "Housing Choice Voucher",
    forms: [
      "Family Report Form",
      "Authorization for Release of Information",
      "Affidavit of Zero Income",
      "Self-Employment Worksheet",
      "EIV Consent Form",
    ],
  },
];

export default function FormsPage() {
  return (
    <>
      <PageHero
        title="Forms"
        subtitle="Downloadable forms for residents, applicants, and landlords"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {formCategories.map((cat) => (
              <div key={cat.title}>
                <h2 className="text-xl font-bold text-primary mb-4">{cat.title}</h2>
                <div className="space-y-3">
                  {cat.forms.map((form) => (
                    <div
                      key={form}
                      className="flex items-center gap-3 p-4 rounded-xl border border-border-light hover:border-accent transition-all"
                    >
                      <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sm text-text-body font-medium">{form}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
