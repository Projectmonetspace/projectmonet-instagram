import { serializeJsonLd } from "@/app/lib/json-ld";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import Hero from "./components/hero";
import { LeadFormTrigger } from "./components/lead-form-modal";
import { RelatedLinks, SiteFooter } from "./components/page-framework";
import ReelRail from "./components/reel-rail";
import ClientResults from "./components/client-results";
import { absoluteUrl } from "./lib/site";

const services = [
  { number: "01", title: "Instagram Management", copy: "Strategy, publishing, review, and ongoing improvement.", href: "/instagram-management-services" },
  { number: "02", title: "Content Creation", copy: "Reels, scripts, carousels, captions, and creative direction.", href: "/instagram-content-creation-services" },
  { number: "03", title: "Instagram Reels", copy: "Ideas, hooks, production, editing, packaging, and testing.", href: "/instagram-reels-agency" },
  { number: "04", title: "Instagram SEO", copy: "Improve how people find and understand your profile and content.", href: "/instagram-seo-services" },
];

const faq = [
  ["Who is Project Monet not a fit for?", "We are not a fit for purchased followers, management across every social network, or a fixed sales guarantee. We work best with a real offer, agreed inputs and one accountable approver."],
  ["What happens if Viral Mandate does not deliver the agreed result?", "If the qualifying Instagram performance result is not delivered and eligibility remains intact through the completed six-month engagement, the client is eligible for a 50% refund of collected Viral Mandate management fees under the signed terms."],
  ["Do I lose all creative control with Viral Mandate?", "No. You approve brand, factual, legal, safety and off-limit boundaries first. Project Monet makes final creative decisions within those boundaries."],
  ["Do I need a large following?", "No. The quality of the audience and what people do after seeing the content matter more than follower count alone."],
] as const;

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
};
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Instagram Marketing and Management",
  url: absoluteUrl("/"),
  description: "Creator-led, Instagram-only marketing and management for founders and businesses worldwide, built around the Funnel-First Growth System.",
  provider: { "@type": "Organization", name: "Project Monet", url: absoluteUrl("/") },
  areaServed: "Worldwide",
  serviceType: ["Instagram management", "Instagram content creation", "Instagram Reels", "Instagram SEO"],
  offers: [
    { "@type": "Offer", name: "Standard Management", price: "1000", priceCurrency: "USD", description: "Monthly starting price. Controlled Instagram management with no performance guarantee. Final scope and price depend on the engagement." },
    { "@type": "Offer", name: "Viral Mandate", price: "2500", priceCurrency: "USD", description: "Monthly starting price. Qualification, a six-month engagement, creative control inside approved guardrails, and account-specific signed performance terms are required." },
  ],
};

