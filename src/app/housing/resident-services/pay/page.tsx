import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Pay Your Rent" };

const paymentPortals = [
  { property: "Alexander Oaks", address: "1124 Teri Road, Austin, TX 78745", slug: "alexander-oaks" },
  { property: "Eastern Oaks", address: "1620 E. Yager Lane, Austin, TX 78753", slug: "eastern-oaks" },
  { property: "Summit Oaks", address: "8106 Brodie Lane, Austin, TX 78745", slug: "summit-oaks" },
  { property: "Carson Creek", address: "3701 Carson Creek, Austin, TX", slug: "carson-creek" },
  { property: "Manor Town", address: "311 W. Parsons St., Manor, TX 78653", slug: "manor-town" },
  { property: "Manor Town II", address: "Manor, TX 78653", slug: "manor-town-ii" },
];

export default function PayRentPage() {
  return (
    <>
      <PageHero
        title="Pay Your Rent"
        subtitle="Select your property to access the payment portal"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {paymentPortals.map((portal) => (
              <div
                key={portal.property}
                className="flex items-center justify-between p-6 rounded-2xl border border-border-light hover:border-accent hover:shadow-lg transition-all"
              >
                <div>
                  <h3 className="font-semibold text-primary">{portal.property}</h3>
                  <p className="text-sm text-text-muted">{portal.address}</p>
                </div>
                <a
                  href={`https://hatctx.com/pay/${portal.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 px-5 py-2.5 bg-accent text-white rounded-xl text-sm font-medium hover:bg-accent-dark transition-colors"
                >
                  Access portal →
                </a>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-surface-alt border border-border-light">
            <h3 className="font-semibold text-primary">Need help?</h3>
            <p className="text-sm text-text-muted mt-2">
              If you have trouble accessing the payment portal or need assistance, please contact us
              at{" "}
              <a href="tel:+15128548245" className="text-accent font-medium">(512) 854-8245</a>{" "}
              or email{" "}
              <a href="mailto:help@hatctx.com" className="text-accent font-medium">help@hatctx.com</a>.
            </p>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
