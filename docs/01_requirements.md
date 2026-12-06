# Task 1 — Requirements Baseline and Agile Plan

**Project:** Personal Portfolio Website of Kuralbay Yersultan  
**Status:** Initial requirements baseline; implementation and verification are planned.

## 1. Project purpose

The project is a personal portfolio for Kuralbay Yersultan, a third-year Information Systems student at Kazakhstan-British Technical University (KBTU). Its purpose is to introduce my academic background, technical skills, interests and projects, with particular attention to machine learning and data science. The website will help visitors understand my current experience and future career interests without presenting academic work as professional employment.

## 2. Target audience and user goals

| Audience | User goal |
|---|---|
| Recruiters and internship coordinators | Review my skills, projects and career interests and find contact details. |
| Teachers | Review my learning portfolio and the implementation of the assignment. |
| Students and other visitors | Learn about my education, interests and projects in a preferred language. |

## 3. Scope

The website will be a responsive single-page portfolio with anchor navigation, a dark graphite background, blue/cyan accents and no purple accents. Project cards will emphasize machine learning and data science. The planned sections are:

| Section | Planned content | Required data-section |
|---|---|---|
| Introduction / About | Full name, university, major and year | intro |
| Education | Gymnasium No. 138 in Almaty, Gymnasium No. 90 in Shymkent (graduated), and KBTU | education |
| Subjects and skills | Selected learning experience in Python, C++, Java, JavaScript, SQL, Cisco, Git, OOP, ML, Angular, Django, HTML and CSS | subjects |
| Activities | Programming, learning, gaming, films and TV series, hiking and music; only verified achievements if supplied | activities |
| Projects | Python Snake, music player and clock; algorithmic exercises; Django/Angular educational website; Iris/Wine classification, diabetes prediction and model comparison; Docker packaging and deployment experience | projects |
| Future plans | Career interests in Machine Learning Engineering and Data Science | plans |
| Contact | GitHub profile and university email | contact |
| Privacy | Approved public content and explanation of site-owned data collection practices | privacy |

## 4. Constraints and exclusions

