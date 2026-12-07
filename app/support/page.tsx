import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SupportReveal } from "@/app/support/_components/support-reveal";
import { ContactModalTrigger } from "@/app/support/_components/contact-modal";

export const metadata: Metadata = {
  title: "Support | Deakin Rover Team",
  description: "Partner with Deakin Rover and support student-led space robotics.",
};

const partnershipLevels = [
  { name: "Affiliate Partner", amount: "Non-financial contribution", contribution: ["Software licences, components and equipment", "Transport and logistics support", "Professional development opportunities"], benefits: ["Social media recognition", "Product use in a real engineering environment", "Student familiarity with your brand and products"] },
  { name: "Supporting Partner", amount: "$5,000–$10,000", contribution: ["Mechanical and electrical systems", "Robotic arm and manipulation", "Autonomous and science analysis payloads"], benefits: ["All Affiliate benefits", "Logo on team uniforms and merchandise", "Access to students and visibility across the Deakin engineering community"] },
  { name: "Sustaining Partner", amount: "$25,000", contribution: ["Year-round rover hardware upgrades", "Accommodation, freight and travel", "Engagement and community events"], benefits: ["All Supporting benefits", "Prominent logo on the rover, uniforms, banners and merchandise", "An integrated community and industry event promoting the team and partner"] },
];

export default function SupportPage() {
  return (
    <main className="support-page">
      <section className="support-hero page-section">
        <SupportReveal fade>
          <Link className="back-link" href="/">← Home</Link>
          <p className="eyebrow">Partnerships / Deakin Rover</p>
          <h1>Build the future <span>with us.</span></h1>
        </SupportReveal>
        <SupportReveal className="support-hero-intro" delay={0.12} fade>
          <p className="support-hero-copy">Partner with a student team bringing space robotics to life, from the workshop to the Australian Rover Challenge.</p>
          <div className="support-hero-actions">
            <ContactModalTrigger className="button button--light">Get in touch <span aria-hidden="true">↗</span></ContactModalTrigger>
            <a className="support-benefits-link" href="#benefits">Explore partnerships <span aria-hidden="true">↓</span></a>
          </div>
        </SupportReveal>
      </section>

      <section className="support-story page-section" aria-labelledby="support-story-title">
        <SupportReveal className="support-story-photo support-story-photo--team">
          <Image src="/assets/team/2026-borealis-team.jpg" alt="Deakin Rover Team with Borealis at the Australian Rover Challenge 2026" fill sizes="(max-width: 850px) 100vw, 56vw" />
        </SupportReveal>
        <SupportReveal className="support-story-copy">
          <p className="eyebrow">01 / The team behind the rover</p>
          <h2 id="support-story-title">Built together.<br />Driven further.</h2>
          <p>Deakin Rover brings together more than 40 students across Engineering, IT and Life &amp; Environmental Science to design, build and operate competition rovers. In 2026–27, we’re targeting all four Australian Rover Challenge tasks and a score of 300 points.</p>
        </SupportReveal>
      </section>

      <section className="support-levels page-section" id="benefits" aria-labelledby="support-levels-title">
        <SupportReveal className="support-levels-heading">
          <p className="eyebrow">02 / Partnership levels</p>
          <h2 id="support-levels-title">Find your place on <span>the team.</span></h2>
          <p>Support practical engineering, connect with students and grow alongside the Deakin Rover Team. Choose a starting point that works for your organisation.</p>
        </SupportReveal>
        <div className="support-levels-grid">
          {partnershipLevels.map((level) => (
            <SupportReveal className="support-level" key={level.name}>
              <article>
                <div className="support-level-title">
                  <p className="support-level-amount">{level.amount}</p>
                  <h3>{level.name}</h3>
                </div>
                <div className="support-level-detail">
                  <h4>What it supports</h4>
                  <ul>{level.contribution.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div className="support-level-detail">
                  <h4>Partner benefits</h4>
                  <ul>{level.benefits.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </article>
            </SupportReveal>
          ))}
        </div>
        <p className="support-levels-note">We welcome tailored, hybrid and multi-year partnerships that combine financial support with resources and expertise.</p>
      </section>

      <section className="support-contact page-section">
        <div className="support-contact-layout">
        <SupportReveal className="support-contact-panel">
          <p className="eyebrow">03 / Get in touch</p>
          <h2>Let’s build something together.</h2>
          <p className="support-contact-copy">Interested in supporting the team? We welcome conversations about sponsorship, equipment, technical expertise and other ways to collaborate.</p>
          <div className="support-contact-links">
            <ContactModalTrigger className="button button--light">Email the team <span aria-hidden="true">↗</span></ContactModalTrigger>
            <a className="instagram-post-view support-instagram-link" href="https://instagram.com/deakinroverteam"><span>Find us on Instagram ↗</span></a>
          </div>
        </SupportReveal>
        <SupportReveal className="support-contact-media">
          <picture>
            <source media="(prefers-reduced-motion: no-preference)" srcSet="/assets/support/borealis-in-action.gif" />
            <Image src="/assets/support/borealis-in-action-still.jpg" alt="Borealis rover on the field at the Australian Rover Challenge" width={426} height={240} />
          </picture>
        </SupportReveal>
        </div>
      </section>
    </main>
  );
}
