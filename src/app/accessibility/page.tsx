import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        title="Accessibility"
        subtitle="Our commitment to accessible housing and services"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-text-body leading-relaxed">
            The Housing Authority of Travis County (HATC) is committed to ensuring that all of its
            programs, services, and activities are accessible to individuals with disabilities. HATC
            complies with the Americans with Disabilities Act (ADA), Section 504 of the Rehabilitation
            Act of 1973, and all other applicable federal, state, and local laws regarding accessibility.
          </p>

          <p className="text-text-body leading-relaxed">
            HATC provides reasonable accommodations to individuals with disabilities who need assistance
            to apply for, participate in, or benefit from the programs and services offered by HATC. A
            reasonable accommodation is a change, exception, or adjustment to a rule, policy, practice,
            or service that may be necessary for a person with a disability to have equal opportunity to
            use and enjoy a dwelling or participate in a program.
          </p>

          <p className="text-text-body leading-relaxed">
            To request a reasonable accommodation, please contact HATC at (512) 854-8245 or email
            help@hatctx.com. You may also submit a written request to our office at 502 East Highland
            Mall Blvd, Suite 106-B, Austin, TX 78752.
          </p>

          <p className="text-text-body leading-relaxed">
            HATC&apos;s website is designed to be accessible to all users, including those who use
            assistive technologies. We are committed to ensuring that our website meets or exceeds
            the requirements of the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.
          </p>

          <p className="text-text-body leading-relaxed">
            If you encounter any accessibility barriers on our website or have suggestions for improvement,
            please contact us at help@hatctx.com or (512) 854-8245.
          </p>

          <p className="text-text-body leading-relaxed">
            HATC has implemented the UserWay accessibility widget on this website to provide additional
            accessibility features for users who need them.
          </p>

          <div className="mt-8 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-3">Contact us</h2>
            <p className="text-sm text-text-muted">
              For accessibility-related inquiries or to request a reasonable accommodation:
            </p>
            <ul className="mt-3 space-y-1 text-sm text-text-body">
              <li>Phone: <a href="tel:+15128548245" className="text-accent font-medium">(512) 854-8245</a></li>
              <li>Email: <a href="mailto:help@hatctx.com" className="text-accent font-medium">help@hatctx.com</a></li>
              <li>Address: 502 East Highland Mall Blvd, Suite 106-B, Austin, TX 78752</li>
            </ul>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
