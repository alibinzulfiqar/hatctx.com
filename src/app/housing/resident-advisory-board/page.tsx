import type { Metadata } from "next";
import EqualHousingBanner from "@/components/EqualHousingBanner";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Resident Advisory Board" };

const tabs = [
  {
    title: "Advocate",
    icon: "🗣️",
    description:
      "The RAB advocates for the rights and needs of public housing residents. Members represent fellow residents in discussions with HATC management about policies, programs, and services that affect their quality of life. Through the RAB, residents have a direct voice in the decisions that impact their community.",
  },
  {
    title: "Collaborate",
    icon: "🤝",
    description:
      "The RAB collaborates closely with HATC leadership and staff to improve housing conditions and community services. By working together, RAB members and housing authority staff develop creative solutions to shared challenges, identify new opportunities for residents, and ensure that community needs are met effectively.",
  },
  {
    title: "Communicate",
    icon: "📢",
    description:
      "The RAB serves as a key communication link between residents and HATC. Board members share important updates, gather feedback from fellow residents, and ensure transparent two-way communication. This open dialogue helps keep the community informed and ensures that resident concerns are heard and addressed promptly.",
  },
];

export default function ResidentAdvisoryBoardPage() {
  return (
    <>
      <PageHero
        title="Resident Advisory Board"
        subtitle="Advocate. Collaborate. Communicate."
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {tabs.map((tab) => (
              <div
                key={tab.title}
                className="p-6 rounded-2xl border border-border-light hover:border-accent hover:shadow-lg transition-all"
              >
                <div className="text-3xl mb-4">{tab.icon}</div>
                <h3 className="font-bold text-primary text-xl mb-3">{tab.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{tab.description}</p>
              </div>
            ))}
          </div>

          {/* Video Section */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold text-primary mb-6">Learn more about the RAB</h2>
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-surface-alt border border-border-light">
              <iframe
                src="https://www.youtube.com/embed/placeholder"
                title="Resident Advisory Board"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          {/* Join */}
          <div className="mt-16 p-8 rounded-2xl bg-surface-alt border border-border-light text-center">
            <h2 className="text-xl font-bold text-primary mb-3">Join the RAB</h2>
            <p className="text-text-muted">
              Are you a current HATC resident interested in joining the Resident Advisory Board?
              Contact us to learn how you can get involved and help shape the future of your community.
            </p>
          </div>
        </div>
      </section>

      <EqualHousingBanner />
    </>
  );
}
