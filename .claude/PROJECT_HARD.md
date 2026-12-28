# HARD: друге випускне завдання Playwright (у роботі)

## Мета
- 10+ тестів основного функціоналу Dojo LMS Lite (параметризований рахується за один).
- Публічний репозиторій на GitHub, тести виконуються в GitHub Actions.

## Обов'язкові вимоги
- Фікстури; налаштований `playwright.config.ts`.
- POM для сторінок і модальних вікон, мінімум 5.
- Цикли та `if` (не в тестах, а в POM чи на рівні файлу).
- DDT хоча б в одному тесті; хоча б одна перевірка network request.
- Тести: унікальні назви, групи `describe`, `test.step`, до 1 хв кожен.
- У тілі тесту немає `locator`, `page`, `new`, `for()`, `if()`, `console.log`.
- `expect` у тесті або в POM (на вибір).
- Бажано: збереження сесії й кукі, авторизація через API, ESLint, імпорти в tsconfig, помилки консолі, композиція.

## Шляхи
- Папка: `/Users/Stanislav/dojo.lms.hard` (свіжий клон qa-senpai/dojo.lms.lite, коміт e36ab35)
- Git: гілка `main`, `origin` = https://github.com/stanislav-didok/dojo.lms.hard (публічний), `upstream` = qa-senpai/dojo.lms.lite; `.claude/` (без `backup/`), `.vscode/settings.json` і `AGENTS.md` закомічені локально; пушити лише з дозволу
- Сайт локально: `npm run dev`, http://localhost:3000 (саме localhost, не 127.0.0.1)
- Контекст сесій: `.claude/` (CLAUDE.md, файли проєктів, скіл `run-dojo`); хук Stop `.claude/hooks/backup-transcript.mjs` копіює розмову в `.claude/backup/` (у `.gitignore`). Нову розмову починати через `/clear`, не `/resume`, щоб не тягнути стару історію

## Стек
- Next.js, SQLite, Node 22.17+ (локально v26)
- Playwright 1.64, TypeScript, `@faker-js/faker` (devDependency), lint: oxlint + `tsc --noEmit`

## Структура
- Конфіг: `playwright.config.ts` (testDir `./tests`, workers 1, baseURL 127.0.0.1:3106, проєкти chromium і firefox, `reuseExistingServer: !process.env.CI`)
- Фікстури: `tests/fixtures/fixtures.ts`
- POM: `tests/pages/PageObjects/`: `BasePage`, `RegistrationPage`, `LoginPage`, `DashboardPage`, `AdminPage`, `CourseStatusPage`, `ConfirmDialogPage`, `SearchPage`
- Дані: `tests/pages/test-data/test-data.ts` (типи `RegistrationData`, `LoginData`, `SectionData`, `SearchData`; масиви `invalidValues`, `loginData`, `searchData`; константа `defaultCourseTitle` для seed-курсу)
- API-хелпери: `tests/support/helpers.ts` (`apiLogin`, `createCourse`, `studentCreateCourse403`, константа `origin`)
- Тести: `tests/e2e/registration.spec.ts`, `login.spec.ts`, `student-admin-actions.spec.ts`, `admin-student-course-publish.spec.ts`, `search-function-result-check.spec.ts`, `tests/api/student-cannot-create-course.spec.ts`
- Lint-винятки: `.oxlintrc.json`, `overrides`: для `tests/fixtures/**` (`react/rules-of-hooks` і `no-empty-pattern` off), для `tests/e2e/**` (`no-unused-vars` не чіпає параметри `^loginAs`)
- Готові тести upstream: `tests/e2e/lms.spec.ts`, `tests/api/security.spec.ts`

## Команди
- `npm run build` один раз і після змін коду застосунку
- `npm run test:chromium`, `npm run test:firefox`, окремий файл: `npx playwright test login`
- `npm run lint`, `npx tsc --noEmit -p .`
- Перший запуск сайту: `cp .env.example .env`, `npm run db:seed`, `npm run dev`

