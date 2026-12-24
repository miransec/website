import Link from "next/link";
import { SystemCard } from "@/components/SystemCard";
import { HeroTagline } from "@/components/HeroTagline";
import { getFeaturedProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { atlascoreScreenshotSrc } from "@/lib/atlascore-screenshots";
import { averqenScreenshotSrc } from "@/lib/averqen-screenshots";

export default function HomePage() {
  const featured = getFeaturedProjects();
  const atlasDashboard = atlascoreScreenshotSrc("dashboard.png");
  const averqenHeroImage = averqenScreenshotSrc("dashboard.png");

  return (
    <div className="container-wide py-12 md:py-16">
      {/* ── HERO ── */}
      <section className="fade-in max-w-2xl">
        {/* Eyebrow */}
        <p className="eyebrow-line font-mono-ui text-[11px] tracking-[0.12em] uppercase text-accent-fg mb-5 flex items-center">
          AI engineer · security researcher
        </p>

        {/* Name — gradient */}
        <h1
          className="font-display font-bold leading-[0.92] tracking-[-0.03em]"
          style={{
            fontSize: "clamp(44px, 7vw, 76px)",
            background: "linear-gradient(135deg, #ffffff 0%, #e8e8e8 40%, #a8c8e8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {siteConfig.fullName}
        </h1>

        {/* Tagline */}
        <p className="fade-in-up mt-6 max-w-lg text-[15px] leading-relaxed text-fg-muted md:text-base">
          <HeroTagline
            base="AI engineer building "
            lines={[
              "secure, intelligent systems.",
              "production-grade RAG pipelines.",
              "database-enforced AI isolation.",
              "grounded generation with citations.",
              "evaluation as a release gate.",
            ]}
          />
        </p>

        {/* Summary */}
        <p className="fade-in-up mt-3 max-w-lg text-[13px] leading-relaxed text-fg-subtle md:text-[14px]">
          {siteConfig.summary}
        </p>

        {/* CTAs */}
        <div className="fade-in-up mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/projects"
            className="font-mono-ui text-[12px] rounded-md px-4 py-2 text-canvas bg-accent-fg transition-all duration-200 hover:shadow-[0_0_20px_var(--accent-glow)] hover:-translate-y-px"
          >
            View work →
          </Link>
          <a
            href={siteConfig.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-ui text-[12px] rounded-md px-4 py-2 border border-border-strong text-fg-subtle transition-colors duration-200 hover:text-fg hover:border-fg-subtle"
          >
            GitHub
          </a>
          <Link
            href="/resume"
            className="font-mono-ui text-[12px] rounded-md px-4 py-2 border border-border-strong text-fg-subtle transition-colors duration-200 hover:text-fg hover:border-fg-subtle"
          >
            Resume
          </Link>
          <Link
            href="/contact"
            className="font-mono-ui text-[12px] rounded-md px-4 py-2 border border-border-strong text-fg-subtle transition-colors duration-200 hover:text-fg hover:border-fg-subtle"
          >
            Contact
          </Link>
        </div>

        {/* Availability */}
        <p className="fade-in-up mt-5 font-mono-ui text-[11px] text-fg-subtle flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              background: "var(--green)",
              boxShadow: "0 0 8px var(--green)",
              animation: "accent-pulse 2s ease-in-out infinite",
            }}
            aria-hidden="true"
          />
          {siteConfig.availability}
        </p>
      </section>

      {/* ── SELECTED SYSTEMS ── */}
      <section className="mt-14 md:mt-16" aria-labelledby="systems-heading">
        <div className="flex items-center gap-3 border-b border-border pb-3 mb-6">
          <span className="section-accent-bar" aria-hidden="true" />
          <h2
            id="systems-heading"
            className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle"
          >
            selected systems
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {featured.map((project, i) => {
            const index = String(i + 1).padStart(2, "0");

            if (project.slug === "averqen") {
              return (
                <SystemCard
                  key={project.slug}
                  index={index}
                  project={project}
                  image={
                    averqenHeroImage
                      ? {
                          src: averqenHeroImage,
                          alt: "Averqen security dashboard",
                        }
                      : undefined
                  }
                  placeholderLabel="averqen / security investigation platform"
                  panelItems={[
                    "Deterministic detection + correlation",
                    "Grounded AI investigation with citations",
                    "Threat intelligence + MITRE ATT&CK",
                    "Policy-controlled simulated response",
                  ]}
                  className="md:col-span-2"
                />
              );
            }

            if (project.slug === "vaanidesk") {
              return (
                <SystemCard
                  key={project.slug}
                  index={index}
                  project={project}
                  image={{
                    src: "/projects/vaanidesk/home.png",
                    alt: "VaaniDesk product homepage",
                  }}
                />
              );
            }

            return (
              <SystemCard
                key={project.slug}
                index={index}
                project={project}
                image={
                  atlasDashboard
                    ? {
                        src: atlasDashboard,
                        alt: "AtlasCore workspace dashboard with sidebar navigation",
                      }
                    : undefined
                }
                placeholderLabel="atlascore / workspace ui v2"
                panelItems={[
                  "FORCE RLS + restricted DB role",
                  "Hybrid FTS + pgvector retrieval",
                  "Evidence-first Ask AI",
                  "Workspace selector + admin surfaces",
                ]}
              />
            );
          })}
        </div>
      </section>

      {/* ── SECURITY RESEARCH ── */}
      <section className="mt-14 md:mt-16" aria-labelledby="security-heading">
        <div className="flex items-center gap-3 border-b border-border pb-3 mb-6">
          <span className="section-accent-bar" aria-hidden="true" />
          <h2
            id="security-heading"
            className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle"
          >
            security research
          </h2>
        </div>
        <p className="max-w-2xl text-[14px] leading-relaxed text-fg-muted">
          Protection-first, fully legal vulnerability research. Before any
          research I check for a bounty program, VDP, or security.txt and stay
          inside published scope; where no program exists, I observe public
          pages only and report findings privately to the owner with exact
          evidence, impact, and a concrete fix. WordPress plugin
          vulnerabilities are verified in my own local lab, never on live
          sites. Details are published only after a fix ships.
        </p>
        <p className="mt-4 font-mono-ui text-[12px] leading-relaxed text-fg-subtle">
          IDOR &amp; broken access control · authentication/session flaws ·
          business-logic and checkout flaws · WordPress plugin vulnerabilities
          (lab-verified) · prompt injection &amp; AI agent security · security
          headers, CSP, and cookie auditing
        </p>
        <ul className="mt-6 space-y-3 text-[13px] leading-relaxed text-fg-muted">
          <li>
            <span className="font-mono-ui text-fg">lead-ranker</span> —
            evidence-based HIGH/MEDIUM/LOW passive-lead scoring with
            explainable rules and registry dedupe · 22 tests
          </li>
          <li>
            <span className="font-mono-ui text-fg">headers-auditor</span> —
            deep CSP/HSTS/cookie-flag audit with A–F grade and fix snippets ·
            29 tests
          </li>
          <li>
            <span className="font-mono-ui text-fg">disclosure-checker</span>{" "}
            — checks for a bounty program, VDP, or security.txt before any
            research · 21 tests
          </li>
        </ul>
        <p className="mt-6 text-[13px] leading-relaxed text-fg-muted">
          Found something, or want a security review?{" "}
          <a
            href={siteConfig.email.href}
            className="text-accent-fg hover:underline"
          >
            {siteConfig.email.address}
          </a>{" "}
          — good-faith reports stay private until a fix is out.
        </p>
      </section>

      {/* ── HIRE ME ── */}
      <section className="mt-14 md:mt-16" aria-labelledby="hire-heading">
        <div className="flex items-center gap-3 border-b border-border pb-3 mb-6">
          <span className="section-accent-bar" aria-hidden="true" />
          <h2
            id="hire-heading"
            className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle"
          >
            hire me
          </h2>
        </div>
        <p className="max-w-2xl text-[14px] leading-relaxed text-fg-muted">
          Available for remote roles, contract, and freelance projects —
          2,400+ passing tests across the three systems above.
        </p>
        <ul className="mt-6 space-y-3 text-[13px] leading-relaxed text-fg-muted">
          <li>
            <span className="text-fg">RAG chatbot over your documents</span> —
            hybrid retrieval (full-text + pgvector), cited answers, abstention
            when evidence is weak, tenant isolation enforced at the database
            level.
          </li>
          <li>
            <span className="text-fg">AI agent automation</span> — controlled
            tool calling with authorization outside the prompt, idempotency,
            and human approval gates for sensitive actions.
          </li>
          <li>
            <span className="text-fg">Python backend APIs</span> — FastAPI +
            PostgreSQL + Redis, RBAC, rate limiting, audit logging, tested
            with pytest and Playwright.
          </li>
          <li>
            <span className="text-fg">Security audit</span> —
            security-headers/CSP/cookie review with a graded report and fix
            snippets; access-control and IDOR review of your web app or API.
          </li>
        </ul>
        <p className="mt-6 text-[13px] leading-relaxed text-fg-muted">
          Tell me what you&apos;re building:{" "}
          <a
            href={siteConfig.email.href}
            className="text-accent-fg hover:underline"
          >
            {siteConfig.email.address}
          </a>
        </p>
      </section>

      {/* ── CURRENTLY ── */}
      <section
        className="mt-12 border-t border-border pt-8 md:mt-14"
        aria-labelledby="currently-heading"
      >
        <h2
          id="currently-heading"
          className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle"
        >
          currently
        </h2>
        <p className="mt-3 font-mono-ui text-sm text-fg-muted">
          {siteConfig.currently}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href={siteConfig.email.href}
            className="font-mono-ui text-sm text-accent-fg transition-colors duration-200 hover:underline"
          >
            {siteConfig.email.address}
          </a>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-ui text-sm text-fg-subtle transition-colors duration-200 hover:text-fg"
            >
              GitHub ↗
            </a>
            {siteConfig.linkedin.href ? (
              <a
                href={siteConfig.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-ui text-sm text-fg-subtle transition-colors duration-200 hover:text-fg"
              >
                LinkedIn ↗
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
