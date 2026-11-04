# hr_fe

Next.js 16 frontend for an interview-application system.

## Setup

```bash
npm install
```

Set `API_PROXY_TARGET` in `.env.local` to your backend origin (e.g. `http://127.0.0.1:8000`).

## Run

```bash
npm run dev
```

## Test

```bash
npm run lint
```

No automated tests yet.

## Architecture

**Data model**

```
Candidate ──< Application >── Role ──< Question
                    │
                    └──< Answer ── Evaluation
```

**Answer → Score**

Candidate submits answer → backend persists it → AI grader writes `Evaluation.ai_score` → HR optionally overrides `final_score`.

**Not built**

No auth, no audio upload UI, no evaluation review screen, no test suite, no CI/CD.
