import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Security research & responsible disclosure",
  description:
    "How Muhammad Miran (miransec) does protection-first vulnerability research: scope checked first, WordPress plugin flaws verified in a local lab, private disclosure with exact evidence and a concrete fix.",
  alternates: { canonical: "/security" },
};

const principles = [
  {
    title: "Scope first",
    body: "Before any research I check for a bug bounty program, VDP, or security.txt and stay inside the published scope and rules. Where a program exists, reports go through its required channel.",
  },
  {
    title: "Passive by default",
    body: "Where no program exists, I observe public pages, forms, scripts, headers, and cookie flags only. No probing, payloads, logins, account creation, cart tampering, uploads, or fuzzing on live sites, and never other users' data.",
  },
  {
    title: "Lab-verified",
    body: "WordPress plugin vulnerabilities are confirmed in my own local lab with test accounts I control — never exploited on a live site. A passive observation is reported as exactly that, never dressed up as a confirmed bug.",
  },
  {
    title: "Private, fix-first disclosure",
    body: "Findings go privately to the owner with exact evidence, impact, and a concrete fix. Details are published only after a fix ships or the owner agrees. Credit, when offered, is as Muhammad Miran (miransec).",
  },
] as const;

const tools = [
  {
    name: "disclosure-checker",
    body: "Checks for a bounty program, VDP, or security.txt before any research begins.",
    tests: "21 tests",
  },
  {
    name: "headers-auditor",
    body: "Deep CSP/HSTS/cookie-flag audit with an A–F grade and copy-paste fix snippets.",
    tests: "29 tests",
  },
  {
    name: "lead-ranker",
    body: "Evidence-based HIGH/MEDIUM/LOW scoring of passive leads, with explainable rules and registry dedupe so nothing is reported twice.",
    tests: "22 tests",
  },
] as const;

const focusAreas = [
  "IDOR & broken access control",
  "Authentication & session flaws",
  "Business-logic and checkout flaws",
  "WordPress plugin vulnerabilities (lab-verified)",
  "Prompt injection & AI agent security",
  "Security headers, CSP, and cookie auditing",
] as const;

