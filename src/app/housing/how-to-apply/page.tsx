import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "How to Apply" };

const steps = [
  {
    step: "1",
    title: "Find a program",
    description: "Check our waitlists and housing programs to find the right fit for you and your family. We offer public housing, affordable housing, and rental assistance programs.",
  },
  {
    step: "2",
    title: "Check your eligibility",
    description: "Review the eligibility requirements for the housing program you're interested in. Income limits, family size, and other criteria may apply.",
  },
  {
    step: "3",
    title: "Complete your application",
    description: "Fill out the application form for the program you're applying to. Make sure to provide all required documentation.",
  },
  {
    step: "4",
    title: "Submit your application",
    description: "Submit your completed application along with all required supporting documents. Applications can be submitted online or in person at our office.",
  },
  {
    step: "5",
    title: "Wait for review",
    description: "Our team will review your application and verify all information. This process may take some time depending on the program and waitlist status.",
  },
  {
    step: "6",
    title: "Get your results",
    description: "You will be notified of the decision regarding your application. If approved, we will guide you through the next steps to move in.",
  },
];

export default function HowToApplyPage() {
  return (
    <>
      <PageHero
        title="How to Apply"
        subtitle="Follow these steps to apply for housing"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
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
                <div className="pb-8">
                  <h3 className="font-semibold text-primary text-lg">{item.title}</h3>
                  <p className="text-text-muted mt-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            <Link
              href="/waitlists"
              className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Check waitlists
            </Link>
            <Link
              href="/housing/properties"
              className="px-6 py-3 border border-primary text-primary rounded-xl font-medium hover:bg-primary hover:text-white transition-colors"
            >
              View properties
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
