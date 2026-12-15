export const dynamic = "force-static";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articleIndex } from "@/lib/article-index";
import { loadProfile } from "@/lib/content";
import { BlogList } from "@/components/blog-list";
import { Hero } from "@/components/hero";
import type { Metadata } from "next";
import { defaultOgImage, canonical } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await loadProfile();
  const title = `${profile.name}`;
  const description = profile.bio;
  return {
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      url: "/",
      images: [
        {
          url: defaultOgImage,
          width: 1200,
          height: 630,
          alt: `${profile.name} — Portfolio`,
        },
      ],
      type: "profile",
      firstName: profile.name.split(" ")[0],
      lastName: profile.name.split(" ").slice(1).join(" ") || undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultOgImage],
    },
  };
}

export default async function Home() {
  const [profile, posts] = await Promise.all([loadProfile(), articleIndex(3)]);

  const sameAs = [profile.links.linkedin, profile.links.github].filter(Boolean);
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    url: canonical("/"),
    sameAs,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
      addressCountry: "SG",
    },
  };

  return (
    <div className="fx-shell">
      <Hero profile={profile} />
      <section aria-labelledby="home-writing">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id="home-writing" className="site-section__title">Latest writing</h2>
          <Link href="/blog" className="fx-link whitespace-nowrap">All articles <ArrowRight aria-hidden /></Link>
        </div>
        <BlogList posts={posts} compact />
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
    </div>
  );
}
