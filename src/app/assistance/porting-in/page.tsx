import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Porting In" };

const steps = [
  { step: "1", title: "Notify your current PHA", desc: "Inform your current Public Housing Authority (PHA) that you wish to port your voucher to Travis County, TX." },
  { step: "2", title: "PHA sends paperwork", desc: "Your current PHA will send the portability paperwork to HATC, including your voucher documents and family information." },
  { step: "3", title: "HATC receives your file", desc: "HATC will receive and review your portability package from the sending PHA." },
  { step: "4", title: "Contact HATC", desc: "Contact Andrea Broadnax at HATC to confirm receipt of your paperwork and schedule your briefing." },
  { step: "5", title: "Attend briefing", desc: "Attend a portability briefing session where HATC staff will explain local rules, payment standards, and your responsibilities." },
  { step: "6", title: "Begin housing search", desc: "After your briefing, you can begin searching for housing in Travis County. The unit must meet HQS standards and the landlord must agree to participate." },
];

export default function PortingInPage() {
  return (
    <>
      <PageHero
        title="Porting In"
        subtitle="Transfer your Housing Choice Voucher to Travis County"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-text-body leading-relaxed mb-12">
            If you currently have a Housing Choice Voucher from another Public Housing Authority and would
            like to move to Travis County, Texas, you can &quot;port&quot; your voucher to HATC. The portability
            process allows you to use your rental assistance in our jurisdiction.
          </p>

          {/* Steps */}
          <h2 className="text-2xl font-bold text-primary mb-8">How to port your voucher</h2>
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

          {/* Contact */}
          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-4">Portability contact</h2>
            <div className="space-y-2">
              <p className="text-text-body font-medium">Andrea Broadnax</p>
              <p className="text-sm text-text-muted">Housing Authority of Travis County</p>
              <p className="text-sm text-text-muted">
                502 East Highland Mall Blvd, Suite 106-B, Austin, TX 78752
              </p>
              <p className="text-sm text-text-muted">
                Phone:{" "}
                <a href="tel:+15128548245" className="text-accent font-medium">(512) 854-8245</a>
              </p>
              <p className="text-sm text-text-muted">
                Email:{" "}
                <a href="mailto:help@hatctx.com" className="text-accent font-medium">help@hatctx.com</a>
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/assistance/faqs"
              className="text-accent font-medium hover:underline"
            >
              Frequently asked questions →
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
