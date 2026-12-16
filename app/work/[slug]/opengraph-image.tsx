import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/lib/og-card";
import { approvedProjects } from "@/lib/projects";

export const alt = "Buzzly case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return approvedProjects.filter(p => p.story).map(({ slug }) => ({ slug }));
}

export default async function CaseStudyImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = approvedProjects.find(p => p.slug === slug && p.story);
  return new ImageResponse(
    <OgCard
      eyebrow={study ? `Case study / ${study.industry}` : "Case study"}
      title={study?.client ?? "Buzzly work"}
      subtitle={study?.description}
    />,
    size,
  );
}
