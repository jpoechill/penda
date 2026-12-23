import type { Metadata } from "next";
import Header from "../Header";
import Footer from "../Footer";
import PageHero from "../components/PageHero";
import { pageMetadata } from "../lib/seo";
import { SITE_EMAIL, SITE_PHONE } from "../lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description:
    "How Penda Home Care handles website inquiries, analytics, and advertising measurement without sending personal or medical details to ad platforms.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main>
      <Header />
      <PageHero
        title="Privacy"
        description="How we handle website visits, consultation requests, and advertising measurement."
        imageSrc="/img/contact_hero.jpg"
        imageAlt="Welcoming entry at Penda Home Care"
        imagePosition="object-[center_45%]"
      />

      <section className="section-pad bg-surface">
        <div className="container-site mx-auto max-w-3xl space-y-6">
          <p className="prose-care">
            Consultation requests submitted on this website are sent to the Penda Home Care team so we
            can follow up. Those messages can include your name, phone or email, availability, and any
            notes you choose to share.
          </p>
          <p className="prose-care">
            Analytics and advertising tags are managed through Google Tag Manager. The website does
            not send names, phone numbers, email addresses, consultation notes, or medical details
            into analytics or advertising platforms.
          </p>
          <p className="prose-care">
            Optional analytics and advertising cookies stay off until you accept them in the privacy
            banner. You can decline and still use the site, call {SITE_PHONE}, or email {SITE_EMAIL}.
            To change this later, use Cookie Preferences in the website footer. The footer also shows
            whether cookies are accepted or denied.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
