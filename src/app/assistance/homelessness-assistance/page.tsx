import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Homelessness Assistance" };

const steps = [
  { step: "1", title: "Contact coordinated entry", desc: "Individuals and families experiencing homelessness should contact ECHO (Ending Community Homelessness Coalition) or call 2-1-1 for assessment." },
  { step: "2", title: "Complete assessment", desc: "A trained assessor will complete a vulnerability assessment to determine level of need and prioritization." },
  { step: "3", title: "Referral", desc: "Based on the assessment, eligible individuals are referred to available housing programs, including HATC's CoC program." },
  { step: "4", title: "Eligibility determination", desc: "HATC staff will verify eligibility, including homeless status documentation and income verification." },
  { step: "5", title: "Housing search", desc: "Once issued a voucher, participants work with case managers to locate suitable housing." },
];

const categories = [
  "Literally homeless — living in a place not meant for human habitation, emergency shelter, or transitional housing",
  "Imminent risk of homelessness — will lose primary nighttime residence within 14 days",
  "Homeless under other federal statutes — unaccompanied youth or families with children and youth",
  "Fleeing or attempting to flee domestic violence",
];

export default function HomelessnessAssistancePage() {
  return (
    <>
      <PageHero
        title="Homelessness Assistance"
        subtitle="Continuum of Care program for individuals and families experiencing homelessness"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-text-body leading-relaxed">
            The Continuum of Care (CoC) program is designed to promote community-wide commitment
            to the goal of ending homelessness. The program provides funding to quickly rehouse
            homeless individuals and families while minimizing the trauma and dislocation caused to them.
          </p>

          {/* Support Services */}
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            <a href="https://integralcare.org/" target="_blank" rel="noopener noreferrer" className="block p-6 rounded-2xl bg-surface-alt border border-border-light hover:border-accent hover:shadow-lg transition-all">
              <h3 className="font-semibold text-primary text-lg">Integral Care</h3>
              <p className="text-sm text-text-muted mt-2">
                Provides mental health and substance use services, including housing support, for individuals
                experiencing homelessness in the Austin/Travis County area.
              </p>
              <span className="text-accent text-sm font-medium mt-3 inline-block">Visit website →</span>
            </a>
            <a href="https://www.austinecho.org/" target="_blank" rel="noopener noreferrer" className="block p-6 rounded-2xl bg-surface-alt border border-border-light hover:border-accent hover:shadow-lg transition-all">
              <h3 className="font-semibold text-primary text-lg">ECHO</h3>
              <p className="text-sm text-text-muted mt-2">
                The Ending Community Homelessness Coalition leads the community-wide effort to end homelessness
                in Austin and Travis County through coordinated entry and data-driven strategies.
              </p>
              <span className="text-accent text-sm font-medium mt-3 inline-block">Visit website →</span>
            </a>
          </div>

          {/* Steps */}
          <h2 className="text-2xl font-bold text-primary mt-16 mb-8">Application process</h2>
          <div className="space-y-6">
            {steps.map((item, i) => (
              <div key={item.step} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-lg font-bold">
                    {item.step}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 h-full bg-border-light mx-auto mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <h3 className="font-semibold text-primary text-lg">{item.title}</h3>
                  <p className="text-text-muted mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Categories */}
          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-4">HUD categories of homelessness</h2>
            <ul className="space-y-3">
              {categories.map((cat, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                    {i + 1}
                  </span>
                  <span className="text-sm text-text-body">{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/staff"
              className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Contact us for assistance
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