export default function SecurityPage() {
  return (
    <div className="container-page py-14 md:py-20">
      <p className="eyebrow-line font-mono-ui text-[11px] tracking-[0.12em] uppercase text-accent-fg mb-6 flex items-center">
        security research
      </p>
      <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-fg md:text-4xl">
        Protection-first vulnerability research
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fg-muted">
        I&apos;m Muhammad Miran (miransec), an AI engineer and security
        researcher in Quetta, Pakistan. This page is my working policy: how I
        research, how I report, and how to reach me about a vulnerability —
        yours or mine.
      </p>

      {/* Terminal panel */}
      <div className="mt-10 overflow-hidden rounded-lg border border-[#1e4630] bg-[#071009] shadow-[0_0_60px_rgba(0,255,136,0.05)]">
        <div className="flex items-center gap-2 border-b border-[#14301f] px-4 py-2.5 font-mono-ui text-[11px] text-[#2f6b47]">
          <span aria-hidden="true">● ● ●</span>
          <span className="ml-2">miransec@quetta: ~/security-research</span>
        </div>
        <div className="px-4 py-5 font-mono-ui text-[12.5px] leading-[1.9] text-[#9fd8b4] md:px-6 md:text-[13px]">
          <p>
            <span className="text-[#4ade80]">$</span> whoami
          </p>
          <p>
            <span className="text-[#eafff1]">Muhammad Miran (miransec)</span>{" "}
            — AI engineer · security researcher · remote, worldwide
          </p>
          <p className="mt-3">
            <span className="text-[#4ade80]">$</span> status
          </p>
          <p>
            <span className="text-[#4ade80]">
              ● open to security research roles, contract work, and audits
            </span>
          </p>
          <p className="mt-3">
            <span className="text-[#4ade80]">$</span> contact --disclosure
          </p>
          <p>
            <a
              href={siteConfig.email.href}
              className="text-[#eafff1] underline decoration-[#2f6b47] underline-offset-4 hover:decoration-[#4ade80]"
            >
              {siteConfig.email.address}
            </a>{" "}
            ·{" "}
            <a
              href="/.well-known/security.txt"
              className="text-[#eafff1] underline decoration-[#2f6b47] underline-offset-4 hover:decoration-[#4ade80]"
            >
              security.txt
            </a>
          </p>
        </div>
      </div>

      <section className="mt-14" aria-labelledby="principles-heading">
        <div className="flex items-center gap-3 border-b border-border pb-3 mb-6">
          <span className="section-accent-bar" aria-hidden="true" />
          <h2
            id="principles-heading"
            className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle"
          >
            how I research
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="rounded-md border border-border bg-surface px-5 py-4"
            >
              <h3 className="text-[14px] font-semibold text-fg">
                {principle.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">
                {principle.body}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 font-mono-ui text-[12px] leading-relaxed text-fg-subtle">
          {focusAreas.join(" · ")}
        </p>
      </section>

      <section className="mt-14" aria-labelledby="tools-heading">
        <div className="flex items-center gap-3 border-b border-border pb-3 mb-6">
          <span className="section-accent-bar" aria-hidden="true" />
          <h2
            id="tools-heading"
            className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle"
          >
            research tools I built
          </h2>
        </div>
        <ul className="space-y-3">
          {tools.map((tool) => (
            <li
              key={tool.name}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-md border border-border bg-surface px-5 py-4"
            >
              <div className="min-w-0">
                <p className="font-mono-ui text-[13px] text-fg">{tool.name}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">
                  {tool.body}
                </p>
              </div>
              <span className="font-mono-ui shrink-0 text-[11px] text-fg-subtle">
                {tool.tests} · MIT
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-fg-muted">
          Source lives in{" "}
          <a
            href="https://github.com/miransec/miransec/tree/main/tools"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-fg hover:underline"
          >
            github.com/miransec
          </a>{" "}
          — built from my own workflow, tested, and open source.
        </p>
      </section>

      <section className="mt-14" aria-labelledby="report-heading">
        <div className="flex items-center gap-3 border-b border-border pb-3 mb-6">
          <span className="section-accent-bar" aria-hidden="true" />
          <h2
            id="report-heading"
            className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle"
          >
            reporting a vulnerability
          </h2>
        </div>
        <div className="max-w-xl space-y-4 text-[14px] leading-relaxed text-fg-muted">
          <p>
            <span className="text-fg">Found something in my work?</span> Email{" "}
            <a
              href={siteConfig.email.href}
              className="text-accent-fg hover:underline"
            >
              {siteConfig.email.address}
            </a>{" "}
            with the affected page or repo, steps to reproduce, and the impact
            you observed. Good-faith reports are welcome: please avoid
            accessing other people&apos;s data, degrading the service, or
            publishing details before a fix is out. I&apos;ll acknowledge,
            fix, and credit you if you&apos;d like.
          </p>
          <p>
            <span className="text-fg">Received a report from me?</span> It
            will contain the exact evidence I observed, what I deliberately
            did not do, the impact, and a concrete fix. Nothing is published
            before your fix ships or you agree otherwise. If a finding is a
            false positive, tell me and I&apos;ll close it out cleanly — no
            pressure, no public claims.
          </p>
          <p>
            <span className="text-fg">Want a security review?</span> I take on
            headers/CSP/cookie audits with a graded report and fix snippets,
            access-control and IDOR reviews, and lab-verified WordPress plugin
            research. Same email — tell me what you&apos;re building.
          </p>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="credits-heading">
        <div className="flex items-center gap-3 border-b border-border pb-3 mb-6">
          <span className="section-accent-bar" aria-hidden="true" />
          <h2
            id="credits-heading"
            className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle"
          >
            acknowledgements
          </h2>
        </div>
        <p className="max-w-xl text-[14px] leading-relaxed text-fg-muted">
          Vendor credits and CVE IDs will be listed here as fixes ship and
          credits become public — nothing is listed before then.
        </p>
      </section>
    </div>
  );
}
