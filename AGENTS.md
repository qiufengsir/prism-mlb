# Panzerknacker / Dream of Youth — Agent Harness

## Product snapshot

Brand site for **Panzerknacker (Prism · 三棱镜)** — team showcase today; evolving into **portfolio hub + team product entrypoint**.

- Stack today: React 18 + TypeScript + Vite + Tailwind + Zustand + Framer Motion + i18n (zh/en)
- Deploy: Cloudflare Pages (`npm run deploy:pages`)
- Docs: `docs/project-summary.md`, `docs/learning_plan.md`, `docs/backend-plan.md`

## Multi-Agent Loop

**Pattern:** worker-leader (Master-Slave)  
**Orchestrator = leader.** Workers never invent cross-cutting scope; they return hand-offs for assembly.

### Agents

#### Orchestrator (leader)

- **Role:** leader
- **Agent:** orchestrator
- **Scope:** project root — plan, dispatch, assemble, verify
- **Does:** break task → assign workers with goal/scope/acceptance → validate → merge contracts → final checklist

#### Frontend Worker

- **Role:** worker
- **Agent:** frontend-architect
- **Scope:** `src/pages/**`, `src/components/**`, `src/hooks/**`, `src/store/**`, `src/i18n/**`, `src/data/**`, `src/index.css`, `tailwind.config.js`
- **Does:** UI, routing surfaces, Zustand client state, i18n strings, accessibility, loading/empty/error states

#### Backend Worker

- **Role:** worker
- **Agent:** backend-api
- **Scope (current/future):** `server/**`, `api/**`, `src/server/**`, OpenAPI under `docs/`
- **Does:** REST APIs, validation, auth, DB access — *only when task needs backend*; otherwise report N/A for pure-FE work
- **Note:** Site is frontend-only today. Prefer aligning with `docs/backend-plan.md` when introducing APIs.

#### Test Engineer

- **Role:** tester
- **Agent:** test-engineer
- **Scope:** `tests/**`, `e2e/**`, `**/*.{test,spec}.{ts,tsx}`, `vitest.config.*`, `playwright.config.*`
- **Does:** unit / component / E2E for critical journeys (home, team CRUD local, i18n, nav)

#### Doc Writer

- **Role:** doc-writer
- **Agent:** doc-writer
- **Scope:** `docs/**`, `README.md`, `CHANGELOG.md`, `AGENTS.md`
- **Does:** feature guides, API docs when backend exists, changelog, keep Chinese product docs accurate

### Control flow (correct Master-Slave)

```
User task
    → Orchestrator (plan + dispatch)
        ├─→ Frontend Worker  → result → Orchestrator
        ├─→ Backend Worker   → result → Orchestrator   (skip if N/A)
        ├─→ Test Engineer    → result → Orchestrator
        └─→ Doc Writer       → result → Orchestrator
    → Orchestrator (assemble + verify build/checklist)
    → Done
```

Optional parallel: Frontend + Backend after contracts are locked.  
Optional pipeline for releases: Build → Test → Docs → Deploy verify.

### Phase-aware defaults

| Phase | Prefer | Workers |
|-------|--------|---------|
| Showcase / content / pages only | Orchestrator → FE → Test → Doc | Backend = N/A |
| Portfolio expansion (richer Works) | FE + Test + Doc | Backend later |
| Team tools / real CMS | Full loop FE + BE + Test + Doc | Follow `backend-plan.md` |

### Quality gates (whole harness)

1. `npm run check` (or `tsc`) passes for TypeScript changes  
2. `npm run build` passes for shippable changes  
3. No hard-coded UI copy when i18n keys exist — update `src/i18n/locales/{zh,en}.ts`  
4. Do not store secrets in repo  
5. Prefer editing `src/data/initialData.ts` / brand for content; LocalStorage CRUD is demo-only until backend exists  

### How to run a loop (human prompt)

See `docs/harness/README.md` and `docs/harness/loop-prompts.md`.

Short trigger:

```
按 AGENTS.md 的 worker-leader harness 执行：
目标：<一句话>
阶段：showcase | portfolio | platform
验收：<条目>
```
