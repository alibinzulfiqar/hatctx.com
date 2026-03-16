import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Requests for Proposals" };

const expiredRfps = [
  { title: "Legal Services", date: "September 2024", description: "HATC sought proposals from qualified law firms to provide legal services." },
  { title: "Financial Audit Services", date: "August 2024", description: "HATC sought proposals for annual financial audit services." },
  { title: "Fee Accounting Services", date: "July 2024", description: "HATC sought proposals from qualified accounting firms for fee accounting services." },
  { title: "Property Management Services", date: "June 2024", description: "HATC sought proposals from qualified property management companies." },
  { title: "Insurance Broker Services", date: "May 2024", description: "HATC sought proposals for property and liability insurance brokerage services." },
  { title: "IT Services", date: "April 2024", description: "HATC sought proposals for information technology management and support services." },
  { title: "Construction Management", date: "March 2024", description: "HATC sought proposals for construction management services for development projects." },
];

export default function RequestsForProposalsPage() {
  return (
    <>
      <PageHero
        title="Requests for Proposals"
        subtitle="Current and past procurement opportunities"
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Open RFPs */}
          <h2 className="text-2xl font-bold text-primary mb-6">Open RFPs</h2>
          <div className="p-6 rounded-2xl bg-surface-alt border border-border-light text-center">
            <p className="text-text-muted">
              There are currently no open Requests for Proposals. Check back later for new opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Expired RFPs */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-6">Expired RFPs</h2>
          <div className="space-y-4">
            {expiredRfps.map((rfp) => (
              <div
                key={rfp.title}
                className="p-5 rounded-2xl bg-white border border-border-light"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-primary">{rfp.title}</h3>
                    <p className="text-sm text-text-muted mt-1">{rfp.description}</p>
                  </div>
                  <span className="flex-shrink-0 text-xs text-text-light bg-surface-alt px-3 py-1 rounded-full">
                    {rfp.date}
                  </span>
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
