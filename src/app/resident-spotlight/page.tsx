import type { Metadata } from "next";
import Image from "next/image";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Resident Spotlight" };

const spotlights = [
  {
    name: "Ramon Suniga",
    image: "/spotlights/ramon-suniga.jpg",
    excerpt: "Ramon Suniga is a proud resident who has made significant strides in his personal and professional life while living in HATC housing.",
  },
  {
    name: "Tamiko Richardson",
    image: "/spotlights/tamiko-richardson.png",
    excerpt: "Tamiko Richardson has been an active community member, contributing to neighborhood improvements and mentoring fellow residents.",
  },
  {
    name: "Harvey Sneed",
    image: "/spotlights/harvey-sneed.webp",
    excerpt: "Harvey Sneed exemplifies the spirit of resilience and community involvement that defines our HATC family.",
  },
  {
    name: "David Martinez",
    image: "/spotlights/david-martinez.webp",
    excerpt: "David Martinez has utilized HATC resources to advance his career goals and build a stable foundation for his family.",
  },
  {
    name: "Terry Turner",
    image: "/spotlights/terry-turner.webp",
    excerpt: "Terry Turner shares his journey of growth and achievement as a valued member of the HATC community.",
  },
  {
    name: "2025 Year in Review",
    image: "/spotlights/2025-year-in-review.png",
    excerpt: "Celebrating the accomplishments and milestones of our residents throughout the year.",
  },
];

export default function ResidentSpotlightPage() {
  return (
    <>
      <PageHero
        title="Resident Spotlight"
        subtitle="Monthly stories from our community"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {spotlights.map((spot) => (
              <article
                key={spot.name}
                className="card-hover group rounded-2xl border border-border-light overflow-hidden hover:border-accent/30"
              >
                <div className="relative h-64 bg-surface-alt overflow-hidden">
                  <Image
                    src={spot.image}
                    alt={spot.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-primary text-lg group-hover:text-accent transition-colors">
                    {spot.name}
                  </h3>
                  <p className="text-sm text-text-muted mt-2 line-clamp-3">{spot.excerpt}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Carson Creek */}
          <div className="mt-16 p-8 rounded-2xl bg-surface-alt border border-border-light text-center">
            <h2 className="text-xl font-bold text-primary mb-3">Carson Creek move-ins</h2>
            <p className="text-text-muted">
              Welcome to our newest residents at Carson Creek! We are excited to have you join our community.
            </p>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
