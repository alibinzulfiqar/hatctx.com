import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Events" };

const events = [
  {
    name: "Caribbean Fall Festival",
    description: "Join us for our annual Caribbean Fall Festival, a fun-filled community celebration.",
    link: "https://thehatcfoundation.org",
  },
  {
    name: "June Jubilee",
    description: "Save the date for the June Jubilee — a community gathering celebrating the summer season.",
    link: "https://thehatcfoundation.org",
  },
  {
    name: "March Madness",
    description: "Get ready for March Madness! A community event with music, food, and fun for all ages.",
    link: "https://thehatcfoundation.org",
  },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="Events"
        subtitle="Community events and celebrations"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {events.map((event) => (
              <div
                key={event.name}
                className="card-hover p-6 rounded-2xl border border-border-light hover:border-accent/30"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-primary text-lg">{event.name}</h3>
                <p className="text-sm text-text-muted mt-2">{event.description}</p>
                <a
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-accent font-medium mt-4 hover:underline"
                >
                  Learn more →
                </a>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-surface-alt border border-border-light text-center">
            <p className="text-text-muted">
              Events are hosted by the{" "}
              <a
                href="https://thehatcfoundation.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-medium hover:underline"
              >
                HATC Foundation
              </a>
              . Visit their website for more details and registration.
            </p>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
