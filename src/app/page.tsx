"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.05 },
  transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const },
};

const residentServices = [
  { icon: "/icons/money-check-dollar.svg", label: "Pay your rent", href: "/housing/resident-services/pay" },
  { icon: "/icons/screwdriver-wrench.svg", label: "Maintenance request", href: "/housing/resident-services" },
  { icon: "/icons/star.svg", label: "Resident Spotlight", href: "/resident-spotlight" },
  { icon: "/icons/megaphone.svg", label: "Events", href: "/events" },
  { icon: "/icons/handshake.svg", label: "FSS Program", href: "/housing/fss" },
  { icon: "/icons/leadership.svg", label: "Resident Advisory Board", href: "/housing/resident-advisory-board" },
];

const properties = [
  { name: "Alexander Oaks", address: "6119 Valiant Cir, Austin, TX 78749", image: "/images/properties/alexander-oaks.webp", href: "/housing/properties" },
  { name: "Eastern Oaks", address: "4922 Nuckols Crossing Rd, Austin, TX 78744", image: "/images/properties/eastern-oaks.webp", href: "/housing/properties" },
  { name: "Summit Oaks", address: "11607 Sierra Nevada Ln, Austin, TX 78759", image: "/images/properties/summit-oaks.jpg", href: "/housing/properties" },
  { name: "Carson Creek", address: "Cool Shadow, Del Valle, Texas 78617", image: "/images/properties/carson-creek.webp", href: "/housing/properties" },
  { name: "Manor Town", address: "200 W Carrie Manor St, Manor, TX 78653", image: "/images/properties/manor-town.jpg", href: "/housing/properties" },
  { name: "Manor Town II", address: "212 S. Bastrop St, Manor, TX 78653", image: "/images/properties/manor-town-ii.jpg", href: "/housing/properties" },
];

const newsItems = [
  { title: "Celebrating Women's Legacy in Affordable Housing", image: "/news/womens-history-month.png", href: "/news" },
  { title: "March marks the observance of National Social Work Month", image: "/news/national-social-work-month.svg", href: "/news" },
  { title: "Reverend Jesse Jackson - A Legacy of Civil Rights and Fair Housing", image: "/news/jesse-jackson.svg", href: "/news" },
  { title: "Join the Housing Authority of Travis County's Board of Commissioners", image: "/news/board-members-sm.png", href: "/news" },
];

