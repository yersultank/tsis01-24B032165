---
id: 4
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: refactoring
---
## Prompt summary
Secure external navigation

## Exact prompt
как сделать так чтобы когда нажимал на гитхаб открывалось в новой вкладке

## Complete response
Visible textual response transcribed; UI formatting is represented as Markdown.

В файле **`index.html`** найди ссылку на GitHub и добавь атрибут `target="_blank"`.

**Было:**

```html
<a href="https://github.com/yersultank">GitHub</a>
```

**Должно быть:**

```html
<a href="https://github.com/yersultank"
   target="_blank"
   rel="noopener noreferrer">
    GitHub
</a>
```

- `target="_blank"` — открывает ссылку в новой вкладке.
- `rel="noopener noreferrer"` — обеспечивает дополнительную безопасность при открытии внешних ссылок.

Если у твоей ссылки уже есть атрибуты `class` или `data-i18n`, не удаляй их. Просто добавь два новых атрибута.

Сохрани файл через `Ctrl + S` и обнови страницу через `Ctrl + F5`.

Рекомендую сделать так для всех внешних ссылок на GitHub и репозитории проектов, чтобы посетитель не покидал твой сайт.

## Output used
Attributes added to existing GitHub anchor.

## Problems found
Original navigation did not satisfy desired new-tab behavior.

## Changes made
Keep original class and translation elements; add target and rel.

## Verification sources
src/index.html; AC-08; static-checks.txt S-08
