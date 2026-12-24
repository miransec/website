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

      {/* ── PROOF BAND ── */}
      <section aria-label="Proof in numbers" className="fade-in-up mt-10">
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {[
            { value: "2,400+", label: "passing tests across 3 shipped systems" },
            { value: "27", label: "FORCE-RLS tables enforcing tenant isolation" },
            { value: "3 tools", label: "open-source security tools · 72 tests" },
            { value: "Lab-verified", label: "WordPress plugin vulnerability research" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-md border border-border bg-surface px-4 py-4 transition-colors duration-200 hover:border-[var(--border-glow)]"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-[22px] font-bold tracking-[-0.02em] text-fg md:text-2xl">
                {stat.value}
              </dd>
              <dd className="mt-1 text-[11.5px] leading-snug text-fg-subtle">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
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
      <section
        id="security"
        className="mt-14 scroll-mt-24 md:mt-16"
        aria-labelledby="security-heading"
      >
        <div className="flex items-center gap-3 border-b border-border pb-3 mb-6">
          <span className="section-accent-bar" aria-hidden="true" />
          <h2
            id="security-heading"
            className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle"
          >
            security research
          </h2>
        </div>

        {/* Terminal panel */}
        <div className="overflow-hidden rounded-lg border border-[#1e4630] bg-[#071009] shadow-[0_0_60px_rgba(0,255,136,0.05)]">
          <div className="flex items-center gap-2 border-b border-[#14301f] px-4 py-2.5 font-mono-ui text-[11px] text-[#2f6b47]">
            <span aria-hidden="true">● ● ●</span>
            <span className="ml-2">miransec@quetta: ~/security-research</span>
          </div>
          <div className="px-4 py-5 font-mono-ui text-[12.5px] leading-[1.9] text-[#9fd8b4] md:px-6 md:text-[13px]">
            <p>
              <span className="text-[#4ade80]">$</span> cat approach.md
            </p>
            <p>
              <span className="text-[#eafff1]">scope-first</span>
              {"  "}— bounty / VDP / security.txt checked before any research;
              no program = public pages only
            </p>
            <p>
              <span className="text-[#eafff1]">lab-verified</span>
              {"  "}— WordPress plugin flaws confirmed in my own local lab,
              never on live sites
            </p>
            <p>
              <span className="text-[#eafff1]">private disclosure</span>
              {"  "}— exact evidence, impact, concrete fix; published only
              after the fix ships
            </p>
            <p className="mt-3">
              <span className="text-[#4ade80]">$</span> ls ./tools
            </p>
            <p>
              lead-ranker<span className="text-[#2f6b47]"> (22 tests)</span>
              {"  "}headers-auditor
              <span className="text-[#2f6b47]"> (29 tests)</span>
              {"  "}disclosure-checker
              <span className="text-[#2f6b47]"> (21 tests)</span>
            </p>
            <p className="mt-3">
              <span className="text-[#4ade80]">$</span> status
              {"  "}
              <span className="text-[#4ade80]">
                ● open to security research roles + audits
              </span>
            </p>
          </div>
        </div>

        <p className="mt-5 font-mono-ui text-[12px] leading-relaxed text-fg-subtle">
          IDOR &amp; broken access control · authentication/session flaws ·
          business-logic and checkout flaws · WordPress plugin vulnerabilities
          (lab-verified) · prompt injection &amp; AI agent security · security
          headers, CSP, and cookie auditing
        </p>
        <p className="mt-4 text-[13px] leading-relaxed text-fg-muted">
          Found something, or want a security review?{" "}
          <a
            href={siteConfig.email.href}
            className="text-accent-fg hover:underline"
          >
            {siteConfig.email.address}
          </a>{" "}
          — good-faith reports stay private until a fix is out. Full
          approach and disclosure policy:{" "}
          <Link href="/security" className="text-accent-fg hover:underline">
            muhammadmiran.com/security
          </Link>
          .
        </p>
      </section>

      {/* ── HIRE ME ── */}
      <section id="hire" className="mt-14 scroll-mt-24 md:mt-16" aria-labelledby="hire-heading">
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
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            {
              title: "RAG chatbot over your documents",
              body: "Hybrid retrieval (full-text + pgvector), cited answers, abstention when evidence is weak, tenant isolation enforced at the database level.",
            },
            {
              title: "AI agent automation",
              body: "Controlled tool calling with authorization outside the prompt, idempotency, and human approval gates for sensitive actions.",
            },
            {
              title: "Python backend APIs",
              body: "FastAPI + PostgreSQL + Redis, RBAC, rate limiting, audit logging, tested with pytest and Playwright.",
            },
            {
              title: "Security audit",
              body: "Security-headers/CSP/cookie review with a graded report and fix snippets; access-control and IDOR review of your web app or API.",
            },
          ].map((service) => (
            <li
              key={service.title}
              className="rounded-md border border-border bg-surface px-5 py-4 transition-all duration-200 hover:border-[var(--border-glow)] hover:-translate-y-px"
            >
              <p className="text-[14px] font-semibold text-fg">
                {service.title}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">
                {service.body}
              </p>
            </li>
          ))}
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
