import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "About Us" };

const coreValues = [
  { icon: "/icons/shield-halved.svg", title: "Integrity" },
  { icon: "/icons/medal.svg", title: "Excellence" },
  { icon: "/icons/leaf.svg", title: "Sustainability" },
  { icon: "/icons/lightbulb.svg", title: "Innovation" },
  { icon: "/icons/eye.svg", title: "Transparency" },
  { icon: "/icons/handshake.svg", title: "Respect" },
  { icon: "/icons/shield-heart.svg", title: "Empathy" },
];

const galleryImages = [
  "/images/about/alexander-oaks-unit.webp",
  "/images/about/summit-oaks-unit-2.webp",
  "/images/about/summit-oaks-unit.webp",
  "/images/about/park.webp",
  "/images/about/alexander-oaks-resident.webp",
  "/images/about/park-playground.webp",
  "/images/about/manor-town-side-view.webp",
  "/images/about/resident-council.webp",
  "/images/about/alexander-oaks-community.webp",
  "/images/about/gilbert-lane.webp",
  "/images/about/bridge.webp",
  "/images/about/summit-oaks-trees.webp",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Our mission is to create safe, affordable, and livable housing options that empower individuals and families to thrive, fostering strong, inclusive communities for generations to come."
      />

      {/* Photo Gallery */}
      <section className="py-4 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="reveal grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 stagger-children">
            {galleryImages.map((img, i) => (
              <div key={i} className="aspect-[4/3] relative rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow card-hover">
                <Image src={img} alt="" fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us / What We Do */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary">About us</h2>
          <div className="mt-8 max-w-4xl space-y-4 text-text-body leading-relaxed">
            <h3 className="text-xl font-semibold text-primary mt-8">What we do</h3>
            <p>
              Created in 1975 by Resolution of the Travis County Commissioner&apos;s Court, and governed
              under the guise of Chapter 392 of the Texas Local Government Code, the Housing Authority
              of Travis County (HATC) provides safe, decent, and sanitary housing for low-income
              families in Travis County.
            </p>
            <p>
              At the Housing Authority of Travis County (HATC), our primary goal is to provide safe,
              decent, and affordable housing for low-income families in our community. We achieve this
              by administering a range of programs and services designed to support families in their
              pursuit of stable housing and self-sufficiency.
            </p>
            <p>
              One of our key initiatives is the management and maintenance of HUD Project-Based Rental
              Assistance (PBRA) units, as well as affordable family and senior developments (non-PBRA).
              These units offer eligible families access to quality housing options that are within their
              financial means, thereby promoting stability and well-being. In addition to working closely
              with property owners and landlords, we ensure that each housing unit meets strict quality
              standards, providing residents with a comfortable and secure living environment.
            </p>
            <p>
              Another critical aspect of our mission is the issuance of Housing Choice Vouchers. This
              program offers qualifying families the flexibility to choose rental units in the private
              market while receiving financial assistance from HATC. By collaborating with property
              owners and addressing potential barriers to housing access, we help facilitate a smooth
              transition for voucher holders into their new homes.
            </p>
            <p>
              Beyond simply providing housing options, HATC is committed to empowering our clients
              through various supportive services. We work in partnership with other community
              organizations to offer job training, educational programs, and access to essential
              resources. By fostering self-sufficiency among our residents, we contribute to building
              stronger communities and enhancing the overall quality of life for those we serve.
            </p>
            <p>
              Together with our staff and resident leaders, we strive to create and preserve a model and
              sustainable system of affordable housing and resident empowerment services for those most
              in need. HATC is committed to making a positive difference in the lives of low-income
              families in Travis County, through various programs and initiatives.
            </p>
          </div>
          <div className="mt-8">
            <Link
              href="/resident-spotlight"
              className="inline-flex items-center gap-2 text-accent font-medium hover:text-accent-dark transition-colors"
            >
              Resident Spotlights →
            </Link>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-surface-alt relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"><div className="dot-pattern absolute inset-0 opacity-40" /></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-primary text-center">Our core values</h2>
          </div>
          <div className="reveal mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-6 stagger-children">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="card-hover flex flex-col items-center gap-3 p-5 rounded-2xl bg-white border border-border-light hover:border-accent/30"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Image src={value.icon} alt="" width={28} height={28} className="opacity-70" />
                </div>
                <span className="text-sm font-semibold text-text text-center">{value.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-primary text-center">Our impact</h2>
          </div>
          <div className="reveal mt-12 grid sm:grid-cols-3 gap-8 stagger-children">
            <div className="card-hover text-center p-8 rounded-2xl bg-surface-alt border border-border-light hover:border-accent/30">
              <Image src="/icons/people-roof.svg" alt="" width={48} height={48} className="mx-auto mb-4 opacity-70" />
              <p className="text-4xl font-bold text-primary">74</p>
              <p className="text-sm text-text-muted mt-2">Homeless families / individuals served</p>
            </div>
            <div className="card-hover text-center p-8 rounded-2xl bg-surface-alt border border-border-light hover:border-accent/30">
              <Image src="/icons/house-chimney.svg" alt="" width={48} height={48} className="mx-auto mb-4 opacity-70" />
              <p className="text-4xl font-bold text-primary">150+</p>
              <p className="text-sm text-text-muted mt-2">Units maintained</p>
            </div>
            <div className="card-hover text-center p-8 rounded-2xl bg-surface-alt border border-border-light hover:border-accent/30">
              <Image src="/icons/ticket.svg" alt="" width={48} height={48} className="mx-auto mb-4 opacity-70" />
              <p className="text-4xl font-bold text-primary">500+</p>
              <p className="text-sm text-text-muted mt-2">Vouchers issued</p>
            </div>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
