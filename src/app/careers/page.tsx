import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Careers" };

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Careers"
        subtitle="Take a look at our open positions"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none">
            <p className="text-lg text-text-body leading-relaxed">
              Our employees matter. When you work for HATC, you help serve hundreds of
              families who live in or around our six properties. Whether on-site or in
              the office, our team members are integral to our business and directly
              contribute to HATC&apos;s mission.
            </p>
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-surface-alt border border-border-light text-center">
            <h2 className="text-xl font-bold text-primary mb-3">Open positions</h2>
            <p className="text-text-muted">
              There are currently no open positions. Check back later for updates.
            </p>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Learn more about HATC
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
