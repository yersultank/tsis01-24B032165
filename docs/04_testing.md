# Task 6 — Testing, security and quality improvement

## Executed checks
On 6 December 2026 the updated source was inspected using Python, BeautifulSoup, Pillow and Node.js syntax checks. See `tests.csv` and `evidence/static-checks.txt`. These are static checks, not browser or deployment tests.

14 of 14 static checks passed.

## Browser testing and traceability
The student reported on 6 December 2026 that the tests worked as expected. T-15–T-35 are recorded as student-reported passes, covering AC-01–AC-17 and four additional quality checks. The assistant did not independently execute these browser tests. Individual screenshot evidence and detailed observations are not yet attached. See `evidence/manual-test-confirmation.md`.

The current register contains 35 PASS entries (14 static and 21 student-reported). Confirm individual rows before submission and correct any test that was not actually executed.

## Changes made before testing
- Synchronized English fallback paragraphs with the student-edited translation dictionary.
- Restored the academic-only diabetes disclaimer in all languages.
- Added localized hero label and initial gallery arrow accessible labels.
- Corrected trailing whitespace in the movies image path.
- Removed accidental ZIP in the published image folder and optimized photo files.

## Remaining work
T-36: inspect source and Git history for credentials and private information.

T-37: record an actual independent person's usability test and feedback.

T-38: verify the deployed HTTPS website, assets, languages and mobile layout.

These checks remain in `browser-test-plan.csv` until completed. Add actual screenshot paths to `tests.csv` when available. Confirm image permissions before public release. Forms and authentication are not in scope.
