# Thryve HQ Web

Initial application foundation for Thryve HQ, built with Next.js, TypeScript, the App Router, and Tailwind CSS.

## Local development

```bash
pnpm install
pnpm dev
```

Quality checks:

```bash
pnpm lint
pnpm test
pnpm build
```

## Routes

- `/` — landing page
- `/assessment` — accessible multi-step UI prototype
- `/results` — deterministic results report for the current locally saved session
- `/founding-partners` — Founding Partner and Executive Business Review pathway
- `/privacy` — privacy and responsible-AI principles

## Assessment architecture

Approved V1 business logic is isolated under:

- `data/assessment/questions`
- `data/assessment/recommendations`
- `lib/assessment/scoring`
- `lib/assessment/dependencies`
- `lib/assessment/timeline`
- `lib/assessment/results`

The V1 engine implements the approved 24-question assessment, scoring, classifications, recommendation-state mapping, dependency flags, deterministic priority ranking, timeline capacity, foundational sequencing, and CTA routing. Assessment sessions persist only in browser-local storage and are not submitted to Thryve HQ or any third party.

No production database, CRM integration, or external AI API is included.

See [docs/business-rule-ambiguities.md](docs/business-rule-ambiguities.md) for specification areas that remain intentionally un-inferred pending approval.
