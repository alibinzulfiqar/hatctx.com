import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Our Staff" };

const leadership = [
  { name: "Patrick B. Howard", title: "Executive Director", email: "patrick.howard@traviscountytx.gov" },
  { name: "Cora Thomas", title: "Deputy Director", email: "cora.thomas@traviscountytx.gov" },
  { name: "Arlenne Lozano", title: "Finance Director", email: "arlenne.lozano@traviscountytx.gov" },
  { name: "Christina Diaz", title: "Executive Assistant", email: "christina.diaz@traviscountytx.gov" },
  { name: "Subra Narayanaiyer", title: "IT Manager", email: "subra.narayanaiyer@traviscountytx.gov" },
  { name: "Brenda Silva-Barber", title: "Property Manager", email: "brenda.silva-barber@traviscountytx.gov" },
  { name: "Carlos Guzman", title: "Maintenance Supervisor", email: "carlos.guzman@traviscountytx.gov" },
  { name: "Victoria Perez", title: "Housing Manager", email: "victoria.perez@traviscountytx.gov" },
];

const staff = [
  { name: "Alecia Campbell", email: "alecia.campbell@traviscountytx.gov" },
  { name: "Andrea Broadnax", email: "andrea.broadnax@traviscountytx.gov" },
  { name: "Jacqueline Garcia", email: "jacqueline.garcia@traviscountytx.gov" },
  { name: "James Torres", email: "james.torres@traviscountytx.gov" },
  { name: "Joanne Lopez", email: "joanne.lopez@traviscountytx.gov" },
  { name: "Patricia Tate", email: "patricia.tate@traviscountytx.gov" },
  { name: "Renea Frazier", email: "renea.frazier@traviscountytx.gov" },
  { name: "Tiffany Jerrells", email: "tiffany.jerrells@traviscountytx.gov" },
];

export default function StaffPage() {
  return (
    <>
      <PageHero
        title="Our Staff"
        subtitle="Our team at the Housing Authority of Travis County is dedicated to serving our community."
      />

      {/* Leadership Team */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mb-4" />
            <h2 className="text-2xl font-bold text-primary mb-8">Leadership Team</h2>
          </div>
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {leadership.map((person) => (
              <div
                key={person.name}
                className="card-hover p-6 rounded-2xl bg-surface-alt border border-border-light hover:border-accent/30"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-lg font-bold text-primary">
                    {person.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-semibold text-primary">{person.name}</h3>
                <p className="text-sm text-text-muted mt-1">{person.title}</p>
                <a
                  href={`mailto:${person.email}`}
                  className="text-xs text-accent hover:text-accent-dark mt-2 block truncate"
                >
                  {person.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="py-16 lg:py-24 bg-surface-alt relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"><div className="dot-pattern absolute inset-0 opacity-40" /></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mb-4" />
            <h2 className="text-2xl font-bold text-primary mb-8">Staff</h2>
          </div>
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {staff.map((person) => (
              <div
                key={person.name}
                className="card-hover p-6 rounded-2xl bg-white border border-border-light hover:border-accent/30"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-3">
                  <span className="text-sm font-bold text-accent-dark">
                    {person.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-semibold text-text">{person.name}</h3>
                <a
                  href={`mailto:${person.email}`}
                  className="text-xs text-accent hover:text-accent-dark mt-1 block truncate"
                >
                  {person.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Information */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-8">Information</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-text mb-2">Hours</h3>
              <div className="text-sm text-text-muted space-y-1">
                <p>Monday – Thursday</p>
                <p>8:00 AM – 12:00 PM</p>
                <p>1:00 PM – 4:00 PM</p>
                <p className="mt-2">Friday</p>
                <p>8:00 AM – 12:00 PM</p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-text mb-2">Address</h3>
              <p className="text-sm text-text-muted">
                502 East Highland Mall Boulevard<br />
                Suite 106-B<br />
                Austin, TX 78752
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-text mb-2">Phone</h3>
              <p className="text-sm">
                <a href="tel:5128548245" className="text-accent hover:text-accent-dark">(512) 854-8245</a>
              </p>
              <p className="text-xs text-text-muted mt-1">Fax: (512) 854-1899</p>
            </div>
            <div>
              <h3 className="font-semibold text-text mb-2">Email</h3>
              <p className="text-sm">
                <a href="mailto:help@hatctx.com" className="text-accent hover:text-accent-dark">help@hatctx.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
