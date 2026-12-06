# Task 3 — Software Design and UML Models

**Project:** Personal Portfolio Website of Kuralbay Yersultan  
**Status:** Historical baseline followed by implemented iteration 2 revision. No teacher approval is claimed.

## Sitemap and wireframes

The website consists of one public page with eight sections. The sitemap and low-fidelity wireframes are available in `diagrams/sitemap.mmd`, `diagrams/wireframe-desktop.svg` and `diagrams/wireframe-mobile.svg`. The wireframes represent planned layout, not screenshots of a working site.

The desktop layout uses a header, language selector, introductory hero, education timeline, skill cards, project cards, interests, career plans, contact and privacy sections. Projects receive particular visual emphasis because of my interest in machine learning and data science. On mobile, cards stack into one column, navigation collapses into a menu, and language controls remain visible. The design uses a dark graphite background, light text and blue/cyan accents without purple. No portrait or decorative external photographs are required.

| Section | Anchor and data-section value | Requirements |
|---|---|---|
| Introduction | intro | FR-01 |
| Education | education | FR-02 |
| Skills and subjects | subjects | FR-03 |
| Interests | activities | FR-04 |
| Projects | projects | FR-05 |
| Future plans | plans | FR-06 |
| Contact | contact | FR-07 |
| Privacy | privacy | FR-07 |

## UML diagrams

- `diagrams/sequence.mmd`: sequence diagram showing a visitor opening the portfolio, changing language and navigating to a section. It covers FR-08, FR-09, FR-10 and NFR-08.
- `diagrams/components.puml`: UML component diagram showing the static host, browser, HTML structure, CSS, JavaScript controller and translation dictionary, with optional external contact actions.

Both diagrams are editable source files. They describe intended behavior rather than completed implementation.

## Architecture and page structure

A lightweight client-side architecture is planned. InfinityFree serves static files over HTTPS; the visitor's browser renders the HTML, applies CSS and runs JavaScript. No application server, database, authentication or contact form is needed. This keeps deployment simple and avoids unnecessary data collection.

Planned source structure:

```text
src/
  index.html     # Semantic page structure and initial English content
  styles.css     # Layout, colors, responsive styles and focus indicators
  content.js     # Kazakh, Russian and English translation dictionaries
  script.js      # Language switching and mobile menu behavior
```

`content.js` loads before `script.js`. The initial HTML contains meaningful English content and functional anchor/contact links even when JavaScript is unavailable. JavaScript enhances the page with language selection and mobile navigation. Without JavaScript, the navigation remains visible; language switching is unavailable. No external runtime dependencies are planned.

The HTML uses `header`, `nav`, `main`, `section` and `footer`, a single main heading, logical subheadings, and the eight required `data-section` markers. The document includes UTF-8 encoding, viewport metadata, meaningful title and description. The layout uses CSS Grid and Flexbox with flexible widths. At 375 px, content should fit without horizontal scrolling. Interactive elements use native buttons and links, visible keyboard focus and sufficient contrast. All images, if added later, require appropriate alt attributes and license review.

## Navigation

The header contains links to all eight anchors (for example, `#projects` and `#contact`). The introductory call-to-action links to `#projects`. Anchor targets remain stable in every language. A mobile menu button with `data-testid="menu"`, `aria-controls` and an updated `aria-expanded` value toggles the navigation when JavaScript is available. Selecting an anchor closes the expanded mobile menu. Keyboard users can reach all controls and links. The layout will allow for long translated labels and avoid fixed text widths.

The contact section links to `https://github.com/yersultank` and `mailto:ye_kuralbay@kbtu.kz`. These are external actions, not site-owned forms. GitHub and email services are outside the website's control.

## Language switching

English (`en`) is the initial language. Three visible native buttons have the required markers `data-testid="lang-kk"`, `data-testid="lang-ru"` and `data-testid="lang-en"`. Their labels are Қазақша, Русский and English. Each translatable element has a stable `data-i18n` key; the translation dictionary has matching keys for every language. Content follows the approved inventory in `02_content_privacy.md`.

When a visitor selects a language, the controller validates the language code against `kk`, `ru` and `en`, checks that the translation dictionary contains the expected keys, and updates text using `textContent`. It also updates `document.documentElement.lang`, the page title, metadata description, translated accessible labels and the active language button's `aria-pressed` state. The current section and URL anchors do not change. Missing or invalid translation data leaves the previous valid language visible rather than displaying a partially translated page; a localized status message should explain failure. Any new interface strings must be translated and reviewed in all three languages before release.

## Storage

Portfolio content is stored in static source files; no personal visitor records, database, cookies, analytics or local storage are planned. Language selection is kept in browser memory for the current page session, so a reload returns to English. This avoids persistent storage at the cost of remembering the visitor's language across visits. The source repository provides version history and a backup. Hosting providers and external services may maintain their own technical logs, as explained in the privacy statement.

## Design decisions and trade-offs

| Decision | Selected approach | Alternative | Trade-off and reason |
|---|---|---|---|
| D-01 | Single-page portfolio with anchors | Separate pages for each section | Simpler navigation and deployment; the page becomes longer as projects grow. |
| D-02 | Static HTML, CSS and JavaScript | Angular or Django application | Fewer dependencies and no backend security burden; content updates require editing source files. |
| D-03 | Shared translation dictionary | Three separately maintained HTML pages | Consistent layout and fewer duplicated files; language switching depends on JavaScript and complete translation keys. |
| D-04 | GitHub and email links only | Contact form and user accounts | Reduces data collection and security risk; visitors need an external service or email client. |
| D-05 | Responsive dark layout with blue/cyan accents | Multiple themes or heavy visual effects | Consistent visual identity and lightweight presentation; contrast and long translated text still require testing. |
| D-06 | Session-only language state | Persistent local storage | No persistent preferences stored; language resets on reload. |

## Reused components

No third-party UI frameworks, fonts, icon libraries, images or code packages are planned. Native HTML controls, CSS layouts and system fonts will be used. The diagrams and wireframes are original design artifacts created with AI assistance and must be recorded in the AI workflow. If external assets or code are introduced, their source, owner and license must be recorded in `LICENSES.md` and the content inventory before publication.

## Design verification plan

Review the sitemap against FR-01–FR-08, language sequence against FR-09–FR-10 and AC-12–AC-14, and responsive wireframes against NFR-01–NFR-03. During implementation, verify all translation keys and required markers, keyboard navigation, layout at 375 px, Chrome/Edge compatibility, HTTPS and links. Actual test outcomes belong in Task 6; this document does not claim that they have passed. Record any real teacher feedback in `08_checkpoints.md` and update the design if necessary.

## Iteration 2 design revision

The student requested the removal of the KY mark and decorative illustration. A portrait replaces the illustration, three education photos are arranged in a row, and a five-photo interest gallery uses native horizontal scrolling, scroll snap and previous/next buttons. CSS custom properties provide light and dark themes; JavaScript maintains the theme in memory and updates the localized button label. GitHub opens in a new tab with noopener noreferrer. These revisions supersede the initial single-theme/no-photo plan. Images are local assets under src/images. The design trade-off is increased asset weight and copyright review in exchange for a more personal portfolio; images are resized and metadata removed. Theme choice resets on reload.

The original wireframes are retained under historical filenames. The revised desktop and mobile wireframes illustrate the implemented portrait, education cards, theme switch and interest gallery.
