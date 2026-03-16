import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Family Self-Sufficiency Program" };

const benefits = [
  "Build savings through an escrow account",
  "Receive supportive services and resources",
  "Access job training and educational opportunities",
  "Gain financial literacy and homeownership counseling",
  "Achieve economic independence",
];

export default function FSSPage() {
  return (
    <>
      <PageHero
        title="Family Self-Sufficiency Program"
        subtitle="A 5-year program to help households achieve economic independence"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none">
            <p className="text-lg text-text-body leading-relaxed">
              The Family Self-Sufficiency (FSS) program is a voluntary 5-year program for
              current Housing Choice Voucher (HCV) and public housing residents. The program
              helps participants achieve economic self-sufficiency through job training, education,
              financial counseling, and other supportive services.
            </p>
          </div>

          {/* How it works */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-6">How it works</h2>
            <div className="p-6 rounded-2xl bg-surface-alt border border-border-light">
              <p className="text-text-body">
                When an FSS participant&apos;s earned income increases, the additional rent the
                family pays as a result of the increased income is deposited into an
                interest-bearing escrow account. At the successful completion of the program,
                the family receives the full amount of the escrow savings, which can be used
                for any purpose — including purchasing a home, paying off debt, or investing.
              </p>
            </div>
          </div>

          {/* Eligibility */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-6">Eligibility</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span className="text-text-body">Must be a current HCV or public housing participant with HATC</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span className="text-text-body">Must be willing to seek and maintain employment</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span className="text-text-body">Must be willing to set goals and work toward economic self-sufficiency</span>
              </li>
            </ul>
          </div>

          {/* Benefits */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-6">Benefits</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 p-4 rounded-xl bg-surface-alt border border-border-light"
                >
                  <svg className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-text-body">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-text-muted mb-4">Interested in enrolling in the FSS program?</p>
            <Link
              href="/staff"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Contact us to sign up
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
