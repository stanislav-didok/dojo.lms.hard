# EASY: перше випускне завдання Playwright (завершено)

## Мета
- Тест, де адмін публікує розділ, а студент відкриває його й позначає конспект прочитаним.
- Два вікна одночасно, окремий `BrowserContext` на кожну роль.
- Скрипти запуску в окремому браузері, 2+ POM, 3 незалежні тести в Chromium і Firefox, посилання на репозиторій.

## Шляхи
- Папка: `/Users/Stanislav/dojo.lms.lite`
- Здача: https://github.com/stanislav-didok/teststore.e2e (гілка `main`, публічний)
- Локально: гілка `teststore-main` (те, що запушено), remote `teststore`
- Форк: `origin` = stanislav-didok/dojo.lms.lite, `upstream` = qa-senpai/dojo.lms.lite; у форк нічого не пушилось
- Гілка `final.project.lms.lite` без правок CI (застаріла)

## Стек
- Next.js застосунок (Dojo LMS Lite), SQLite, Node 22.17+
- Playwright 1.64, TypeScript, `@faker-js/faker`

## Структура
- Тести: `tests/e2e/admin-student-parallel-test.spec.ts`, `admin-student-publish-section.spec.ts`, `login-logout-validation.spec.ts`
- POM: `tests/pages/PageObjects/` (`BasePage`, `LoginPage`, `RegistrationPage`, `AdminPage`, `StudentPage`)
- Дані: `tests/pages/test-data/test-data.ts`
- Конфіг: `playwright.config.ts` (проєкти chromium і firefox, workers 1, baseURL 127.0.0.1:3106)
- CI: `.github/workflows/check.yml`
- Запуск застосунку: `scripts/up.mjs`, скіл `.claude/skills/run-dojo/SKILL.md`
- Власність тестів: `scripts/test-ownership.json`

## Команди
- `npm run up`: env, залежності, seed, dev-сервер на :3000
- `npm run build`, потім `npm run test:chromium` і `npm run test:firefox`
- Лише випускні: `npm run test:chromium -- admin-student login-logout`

## Рішення
- Студент у тестах з двома ролями реєструється заново (унікальний email), бо демо-студент ламав `lms.spec.ts`.
- Тест прибирає за собою: адмін видаляє створений розділ (`sectionDelete`, діалог через `page.once("dialog")`).
- `registrationEmail` це функція, а не константа: інакше в одному прогоні email однаковий.
- Після кліку з навігацією чекаємо елемент нової сторінки (`navToExerciseCreate` чекає «Зберегти розділ»): прибрало гонку в Firefox.
- Браузери запускаються окремими командами: у спільному `test:e2e` вони ділять одну тимчасову базу, і `lms.spec.ts` падає у Firefox.
- CI: Chromium і Firefox окремими кроками; пакування релізу прибрано, бо в upstream немає `docs/deploy.md` (там CI теж падав).

## Стан
- Готово й здано: 3 тести, 11/11 у кожному браузері, CI на GitHub зелений.
- Відомо: `lms.spec.ts:48` (не наш) один раз упав у Firefox на `page.goto`, потім пройшов тричі (нестабільний).
- `next dev` переписує `next-env.d.ts` і `AGENTS.md`: перед комітом `git restore`.
