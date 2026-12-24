import type { ResumeLine } from "@/lib/resume-pdf";

/**
 * Public resume served at /resume.pdf.
 * Deliberately no phone number — this copy is on the open web.
 * Keep numbers in sync with src/data/projects.ts and the GitHub profile.
 */
export const resumeLines: ResumeLine[] = [
  { text: "Muhammad Miran", size: 22, bold: true },
  {
    text: "AI Engineer | Agentic Systems - RAG - Python Backend - Security Research",
    size: 11,
    gapBefore: 2,
  },
  {
    text: "Quetta, Pakistan (remote worldwide, UTC+5) - contact@muhammadmiran.com",
    size: 10,
    muted: true,
  },
  {
    text: "Portfolio: muhammadmiran.com - GitHub: github.com/miransec",
    size: 10,
    muted: true,
  },

  { text: "Summary", size: 12.5, bold: true, gapBefore: 14 },
  {
    text: "AI engineer building production-oriented systems where models operate inside reliable",
  },
  {
    text: "backend, retrieval, authorization, and security boundaries. Shipped three tested systems",
  },
  {
    text: "solo - a security-investigation platform (1,493 tests), a multi-tenant RAG infrastructure",
  },
  {
    text: "(709 backend tests), and a multilingual AI support platform (206 backend tests, 113/113",
  },
  {
    text: "evals) - plus three tested open-source security tools. Also does protection-first",
  },
  {
    text: "vulnerability research: scope checked first, WordPress plugin flaws verified in a local",
  },
  {
    text: "lab, private disclosure with exact evidence and a concrete fix.",
  },
  {
    text: "Open to remote AI Engineer / LLM & RAG / Python Backend / Security Researcher roles,",
    gapBefore: 4,
  },
  { text: "contract, and freelance work." },

  { text: "Skills (evidenced in shipped repos)", size: 12.5, bold: true, gapBefore: 14 },
  {
    text: "- AI/LLM: RAG (hybrid FTS + pgvector, Reciprocal Rank Fusion), embeddings, grounded",
  },
  {
    text: "  answering with citations/abstention, controlled agent tool calling, human-approval",
  },
  {
    text: "  gates, prompt-injection defenses, deterministic evaluation suites, provider integration",
  },
  {
    text: "- Backend: Python 3.12, FastAPI, PostgreSQL (FORCE RLS multi-tenancy), SQLAlchemy,",
  },
  {
    text: "  Alembic, Redis (sessions, rate limiting), REST/OpenAPI, RBAC, MFA, scoped API keys,",
  },
  { text: "  audit logging" },
  { text: "- Frontend: Next.js (App Router), TypeScript, Tailwind CSS" },
  {
    text: "- Engineering: Docker/Compose, GitHub Actions CI, pytest, Ruff, mypy (strict),",
  },
  { text: "  Playwright E2E, Vitest, Vercel deployment" },
  {
    text: "- Security: application security research (IDOR/broken access control, auth/session,",
  },
  {
    text: "  business logic), WordPress plugin lab research, CSP/HSTS/cookie auditing, SSRF",
  },
  { text: "  defenses, MITRE ATT&CK mapping, disclosure/security.txt checking" },

  { text: "Projects", size: 12.5, bold: true, gapBefore: 14 },
  {
    text: "Averqen - AI-assisted security investigation platform - github.com/miransec/averqen",
    bold: true,
  },
  {
    text: "- Deterministic detection/correlation, FORCE RLS tenant isolation on 27 tables,",
  },
  { text: "  58 OpenAPI paths" },
  {
    text: "- Grounded AI investigator: evidence citations, claim scoring, abstention, MITRE",
  },
  { text: "  ATT&CK mapping; AI never acts as the authorization boundary" },
  {
    text: "- Policy-controlled simulated response with human approval; MFA, scoped API keys,",
  },
  { text: "  Redis rate limiting, hash-chained audit records" },
  { text: "- 1,493 tests passed, 0 failed (v1.0.0)" },

  {
    text: "AtlasCore - Secure enterprise AI / multi-tenant RAG - github.com/miransec/atlascore",
    bold: true,
    gapBefore: 8,
  },
  {
    text: "- Database-enforced tenant isolation (FORCE RLS + restricted runtime role),",
  },
  { text: "  workspace-scoped knowledge, hybrid retrieval with reranking" },
  {
    text: "- Evidence-gated answering with citation validation and abstention;",
  },
  { text: "  OpenAI/Anthropic/deterministic providers" },
  { text: "- 709 backend tests passed - 100% deterministic evaluation pass rate" },

  {
    text: "VaaniDesk - Multilingual AI customer-support platform - github.com/miransec/vaanidesk",
    bold: true,
    gapBefore: 8,
  },
  {
    text: "- Controlled agents and business actions, access-controlled hybrid RAG, idempotency,",
  },
  { text: "  prompt-injection defenses" },
  {
    text: "- 206 backend tests - 113/113 deterministic evals (40 security-critical, 0 failures)",
  },
  { text: "  - 14 Playwright E2E" },

  {
    text: "Security research tools (MIT, github.com/miransec/miransec tools/)",
    bold: true,
    gapBefore: 8,
  },
  {
    text: "- headers-auditor - deep CSP/HSTS/cookie audit, A-F grade, fix snippets (29 tests)",
  },
  {
    text: "- disclosure-checker - bounty/VDP/security.txt detection before research (21 tests)",
  },
  {
    text: "- lead-ranker - evidence-based passive-lead scoring, explainable rules (22 tests)",
  },
  {
    text: "Portfolio - muhammadmiran.com (Next.js 15, TypeScript, Tailwind v4, Vitest +",
    gapBefore: 8,
  },
  { text: "Playwright, Vercel) - security policy at muhammadmiran.com/security" },
];
