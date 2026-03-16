import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Landlord Documents" };

const documents = [
  "Request for Tenancy Approval (RFTA)",
  "W-9 Form",
  "Direct Deposit Authorization",
  "Lead-Based Paint Disclosure",
  "Owner Certification",
  "HAP Contract",
  "HQS Inspection Checklist",
  "Rent Increase Request Form",
  "Owner Change of Address/Information",
  "Landlord Packet",
];

export default function LandlordDocumentsPage() {
  return (
    <>
      <PageHero
        title="Landlord Documents"
        subtitle="Forms and documents for property owners"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3">
            {documents.map((doc) => (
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

          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h3 className="font-semibold text-primary">Need help?</h3>
            <p className="text-sm text-text-muted mt-2">
              Contact our Landlord Liaison, Victoria Perez, at{" "}
              <a href="mailto:victoria.perez@hatctx.com" className="text-accent font-medium">
                victoria.perez@hatctx.com
              </a>{" "}
              or{" "}
              <a href="tel:+15128548245" className="text-accent font-medium">(512) 854-8245</a>.
            </p>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
