import { loadProfile } from "@/lib/content";
import ContactForm from "@/components/contact-form";
import { SocialLinks } from "@/components/social-links";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { canonical, defaultOgImage } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Contact";
  const description = "Get in touch with Dimuth Menikgamage. Send a message or reach out via email or phone.";
  const url = canonical("/contact");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [{ url: defaultOgImage, width: 1200, height: 630, alt: `${title} — Dimuth Menikgamage` }] },
    twitter: { card: "summary_large_image", title, description, images: [defaultOgImage] },
  };
}

export default async function ContactPage() {
  const profile = await loadProfile();
  const email = profile.email;
  const phone = profile.phone;

  return (
    <div className="fx-shell studio-contact">
      <div>
        <h1 className="fx-title">Say hello<span>.</span></h1>
        <p className="fx-lead mt-3 mb-8">Have a question about a post or a project in mind?</p>
        <div className="grid justify-items-start gap-3">
          <a href={`mailto:${email}`} className="fx-link">{email} <ArrowUpRight aria-hidden /></a>
          <a href={`tel:${phone.replace(/[^+0-9]/g, "")}`} className="fx-link">{phone} <ArrowUpRight aria-hidden /></a>
        </div>
        <div className="studio-actions"><SocialLinks links={profile.links} /></div>
      </div>
      <section aria-labelledby="contact-form" className="site-section">
        <h2 id="contact-form" className="sr-only">Send a message</h2>
        <ContactForm />
      </section>
    </div>
  );
}
