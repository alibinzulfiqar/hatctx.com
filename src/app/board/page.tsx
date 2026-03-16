import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Board of Commissioners" };

const boardMembers = [
  {
    name: "Laura Goettsche",
    role: "Chairperson",
    email: "laura@hatctx.com",
    bio: "Laura Goettsche, an attorney at Hendler Flores Law.",
    committees: "Executive Committee",
    term: "Appointed on July 23, 2024; Term expires on December 31, 2025",
  },
  {
    name: "Jolene Keene",
    role: "Commissioner",
    email: "jolene@hatctx.com",
    bio: "Jolene Keene is a housing development finance professional.",
    committees: "",
    term: "",
  },
  {
    name: "Wilmer Roberts",
    role: "Commissioner",
    email: "",
    bio: "",
    committees: "",
    term: "",
  },
  {
    name: "Sharal Brown",
    role: "Commissioner",
    email: "",
    bio: "",
    committees: "",
    term: "",
  },
  {
    name: "Vacant",
    role: "Commissioner",
    email: "",
    bio: "",
    committees: "",
    term: "",
  },
];

export default function BoardPage() {
  return (
    <>
      <PageHero
        title="Board of Commissioners"
        subtitle="Meet our dedicated team of HATC board members."
      />

      {/* Quick Links */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
            <div className="card-hover p-6 rounded-2xl border border-border-light hover:border-accent/30">
              <h3 className="font-semibold text-primary">Board meetings</h3>
              <p className="text-sm text-text-muted mt-1">Stay informed about our progress and plans.</p>
            </div>
            <div className="card-hover p-6 rounded-2xl border border-border-light hover:border-accent/30">
              <h3 className="font-semibold text-primary">Board resolutions</h3>
              <p className="text-sm text-text-muted mt-1">Resolutions reflect the commitment of the board.</p>
            </div>
            <div className="card-hover p-6 rounded-2xl border border-border-light hover:border-accent/30">
              <h3 className="font-semibold text-primary">Board governance</h3>
              <p className="text-sm text-text-muted mt-1">Here we keep important documents.</p>
            </div>
            <div className="card-hover p-6 rounded-2xl border border-border-light hover:border-accent/30">
              <h3 className="font-semibold text-primary">Board portal</h3>
              <p className="text-sm text-text-muted mt-1">Access to this portal is restricted to HATC Board members.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Board Members */}
      <section className="py-16 lg:py-24 bg-surface-alt relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"><div className="dot-pattern absolute inset-0 opacity-40" /></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="h-[3px] w-12 bg-gradient-to-r from-accent to-accent-light rounded-full mb-4" />
            <h2 className="text-2xl font-bold text-primary mb-8">Board members</h2>
          </div>
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {boardMembers.map((member) => (
              <div
                key={member.name}
                className="card-hover p-6 rounded-2xl bg-white border border-border-light hover:border-accent/30"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-lg font-bold text-primary">
                    {member.name === "Vacant" ? "?" : member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-semibold text-primary text-lg">{member.name}</h3>
                <p className="text-sm text-accent mt-0.5">{member.role}</p>
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="text-xs text-text-muted hover:text-accent mt-1 block"
                  >
                    {member.email}
                  </a>
                )}
                {member.bio && (
                  <p className="text-sm text-text-muted mt-3">{member.bio}</p>
                )}
                {member.committees && (
                  <p className="text-xs text-text-light mt-2">
                    <span className="font-medium">Committees:</span> {member.committees}
                  </p>
                )}
                {member.term && (
                  <p className="text-xs text-text-light mt-1">{member.term}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
