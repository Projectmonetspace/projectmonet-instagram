import SiteHeader from "./site-header";
import { LeadFormTrigger } from "./lead-form-modal";
import HeroMedia from "./hero-media";

const bars = [22, 38, 54, 41, 31, 16, 8, 18, 74, 63, 87, 74, 64, 48, 34, 88, 8, 13, 20, 48, 69, 92];

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <HeroMedia />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <SiteHeader />
        <div className="hero-row page-shell">
          <div className="hero-copy">
            <p className="hero-eyebrow">Creator-Led Instagram Marketing Agency</p>
            <h1 id="hero-title">Build an Instagram presence people remember — and act on.</h1>
            <p className="hero-subhead">We manage Instagram for founders and businesses: strategy, content, publishing, and reporting.</p>
            <p className="hero-detail hero-starting-price">Instagram management <a href="#offers">from <strong>$1,000/month</strong></a>.</p>
            <div className="hero-actions">
              <LeadFormTrigger kind="meeting" location="hero" className="button button-light">Check meeting fit</LeadFormTrigger>
              <LeadFormTrigger kind="audit" location="hero" className="button button-outline">Get a free audit</LeadFormTrigger>
              <a className="button button-outline" href="#results">See Results</a>
            </div>
            <p className="trust-line">Instagram only. Creator-led. Working with clients worldwide.</p>
          </div>
          <aside className="hero-proof" aria-label="Founder and creator track record">
            <p className="hero-proof-label">Founder / Creator Track Record</p>
            <div className="proof-primary"><strong>300M+</strong><span>Creator-account views</span></div>
            <div className="proof-people"><span>Sl6Dl7 · 100M+ (top 20 posts)</span><span>Poetrynyx · 200M+ views</span></div>
            <p className="proof-note">5+ original trend formats</p>
            <div className="proof-bars" aria-hidden="true">{bars.map((height, index) => <i key={`${height}-${index}`} style={{ height: `${height}%` }} />)}</div>
            <p className="proof-disclaimer">Founder/team creator experience. Not client results.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
