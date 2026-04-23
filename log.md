# webuild — session log

> Per `.claude/skills/webuild-workflow/SKILL.md`: every planner phase appends a **Plan** entry; every evaluator phase appends an **Implementation** entry. A SessionEnd hook also appends a timestamp marker as a safety net.

## 2026-04-19 — Plan: routed i18n (en + zh-CN) + repo-local log

- **Task:** Add language-switch feature (English + Chinese Simplified). Create a repo-local `log.md` and enforce updates on every plan and implementation session.
- **Plan file:** `/Users/ddctu/.claude/plans/read-again-expressive-dawn.md`
- **Approach:** Canonical Next.js 16 routed i18n — move all `app/*` routes under `app/[lang]/*`, add `proxy.ts` for locale redirects, ship `dictionaries.ts` + `en.json` / `zh-CN.json`, build a `<Link>`-based switcher in the site header. Extend `webuild-workflow` skill with Plan/Implementation templates and mirror the SessionEnd hook for `./log.md`.
- **In-scope translations:** header nav, footer chrome, `/not-found`, home + handyman page metadata. Marketing components stay English this PR.
- **Out of scope:** marketing component copy, other 4 category metadata, detail pages, locale-aware formatting, persisted locale cookie.
- **Assumptions confirmed:** locales `en` + `zh-CN`; log enforcement = rule + SessionEnd hook (no UserPromptSubmit reminder).
- **Follow-ups reserved:** dict keys present for all components so progressive translation is a drop-in.

## 2026-04-19 — Implementation: routed i18n (en + zh-CN) + repo-local log

- **Task:** Add language-switch feature (English + Chinese Simplified) with shareable `/en/*` and `/zh-CN/*` URLs; create repo-local `log.md` and enforce plan+implementation entries.
- **Plan:** see prior Plan entry (2026-04-19) and `/Users/ddctu/.claude/plans/read-again-expressive-dawn.md`.
- **Files touched:**
  - i18n infra: `proxy.ts` (new), `next.config.ts` (enabled `experimental.globalNotFound`), `app/[lang]/dictionaries.ts` (new), `app/[lang]/dictionaries/en.json` (new), `app/[lang]/dictionaries/zh-CN.json` (new).
  - Route migration: all of `app/*` moved under `app/[lang]/*` (`layout.tsx`, `page.tsx`, `not-found.tsx`, `agents/`, `handyman/`, `logistics/`, `storage/`, `suppliers/`).
  - Layout/pages: `app/[lang]/layout.tsx` (accept `params`, `hasLocale`+`notFound`, dict-driven `generateMetadata`, pass `lang` to header/footer), `app/[lang]/handyman/page.tsx` (dict-driven `generateMetadata`), `app/[lang]/not-found.tsx` (client component, localized via `usePathname`).
  - Components: `components/layout/language-switcher.tsx` (new, client), `components/layout/site-header.tsx` (async, accepts `lang`, pulls dict, renders switcher), `components/layout/site-footer.tsx` (async, accepts `lang`, pulls dict, interpolates `{year}`).
  - 404 fallback: `app/global-not-found.tsx` (new) — needed because root layout lives under a top-level dynamic segment (per Next 16 docs).
  - Enforcement: `.claude/skills/webuild-workflow/SKILL.md` (Plan + Implementation templates, dual-log rule), `.claude/settings.json` (SessionEnd hook mirrored to `./log.md`), `./log.md` (new, this file).
- **Validation:**
  - `npx tsc --noEmit` — clean (exit 0).
  - `npm run lint` — clean (exit 0).
  - `npm run dev` + curl probes — green across: `/` → 307 `/en`; `/en` and `/zh-CN` render with correct `<html lang>`; nav labels translate (Suppliers ↔ 供应商 etc); switcher preserves path (`/zh-CN/handyman` ↔ `/en/handyman`); `aria-current` active state; handyman `<title>` is "工匠服务 — BuildConnect" / "Handyman Services — BuildConnect"; unmatched URLs return 404 with localized copy via `global-not-found.tsx`; `Accept-Language: fr` falls back to `/en`; `Accept-Language: zh-CN` lands on `/zh-CN`.
- **Outcome:** done — switcher working end-to-end, both locales render with correct chrome, 404s localized.
- **Follow-ups:**
  - Translate marketing components (`Hero`, `CategoryIndex`, `ValueProps`, `StatsBand`, `SupplierSpotlight`, `CtaBanner`) — keys already reserved.
  - Translate metadata for the other 4 categories (`agents`, `logistics`, `storage`, `suppliers`).
  - Persist locale preference in a cookie (currently only inferred from URL + `Accept-Language` on first visit).
  - Playwright MCP screenshots — not executed this session; requires a Claude Code restart to surface the newly-registered MCP tools.

---
## session-end 2026-04-19 12:19:04 EDT
cwd: /Users/ddctu/git/webuild
