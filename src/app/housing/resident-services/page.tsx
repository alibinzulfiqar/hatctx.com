import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Resident Services" };

const services = [
  { title: "Pay your rent", href: "/housing/resident-services/pay", icon: "/icons/money-check-dollar.svg" },
  { title: "Maintenance requests", href: "#", icon: "/icons/screwdriver-wrench.svg" },
  { title: "HATC Foundation", href: "https://thehatcfoundation.org", icon: "/icons/handshake.svg", external: true },
];

export default function ResidentServicesPage() {
  return (
    <>
      <PageHero
        title="Resident Services"
        subtitle="Resources and services for current residents"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc) => {
              const Comp = svc.external ? "a" : Link;
              const extra = svc.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {};
              return (
                <Comp
                  key={svc.title}
                  href={svc.href}
                  {...(extra as Record<string, string>)}
                  className="p-8 rounded-2xl border border-border-light hover:border-accent hover:shadow-lg transition-all text-center group"
                >
                  <Image
                    src={svc.icon}
                    alt=""
                    width={48}
                    height={48}
                    className="mx-auto mb-4 opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                  <h3 className="font-semibold text-primary text-lg group-hover:text-accent transition-colors">
                    {svc.title}
                  </h3>
                </Comp>
              );
            })}
          </div>

          {/* Additional Links */}
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/housing/fss" className="p-5 rounded-2xl bg-surface-alt border border-border-light hover:border-accent transition-all">
              <h3 className="font-semibold text-primary">FSS Program</h3>
              <p className="text-sm text-text-muted mt-1">Family Self-Sufficiency program for households.</p>
            </Link>
            <Link href="/housing/resident-advisory-board" className="p-5 rounded-2xl bg-surface-alt border border-border-light hover:border-accent transition-all">
              <h3 className="font-semibold text-primary">Resident Advisory Board</h3>
              <p className="text-sm text-text-muted mt-1">Advocate, collaborate, and communicate.</p>
            </Link>
            <Link href="/resident-spotlight" className="p-5 rounded-2xl bg-surface-alt border border-border-light hover:border-accent transition-all">
              <h3 className="font-semibold text-primary">Resident Spotlight</h3>
              <p className="text-sm text-text-muted mt-1">Monthly stories from our community.</p>
            </Link>
            <Link href="/events" className="p-5 rounded-2xl bg-surface-alt border border-border-light hover:border-accent transition-all">
              <h3 className="font-semibold text-primary">Events</h3>
              <p className="text-sm text-text-muted mt-1">Community celebrations and gatherings.</p>
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
