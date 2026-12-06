---
id: 3
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: debugging
---
## Prompt summary
Diagnose malformed local URL

## Exact prompt
C:\Users\Ерс\Desktop\TSIS_SE>python -m http.server 8000 --directory src
Serving HTTP on :: port 8000 (http://[::]:8000/) ...
::1 - - [06/Dec/2026 17:24:22] code 404, message File not found
::1 - - [06/Dec/2026 17:24:22] "GET /**?utm_source=chatgpt.com HTTP/1.1" 404 -
::1 - - [06/Dec/2026 17:24:29] code 404, message File not found
::1 - - [06/Dec/2026 17:24:29] "GET /**?utm_source=chatgpt.com HTTP/1.1" 404 -

## Complete response
Visible textual response transcribed; folder illustration represented as text.

Сервер запустился правильно. Проблема в адресе, который открывается в браузере.

В терминале видно:

```text
GET /**?utm_source=chatgpt.com HTTP/1.1
```

Браузер пытается открыть путь `/**`, которого не существует. Поэтому появляется ошибка 404.

### 1. Введи адрес вручную

Скопируй этот адрес и вставь его в адресную строку браузера:

```text
http://localhost:8000/index.html
```

Не добавляй никаких звёздочек или других символов.

### 2. Если ошибка осталась

Останови сервер через Ctrl + C и введи:

```
dir src
```

В результате должны отображаться следующие файлы:

```
images
index.html
styles.css
content.js
script.js
```

Если они есть, выполни:

```
cd src
python -m http.server 8000
```

Затем открой:

```
http://localhost:8000/
```

### 3. Если команда dir src не находит файлы

Возможно, после распаковки архива у тебя снова появилась вложенная папка TSIS_SE.

Правильная структура:

```
TSIS_SE/
├── ai/
├── docs/
├── src/
│   ├── images/
│   ├── index.html
│   ├── styles.css
│   ├── content.js
│   └── script.js
└── submission/
```

Сначала попробуй первый способ. Судя по сообщению в терминале, наиболее вероятная причина — неправильный URL, а не ошибка в коде сайта.

## Output used
Correct local URL and directory checks.

## Problems found
Malformed requested path caused 404.

## Changes made
Use /index.html or / from the correct directory.

## Verification sources
README.md; later mobile screenshot supplied by student