export default function Home() {
  return (
    <>
      <main className="homepage">
        <Hero />

        <section id="results" className="proof-section dark-section" aria-labelledby="proof-title">
          <div className="page-shell proof-heading">
            <div><p className="eyebrow">Results That Speak</p><h2 id="proof-title">We learned Instagram by doing it.</h2></div>
            <p>The people behind Project Monet built audiences before they started managing brands.</p>
          </div>
          <div className="page-shell creator-grid">
            <a href="https://instagram.com/sl6dl7/" target="_blank" rel="noreferrer" className="creator-card"><span>Founder / Creative Director</span><strong>Sl6Dl7</strong><p>102K followers · 100M+ views from the top 20 posts</p><ArrowDownRight aria-hidden="true" /></a>
            <a href="https://instagram.com/poetrynyx/" target="_blank" rel="noreferrer" className="creator-card"><span>Co-founder / manages the managers</span><strong>Poetrynyx</strong><p>200K followers · 200M+ views</p><ArrowDownRight aria-hidden="true" /></a>
            <article className="creator-card aggregate-card"><span>Creator / team experience</span><strong>300M+</strong><p>Combined creator-account views · 5+ original trend formats</p></article>
          </div>
          <ReelRail />
          <p className="proof-disclosure page-shell">Founder and team results are shown as creator experience. They are not Project Monet client results.</p>
        </section>

        <ClientResults />

        <section id="offers" className="offers-section warm-section" aria-labelledby="offers-title">
          <div className="page-shell">
            <div className="section-heading split">
              <div><p className="eyebrow">Two ways to work together</p><h2 id="offers-title">Plans &amp; pricing</h2></div>
              <p>Starting prices in USD. Final scope is agreed before you commit.</p>
            </div>
            <div className="offer-grid">
              <article className="offer-card standard-offer">
                <p className="offer-label">Standard Management</p>
                <h3>From <strong>$1,000</strong><span>/month</span></h3>
                <p>Hands-off Instagram management with client approvals.</p>
                <ul><li>Strategy and profile improvements</li><li>Content creation and publishing</li><li>Reporting and ongoing improvements</li></ul>
                <p className="offer-clarification">No virality guarantee.</p>
                <LeadFormTrigger kind="meeting" location="standard_offer" className="button button-ink">Check meeting fit</LeadFormTrigger>
              </article>
              <article className="offer-card viral-offer">
                <div className="offer-topline"><p className="offer-label">Viral Mandate</p><span>Qualification required</span></div>
                <h3>From <strong>$2,500</strong><span>/month</span></h3>
                <p className="contract-line">Six-month contract.</p>
                <ul>
                  <li>An Instagram performance target agreed for your account</li>
                  <li>Creative control within boundaries you approve</li>
                  <li><strong className="refund-highlight">50% refund</strong> of collected management fees if the agreed result is missed and eligibility remains intact through the completed engagement, under the signed terms</li>
                </ul>
                <Link href="/viral-mandate" className="homepage-offer-link">Read the full offer and terms</Link>
                <LeadFormTrigger kind="viral" location="viral_offer" className="button button-light">See if you qualify</LeadFormTrigger>
              </article>
            </div>
          </div>
        </section>

        <section id="method" className="method-section orange-section" aria-labelledby="method-title">
          <div className="page-shell">
            <div className="section-heading"><p className="eyebrow">How we work · Funnel-First Growth System</p><h2 id="method-title">From the right audience to the right action.</h2><p>For founders and businesses with a real offer and a reason to grow on Instagram.</p></div>
            <div className="question-grid homepage-method-grid">
              <article><span>01</span><h3>Find the gaps</h3><p>Review your audience, profile, and where interested visitors drop off.</p></article>
              <article><span>02</span><h3>Build and publish</h3><p>Create Reels and content that fit the audience and give people a reason to act.</p></article>
              <article><span>03</span><h3>Measure and improve</h3><p>Track relevant reach, profile visits, and actions such as DMs or leads. Improve what happens next.</p></article>
            </div>
          </div>
        </section>

        <section id="services" className="services-section warm-section" aria-labelledby="services-title">
          <div className="page-shell section-heading split"><div><p className="eyebrow">Services</p><h2 id="services-title">Built around Instagram. Nothing else.</h2></div><p>Four parts of one clear account system.</p></div>
          <div className="service-viewport page-shell"><div className="service-track">{services.map((service) => <Link key={service.title} href={service.href} className="service-card"><span>{service.number}</span><h3>{service.title}</h3><p>{service.copy}</p><ArrowRight aria-hidden="true" /></Link>)}</div></div>
        </section>

        <RelatedLinks title="Instagram for the business you are building" links={[
          { href: "/instagram-marketing-for-founders", label: "Founders", copy: "Build a recognisable point of view around your work." },
          { href: "/instagram-marketing-for-small-business", label: "Small Businesses", copy: "Help the right customers understand and act." },
          { href: "/instagram-marketing-for-b2b-saas", label: "B2B SaaS & AI SaaS", copy: "Grow the company account, founder account, or both." },
        ]} />

        <section id="faq" className="faq-section dark-section" aria-labelledby="faq-title">
          <div className="page-shell"><div className="section-heading split"><div><p className="eyebrow">Questions, answered</p><h2 id="faq-title">Before you choose a path.</h2></div><p>Clear terms. No blanket promises.</p></div><div className="faq-list">{faq.map(([question, answer], index) => <details key={question}><summary><span>{String(index + 1).padStart(2, "0")}</span>{question}<i aria-hidden="true">+</i></summary><p>{answer}</p></details>)}</div></div>
        </section>

        <RelatedLinks title="Before you hire Instagram support" links={[
          { href: "/resources/instagram-marketing-cost", label: "What should it cost?", copy: "Compare scope, responsibilities and the two Project Monet offers." },
          { href: "/resources/instagram-manager-vs-agency", label: "Who should manage it?", copy: "Compare a freelancer, agency and in-house team." },
          { href: "/resources/how-to-choose-an-instagram-agency", label: "What should you ask?", copy: "Check proof, production inputs, approvals and reporting." },
        ]} />

        <section className="final-cta orange-section"><div className="page-shell"><p className="eyebrow">One clear next step</p><h2>Ready to talk about your Instagram?</h2><p>Tell us what you’re building. We’ll check whether ongoing management is a fit.</p><div className="hero-actions"><LeadFormTrigger kind="meeting" location="final_cta" className="button button-ink">Check meeting fit</LeadFormTrigger></div></div></section>
      </main>

      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
    </>
  );
}
