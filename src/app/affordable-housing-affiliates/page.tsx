import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Affordable Housing Affiliates" };

const affiliates = [
  {
    name: "National Association of Housing and Redevelopment Officials (NAHRO)",
    description: "NAHRO is a national membership organization for housing and community development agencies and professionals. NAHRO advocates for adequate federal funding for affordable housing programs.",
    links: [
      { label: "NAHRO Website", href: "https://www.nahro.org" },
      { label: "NAHRO Advocacy", href: "https://www.nahro.org/advocacy" },
    ],
  },
  {
    name: "Public Housing Authorities Directors Association (PHADA)",
    description: "PHADA is a nonprofit association of executive directors of public housing authorities. PHADA provides advocacy, education, and professional development for its members.",
    links: [
      { label: "PHADA Website", href: "https://www.phada.org" },
      { label: "PHADA Advocacy", href: "https://www.phada.org/Advocacy" },
    ],
  },
  {
    name: "Texas Housing Association (THA)",
    description: "THA is a statewide membership organization that represents public housing authorities and other affordable housing providers in Texas. THA provides education, advocacy, and networking opportunities.",
    links: [
      { label: "THA Website", href: "https://www.txhousing.org" },
      { label: "THA Events", href: "https://www.txhousing.org/events" },
    ],
  },
];

export default function AffordableHousingAffiliatesPage() {
  return (
    <>
      <PageHero
        title="Affordable Housing Affiliates"
        subtitle="Our partner organizations"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {affiliates.map((aff) => (
              <div
                key={aff.name}
                className="p-6 rounded-2xl border border-border-light hover:border-accent hover:shadow-lg transition-all"
              >
                <h3 className="font-semibold text-primary text-lg">{aff.name}</h3>
                <p className="text-sm text-text-muted mt-2 leading-relaxed">{aff.description}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {aff.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent font-medium hover:underline"
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
