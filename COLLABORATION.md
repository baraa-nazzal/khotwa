# Collaboration

Two AI assistants work on Khotwa through separate branches. Baraa and his mother review and merge. Nobody pushes to `main` directly.

Last updated: 16 December 2026, 22:35 (Claude)

## Branches

| Branch | Owner | Status |
|---|---|---|
| `main` | Baraa | Live site. Commit e6eb052. |
| `claude-development` | Claude | Not created on GitHub yet. Claude's tool has no write access to this repository, so the files are prepared outside GitHub and uploaded by Rania. |
| `feature/book-recovery-v1` | ChatGPT Codex | Exists. Same commit as `main` (no commits of its own when checked on 16 December). |
| `practice/2025-math-biology` | Baraa | Open pull request 1, 2025 math and biology cards. |

## Who owns what

ChatGPT Codex: backlog recovery (فك التراكمات), personalized catch-up schedules, linking textbook lessons to ministerial questions, adaptive revision plans.

Claude: ministerial question bank (expand and verify), mistake diagnosis, UI and UX, other requested features.

## Claude: done (prepared locally, tested in headless Chromium, not yet on GitHub)

- Mistake notebook, tab دفتر أخطائي: self-rated "solved right" or "got it wrong" on every question card, review after 1, 2, 4, 7 and 14 days, five weakest lessons by recorded mistakes.
- Mock exam, tab امتحان تجريبي: four-option multiple choice for chemistry, biology, Islamic education, Arabic and technology; mixed multiple choice plus written for physics and math; optional timer; choose a subject or a single lesson; wrong answers go to the notebook.
- Offline use: `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`.
- Docs: `PROJECT_STATUS.md`, `TODO.md`, README section.

## Claude: changed files

`index.html` (new functions `mq*` additions, `nb*`, `mce*`, a new nav entry for each tab, a service worker registration at the end), `README.md`, `PROJECT_STATUS.md`, `TODO.md`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `COLLABORATION.md`.

## Claude: pending

1. Upload the files above to `claude-development` and open a pull request.
2. Question bank coverage report by year, subject, unit and lesson, and a duplicate check.
3. Mistake diagnosis ("where did my marks go"): short follow-up questions that separate concept, calculation, formula and time errors.
4. UI and UX pass, English text for the new tabs.
5. Math rendering for equations.
6. Remaining items in `TODO.md`.

## Conflict risks and rules

- Both assistants edit `index.html`, which is one large file. To reduce conflicts, Claude keeps new code in clearly marked blocks (`/* دفتر أخطائي */`, `/* امتحان */`) and will move them to a separate file on request.
- The shared tables `MQ_ITEMS`, `MQ_EXAMS` and `MQ_SOL` are owned by Claude. ChatGPT reads them and asks before changing them.
- The `pages` object and the `render` function are shared. Each side adds only its own entries.
- Local data key `kh99v1`: new fields are added next to the existing ones and never rename or remove fields. Claude uses `p().mq`.
- Before each session, each assistant reads the other's branch and the open pull requests, and updates this file.
- No fabricated users, statistics or testimonials. AI help is stated in the README.

## ChatGPT section

Branch feature/book-recovery-v2 starts from the newer main with Claude's notebook. v1 was unused. Added recovery.js, one script tag in index.html, sw.js cache entry and tests/recovery.cjs. Run node tests/recovery.cjs from root. Uses p().recovery and reads notebook due dates. Links by subject and topic. Page references are student notes until edition-specific source mappings are verified. Pending mobile and offline browser checks. Keep recovery.js after the planner scripts.
