import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Housing Opportunities" };

const properties = [
  { name: "Alexander Oaks", address: "1124 Teri Road, Austin, TX 78745", image: "/images/properties/alexander-oaks.webp", units: "40 units" },
  { name: "Eastern Oaks", address: "1620 E. Yager Lane, Austin, TX 78753", image: "/images/properties/eastern-oaks.webp", units: "Public housing" },
  { name: "Summit Oaks", address: "8106 Brodie Lane, Austin, TX 78745", image: "/images/properties/summit-oaks.jpg", units: "Public housing" },
  { name: "Carson Creek", address: "3701 Carson Creek, Austin, TX", image: "/images/properties/carson-creek.webp", units: "Development" },
  { name: "Manor Town", address: "311 W. Parsons St., Manor, TX 78653", image: "/images/properties/manor-town.jpg", units: "Public housing" },
  { name: "Manor Town II", address: "Manor, TX 78653", image: "/images/properties/manor-town-ii.jpg", units: "Public housing" },
];

export default function HousingPage() {
  return (
    <>
      <PageHero
        title="Housing Opportunities"
        subtitle="Explore our housing programs and affordable properties"
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <p className="text-lg text-text-body leading-relaxed">
            The Housing Authority of Travis County provides affordable housing to low-income families, the elderly,
            and persons with disabilities. We manage six properties across Travis County. Our properties include
            public housing units, affordable housing, and mixed-income developments.
          </p>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-16 bg-surface-alt relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"><div className="dot-pattern absolute inset-0 opacity-40" /></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-primary mb-8 text-center">How to apply</h2>
          </div>
          <div className="reveal grid md:grid-cols-3 gap-8 stagger-children">
            {[
              { step: "1", title: "Check availability", desc: "Review our waitlists and see what programs are currently accepting applications." },
              { step: "2", title: "Submit application", desc: "Complete and submit your application for the housing program that fits your needs." },
              { step: "3", title: "Get approved", desc: "Our team will review your application and contact you about next steps." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-primary text-lg">{item.title}</h3>
                <p className="text-sm text-text-muted mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/housing/how-to-apply"
              className="btn-glow inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium"
            >
              View full application steps
            </Link>
          </div>
        </div>
      </section>

      {/* Properties */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mb-4" />
            <h2 className="text-2xl font-bold text-primary mb-8">Our Properties</h2>
          </div>
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {properties.map((prop) => (
              <div
                key={prop.name}
                className="card-hover group rounded-2xl border border-border-light overflow-hidden hover:border-accent/30"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={prop.image}
                    alt={prop.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-primary text-lg">{prop.name}</h3>
                  <p className="text-sm text-text-muted mt-1">{prop.address}</p>
                  <span className="inline-block mt-2 text-xs bg-accent/10 text-accent px-3 py-1 rounded-full font-medium">
                    {prop.units}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/housing/properties"
              className="text-accent font-medium hover:underline"
            >
              View all properties →
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-surface-alt relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"><div className="grid-pattern absolute inset-0 opacity-50" /></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            <Link href="/housing/resident-services" className="card-hover p-6 rounded-2xl bg-white border border-border-light hover:border-accent/30 text-center">
              <Image src="/icons/house-chimney.svg" alt="" width={40} height={40} className="mx-auto mb-3" />
              <h3 className="font-semibold text-primary">Resident Services</h3>
            </Link>
            <Link href="/housing/fss" className="card-hover p-6 rounded-2xl bg-white border border-border-light hover:border-accent/30 text-center">
              <Image src="/icons/star.svg" alt="" width={40} height={40} className="mx-auto mb-3" />
              <h3 className="font-semibold text-primary">FSS Program</h3>
            </Link>
            <Link href="/housing/resident-advisory-board" className="card-hover p-6 rounded-2xl bg-white border border-border-light hover:border-accent/30 text-center">
              <Image src="/icons/people-roof.svg" alt="" width={40} height={40} className="mx-auto mb-3" />
              <h3 className="font-semibold text-primary">Resident Advisory Board</h3>
            </Link>
            <Link href="/waitlists" className="card-hover p-6 rounded-2xl bg-white border border-border-light hover:border-accent/30 text-center">
              <Image src="/icons/ticket.svg" alt="" width={40} height={40} className="mx-auto mb-3" />
              <h3 className="font-semibold text-primary">Waitlists</h3>
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
