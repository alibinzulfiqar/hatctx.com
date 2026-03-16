import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Documents" };

const documentCategories = [
  {
    title: "Administrative Plans",
    docs: ["HCV Administrative Plan", "Admissions and Continued Occupancy Policy (ACOP)"],
  },
  {
    title: "Annual Plans",
    docs: ["PHA Annual Plan FY2025", "PHA Annual Plan FY2024", "PHA 5-Year Plan"],
  },
  {
    title: "Financial",
    docs: ["Annual Audit Report FY2024", "Annual Audit Report FY2023", "Financial Statements"],
  },
  {
    title: "Board",
    docs: ["Board Meeting Minutes", "Board Resolutions", "Board Agenda"],
  },
  {
    title: "HCV Program",
    docs: ["Payment Standards", "Utility Allowances", "Income Limits", "Voucher Holder Guide"],
  },
  {
    title: "Public Housing",
    docs: ["Flat Rent Schedule", "Pet Policy", "Community Service Policy"],
  },
  {
    title: "MTW",
    docs: ["MTW Annual Plan", "MTW Annual Report", "MTW Agreement"],
  },
  {
    title: "TCFC",
    docs: ["TCFC Board Meeting Minutes", "TCFC Financial Statements"],
  },
  {
    title: "TCDC",
    docs: ["TCDC Board Meeting Minutes", "TCDC Financial Statements"],
  },
  {
    title: "Policies",
    docs: ["Violence Against Women Act (VAWA) Policy", "Reasonable Accommodation Policy", "Grievance Procedures"],
  },
  {
    title: "Reports",
    docs: ["SEMAP Score", "Resident Satisfaction Survey Results"],
  },
];

export default function DocumentsPage() {
  return (
    <>
      <PageHero
        title="Documents"
        subtitle="Access important HATC documents and publications"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Landlord docs link */}
          <div className="mb-12 p-6 rounded-2xl bg-surface-alt border border-border-light flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-primary">Landlord Documents</h3>
              <p className="text-sm text-text-muted mt-1">Looking for landlord-specific documents?</p>
            </div>
            <Link
              href="/documents/landlords"
              className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors flex-shrink-0"
            >
              View landlord docs
            </Link>
          </div>

          <div className="space-y-10">
            {documentCategories.map((cat) => (
              <div key={cat.title}>
                <h2 className="text-xl font-bold text-primary mb-4">{cat.title}</h2>
                <div className="space-y-3">
                  {cat.docs.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-center gap-3 p-4 rounded-xl border border-border-light hover:border-accent transition-all"
                    >
                      <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sm text-text-body font-medium">{doc}</span>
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
