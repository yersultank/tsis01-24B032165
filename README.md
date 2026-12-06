# Kuralbay Yersultan — Personal Portfolio

A three-language, responsive static portfolio for TSIS #01. It presents my education, selected subjects, academic projects, interests and career plans.

## Run locally
Open `src/index.html` in a browser, or run `python -m http.server 8000 --directory src` from the repository root and open `http://localhost:8000`. If your terminal is already inside `src`, run `python -m http.server 8000` instead. Local HTTP is for development only; the public release must use HTTPS.

## Structure
- `src/index.html`: semantic English fallback and page structure.
- `src/styles.css`: responsive dark and light themes.
- `src/content.js`: English, Kazakh and Russian dictionaries.
- `src/script.js`: language switching, mobile navigation, theme switching and gallery controls.
- `docs/`: requirements, design, testing and evidence.

## Acceptance
Follow `docs/requirements.csv` (AC-01–AC-17). Verify all three languages, eight section anchors, keyboard navigation, 375 px layout and approved contact links. No authentication, forms, analytics or persistent visitor storage. Student reports browser and deployment checks passed. See docs/tests.csv and docs/06_deployment.md for evidence limitations.

## Photos and preferences
The current local image filenames are listed in LICENSES.md. Personal and Google-sourced photo classifications are recorded as reported in LICENSES.md. Language and theme reset on reload.

## Public website and repository
- Website: https://yersultank.ifree.page/
- Repository: https://github.com/yersultank/tsis01-24B032165
- Release tag: v1.0.
