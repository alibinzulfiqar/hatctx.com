import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "News" };

const newsArticles = [
  {
    title: "Women's History Month",
    date: "March 1, 2025",
    image: "/news/womens-history-month.png",
    excerpt: "March is Women&apos;s History Month — a time to recognize the incredible contributions, resilience, and leadership of women throughout history and today.",
  },
  {
    title: "National Social Work Month",
    date: "March 1, 2025",
    image: "/news/national-social-work-month.svg",
    excerpt: "March is National Social Work Month, and this year's theme is \"The Future is Social Work.\"",
  },
  {
    title: "A Legacy of Courage and Justice - Rev. Jesse Jackson",
    date: "February 21, 2025",
    image: "/news/jesse-jackson.svg",
    excerpt: "Today, we remember Reverend Jesse Louis Jackson Sr., a titan of the civil rights movement, who passed away on February 21, 2025.",
  },
  {
    title: "Board members",
    date: "",
    image: "/news/board-members-sm.png",
    excerpt: "Check out the profile of our board of commissioners dedicated to service and excellence.",
  },
  {
    title: "President's Day",
    date: "February 17, 2025",
    image: "/news/presidents-day.svg",
    excerpt: "Happy Presidents' Day — in honor of the leaders who have shaped our nation and preserved this great democracy.",
  },
  {
    title: "Black History Month",
    date: "February 1, 2025",
    image: "/news/black-history-month.png",
    excerpt: "February is Black History Month, and this year's theme is \"African Americans and Labor.\"",
  },
];

export default function NewsPage() {
  return (
    <>
      <PageHero
        title="News"
        subtitle="Stay informed about the Housing Authority of Travis County"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {newsArticles.map((article) => (
              <article
                key={article.title}
                className="card-hover group rounded-2xl border border-border-light overflow-hidden hover:border-accent/30"
              >
                <div className="relative h-48 bg-surface-alt overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  {article.date && (
                    <time className="text-xs text-accent font-medium uppercase tracking-wide">
                      {article.date}
                    </time>
                  )}
                  <h3 className="font-semibold text-primary mt-1 text-lg group-hover:text-accent transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-text-muted mt-2 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletters */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">Newsletters</h2>
          <p className="text-text-muted">
            Check out the archive of our past newsletters and stay up to date with the latest issues.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/resources"
              className="btn-glow inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium"
            >
              View Connected Resident newsletters
            </Link>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
