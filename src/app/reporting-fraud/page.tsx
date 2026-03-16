import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Reporting Fraud" };

export default function ReportingFraudPage() {
  return (
    <>
      <PageHero
        title="Reporting Fraud"
        subtitle="Help us maintain program integrity"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-text-body leading-relaxed">
            HATC is committed to ensuring that housing assistance resources are used properly and
            reach those who need them most. If you suspect fraud, waste, or abuse in any of our
            programs, we encourage you to report it.
          </p>

          <div className="mt-8 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-4">What to report</h2>
            <ul className="space-y-2 text-sm text-text-body">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                Unreported income or household members
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                Unauthorized residents living in the unit
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                False information on applications
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                Landlord violations or unsafe conditions
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                Misuse of housing assistance funds
              </li>
            </ul>
          </div>

          <div className="mt-8 p-8 rounded-2xl border-2 border-accent/20 bg-accent/5 text-center">
            <h2 className="text-xl font-bold text-primary mb-3">Submit a fraud report</h2>
            <p className="text-sm text-text-muted mb-4">
              You may submit a report anonymously. All reports are confidential and will be investigated.
            </p>
            <p className="text-sm text-text-muted">
              Contact us at{" "}
              <a href="tel:+15128548245" className="text-accent font-medium">(512) 854-8245</a>{" "}
              or email{" "}
              <a href="mailto:help@hatctx.com" className="text-accent font-medium">help@hatctx.com</a>
            </p>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
