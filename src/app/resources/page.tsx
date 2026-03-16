import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Resources" };

const newsletters = [
  "Connected Resident — Spring 2025",
  "Connected Resident — Winter 2024",
  "Connected Resident — Fall 2024",
  "Connected Resident — Summer 2024",
  "Connected Resident — Spring 2024",
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        title="Resources"
        subtitle="Helpful resources for residents and community members"
      />

      {/* Newsletters */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-6">Connected Resident newsletters</h2>
          <div className="space-y-3">
            {newsletters.map((nl) => (
              <div
                key={nl}
                className="flex items-center gap-3 p-4 rounded-xl border border-border-light hover:border-accent transition-all"
              >
                <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <span className="text-sm text-text-body font-medium">{nl}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mental Health */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-6">Mental Health Resources</h2>
          <div className="p-6 rounded-2xl bg-white border border-border-light">
            <p className="text-text-body leading-relaxed">
              If you or someone you know is experiencing a mental health crisis, please reach out
              for help. The following resources are available:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-text-body">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span><strong>988 Suicide & Crisis Lifeline:</strong> Call or text 988</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span><strong>Crisis Text Line:</strong> Text HOME to 741741</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span><strong>Integral Care:</strong> (512) 472-4357</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* HATC Foundation */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">HATC Foundation</h2>
          <p className="text-text-muted">
            The HATC Foundation provides additional resources and community programs for our residents.
          </p>
          <a
            href="https://thehatcfoundation.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
          >
            Visit HATC Foundation
          </a>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
