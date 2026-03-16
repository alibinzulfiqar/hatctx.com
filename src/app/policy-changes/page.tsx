import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Policy Changes" };

const policyChanges = [
  {
    title: "Update to HCV Payment Standards",
    date: "March 1, 2025",
    description: "HATC has updated the Housing Choice Voucher payment standards to reflect current market conditions in the Austin-Round Rock metro area.",
  },
  {
    title: "Revised Utility Allowance Schedule",
    date: "February 15, 2025",
    description: "HATC has published a revised utility allowance schedule effective for all new admissions and annual reexaminations.",
  },
  {
    title: "MTW Activity Update",
    date: "January 30, 2025",
    description: "HATC has implemented new Moving to Work activities as outlined in the FY2025 MTW Annual Plan.",
  },
  {
    title: "Administrative Plan Amendment",
    date: "January 15, 2025",
    description: "The HCV Administrative Plan has been amended to incorporate new policy changes related to portability and income verification.",
  },
  {
    title: "ACOP Amendment",
    date: "December 1, 2024",
    description: "The Admissions and Continued Occupancy Policy (ACOP) has been updated with revised screening criteria and community service requirements.",
  },
  {
    title: "Pet Policy Update",
    date: "November 15, 2024",
    description: "HATC has updated its pet policy for public housing properties to clarify breed restrictions and registration requirements.",
  },
  {
    title: "Flat Rent Schedule Update",
    date: "October 1, 2024",
    description: "The flat rent schedule for all public housing properties has been updated based on current Fair Market Rents.",
  },
  {
    title: "Reasonable Accommodation Policy",
    date: "September 15, 2024",
    description: "HATC has clarified its reasonable accommodation policy to improve the request and review process.",
  },
  {
    title: "Income Limit Updates",
    date: "July 1, 2024",
    description: "HUD has released updated income limits for the Austin-Round Rock metro area, effective immediately for all HATC programs.",
  },
];

export default function PolicyChangesPage() {
  return (
    <>
      <PageHero
        title="Policy Changes"
        subtitle="Recent updates to HATC policies and procedures"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {policyChanges.map((policy) => (
              <div
                key={policy.title}
                className="p-6 rounded-2xl border border-border-light hover:border-accent hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-primary text-lg">{policy.title}</h3>
                    <p className="text-sm text-text-muted mt-2">{policy.description}</p>
                  </div>
                  <time className="flex-shrink-0 text-xs text-accent font-medium bg-accent/10 px-3 py-1 rounded-full whitespace-nowrap">
                    {policy.date}
                  </time>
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
