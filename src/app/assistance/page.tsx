import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Rental Assistance" };

export default function AssistancePage() {
  return (
    <>
      <PageHero
        title="Rental Assistance"
        subtitle="Housing Choice Voucher and Continuum of Care programs"
      />

      {/* HCV Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider mb-4">
                <Image src="/icons/key.svg" alt="" width={20} height={20} />
                Housing Choice Vouchers
              </div>
              <h2 className="text-2xl font-bold text-primary mb-4">Housing Choice Voucher Program</h2>
              <p className="text-text-body leading-relaxed">
                The Housing Choice Voucher (HCV) program is a federal program that assists very low-income
                families, the elderly, and persons with disabilities to afford decent, safe, and sanitary
                housing in the private market. Participants choose their own housing, including single-family
                homes, townhouses, and apartments, as long as it meets program requirements.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/assistance/housing-choice-vouchers"
                  className="btn-glow px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium"
                >
                  Learn more about HCV
                </Link>
                <Link
                  href="/assistance/faqs"
                  className="px-5 py-2.5 border border-primary text-primary rounded-xl text-sm font-medium hover:bg-primary hover:text-white transition-colors"
                >
                  FAQs
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { step: "1", label: "Apply" },
                { step: "2", label: "Get approved" },
                { step: "3", label: "Find a home" },
              ].map((s) => (
                <div key={s.step} className="text-center p-4 rounded-2xl bg-surface-alt border border-border-light">
                  <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold mx-auto mb-2">
                    {s.step}
                  </div>
                  <p className="text-sm font-medium text-primary">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CoC Section */}
      <section className="py-16 bg-surface-alt relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"><div className="dot-pattern absolute inset-0 opacity-40" /></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-border-light">
                <h3 className="font-semibold text-primary text-sm">Integral Care</h3>
                <p className="text-xs text-text-muted mt-1">Support services for individuals experiencing homelessness.</p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-border-light">
                <h3 className="font-semibold text-primary text-sm">ECHO</h3>
                <p className="text-xs text-text-muted mt-1">Ending Community Homelessness Coalition.</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider mb-4">
                <Image src="/icons/umbrella.svg" alt="" width={20} height={20} />
                Continuum of Care
              </div>
              <h2 className="text-2xl font-bold text-primary mb-4">Homelessness Assistance</h2>
              <p className="text-text-body leading-relaxed">
                The Continuum of Care (CoC) program is designed to promote community-wide commitment to the
                goal of ending homelessness. The program provides funding to quickly rehouse homeless individuals
                and families while minimizing the trauma and dislocation caused to them.
              </p>
              <div className="mt-6">
                <Link
                  href="/assistance/homelessness-assistance"
                  className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Learn more about CoC
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            <Link href="/assistance/porting-in" className="card-hover p-5 rounded-2xl border border-border-light hover:border-accent/30">
              <h3 className="font-semibold text-primary">Porting in</h3>
              <p className="text-xs text-text-muted mt-1">Transfer your voucher to Travis County.</p>
            </Link>
            <Link href="/assistance/landlords" className="card-hover p-5 rounded-2xl border border-border-light hover:border-accent/30">
              <h3 className="font-semibold text-primary">Landlord info</h3>
              <p className="text-xs text-text-muted mt-1">Information for property owners and landlords.</p>
            </Link>
            <Link href="/assistance/faqs" className="card-hover p-5 rounded-2xl border border-border-light hover:border-accent/30">
              <h3 className="font-semibold text-primary">FAQs</h3>
              <p className="text-xs text-text-muted mt-1">Frequently asked questions about assistance.</p>
            </Link>
            <Link href="/waitlists" className="card-hover p-5 rounded-2xl border border-border-light hover:border-accent/30">
              <h3 className="font-semibold text-primary">Waitlists</h3>
              <p className="text-xs text-text-muted mt-1">Check current waitlist status.</p>
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