- Provide complete Kazakh (kk), Russian (ru) and English (en) versions.
- Use HTML, CSS and JavaScript as a lightweight static implementation; no database is planned.
- Deploy to a free InfinityFree subdomain using HTTPS; no paid hosting or domain is required.
- Include language controls with `data-testid="lang-kk"`, `data-testid="lang-ru"` and `data-testid="lang-en"`; if a mobile menu is used, mark its button with `data-testid="menu"`.
- Use the required section markers, UTF-8, viewport metadata, meaningful titles and correct HTML language declarations.
- Exclude authentication, registration, contact forms, visitor tracking, a backend administration panel and private academic records.
- Public contact details are limited to the approved GitHub profile (https://github.com/yersultank) and university email (ye_kuralbay@kbtu.kz). Do not publish passwords, tokens, phone numbers, home addresses, grades or private documents.
- Use a public GitHub repository with meaningful commits and documented AI-assisted development. Use only original or appropriately licensed material.

## 5. Functional requirements

| ID | Requirement | Priority | Iteration |
|---|---|---|---|
| FR-01 | Display a short introduction with the owner’s full name, university and field of study. | high | 1 |
| FR-02 | Present education at KBTU and previous schools in chronological order. | high | 1 |
| FR-03 | Present selected subjects and technical skills with accurate descriptions. | high | 1 |
| FR-04 | Present hobbies and verified extracurricular activities or achievements without fabricated claims. | high | 1 |
| FR-05 | Display academic projects and evidence of technical skills, including machine learning projects. | high | 1 |
| FR-06 | Describe future career plans in machine learning engineering and data science. | high | 1 |
| FR-07 | Provide working GitHub and email contact links and a short privacy statement. | high | 1 |
| FR-08 | Provide anchor navigation to all main content sections. | high | 1 |
| FR-09 | Allow visitors to switch between Kazakh, Russian and English using language controls. | high | 2 |
| FR-10 | Translate all essential content, navigation, buttons and page title consistently. | high | 2 |

## 6. Non-functional requirements

| ID | Requirement | Priority | Iteration |
|---|---|---|---|
| NFR-01 | The layout must be responsive on desktop and mobile, with no horizontal scrolling at 375 px. | high | 2 |
| NFR-02 | Navigation and language controls must be clearly labelled and easy to locate. | high | 1 |
| NFR-03 | Use semantic HTML, keyboard-accessible controls, visible focus, sufficient contrast and alt text for every image. | high | 2 |
| NFR-04 | Publish only approved personal information; do not collect visitor data through site-owned forms or tracking. | high | 1 |
| NFR-05 | Serve the deployed website over HTTPS without exposed credentials, insecure assets or broken essential links. | high | 2 |
| NFR-06 | Keep the site lightweight by avoiding unnecessary packages and oversized assets. | medium | 2 |
| NFR-07 | Separate content, styling and behavior where practical; use clear file names and reusable code. | medium | 1 |
| NFR-08 | Use UTF-8, a viewport meta tag, a meaningful page title and an HTML lang attribute matching the selected language. | high | 2 |
| NFR-09 | Support current Chrome and Edge browsers for essential navigation and language switching. | medium | 2 |

## 7. User stories and acceptance criteria

### US-01 — FR-01

As a visitor, I want to understand who the website owner is so that I can identify his academic background.

- **AC-01:** Given the home page, When I open it, Then the introduction displays the owner’s name, KBTU and Information Systems.

### US-02 — FR-02

As a recruiter, I want to see the student’s education so that I can understand his academic background.

- **AC-02:** Given the education section, When I read it, Then I can see KBTU, the major and both previous schools.

### US-03 — FR-03

As a recruiter, I want to review technical skills and learning experience so that I can assess the student’s background.

- **AC-03:** Given the subjects section, When I open it, Then I can see selected technologies and accurate learning descriptions.

### US-04 — FR-04

As a visitor, I want to learn about the student’s interests so that I can understand his personality.

- **AC-04:** Given the activities section, When I read it, Then confirmed hobbies are displayed without unsupported achievements.

### US-05 — FR-05

As a recruiter, I want to review academic projects so that I can understand the student’s practical experience.

- **AC-05:** Given the projects section, When I open it, Then I can find descriptions of Python, web development and machine learning projects.
- **AC-06:** Given the projects section, When I read the ML projects, Then classification, diabetes prediction and Docker experience are described as academic or learning work.

### US-06 — FR-06

As a visitor, I want to see career plans so that I can understand the student’s professional interests.

- **AC-07:** Given the plans section, When I read it, Then machine learning engineering and data science are presented as career interests.

### US-07 — FR-07

As a recruiter, I want safe contact options so that I can contact the student or view his repositories.

- **AC-08:** Given the contact section, When I follow the GitHub link, Then the approved GitHub profile opens.
- **AC-09:** Given the contact section, When I activate the email link, Then the mailto link uses the approved university email address.
- **AC-10:** Given the privacy section, When I read it, Then I can understand the absence of site-owned registration and data collection forms.

### US-08 — FR-08

As a visitor, I want clear navigation so that I can reach any section quickly.

- **AC-11:** Given the navigation menu, When I select a section link, Then the corresponding section is reached.

### US-09 — FR-09

As a multilingual visitor, I want to choose my preferred language so that I can understand the portfolio.

- **AC-12:** Given the home page, When I select Kazakh, Russian or English in turn, Then the corresponding content and controls appear in that language and the HTML lang attribute matches.
- **AC-13:** Given a mobile viewport of 375 px, When I use navigation and language controls, Then the content remains usable without horizontal scrolling.

### US-10 — FR-10

As a multilingual visitor, I want consistent translations so that I receive the same information in each language.

- **AC-14:** Given each of the three language versions, When I inspect the sections, navigation and page title, Then essential information is complete and consistently translated.

## 8. Risks and mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Incomplete translations | High | Maintain matching translation keys and review all three versions manually. |
| Mobile layout or accessibility problems | High | Test at 375 px and desktop widths, verify keyboard controls and contrast. |
| Hosting or HTTPS configuration issues | High | Deploy a prototype early and verify the public URL and assets. |
| Exposure of private information or credentials | High | Review content and repository history before publishing. |
| Incorrect AI-generated content or code | High | Verify claims, inspect generated code and record corrections. |
| Limited time before submission | High | Prioritize mandatory content and functionality over decorative features. |
| Broken links or missing assets | Medium | Check local and deployed links and use relative paths for local assets. |

## 9. Prioritized Agile backlog

| Order | Backlog item | Related requirements | Priority | Iteration |
|---|---|---|---|---|
| 1 | Establish requirements and approved content inventory | FR-01–FR-07, NFR-04 | High | 1 |
| 2 | Create sitemap, wireframes and UML diagrams | FR-01–FR-10, NFR-02, NFR-07 | High | 1 |
| 3 | Implement portfolio sections and anchor navigation | FR-01–FR-08, NFR-02, NFR-07 | High | 1 |
| 4 | Add and review three-language content and controls | FR-09–FR-10, NFR-08 | High | 2 |
| 5 | Improve mobile layout, accessibility and browser compatibility | NFR-01, NFR-03, NFR-09 | High | 2 |
| 6 | Review security, performance and code quality; execute traceable tests | All FRs and NFRs | High | 2 |
| 7 | Deploy to InfinityFree, verify public site and prepare release evidence | NFR-05, all acceptance criteria | High | 2 |
| 8 | Refine optional visual details without delaying required functionality | NFR-02, NFR-06 | Medium | 2 |

## 10. Iteration plan

### Iteration 1 — Requirements, design and prototype

Prepare the requirements and content inventory, create design diagrams, implement the main sections and navigation, and establish the repository structure. The expected outcome is a local prototype with the planned sections and approved content.

### Iteration 2 — Localization, quality and deployment

Implement all three language versions, refine responsive and accessible behavior, perform automated and manual testing, review AI-generated code, fix defects and deploy the final release. The expected outcome is an HTTPS portfolio with documented test and launch evidence.

## 11. Supervision and change management

The baseline will be reviewed at the requirements, design, prototype, quality and launch checkpoints. Actual teacher feedback and resulting changes will be recorded in `docs/08_checkpoints.md`. No teacher approval or checkpoint completion is claimed in this initial baseline. Requirement IDs will remain stable; any changes will be reflected in `docs/requirements.csv` and the associated test cases.

## 12. Definition of done

The project is complete when the required sections are present, the three languages work on desktop and mobile, the public HTTPS website has no broken essential links or missing assets, and the documented acceptance criteria have been tested. At least 12 tests will be executed, every acceptance criterion will be mapped to a test, and manual testing will involve at least one other person. The source code, AI exchanges, review decisions, deployment evidence and final tagged release must be available in the required submission structure. These are completion targets, not claims of completed work.

## 13. Iteration 2 change request (6 December 2026)

The student requested a portrait, educational photos, a larger ML stack, removal of the KY mark, a two-theme selector, an interest gallery and a GitHub link opening in a new tab. These changes are included in iteration 2. Photo rights and proposed ML library experience remain subject to student confirmation.

| ID | Type | Parent | Text | Priority | Iteration |
|---|---|---|---|---|---|
| FR-11 | FR |  | Provide a portrait and three education photographs. | medium | 2 |
| FR-12 | FR |  | Allow switching between dark and light themes. | medium | 2 |
| FR-13 | FR |  | Provide a horizontally scrollable interest photo gallery with previous and next controls. | medium | 2 |
| US-11 | US | FR-11 | As a visitor, I want to see the student and educational institutions. | medium | 2 |
| AC-15 | AC | US-11 | Given the intro and education sections, When I load the page, Then the portrait and three education images load with alt text. | medium | 2 |
| US-12 | US | FR-12 | As a visitor, I want to select a comfortable color theme. | medium | 2 |
| AC-16 | AC | US-12 | Given the theme button, When I activate it twice, Then light and dark themes are applied in turn and the button label follows the selected language. | medium | 2 |
| US-13 | US | FR-13 | As a visitor, I want to browse interest photos. | medium | 2 |
| AC-17 | AC | US-13 | Given the interest gallery at 375 px, When I activate next and previous, Then the gallery scrolls forward and back without page overflow. | medium | 2 |

AC-08 is refined to require a new tab with noopener noreferrer. The original baseline remains above as historical planning.
