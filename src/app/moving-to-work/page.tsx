import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Moving to Work" };

const objectives = [
  {
    title: "Reduce costs and achieve greater cost effectiveness",
    description: "HATC uses MTW flexibility to streamline operations, reduce administrative burden, and achieve greater cost effectiveness in federal expenditures.",
  },
  {
    title: "Promote self-sufficiency among assisted families",
    description: "Through innovative programs and policies, HATC promotes self-sufficiency and helps families achieve economic independence.",
  },
  {
    title: "Increase housing choices for low-income families",
    description: "MTW allows HATC to expand housing options through new development partnerships and innovative voucher strategies.",
  },
];

const documents = [
  "MTW Annual Plan FY2025",
  "MTW Annual Plan FY2024",
  "MTW Annual Report FY2024",
  "MTW Annual Report FY2023",
  "MTW Agreement",
  "MTW Supplement",
  "MTW Cohort 2 Operations Notice",
  "MTW Standard Agreement",
  "MTW Cohort 2 Plan Template",
  "MTW Local Asset Management Plan",
];

export default function MovingToWorkPage() {
  return (
    <>
      <PageHero
        title="Moving to Work"
        subtitle="An innovative demonstration program"
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-text-body leading-relaxed">
            The Moving to Work (MTW) demonstration program provides HATC with the flexibility
            to design and test innovative, locally-designed strategies that use federal dollars
            more efficiently, help residents find employment and become self-sufficient, and
            increase housing choices for low-income families.
          </p>
        </div>
      </section>

      {/* Three Objectives */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-8 text-center">MTW statutory objectives</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {objectives.map((obj, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-border-light hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold mb-4">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-primary text-lg mb-3">{obj.title}</h3>
                <p className="text-sm text-text-muted">{obj.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-8">MTW Documents</h2>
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
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
