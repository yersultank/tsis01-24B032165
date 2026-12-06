# AI Workflow and Agentic Review

## Context given to the agent

Date: 2026-12-06. Tool: ChatGPT, model GPT-6.2. The review used the latest available archive TSIS_SE_reviewed.zip, requirements.csv, index.html, styles.css, content.js, script.js, LICENSES.md, static-checks.txt and the student-reported testing results. Local changes after this archive and Git history were not available for inspection. The site is a static three-language portfolio with light/dark themes, photos and a gallery.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Replace repeated project titles in descriptions with concise descriptions of actual work. | accepted | Student requested this change; reviewed source contains separate headings and descriptions. | src/index.html; src/content.js; AC-14 |
| R-02 | Open GitHub in a new tab and add noopener noreferrer. | accepted | Student requested new-tab behavior; reviewed markup contains both attributes. | src/index.html; AC-08 |
| R-03 | Separate content from presentation and interaction; format source with readable indentation. | accepted | Student requested readable code; reviewed archive contains four separate formatted source files. | src/index.html; src/styles.css; src/content.js; src/script.js |
| R-04 | Correct the earlier translation-error handling so a missing dictionary cannot break the theme button or status message. | corrected | Previous implementation validated translation keys but directly accessed translations in updateThemeButton and in the error branch. Revised script provides English fallbacks. | src/script.js; docs/evidence/review-fallback-test.js; docs/evidence/agent-review-checks.txt |
| R-05 | Add authentication and a database to make the portfolio more interactive. | rejected | Rejected by the reviewing agent as outside the agreed scope; public content needs neither accounts nor storage. This would introduce unnecessary privacy and security risks. | docs/01_requirements.md; src/index.html (no forms) |

Decisions R-01–R-03 are supported by prior student requests and actual source changes. R-04 is an agent-authored correction supplied with this package; student integration and browser retest remain pending. R-05 is the agent's scope decision, not a fabricated historical student rejection; student should confirm it before submission.

## Review against requirements

- Functional: all eight required section markers, three language controls, theme control and gallery are present. The GitHub link includes safe new-tab attributes. Static inspection does not independently establish that every interaction works in a browser.
- Security and privacy: static site has no form or authentication; GitHub uses HTTPS; contact uses the approved mailto link. Photo source and permissions remain unverified in LICENSES.md. Git history and live HTTPS are still to be checked.
- Accessibility: images have alt attributes, language controls have aria-pressed, navigation has aria-expanded and the gallery has labelled controls. CSS includes visible focus and reduced-motion rules. Student screenshots show high Lighthouse accessibility scores; this is not a complete accessibility audit.
- Maintainability: separate HTML, CSS, translations and behavior; no external runtime packages. The error fallback patch addresses a concrete dependency failure. The site remains intentionally framework-free.

## Verification and outstanding work

Node syntax validation and two isolated missing-translation tests passed. See docs/evidence/agent-review-checks.txt. After copying the patch, retest language switching, theme switching and missing translation behavior in a disposable copy. Confirm photo provenance, check Git history for secrets, and verify the public HTTPS site. Commit identifiers are intentionally not invented. Record the actual commit after integration. The full AI transcript should be checked against the original conversation before submission.

## Final archive review (6 December 2026)
The supplied archive contains the integrated fallback patch at HEAD 8b3611b; the two isolated fallback tests were rerun successfully. The student reports all checks passed. The static history pattern scan found no common credential matches, but does not establish comprehensive secret removal or photo rights. Live access was unavailable. R-05 remains the reviewing agent’s documented scope decision; no separate student rejection is invented.
