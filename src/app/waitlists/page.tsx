import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Waitlists" };

export default function WaitlistsPage() {
  return (
    <>
      <PageHero
        title="Waitlists"
        subtitle="Check the status of our housing program waitlists"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* HATC Affordable Housing */}
            <div className="p-8 rounded-2xl border border-border-light hover:border-accent hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-primary mb-2">HATC Affordable Housing</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Waitlist for HATC public housing and affordable housing properties across Travis County.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-text-muted">Currently closed</span>
              </div>
            </div>

            {/* HCV */}
            <div className="p-8 rounded-2xl border border-border-light hover:border-accent hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-primary mb-2">Housing Choice Voucher</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Waitlist for the Housing Choice Voucher (Section 8) rental assistance program.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-text-muted">Currently closed</span>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light text-center">
            <h3 className="font-semibold text-primary mb-2">Want to be notified when waitlists open?</h3>
            <p className="text-sm text-text-muted">
              Contact us at{" "}
              <a href="tel:+15128548245" className="text-accent font-medium">(512) 854-8245</a>{" "}
              or check back regularly for updates.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              href="/housing/how-to-apply"
              className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              How to apply
            </Link>
            <Link
              href="/assistance/faqs"
              className="px-6 py-3 border border-primary text-primary rounded-xl font-medium hover:bg-primary hover:text-white transition-colors"
            >
              FAQs
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
