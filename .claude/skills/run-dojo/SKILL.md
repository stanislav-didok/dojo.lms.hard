---
name: run-dojo
description: Запуск Dojo LMS Lite (проєкт hard) локально і запуск тестів Playwright. Використовуй, коли просять запустити, підняти, перевірити в браузері чи зупинити застосунок або прогнати тести.
---

# Запуск Dojo LMS Lite (hard)

У hard немає `npm run up` (він лише в easy, `/Users/Stanislav/dojo.lms.lite`).

## Сайт для ручної перевірки
- Перший раз: `cp .env.example .env`, `npm run db:seed`.
- Далі: `npm run dev` (фоном), сайт на http://localhost:3000. Відкривати саме `localhost` (перевірка Origin з `APP_URL`).
- Перевірка: `curl -s http://localhost:3000/api/health` дає `{"status":"ok"}`.
- Якщо сторінка не відкривається: перевірити, чи щось слухає порт 3000 (`lsof -nP -iTCP:3000 -sTCP:LISTEN`).
- `next dev` переписує `AGENTS.md` і `next-env.d.ts`: перед комітом `git restore`.

Демо-акаунти: `student@dojo.test` / `Student-demo-2026!`, `admin@dojo.test` / `Admin-demo-2026!`.

## Тести
- Сайт для тестів запускати не треба: Playwright сам піднімає production-сервер на 127.0.0.1:3106 з тимчасовою базою (`scripts/e2e-server.mjs`).
- Потрібна збірка: `npm run build` (один раз і після змін коду застосунку).
- `npm run test:chromium`, `npm run test:firefox`, окремий файл: `npx playwright test <частина-назви>`.
- Якщо 3106 тримає тестовий сервер VS Code, `reuseExistingServer` підхопить його локально; для чистого прогону як у CI: `CI=1 npx playwright test`.

## Зупинити
Ctrl+C у терміналі сервера (або зупинити фонову задачу).
