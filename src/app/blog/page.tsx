import { articleIndex } from "@/lib/article-index";
import { BlogList } from "@/components/blog-list";
import type { Metadata } from "next";
import { canonical, defaultOgImage } from "@/lib/seo";
import Link from "next/link";
import { Rss } from "lucide-react";

export const dynamic = "force-static";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Blog";
  const description = "Articles, notes, and references.";
  const url = canonical("/blog");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [{ url: defaultOgImage, width: 1200, height: 630, alt: `${title} — Dimuth Menikgamage` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [defaultOgImage] },
  };
}

export default async function BlogIndexPage() {
  const posts = await articleIndex();
  return (
    <div className="fx-shell">
      <header className="site-pagehead">
        <div>
          <h1 className="fx-title">My blog<span>.</span></h1>
          <p className="fx-lead mt-3">Things I’ve built and what I learned along the way.</p>
        </div>
        <Link href="/rss.xml" className="fx-link" target="_blank" rel="noopener" aria-label="Subscribe via RSS">
          <Rss aria-hidden /> RSS
        </Link>
      </header>
      <BlogList posts={posts} />
    </div>
  );
}
