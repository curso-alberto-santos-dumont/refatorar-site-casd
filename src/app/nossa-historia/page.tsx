import type { Metadata } from "next";
import Image from "next/image";
import headerImage from "@/assets/banners/history-header.jpg";
import { PageHeader } from "@/components/page-header";
import { SocialLinksBanner } from "@/components/social-links";
import { Heading } from "@/components/heading";
import { type Milestone, milestones } from "@/data/history";

export const metadata: Metadata = {
  title: "Nossa história",
  description:
    "Da criação por alunos do ITA em 1970 aos prêmios de 2025: conheça a história do Curso Alberto Santos Dumont.",
  alternates: { canonical: "/nossa-historia/" },
};

/** Milestones alternate: white background with photo on the left, blue background with photo on the right. */
function MilestoneSection({ milestone, blue }: { milestone: Milestone; blue: boolean }) {
  return (
    <section className={blue ? "v-band bg-brand-blue py-20 text-white" : "py-10"}>
      <div className="site-container grid items-center gap-8 md:grid-cols-12 md:gap-12">
        <div className={`space-y-6 md:col-span-5 ${blue ? "md:order-last" : ""}`}>
          {milestone.photos.map((photo) => (
            <Image
              key={photo.alt}
              src={photo.src}
              alt={photo.alt}
              placeholder="blur"
              sizes="(min-width: 768px) 384px, 100vw"
              className="mx-auto h-auto max-h-96 w-auto max-w-full rounded-3xl md:max-w-sm"
            />
          ))}
        </div>
        <div className={`md:col-span-7 ${blue ? "md:text-right" : ""}`}>
          <Heading>{milestone.title}</Heading>
          {milestone.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HistoryPage() {
  return (
    <>
      <PageHeader title="Nossa história" breadcrumb="Nossa história" image={headerImage} />
      <div className="pt-6">
        {milestones.map((milestone, i) => (
          <MilestoneSection key={milestone.title} milestone={milestone} blue={i % 2 === 1} />
        ))}
      </div>
      {/* Moves up to blend with the "V" edge of the last milestone. */}
      <div className="-mt-11">
        <SocialLinksBanner />
      </div>
    </>
  );
}
