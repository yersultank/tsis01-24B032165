# Task 6 — Testing, security and quality improvement

## Test results and traceability
The test register contains 38 student-reported or tool-verified PASS records, covering all 17 acceptance criteria. The 14 original static checks and repeated structural and JavaScript checks are documented in evidence/static-checks.txt and evidence/final-audit.txt. The two isolated translation-fallback tests passed. The limited text Git history scan found no common credential-pattern matches; this is not a comprehensive security audit.

## Manual and hosted verification
The student confirmed that the tests worked as expected on 6 December 2026. Local screenshots document language switching, responsive layout, gallery, themes and Lighthouse results. The deployment screenshots document the public desktop website in all three languages and the corrected hosting file structure. T-37 remains a student-reported pass without separate tester feedback; T-38 is a student-reported pass. Lighthouse screenshots are identified by their observed scores rather than unverified device modes.

## Quality improvements
Formatted source, removed duplicated project descriptions, synchronized translations, repaired image paths, optimized images, secured external links and corrected the missing-translation fallback. The site has no forms, authentication or database. Git provides a source backup. Photo classifications are recorded as reported in LICENSES.md.
