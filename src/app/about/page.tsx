import type { Metadata } from "next";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { ResumeCta } from "@/components/ResumeCta";
import { skillCategories } from "@/data/projects";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Muhammad Miran — AI engineer and security researcher focused on systems where models work inside reliable backend and security boundaries.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container-page py-14 md:py-20">
      <p className="eyebrow-line font-mono-ui text-[11px] tracking-[0.12em] uppercase text-accent-fg mb-6 flex items-center">
        about
      </p>

      <div className="flex items-start gap-5">
        <ProfileAvatar size={64} className="shrink-0" />
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-fg md:text-4xl">
            {siteConfig.fullName}
          </h1>
          <p className="mt-1 font-mono-ui text-xs text-fg-subtle">
            AI engineering · security research · Quetta, Pakistan (UTC+5)
          </p>
        </div>
      </div>

      <div className="mt-10 max-w-xl space-y-4 text-[15px] leading-relaxed text-fg-muted">
        <p>
          I&apos;m an AI engineer focused on building systems that combine model
          capability with strong backend and security boundaries.
        </p>
        <p>{siteConfig.aboutBlurb}</p>
        <p>
          I&apos;m especially interested in the intersection of AI engineering
          and cybersecurity. My recent work on Averqen focuses on AI-assisted
          security investigation: deterministic detection and authorization
          boundaries around grounded model analysis, so AI can help explain
          evidence without becoming the security boundary itself.
        </p>
        <p>
          Alongside building, I research vulnerabilities — WordPress plugin
          flaws verified in my own local lab, plus access-control, auth, and
          AI-agent security issues — and report them privately to owners with
          exact evidence, impact, and a concrete fix. Details are published
          only after a fix ships.
        </p>
        <p>
          I&apos;m open to remote AI Engineer / Security Researcher roles and
          contract work, working worldwide from Quetta, Pakistan (UTC+5) —
          comfortable overlap with Gulf and EU hours, async-first with US
          teams.
        </p>
      </div>

      <div className="mt-8">
        <ResumeCta />
      </div>

      <section className="mt-14">
        <div className="flex items-center gap-3 border-b border-border pb-3 mb-6">
          <span className="section-accent-bar" aria-hidden="true" />
          <h2 className="font-mono-ui text-[10px] tracking-[0.14em] uppercase text-fg-subtle">
            skills
          </h2>
        </div>
        <dl className="space-y-5">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <dt className="font-mono-ui text-xs text-fg-subtle">
                {category.title}
              </dt>
              <dd className="mt-1 text-sm text-fg-muted">
                {category.skills.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-12 space-y-2 font-mono-ui text-xs">
        <a
          href={siteConfig.email.href}
          className="block text-accent-fg hover:underline"
        >
          {siteConfig.email.address}
        </a>
        <a
          href={siteConfig.github.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-fg-subtle hover:text-fg"
        >
          GitHub →
        </a>
        {siteConfig.linkedin.href ? (
          <a
            href={siteConfig.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-fg-subtle hover:text-fg"
          >
            LinkedIn →
          </a>
        ) : null}
      </div>
    </div>
  );
}
