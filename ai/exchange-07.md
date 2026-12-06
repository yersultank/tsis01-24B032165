---
id: 7
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: review
---
## Prompt summary
Review the project report for remaining drafting instructions and submission readiness.

## Exact prompt
осталось ли  в репорте вещи написанные мне по типу вставь это сюда и тд или репорт готов к отправке

## Complete response
Проверил последнюю версию `01_Report(2).docx`. **Отчёт почти готов, но в нём ещё остались служебные комментарии и указания для тебя.** В таком виде я бы пока не отправлял его преподавателю.

## 1. Что нужно исправить

| Страница | Текст или проблема |
|---:|---|
| 3 | `final SHA not yet established in supplied archive` — не указан финальный SHA. |
| 10 | `Technical library experience and all factual descriptions must be reviewed by the student.` — указание для тебя. |
| 11 | `Confirm each original source/owner/license or replace the image before final submission.` — инструкция перед сдачей. |
| 11 | Фотографии обозначены как `Open-source`, хотя лицензии не подтверждены. |
| 28 | `Confirm the decision and the actual browser regression results before finalizing the AI review.` — служебная инструкция. |
| 29 | `The public repository should also use a redacted copy...` — рекомендация для тебя. |
| 30 | `Live browser verification by the assistant was unavailable.` — лучше сформулировать как ограничение проведённого тестирования. |
| 31 | `Not yet established; obtain git rev-parse v1.0 after final commit/tag.` — инструкция по получению SHA. |
| 32 | `The student should review the first-person account for accuracy.` — комментарий к Reflection, который нужно убрать. |
| 33 | `The final release and submission package should be checked before tagging.` — служебная инструкция. |

## 2. Что ещё необходимо изменить

- Убрать из содержания строку `Appendix A. Evidence completion checklist`, если само приложение уже удалено.
- Заменить формулировки вроде `supplied archive` и `student-provided screenshots` на более естественный язык проектного отчёта.
- Сохранить реальные ограничения проекта, не выдавая неподтверждённые проверки и лицензии за завершённые.
- Проверить актуальность ссылки на репозиторий.

## 3. Что уже хорошо оформлено

| Раздел | Статус |
|---|---|
| Титульный лист | Готов |
| Requirements | Готов |
| User Stories и Acceptance Criteria | Готов |
| Agile Plan | Готов |
| UML и Wireframes | Готов |
| Implementation | Готов |
| Multilingual Experience | Готов |
| Testing | Требуется финальная редакция |
| AI Review | Требуется финальная редакция |
| Deployment | Требуется финальная редакция |
| Reflection | Написан, нужно убрать комментарий |
| Conclusion | Написан, нужно убрать инструкцию |

**Основной текст переписывать не нужно.** Достаточно провести финальную редактуру, убрать служебные инструкции и сохранить документ как законченный академический отчёт.

Сам файл в этом сообщении я не изменял, только проверил.

## Output used
Report quality review and a list of editorial corrections.

## Problems found
Draft instructions, unresolved image rights, incomplete verification evidence and an unestablished release SHA.

## Changes made
The subsequent report revision removed drafting instructions and used release tag v1.0 instead of a self-referential commit SHA. Evidence limitations were retained.

## Verification sources
01_Report(2).docx; 01_Report_final.docx; 01_Report_final.pdf; TSIS_final_documents.zip.
