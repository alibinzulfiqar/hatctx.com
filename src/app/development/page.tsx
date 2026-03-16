import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Development Partnerships" };

export default function DevelopmentPage() {
  return (
    <>
      <PageHero
        title="Development Partnerships"
        subtitle="Building affordable housing through strategic partnerships"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid md:grid-cols-2 gap-8 stagger-children">
            {/* TCFC */}
            <div className="border-gradient card-hover p-8 rounded-2xl">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">TC</span>
              </div>
              <h2 className="text-xl font-bold text-primary mb-3">
                Travis County Facilities Corporation (TCFC)
              </h2>
              <p className="text-text-muted leading-relaxed">
                The Travis County Facilities Corporation (TCFC) is a public nonprofit corporation
                created to assist HATC in developing affordable housing. TCFC serves as the development
                arm for acquiring, constructing, and financing affordable housing projects.
              </p>
              <Link
                href="/development/tcfc"
                className="inline-flex items-center gap-1 mt-4 text-accent font-medium hover:underline"
              >
                Learn more about TCFC →
              </Link>
            </div>

            {/* TCDC */}
            <div className="border-gradient card-hover p-8 rounded-2xl">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-accent">TC</span>
              </div>
              <h2 className="text-xl font-bold text-primary mb-3">
                Travis County Development Corporation (TCDC)
              </h2>
              <p className="text-text-muted leading-relaxed">
                The Travis County Development Corporation (TCDC) is a public nonprofit housing
                development corporation organized under the Texas Local Government Code. TCDC
                supports the development of affordable housing in Travis County.
              </p>
              <Link
                href="/development/tcdc"
                className="inline-flex items-center gap-1 mt-4 text-accent font-medium hover:underline"
              >
                Learn more about TCDC →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
