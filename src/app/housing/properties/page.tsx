import type { Metadata } from "next";
import Image from "next/image";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Our Properties" };

const properties = [
  {
    name: "Alexander Oaks",
    address: "1124 Teri Road, Austin, TX 78745",
    image: "/images/properties/alexander-oaks.webp",
    description: "A 40-unit affordable housing community located in South Austin.",
  },
  {
    name: "Eastern Oaks",
    address: "1620 E. Yager Lane, Austin, TX 78753",
    image: "/images/properties/eastern-oaks.webp",
    description: "A public housing community in North Austin serving families and individuals.",
  },
  {
    name: "Summit Oaks",
    address: "8106 Brodie Lane, Austin, TX 78745",
    image: "/images/properties/summit-oaks.jpg",
    description: "A public housing community located in Southwest Austin.",
  },
  {
    name: "Carson Creek",
    address: "3701 Carson Creek, Austin, TX",
    image: "/images/properties/carson-creek.webp",
    description: "A new development providing quality affordable living options.",
  },
  {
    name: "Manor Town",
    address: "311 W. Parsons St., Manor, TX 78653",
    image: "/images/properties/manor-town.jpg",
    description: "A public housing community located in the City of Manor.",
  },
  {
    name: "Manor Town II",
    address: "Manor, TX 78653",
    image: "/images/properties/manor-town-ii.jpg",
    description: "An extension of the Manor Town community providing additional affordable housing.",
  },
];

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        title="Our Properties"
        subtitle="Affordable housing communities across Travis County"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {properties.map((prop) => (
              <div
                key={prop.name}
                className="card-hover group rounded-2xl border border-border-light overflow-hidden hover:border-accent/30"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={prop.image}
                    alt={prop.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-primary text-xl">{prop.name}</h3>
                  <p className="text-sm text-accent mt-1">{prop.address}</p>
                  <p className="text-sm text-text-muted mt-3">{prop.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">Maintenance Requests</h2>
          <p className="text-text-muted">
            Current residents can submit maintenance requests through the resident dashboard.
          </p>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
