import { ArrowUpRight } from "lucide-react";
import { loadProjects, loadProfile } from "@/lib/content";
import { PortfolioGrid } from "@/components/portfolio-grid";
import type { Metadata } from "next";
import { canonical, defaultOgImage } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Portfolio";
  const description = "Apps, tools, and repositories I’ve built or contributed to.";
  const url = canonical("/portfolio");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [
        {
          url: defaultOgImage,
          width: 1200,
          height: 630,
          alt: `${title} — Dimuth Menikgamage`,
        },
      ],
    },
    twitter: { card: "summary_large_image", title, description, images: [defaultOgImage] },
  };
}

export default async function PortfolioPage() {
  const [projects, profile] = await Promise.all([loadProjects(), loadProfile()]);
  return (
    <div className="fx-shell">
      <header className="site-pagehead">
        <div>
          <h1 className="fx-title">Things I’ve built<span>.</span></h1>
          <p className="fx-lead mt-3">Personal apps, developer tools and open-source code.</p>
        </div>
        <a className="fx-link" href={profile.links.github} target="_blank" rel="noopener">
          GitHub <ArrowUpRight aria-hidden />
        </a>
      </header>
      <PortfolioGrid projects={projects} />
    </div>
  );
}