## Рішення
- Фікстури ледачі: тест просить лише потрібні; POM створюються у фікстурі (`new` поза тестом).
- `BasePage`: поле `path` перевизначається в кожній сторінці; `open()` робить `goto(this.path)`; є `reloadPage`, `logout`.
- DDT: цикл над `test(...)` на рівні файлу, назва тесту з даних (`title` або `role`).
- Одне невалідне поле на рядок DDT; порожній пароль ловить браузер (`minLength`), тому `error` необов'язковий, перевірка тексту під `if (error)` у POM.
- `if` залежить від даних (роль, очікувана помилка), а не від того, що показав сайт.
- Вхід за ролями: `LoginPage.loginByRole(role)` вибирає перевірку; тип ролі `"student" | "admin"` у `LoginData`.
- Дві ролі одночасно: фікстури `adminSession` і `studentSession`, кожна створює свій контекст, віддає об'єкт POM, після `use` закриває контекст.
- Студент на `/admin/courses` перенаправляється на `/dashboard` (`src/app/_auth.ts`), тому тест перевіряє URL, а не 403 сторінки.
- API: студент після `apiLogin(request, "student")` робить POST `/api/courses` і отримує 403; без входу було б 401; без `Origin` теж 403.
- Від `Header`-компонента відмовились (зайве ускладнення); перевірка посилання адмінки в `DashboardPage`.
- Пошук у `/courses`: форма з GET-параметрами `q` і `category`; `LIKE` по назві й опису, категорія точним збігом; варіанти селекта беруться з `DISTINCT category` опублікованих курсів; empty state «Курсів не знайдено. Спробуйте інший запит.»
- Seed має один опублікований курс «Перші кроки в автоматизації» з категорією «Автоматизація».
- Два види тестів пошуку: DDT на seed (`searchData`, `found: boolean`, метод `searchResultCheck(found, title)` з `if`) і два тести на курсі з фікстури `courseApiCreate`. Дані seed-тестів не залежать від фікстури, тому вона там не замовляється.
- Фікстура `courseApiCreate`: адмін через `apiLogin`, створює опублікований курс з унікальними назвою й категорією (`faker`), віддає `{ id, title, category }`, після `use` видаляє курс через `DELETE /api/courses/:id` (потрібні `Origin` і `data: {}`).
- Сесія: `tests/auth.setup.ts` (проєкт `setup`, залежність обох браузерів) входить студентом через API і пише `playwright/.auth/student.json` (у `.gitignore`); спека пошуку бере його через `test.use`. Тест виходу входить лише через форму: вихід видаляє сесію на сервері.
- Ліміт застосунку: 20 входів на email за 15 хв; повторні локальні прогони на тому самому сервері дають «Забагато спроб», лікується перезапуском сервера на 3106.

## Зроблено (12 тестів, 6 спек-файлів)
- Реєстрація: валідна; DDT невалідних (ім'я, email, порожній пароль).
- Вхід: DDT за ролями; неправильний пароль; сесія після reload; вихід і закритий `/dashboard`.
- Ролі: UI (немає посилання, редирект з `/admin/courses`); API 403 на створення курсу.
- Чернетка курсу: `tests/e2e/admin-student-course-publish.spec.ts` (адмін створює чернетку → студент не бачить → публікація → бачить після reload → видалення); POM `CourseStatusPage` (каталог `/courses`), `ConfirmDialogPage`; зелений у Chromium і Firefox.
- Каталог `/courses`: `SearchPage`; DDT на seed (3 рядки: вигаданий запит + категорія, порожній запит, порожній запит + категорія); 2 тести на створеному курсі (за назвою; за назвою й категорією). Зелені в Chromium і Firefox.
- Конфіг із двома браузерами, скрипти `test:chromium` і `test:firefox`, lint чистий.

## Поточна робота
- Здача: CI на GitHub зелений (коміт 17c4fa0). Chromium і Firefox окремими кроками лише зі своїми 6 спеками (17 запусків на браузер); пакування релізу прибрано, бо `docs/deploy.md` немає; `scripts/test-ownership.json` доповнено. Upstream `lms.spec.ts:51` нестабільний у Firefox (`NS_BINDING_ABORTED`), тому в CI не запускається.

## Помилки й невдалі спроби
- Копія `path = "/sign-up"` у `LoginPage` → тест відкривав реєстрацію.
- `registrationEmail` константою → дубль email між тестами.
- `request` з імпорту `@playwright/test` замість фікстури `{ request }` → помилка типу `APIRequest`.
- Firefox `NS_BINDING_ABORTED`: `goto` одразу після кліку «Вийти»; виправлено перевіркою `/sign-in` перед `goto`.
- POM в `adminSession` будувались на стандартній `page`, а не на сторінці нового контексту (виправлено).
- `Header extends BasePage` з `new Header` у конструкторі → рекурсія; ідею прибрано.
- `AdminCoursesPage` створено й видалено як зайвий.
- Порт 3106 часто тримав тестовий сервер VS Code → вирішено `reuseExistingServer`.
- `category` у фікстурі складалась після `createCourse` і не йшла в запит → курс без категорії, `selectOption` чекав 30 с.
- `origin` у фікстурі без імпорту: `tsc` і `oxlint` мовчать (глобальна `window.origin` з DOM-типів), падіння лише в teardown з `ReferenceError`.
- `createCourse` без `await` дав би `Promise` замість `id`.
- У `SearchData` значення `"All"` для категорії не спрацьовує: варіант селекта називається «Усі категорії» з `value=""`; порожній рядок означає «не вибирати».

## Наступні кроки
- Прибирання: фікстура видаляє створених студентів через `DELETE /api/users/:id` (адмін); курси `courseApiCreate` уже прибираються.
- Бажане: перевірка помилок консолі, tsconfig paths.
- Перед здачею: переконатися, що CI зелений; `next-env.d.ts` не комітити (переписує `next dev`).
- Дрібниці: одруки в назвах (`succesfull`), зайвий `async` у `describe` (користувач свідомо лишає).
