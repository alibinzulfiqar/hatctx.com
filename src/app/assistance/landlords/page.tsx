import type { Metadata } from "next";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Landlord Information" };

const leasingSteps = [
  { step: "1", title: "Express interest", desc: "Contact HATC to let us know you are interested in leasing your property to a voucher holder." },
  { step: "2", title: "Review requirements", desc: "Review the Housing Quality Standards (HQS) to ensure your property meets federal requirements." },
  { step: "3", title: "Submit RFTA", desc: "When a voucher holder selects your property, submit a Request for Tenancy Approval (RFTA) to HATC." },
  { step: "4", title: "Property inspection", desc: "HATC will schedule an HQS inspection to verify your property meets quality standards." },
  { step: "5", title: "Rent determination", desc: "HATC will determine the approved rent based on payment standards and comparable market rents." },
  { step: "6", title: "Sign HAP contract", desc: "Once approved, sign the Housing Assistance Payment (HAP) contract and lease agreement with the tenant." },
];

const faqs = [
  { q: "What is the Housing Choice Voucher program?", a: "The HCV program is a federal rental assistance program that helps very low-income families afford housing in the private market. HATC pays a portion of the rent directly to the landlord." },
  { q: "How much rent will I receive?", a: "The rent amount depends on the payment standard for the area and the family's income. HATC pays the difference between what the family can afford (generally 30% of income) and the approved rent amount." },
  { q: "How long does the process take?", a: "The process typically takes 2-4 weeks from the time the RFTA is submitted, depending on inspection scheduling and paperwork completion." },
  { q: "What are Housing Quality Standards?", a: "HQS are the minimum quality standards for housing assisted under the HCV program. They include requirements for space, sanitation, thermal environment, illumination, food preparation, and structural quality." },
  { q: "When will I receive my payment?", a: "HAP payments are made on or around the 1st of each month after the HAP contract effective date." },
  { q: "Can I raise the rent?", a: "Rent increases must be requested at least 60 days before the annual anniversary of the HAP contract. HATC will review the request against comparable market rents." },
  { q: "What if the tenant damages my property?", a: "The tenant is responsible for any damages beyond normal wear and tear. HATC does not pay for tenant-caused damages." },
  { q: "How do I report lease violations?", a: "Contact HATC immediately to report any lease violations. We will work with you and the tenant to address the issue." },
  { q: "Can I terminate the lease?", a: "Yes, landlords may terminate the lease for serious or repeated violations of the lease in accordance with state and local law." },
  { q: "How do I get started?", a: "Contact Victoria Perez, our Landlord Liaison, at victoria.perez@hatctx.com or (512) 854-8245." },
];

export default function LandlordsPage() {
  return (
    <>
      <PageHero
        title="Landlord Information"
        subtitle="Partner with HATC to provide affordable housing"
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-text-body leading-relaxed">
            HATC works with landlords throughout Travis County to provide affordable housing options
            for families in need. When you partner with HATC, you receive reliable monthly payments,
            a prescreened pool of tenants, and dedicated support from our staff.
          </p>
        </div>
      </section>

      {/* Leasing Steps */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-8">Leasing process</h2>
          <div className="space-y-6">
            {leasingSteps.map((item, i) => (
              <div key={item.step} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-lg font-bold">
                    {item.step}
                  </div>
                  {i < leasingSteps.length - 1 && (
                    <div className="w-0.5 h-full bg-border-light mx-auto mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <h3 className="font-semibold text-primary text-lg">{item.title}</h3>
                  <p className="text-text-muted mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-8">Frequently asked questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-border-light hover:border-accent transition-all"
              >
                <summary className="p-5 cursor-pointer font-medium text-primary flex items-center justify-between">
                  {faq.q}
                  <svg className="w-5 h-5 text-text-light group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 text-sm text-text-muted">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 rounded-2xl bg-white border border-border-light">
            <h2 className="text-xl font-bold text-primary mb-4">Landlord liaison</h2>
            <p className="font-medium text-text-body">Victoria Perez</p>
            <p className="text-sm text-text-muted mt-1">Landlord Liaison</p>
            <p className="text-sm text-text-muted mt-2">
              Email:{" "}
              <a href="mailto:victoria.perez@hatctx.com" className="text-accent font-medium">
                victoria.perez@hatctx.com
              </a>
            </p>
            <p className="text-sm text-text-muted">
              Phone:{" "}
              <a href="tel:+15128548245" className="text-accent font-medium">(512) 854-8245</a>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              href="/documents/landlords"
              className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Landlord documents
            </Link>
            <Link
              href="/assistance/faqs"
              className="px-6 py-3 border border-primary text-primary rounded-xl font-medium hover:bg-primary hover:text-white transition-colors"
            >
              All FAQs
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
