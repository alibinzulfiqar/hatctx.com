import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Public Information Request" };

export default function PublicInformationRequestPage() {
  return (
    <>
      <PageHero
        title="Public Information Request"
        subtitle="Submit a request for public records"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-text-body leading-relaxed">
            In accordance with the Texas Public Information Act (Chapter 552 of the Texas Government Code),
            members of the public may request access to public records maintained by the Housing Authority
            of Travis County (HATC).
          </p>

          <div className="mt-8 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-4">How to submit a request</h2>
            <p className="text-sm text-text-body leading-relaxed">
              You may submit a public information request by contacting HATC at the information below.
              Please be as specific as possible when describing the records you are requesting. This will
              help us process your request more efficiently.
            </p>
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-4">Contact information</h2>
            <ul className="space-y-2 text-sm text-text-body">
              <li>
                <span className="font-medium">Address:</span> Housing Authority of Travis County, 502 East Highland Mall Blvd, Suite 106-B, Austin, TX 78752
              </li>
              <li>
                <span className="font-medium">Phone:</span>{" "}
                <a href="tel:+15128548245" className="text-accent">(512) 854-8245</a>
              </li>
              <li>
                <span className="font-medium">Email:</span>{" "}
                <a href="mailto:help@hatctx.com" className="text-accent">help@hatctx.com</a>
              </li>
            </ul>
          </div>

          <div className="mt-8 p-6 rounded-2xl border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-4">Important notes</h2>
            <ul className="space-y-2 text-sm text-text-muted">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                HATC will respond to your request within 10 business days as required by law.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                Certain information may be exempt from disclosure under the Public Information Act.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                Charges may apply for copies of requested documents.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
