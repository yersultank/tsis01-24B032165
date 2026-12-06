# AI Workflow and Agentic Review

## Context given to the agent

Date: 2026-12-06. Tool: ChatGPT, model GPT-6.2. The initial review used the available archive TSIS_SE_reviewed.zip, requirements.csv, index.html, styles.css, content.js, script.js, LICENSES.md, static-checks.txt and the student-reported testing results. At that review stage, later local changes and Git history were not available. The final package audit subsequently inspected the working tree and the pre-release Git history. The site is a static three-language portfolio with light/dark themes, photos and a gallery.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Replace repeated project titles in descriptions with concise descriptions of actual work. | accepted | Student requested this change; reviewed source contains separate headings and descriptions. | src/index.html; src/content.js; AC-14 |
| R-02 | Open GitHub in a new tab and add noopener noreferrer. | accepted | Student requested new-tab behavior; reviewed markup contains both attributes. | src/index.html; AC-08 |
| R-03 | Separate content from presentation and interaction; format source with readable indentation. | accepted | Student requested readable code; reviewed archive contains four separate formatted source files. | src/index.html; src/styles.css; src/content.js; src/script.js |
| R-04 | Correct the earlier translation-error handling so a missing dictionary cannot break the theme button or status message. | corrected | Previous implementation validated translation keys but directly accessed translations in updateThemeButton and in the error branch. Revised script provides English fallbacks. | src/script.js; docs/evidence/review-fallback-test.js; docs/evidence/agent-review-checks.txt |
| R-05 | Add authentication and a database to make the portfolio more interactive. | rejected | Rejected by the reviewing agent as outside the agreed scope; public content needs neither accounts nor storage. This would introduce unnecessary privacy and security risks. | docs/01_requirements.md; src/index.html (no forms) |

Decisions R-01–R-03 are supported by prior student requests and actual source changes. R-04 is an agent-authored correction supplied with this package; the correction is integrated in the reviewed source; manual checks are student-reported. R-05 is the agent's scope decision, not a fabricated historical student rejection; no separate student rejection is documented.

## Review against requirements

- Functional: all eight required section markers, three language controls, theme control and gallery are present. The GitHub link includes safe new-tab attributes. Static inspection does not independently establish that every interaction works in a browser.
- Security and privacy: static site has no form or authentication; GitHub uses HTTPS; contact uses the approved mailto link. Reported photo sources and license classifications are recorded in LICENSES.md. A limited text-history scan found no common credential-pattern matches; hosted HTTPS checks are student-reported.
- Accessibility: images have alt attributes, language controls have aria-pressed, navigation has aria-expanded and the gallery has labelled controls. CSS includes visible focus and reduced-motion rules. Student screenshots show high Lighthouse accessibility scores; this is not a complete accessibility audit.
- Maintainability: separate HTML, CSS, translations and behavior; no external runtime packages. The error fallback patch addresses a concrete dependency failure. The site remains intentionally framework-free.

## Verification and final review
The integrated correction passed Node syntax validation and two isolated fallback tests. The earlier inspected commit was 8b3611b. The student reported successful manual checks. Deployment screenshots support the desktop launch; hosted checks are student-reported. R-05 records the reviewing agent's scope decision. Seven interaction records are included in ai/ and the AI Evidence PDF: five archived transcriptions, one historical review summary (06), and one complete visible report-review exchange (07). Photo classifications are recorded as reported in LICENSES.md. Release identification is by tag v1.0.

## Repository evidence
The public repository and pre-release commit history are documented in `docs/evidence/github-repository.png` and `docs/evidence/github-commits.png`.