const spotlights = [
  { name: "Ramon Suniga", month: "March 2026", image: "/spotlights/ramon-suniga.jpg" },
  { name: "Tamiko Richardson", month: "February 2026", image: "/spotlights/tamiko-richardson.png" },
  { name: "2025 Year in Review", month: "January 2026", image: "/spotlights/2025-year-in-review.png" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-24 lg:pt-28 min-h-[90vh] flex items-center bg-gradient-to-br from-surface-alt via-white to-surface-muted overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 right-[10%] w-72 h-72 rounded-full border border-accent/[0.06] animate-float-slow" />
          <div className="absolute bottom-32 left-[5%] w-40 h-40 rounded-full border border-primary/[0.05] animate-float-delayed" />
          <div className="absolute top-1/4 left-[15%] w-3 h-3 bg-accent/20 rounded-full animate-float" />
          <div className="absolute bottom-1/4 right-[15%] w-2 h-2 bg-accent-light/30 rounded-full animate-float-delayed" />
          <div className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full bg-accent/[0.04] blur-[100px]" />
          <div className="absolute -bottom-40 -left-20 w-[400px] h-[400px] rounded-full bg-primary/[0.03] blur-[80px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "3rem" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="h-[3px] bg-gradient-to-r from-accent to-accent-light rounded-full mb-6"
            />
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-accent bg-accent/10 rounded-full mb-6 border border-accent/20">
              Housing Authority of Travis County
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight">
              <span className="text-primary">Safe, affordable</span>
              <br />
              <span className="gradient-text">housing for all</span>
            </h1>
            <p className="mt-6 text-lg text-text-muted leading-relaxed max-w-xl">
              Our mission is to create safe, affordable, and livable housing options that empower
              individuals and families to thrive, fostering strong, inclusive communities for
              generations to come.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/housing"
                className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-medium rounded-xl shadow-lg shadow-primary/20"
              >
                Housing programs <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/assistance"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary font-medium rounded-xl border border-border hover:border-accent hover:text-accent transition-all hover:shadow-lg hover:shadow-accent/10"
              >
                Rental assistance
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 glow-accent">
              <Image
                src="/images/hero-family.jpg"
                alt="Family at Housing Authority of Travis County"
                width={640}
                height={480}
                className="w-full h-auto object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5, type: "spring" }}
              className="absolute -bottom-6 -left-4 glass rounded-xl px-5 py-3 shadow-lg animate-float-delayed"
            >
              <p className="text-2xl font-bold text-primary">
                <AnimatedCounter value={150} suffix="+" />
              </p>
              <p className="text-xs text-text-muted">Units maintained</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
              className="absolute -top-4 -right-4 glass rounded-xl px-5 py-3 shadow-lg animate-float"
            >
              <p className="text-2xl font-bold text-accent-dark">
                <AnimatedCounter value={500} suffix="+" />
              </p>
              <p className="text-xs text-text-muted">Vouchers issued</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-[8%] w-48 h-48 rounded-full border border-accent/[0.04] animate-float-slow" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center max-w-3xl mx-auto">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto mb-4" />
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">What we do</h2>
            <p className="mt-6 text-text-muted leading-relaxed">
              Created in 1975 by Resolution of the Travis County Commissioner&apos;s Court, the Housing
              Authority of Travis County (HATC) provides safe, decent, and sanitary housing for
              low-income families in Travis County.
            </p>
            <p className="mt-4 text-text-muted leading-relaxed">
              At HATC, our primary goal is to provide safe, decent, and affordable housing for
              low-income families in our community. We achieve this by administering a range of
              programs and services designed to support families in their pursuit of stable housing
              and self-sufficiency.
            </p>
          </motion.div>
          <motion.div {...fadeUp} className="mt-12 grid sm:grid-cols-3 gap-8">
            {[
              { icon: "/icons/people-roof.svg", value: 74, suffix: "", label: "Homeless families / individuals served" },
              { icon: "/icons/house-chimney.svg", value: 150, suffix: "+", label: "Units maintained" },
              { icon: "/icons/ticket.svg", value: 500, suffix: "+", label: "Vouchers issued" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="card-hover text-center p-8 rounded-2xl bg-surface-alt border border-border-light hover:border-accent/30"
              >
                <Image src={stat.icon} alt="" width={48} height={48} className="mx-auto mb-4 opacity-70" />
                <p className="text-4xl font-bold text-primary">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-text-muted mt-2">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Resident Services */}
      <section className="py-16 lg:py-24 bg-surface-alt relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="dot-pattern absolute inset-0 opacity-50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto mb-4" />
            <h2 className="text-3xl lg:text-4xl font-bold text-primary text-center">
              Resident services
            </h2>
            <p className="mt-4 text-text-muted text-center max-w-2xl mx-auto">
              Whether you need to make a maintenance request, pay your rent, or access other
              important services, we&apos;ve got you covered.
            </p>
          </motion.div>
          <motion.div {...fadeUp} className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {residentServices.map((service) => (
              <Link
                key={service.label}
                href={service.href}
                className="card-hover flex flex-col items-center gap-3 p-5 rounded-2xl bg-white border border-border-light hover:border-accent/40 group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center group-hover:from-accent/20 group-hover:to-accent/10 transition-colors">
                  <Image src={service.icon} alt="" width={24} height={24} className="opacity-70" />
                </div>
                <span className="text-sm font-medium text-text text-center group-hover:text-accent transition-colors">{service.label}</span>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Housing Opportunities */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <div>
              <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mb-4" />
              <h2 className="text-3xl lg:text-4xl font-bold text-primary">Housing opportunities</h2>
              <p className="mt-2 text-text-muted">
                We maintain multiple affordable housing developments throughout Travis County.
              </p>
            </div>
            <Link
              href="/housing/properties"
              className="btn-glow inline-flex items-center gap-2 px-5 py-2.5 text-accent font-medium rounded-xl border border-accent/30 hover:bg-accent hover:text-white transition-all"
            >
              View all properties <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div {...fadeUp} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <Link
                key={property.name}
                href={property.href}
                className="card-hover group rounded-2xl overflow-hidden border border-border-light hover:border-accent/30"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-primary group-hover:text-accent transition-colors">{property.name}</h3>
                  <p className="text-sm text-text-muted mt-1">{property.address}</p>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Rental Assistance */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary-light to-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-10 right-[10%] w-48 h-48 rounded-full border border-white/[0.04] animate-float-slow" />
          <div className="absolute bottom-10 left-[5%] w-32 h-32 rounded-full border border-accent-light/[0.06] animate-float" />
          <div className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full bg-accent/[0.06] blur-[80px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="h-[3px] w-12 bg-gradient-to-r from-accent-light to-accent rounded-full mb-4" />
              <h2 className="text-3xl lg:text-4xl font-bold">Rental assistance</h2>
              <p className="mt-4 text-white/80 leading-relaxed">
                From rental assistance via Housing Choice Vouchers to homelessness assistance through
                our Continuum of Care program, we provide assistance to help you secure housing in an
                easy and affordable way.
              </p>
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                <Link
                  href="/assistance/housing-choice-vouchers"
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Image src="/icons/key.svg" alt="" width={24} height={24} className="brightness-0 invert opacity-70" />
                  <div>
                    <p className="font-medium text-sm">Housing Choice Vouchers</p>
                    <p className="text-xs text-white/60 mt-0.5">Rental payment assistance</p>
                  </div>
                </Link>
                <Link
                  href="/assistance/homelessness-assistance"
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Image src="/icons/umbrella.svg" alt="" width={24} height={24} className="brightness-0 invert opacity-70" />
                  <div>
                    <p className="font-medium text-sm">Homelessness assistance</p>
                    <p className="text-xs text-white/60 mt-0.5">Continuum of Care program</p>
                  </div>
                </Link>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <div className="space-y-4">
                {[
                  { step: "Step 1", label: "Find a property" },
                  { step: "Step 2", label: "Get on the waitlist" },
                  { step: "Step 3", label: "Move in" },
                ].map((item, i) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/[0.06] hover:bg-white/15 transition-all"
                  >
                    <p className="text-sm text-accent-light font-medium">{item.step}</p>
                    <p className="font-semibold mt-1">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Development Partnerships */}
      <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-20 right-[5%] w-56 h-56 rounded-full border border-accent/[0.03] animate-float-slow" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center max-w-3xl mx-auto">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto mb-4" />
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">Development partnerships</h2>
            <p className="mt-4 text-text-muted leading-relaxed">
              The Housing Authority of Travis County is committed to transforming the community by
              increasing the supply of affordable housing through partnerships with its subsidiaries
              and other organizations.
            </p>
          </motion.div>
          <motion.div {...fadeUp} className="mt-12 grid sm:grid-cols-2 gap-8">
            <Link
              href="/development/tcfc"
              className="border-gradient card-hover p-8 rounded-2xl group"
            >
              <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                Travis County Facilities Corporation →
              </h3>
              <p className="mt-3 text-text-muted text-sm leading-relaxed">
                TCFC is dedicated to providing affordable public facilities to the community. Through
                its partnership with developers, TCFC executes Public Facility Corporation (PFC) deals
                that set aside at least 50% of units for low-income residents.
              </p>
            </Link>
            <Link
              href="/development/tcdc"
              className="border-gradient card-hover p-8 rounded-2xl group"
            >
              <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                Travis County Development Corporation →
              </h3>
              <p className="mt-3 text-text-muted text-sm leading-relaxed">
                TCDC is a non-profit organization that strives to improve the living conditions of
                low-income families by providing affordable and decent housing options.
              </p>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Latest Updates */}
      <section className="py-16 lg:py-24 bg-surface-alt relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="grid-pattern absolute inset-0 opacity-50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <div>
              <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mb-4" />
              <h2 className="text-3xl lg:text-4xl font-bold text-primary">Latest updates</h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-accent font-medium hover:text-accent-dark transition-colors"
            >
              View all news <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div {...fadeUp} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="card-hover group rounded-2xl overflow-hidden bg-white border border-border-light hover:border-accent/30"
              >
                <div className="aspect-[16/10] relative overflow-hidden bg-surface-muted">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-text line-clamp-2 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Podcast Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 text-xs font-semibold text-accent bg-accent/10 rounded-full mb-4 border border-accent/20">
                Podcast
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary">
                The HATC podcast
              </h2>
              <p className="mt-4 text-text-muted leading-relaxed">
                Tune in to the Housing Authority of Travis County podcast for discussions on affordable
                housing, community development, and the people who make it all happen.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl glow-accent card-hover">
              <Image
                src="/images/podcast-cover.png"
                alt="HATC Podcast"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Resident Spotlight */}
      <section className="py-16 lg:py-24 bg-surface-alt relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="dot-pattern absolute inset-0 opacity-40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
              <div>
                <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mb-4" />
                <h2 className="text-3xl lg:text-4xl font-bold text-primary">Resident Spotlight</h2>
                <p className="mt-2 text-text-muted">
                  It is the people who truly make a house a home.
                </p>
              </div>
              <Link
                href="/resident-spotlight"
                className="inline-flex items-center gap-2 text-accent font-medium hover:text-accent-dark transition-colors"
              >
                View all spotlights <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="grid sm:grid-cols-3 gap-6">
            {spotlights.map((spotlight) => (
              <Link
                key={spotlight.name}
                href="/resident-spotlight"
                className="card-hover group rounded-2xl overflow-hidden bg-white border border-border-light hover:border-accent/30"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={spotlight.image}
                    alt={spotlight.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-4">
                  <p className="text-xs text-accent font-medium">{spotlight.month}</p>
                  <h3 className="font-semibold text-primary mt-1 group-hover:text-accent transition-colors">{spotlight.name}</h3>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-[10%] w-40 h-40 rounded-full border border-accent/[0.03] animate-float-slow" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto mb-4" />
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">Upcoming events</h2>
            <p className="mt-4 text-text-muted max-w-2xl mx-auto">
              Explore our calendar of upcoming community activities designed to empower and enrich our
              communities in Travis County.
            </p>
            <div className="mt-8">
              <Link
                href="/events"
                className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-medium rounded-xl"
              >
                View all events <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Equal Housing Banner */}
      <section className="bg-surface-alt border-t border-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-text-muted text-center">
            We are an Equal Housing Opportunity Provider. We provide housing without discrimination on
            the basis of race, color, religion, sex, physical or mental handicap, familial status,
            national origin, or other protected class.
          </p>
        </div>
      </section>
    </>
  );
}
