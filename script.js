/* =========================================================
   Phant0m — Bilingual Portfolio (RU / EN)
   Чтобы добавить проект: добавь объект в массив PROJECTS ниже.
   ========================================================= */

const GH = "https://github.com/phant0mcyber01-hud";
const TG_DIRECT = "https://t.me/whoami_user01";

const I18N = {
  ru: {
    pageTitle: "Phant0m — Fullstack, Telegram & CyberSec Developer",
    nav: {
      projects: "Проекты",
      services: "Услуги",
      approach: "Подход",
      stack: "Стек",
      channel: "Канал",
      cta: "Обсудить задачу",
      mobileCta: "Заказать проект →"
    },
    hero: {
      pill: "Открыт к заказам · Telegram-боты, Mini Apps, Web и аудит",
      title: 'Запускаю продукты,<br><span class="text-gradient">которые работают и защищены.</span>',
      sub: "Собираю под ключ Telegram-ботов, Mini Apps, веб-сервисы и инструменты безопасности. Понятные сроки, чистый UX, автотесты и защита от дыр — без воды и лишней сложности.",
      ctaPrimary: "Услуги и цены",
      ctaSecondary: 'Смотреть кейсы <span class="kbd">8</span>'
    },
    stats: {
      projects: "готовых проектов",
      tests: "автотестов",
      shots: "скриншота в галерее",
      lang: "работаю по всему миру"
    },
    float: {
      f1t: "Zero Secret Leaks",
      f1s: "локальное маскирование ключей",
      f2t: "3 700+ тестов",
      f2s: "стабильный продакшн",
      f3t: "От 2 дней",
      f3s: "до первого рабочего MVP"
    },
    projects: {
      eyebrow: "01 — Проекты",
      title: 'Живые продукты,<br><span class="muted">а не учебные примеры.</span>',
      sub: "От систем учёта для бизнеса и Telegram Mini Apps до кроссплатформенных инструментов безопасности. Нажми на любую карточку, чтобы открыть галерею.",
      openLabel: "Галерея и детали",
      featuresTitle: "Что реализовано",
      codeTitle: "Фрагмент архитектуры",
      githubBtn: "Код на GitHub",
      discussBtn: "Заказать похожее",
      closeAria: "Закрыть"
    },
    tabs: {
      all: "Все",
      telegram: "Telegram",
      fullstack: "Web & SaaS",
      security: "Security",
      backend: "Backend"
    },
    services: {
      eyebrow: "02 — Услуги и цены",
      title: 'Понятный результат,<br><span class="muted">прозрачные сроки и бюджет.</span>',
      sub: "Вам не нужно разбираться в стеке — вы ставите бизнес-задачу, я выдаю рабочий продукт с деплоем и поддержкой.",
      note: 'Есть небольшая задача, правка бага или нестандартная идея? <b>Напишите напрямую — отвечу с планом и ценой.</b>',
      noteBtn: "Написать @whoami_user01 →",
      orderBtn: "Обсудить задачу →",
      popular: "Хит"
    },
    process: {
      p1t: "Короткий бриф за 15 мин",
      p1d: "Уточняем цель, бюджет и сроки. Даю честную оценку до старта — без скрытых доплат.",
      p2t: "Рабочее демо каждые 1–2 дня",
      p2d: "Не пропадаю на недели: показываю живую ссылку или тестового бота, правки вносятся по ходу.",
      p3t: "Запуск, код и гарантия",
      p3d: "Деплой на ваш сервер/облако, проверка безопасности, передача исходников и помощь после релиза."
    },
    approach: {
      eyebrow: "03 — Подход",
      title: 'Безопасность — это не фича.<br><span class="muted">Это фундамент.</span>',
      m1t: "Security by design",
      m1d: "Проверка Telegram initData, изоляция прав (RBAC / RLS), защита от двойных списаний и шифрование данных AES-256.",
      m2t: "Отказоустойчивость",
      m2d: "Outbox Pattern, ретраи и автооткаты: заказы, уведомления и платежи не теряются при сбоях сети или сторонних API.",
      m3t: "Тесты как контракт",
      m3d: "Проверяю финансовую логику, гонки запросов и граничные сценарии автотестами до передачи заказчику.",
      m4t: "Простая архитектура",
      m4d: "Делаю надёжно и без оверинжиниринга: дешевле в хостинге, быстрее в запуске и проще поддерживать."
    },
    flow: {
      eyebrow: "Пример архитектуры",
      title: "Путь команды в URBAN — от оператора до контроллера",
      n1t: "Оператор", n1s: "RBAC + журнал",
      n2t: "Подпись", n2s: "команда с TTL",
      n3t: "Gateway", n3s: "WireGuard-туннель",
      n4t: "Edge-узел", n4s: "проверка + откат"
    },
    stack: {
      eyebrow: "04 — Стек",
      title: 'Инструменты,<br><span class="muted">проверенные продакшеном.</span>',
      c1: "Backend & Bots",
      c2: "CyberSec & Audits",
      c3: "Data & AI",
      c4: "Deploy & QA"
    },
    channel: {
      eyebrow: "05 — Telegram-канал",
      title: 'Разборы уязвимостей<br><span class="muted">и архитектуры без воды.</span>',
      sub: "Веду авторский канал @phant0m_BIO_channel: 0-day разборы, AI-инструменты, open-source утилиты и System Design.",
      readMore: "Читать →"
    },
    cta: {
      title: "Нужен бот, приложение или аудит?",
      sub: "Напишите коротко о задаче — оценю сроки, предложу решение и подскажу, на чём можно сэкономить без потери качества.",
      btn: "Написать @whoami_user01"
    },
    footer: {
      desc: "Fullstack, Telegram &amp; CyberSec Developer.<br>Открыт к заказам и долгосрочному сотрудничеству.",
      nav: "Навигация",
      contact: "Связь",
      channel: "Канал @phant0m_BIO_channel",
      status: "Открыт к новым проектам"
    },
    shotPlural: (n) => (n % 10 === 1 && n % 100 !== 11 ? "скриншот" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "скриншота" : "скриншотов")
  },
  en: {
    pageTitle: "Phant0m — Fullstack, Telegram & CyberSec Developer",
    nav: {
      projects: "Projects",
      services: "Services",
      approach: "Approach",
      stack: "Stack",
      channel: "Channel",
      cta: "Hire me",
      mobileCta: "Start a project →"
    },
    hero: {
      pill: "Available for work · Telegram Bots, Mini Apps, Web & Audits",
      title: 'I ship products<br><span class="text-gradient">that work fast and stay secure.</span>',
      sub: "Turnkey Telegram bots, Mini Apps, web/SaaS apps, and security tooling. Clear deadlines, clean UX, automated tests, and security baked in — zero fluff.",
      ctaPrimary: "Services & pricing",
      ctaSecondary: 'View case studies <span class="kbd">8</span>'
    },
    stats: {
      projects: "shipped projects",
      tests: "automated tests",
      shots: "gallery screenshots",
      lang: "global remote work"
    },
    float: {
      f1t: "Zero Secret Leaks",
      f1s: "local secret redaction",
      f2t: "3,700+ tests",
      f2s: "production reliability",
      f3t: "From 2 days",
      f3s: "to first working MVP"
    },
    projects: {
      eyebrow: "01 — Projects",
      title: 'Real shipped products,<br><span class="muted">not toy tutorials.</span>',
      sub: "From B2B attendance systems and Telegram Mini Apps to cross-platform security workbenches. Click any card to inspect the gallery.",
      openLabel: "Gallery & details",
      featuresTitle: "Key highlights",
      codeTitle: "Architecture snippet",
      githubBtn: "Source on GitHub",
      discussBtn: "Build something similar",
      closeAria: "Close"
    },
    tabs: {
      all: "All",
      telegram: "Telegram",
      fullstack: "Web & SaaS",
      security: "Security",
      backend: "Backend"
    },
    services: {
      eyebrow: "02 — Services & Pricing",
      title: 'Clear deliverables,<br><span class="muted">transparent timelines & rates.</span>',
      sub: "You don't need to worry about the tech stack — bring the business goal, get a deployed, tested product ready for real users.",
      note: 'Have a quick fix, automation script, or custom idea? <b>Message me directly for a fast plan and quote.</b>',
      noteBtn: "Message @whoami_user01 →",
      orderBtn: "Discuss project →",
      popular: "Popular"
    },
    process: {
      p1t: "15-min scope check",
      p1d: "We align on goals, timeline, and budget. You get a clear fixed quote before I write a line of code.",
      p2t: "Live demos every 1–2 days",
      p2d: "No disappearing for weeks — you see progress on a live link or test bot and give feedback early.",
      p3t: "Launch, code & warranty",
      p3d: "Deployment to your server or cloud, security pass, full source handover, and post-launch support."
    },
    approach: {
      eyebrow: "03 — Approach",
      title: 'Security isn\'t a feature.<br><span class="muted">It\'s the foundation.</span>',
      m1t: "Security by design",
      m1d: "Telegram initData HMAC verification, RBAC / RLS isolation, double-spend protection, and AES-256 encryption.",
      m2t: "Resilience",
      m2d: "Outbox Pattern, retries, and auto-rollbacks so orders, alerts, and payments never vanish during outages.",
      m3t: "Tests as a contract",
      m3d: "Automated coverage for money logic, race conditions, and edge cases before handing over the build.",
      m4t: "Simple architecture",
      m4d: "Clean modular builds without over-engineering: lower hosting cost, faster launch, easier maintenance."
    },
    flow: {
      eyebrow: "Architecture example",
      title: "URBAN command path — from operator to edge controller",
      n1t: "Operator", n1s: "RBAC + audit log",
      n2t: "Signature", n2s: "command with TTL",
      n3t: "Gateway", n3s: "WireGuard tunnel",
      n4t: "Edge node", n4s: "verify + rollback"
    },
    stack: {
      eyebrow: "04 — Stack",
      title: 'Tools proven<br><span class="muted">in production.</span>',
      c1: "Backend & Bots",
      c2: "CyberSec & Audits",
      c3: "Data & AI",
      c4: "Deploy & QA"
    },
    channel: {
      eyebrow: "05 — Telegram Channel",
      title: 'Vulnerability breakdowns<br><span class="muted">and architecture, no fluff.</span>',
      sub: "I run @phant0m_BIO_channel (RU): 0-day writeups, AI tools, open-source utilities, and System Design.",
      readMore: "Read post →"
    },
    cta: {
      title: "Need a bot, web app, or security audit?",
      sub: "Send a short brief — I'll reply with realistic timeline, price, and practical options to launch faster.",
      btn: "Message @whoami_user01"
    },
    footer: {
      desc: "Fullstack, Telegram &amp; CyberSec Developer.<br>Open for freelance projects and long-term collaboration.",
      nav: "Navigation",
      contact: "Contact",
      channel: "Channel @phant0m_BIO_channel",
      status: "Available for new projects"
    },
    shotPlural: (n) => (n === 1 ? "screenshot" : "screenshots")
  }
};

const SERVICES = [
  {
    id: "bots",
    iconClass: "i-cyan",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    price: { ru: "от $70", en: "from $70" },
    turnaround: { ru: "2–5 дней", en: "2–5 days" },
    popular: true,
    title: { ru: "Telegram-боты и автоматизация", en: "Telegram Bots & Automation" },
    desc: {
      ru: "Замена ручной рутины: приём заявок, запись, оплаты, AI-поддержка и связка с таблицами или CRM.",
      en: "Automate bookings, orders, paid subscriptions, AI support (Gemini/OpenAI), and CRM/Sheets workflows."
    },
    items: {
      ru: [
        "Воронки, запись, заказы и уведомления 24/7",
        "AI-консультант по вашей базе знаний",
        "Оплаты, админ-панель и выгрузка в Excel / Sheets",
        "Деплой на сервер или облачный webhook"
      ],
      en: [
        "24/7 lead capture, booking, orders & alerts",
        "AI assistant trained on your knowledge base",
        "Payments, admin panel & Sheets/Excel export",
        "Cloud webhook or VPS deployment included"
      ]
    }
  },
  {
    id: "miniapp",
    iconClass: "i-violet",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 18h4"/></svg>`,
    price: { ru: "от $180", en: "from $180" },
    turnaround: { ru: "5–12 дней", en: "5–12 days" },
    title: { ru: "Telegram Mini Apps", en: "Telegram Mini Apps" },
    desc: {
      ru: "Полноценное приложение прямо внутри Telegram — без установки и паролей, как Nova Cinema и Phantom Wallet.",
      en: "Fast native-feeling apps inside Telegram with zero login friction — catalogs, booking, fintech, or loyalty."
    },
    items: {
      ru: [
        "Каталог, корзина, бронь мест или личный кабинет",
        "Криптопроверка Telegram initData (без подмен)",
        "Защита от двойных списаний и овербукинга",
        "Адаптивный UX под iPhone и Android"
      ],
      en: [
        "Catalog, checkout, seat booking or dashboards",
        "HMAC-SHA256 initData validation against spoofing",
        "Anti-double-spend & anti-double-booking locks",
        "Smooth mobile UX for iOS & Android"
      ]
    }
  },
  {
    id: "web",
    iconClass: "i-green",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>`,
    price: { ru: "от $250", en: "from $250" },
    turnaround: { ru: "7–14 дней", en: "7–14 days" },
    title: { ru: "Web-сервисы, SaaS и PWA", en: "Web Apps, SaaS & PWA" },
    desc: {
      ru: "Сайты, личные кабинеты, интернет-магазины и готовый учёт смен сотрудников (ClassCheck) под ваш бизнес.",
      en: "Dashboards, e-commerce, landing pages, or custom staff attendance PWA (ClassCheck) tailored to your team."
    },
    items: {
      ru: [
        "Next.js / React + FastAPI или Supabase под ключ",
        "Адаптация ClassCheck (GPS + Face ID + Excel/PDF)",
        "Роли доступа (RBAC / RLS) и чистая админка",
        "Быстрая загрузка, мобильная вёрстка и SEO"
      ],
      en: [
        "Next.js / React + FastAPI or Supabase turnkey",
        "Custom ClassCheck setup (GPS + Face ID + exports)",
        "Role-based access (RBAC / RLS) & admin panel",
        "Mobile-first, fast loading & clean UI"
      ]
    }
  },
  {
    id: "audit",
    iconClass: "i-amber",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 3v6c0 4.5-3.4 8.4-8 9-4.6-.6-8-4.5-8-9V6l8-3z"/><path d="M12 8v4M12 16h.01"/></svg>`,
    price: { ru: "от $80", en: "from $80" },
    turnaround: { ru: "1–3 дня", en: "1–3 days" },
    title: { ru: "Экспресс-аудит безопасности + фикс", en: "Express Security Audit + Fixes" },
    desc: {
      ru: "Проверю бота, API, SaaS или репозиторий перед запуском: найду уязвимости, утечки и помогу сразу их закрыть.",
      en: "Pre-launch security check of your bot, API, SaaS, or repo: catch leaks and critical flaws before attackers do."
    },
    items: {
      ru: [
        "Поиск утекших ключей, CVE и опасных настроек",
        "Проверка IDOR, Supabase RLS, SQLi, XSS, JWT",
        "Аудит бизнес-логики и гонок на балансах",
        "Понятный отчёт + готовые патчи или PR"
      ],
      en: [
        "Secrets leak scan, CVEs & misconfigurations",
        "Checks for IDOR, Supabase RLS, SQLi, XSS & JWT",
        "Business logic & balance race-condition review",
        "Actionable report + ready-to-merge fixes"
      ]
    }
  }
];

const PROJECTS = [
  {
    id: "vanguard",
    featured: true,
    category: ["security", "fullstack", "backend"],
    images: ["vanguard_1.png", "vanguard_2.png", "vanguard_3.png", "vanguard_4.png", "vanguard_5.png"],
    repo: `${GH}/Vanguard`,
    tags: ["Rust 2021", "Python 3.12", "Electron 33", "React + TS", "SARIF 2.1.0"],
    kicker: { ru: "AppSec Workbench · Desktop & Web · MIT", en: "AppSec Workbench · Desktop & Web · MIT" },
    title: { ru: "Vanguard Studio — среда аудита безопасности кода", en: "Vanguard Studio — Cross-Platform Code Security Workbench" },
    short: {
      ru: "Нативное приложение для Windows, macOS и Linux в стиле VS Code: находит уязвимости, CVE и утекшие секреты в локальных папках и GitHub-репозиториях — без отправки исходников в облако.",
      en: "Native Windows/macOS/Linux VS Code-style app that scans local folders and Git repos for vulnerabilities, CVEs, and leaked secrets — without uploading source code to the cloud."
    },
    metrics: {
      ru: [
        { v: "3 OS", l: "Win · Mac · Linux" },
        { v: "Rust + AST", l: "параллельное ядро" },
        { v: "0", l: "сырых секретов в БД" }
      ],
      en: [
        { v: "3 OS", l: "Win · Mac · Linux" },
        { v: "Rust + AST", l: "parallel engine" },
        { v: "0", l: "raw secrets stored" }
      ]
    },
    desc: {
      ru: "Объединяет собственное многопоточное ядро на Rust, семантический Python AST-анализатор и адаптеры Semgrep, Trivy и Gitleaks с удобным триажем, сравнением коммитов (Diff) и экспортом отчётов.",
      en: "Combines a multi-threaded Rust core, Python AST analyzer, and Semgrep, Trivy & Gitleaks adapters with finding triage, commit diffing, and HTML/SARIF/JSON reports."
    },
    features: {
      ru: [
        "Локальное маскирование AWS/GitHub/JWT-ключей ([REDACTED_*]) до сохранения и отображения",
        "Детерминированный SHA-256 fingerprint для точного сравнения «Новые / Исправленные» между сканами",
        "Безопасный запуск git clone и утилит (shell=False, отключение хуков и блокировка SSRF)",
        "Автосборка установщиков .exe / .dmg / .AppImage через GitHub Actions"
      ],
      en: [
        "Local redaction of AWS/GitHub/JWT secrets ([REDACTED_*]) before storage or UI display",
        "Deterministic SHA-256 fingerprinting for exact New / Resolved diffing across scans",
        "Hardened git clone and tool execution (shell=False, hooks disabled, SSRF blocked)",
        "Automated .exe / .dmg / .AppImage release pipeline via GitHub Actions"
      ]
    },
    code: `# Vanguard safe scan pipeline
git_clone(url, depth=1, shell=False,
          config=["core.hooksPath=/dev/null",
                  "core.symlinks=false"])
findings = run_parallel(rust_core, semgrep, trivy, gitleaks)
redacted = [mask_secrets(f) for f in findings]
export_report(redacted, fmt="SARIF_2.1.0")`
  },
  {
    id: "classcheck",
    category: ["fullstack", "backend"],
    images: ["classcheck_1.jpg", "classcheck_2.jpg", "classcheck_3.jpg", "classcheck_4.jpg", "classcheck_5.jpg"],
    repo: `${GH}/ClassCheck`,
    tags: ["React 18", "TypeScript", "Supabase RLS", "Flutter", "WebAuthn"],
    kicker: { ru: "B2B SaaS · GPS Anti-Spoof · PWA + Android", en: "B2B SaaS · GPS Anti-Spoof · PWA + Android" },
    title: { ru: "ClassCheck — учёт посещаемости и смен", en: "ClassCheck — Staff Attendance & Time Tracking" },
    short: {
      ru: "Готовая система контроля приходов и опозданий: серверная GPS-геозона, защита от подмены координат, Face ID / Touch ID и выгрузка табеля в Excel. Адаптируется под школы, клиники, офисы и кофейни.",
      en: "Turnkey attendance tracker with server-side GPS geofencing, anti-spoofing, Face ID / Touch ID, and Excel exports. Ready to adapt for schools, clinics, offices, or cafes."
    },
    desc: {
      ru: "Кроссплатформенная система учёта присутствия (Web PWA для iOS/Desktop + Android APK) с полной изоляцией организаций через PostgreSQL Row-Level Security.",
      en: "Cross-platform attendance platform (Web PWA for iOS/Desktop + native Flutter Android APK) with strict multi-tenant isolation via PostgreSQL Row-Level Security."
    },
    features: {
      ru: [
        "GPS-геозона (50–150 м) и анти-спуфинг: расчёт Хаверсина на сервере + блокировка Mock Location",
        "Вход и отметка по биометрии iOS/Android (нативный WebAuthn: Face ID / Touch ID)",
        "Массовый импорт сотрудников из .xlsx, .docx и Google Таблиц + готовая ведомость",
        "Изоляция данных между организациями через PostgreSQL RLS и аудит-лог /dev"
      ],
      en: [
        "GPS geofence (50–150 m) with server-side Haversine check & Mock Location blocking",
        "Native WebAuthn biometrics on iOS and Android (Face ID / Touch ID)",
        "Bulk import from .xlsx, .docx & Google Sheets plus automated timesheet export",
        "Strict PostgreSQL RLS tenant isolation and built-in /dev audit console"
      ]
    },
    code: `-- Серверная проверка геозоны (Haversine)
SELECT id,
  6371000 * 2 * ASIN(SQRT(
    POWER(SIN(RADIANS(lat - org_lat) / 2), 2) +
    COS(RADIANS(org_lat)) * COS(RADIANS(lat)) *
    POWER(SIN(RADIANS(lng - org_lng) / 2), 2)
  )) AS distance_m
FROM organizations WHERE id = auth_org_id();`
  },
  {
    id: "urban",
    category: ["backend", "security"],
    images: ["urban_1.jpg", "urban_2.jpg", "urban_3.jpg", "urban_4.jpg", "urban_5.jpg"],
    repo: `${GH}/URBAN-system_demo`,
    tags: ["Python 3.11", "FastAPI", "WebSockets", "Docker", "x86 / ARM64"],
    kicker: { ru: "City OS · Digital Twin · Пилот: Фергана", en: "City OS · Digital Twin · Pilot: Fergana" },
    title: { ru: "URBAN — система умного города", en: "URBAN — Smart City OS & Digital Twin" },
    short: {
      ru: "Светофоры, освещение и водоканал на одном защищённом ядре: 3D-двойник района, подписанные команды с TTL и автооткат при потере связи.",
      en: "Traffic lights, street lighting, and water utilities on one hardened core: 3D district twin, signed TTL commands, and auto-rollback on disconnect."
    },
    metrics: {
      ru: [
        { v: "583", l: "теста проходят" },
        { v: "−12–17%", l: "пробок в симуляции" },
        { v: "3 мин", l: "до автоотката" }
      ],
      en: [
        { v: "583", l: "passing tests" },
        { v: "−12–17%", l: "traffic in sim" },
        { v: "3 min", l: "to auto-rollback" }
      ]
    },
    desc: {
      ru: "Платформа управления городской инфраструктурой: камеры считают метры очереди без лиц и номеров, команды подписываются криптографически, а при сбое связи контроллер сам возвращается к расписанию.",
      en: "Infrastructure control platform featuring privacy-first queue telemetry (no faces or plates), signed commands with expiration, WireGuard tunneling, and safe local fallback."
    },
    features: {
      ru: [
        "Privacy by design: камеры считают длину очереди, персональные данные не хранятся",
        "Подписанные команды с TTL и автоматический возврат к расписанию при обрыве связи",
        "Контроль вскрытия шкафа, перегрева edge-устройств и A/B-обновления",
        "583 автотеста и работа на x86 / ARM64"
      ],
      en: [
        "Privacy by design: counts queue meters only — no faces or license plates stored",
        "Signed commands with TTL and automatic fallback to local schedule on outage",
        "Tamper alerts, thermal monitoring & A/B signed updates",
        "583 automated tests supporting x86 and ARM64"
      ]
    },
    code: `# Command flow: operator -> intersection
[Operator] -> RBAC + audit log
     |
[Sign command + expiry]
     |
[District server] <- WireGuard tunnel
     |
[Edge controller] verify(sig, ttl)
     |-- ok      -> apply plan
     '-- expired -> rollback to schedule`
  },
  {
    id: "wallet",
    category: ["telegram", "backend"],
    images: ["wallet_1.jpg", "wallet_2.jpg", "wallet_3.jpg", "wallet_4.jpg", "wallet_5.jpg", "wallet_6.jpg"],
    repo: GH,
    tags: ["Telegram WebApp", "SQLite WAL", "HMAC", "1 180 тестов"],
    kicker: { ru: "FinTech · Telegram Mini App", en: "FinTech · Telegram Mini App" },
    title: { ru: "PHANTOM WALLET", en: "PHANTOM WALLET" },
    short: {
      ru: "Финтех Mini App с AI-питомцем и геймификацией накоплений: защита от двойных списаний, мгновенный отклик и 1 180 тестов.",
      en: "FinTech Telegram Mini App with an AI pet and gamified savings: double-spend protection, instant UI, and 1,180 automated tests."
    },
    desc: {
      ru: "Финансовый Mini App внутри Telegram с фокусом на строгую целостность балансов, быструю работу SQLite WAL и криптографическую проверку сессии.",
      en: "Telegram Mini App built around strict balance integrity, high-concurrency SQLite WAL mode, and cryptographic initData session verification."
    },
    features: {
      ru: [
        "Защита от двойного списания (race conditions) через строгие блокировки строк",
        "SQLite WAL: сотни параллельных чтений без блокировки записи",
        "Криптопроверка подлинности Telegram initData (HMAC-SHA256)",
        "1 180 автотестов финансовой логики и стресс-сценариев"
      ],
      en: [
        "Double-spending protection against race conditions via atomic row locks",
        "SQLite WAL mode: high-concurrency reads without blocking writes",
        "Telegram initData HMAC-SHA256 signature verification",
        "1,180 automated tests covering ledger & stress scenarios"
      ]
    },
    code: `# Verify Telegram WebApp initData signature
secret = hmac.new(b"WebAppData", bot_token.encode(), sha256).digest()
calc = hmac.new(secret, data_check_string.encode(), sha256).hexdigest()
assert hmac.compare_digest(calc, received_hash)  # zero spoofing`
  },
  {
    id: "cinema",
    category: ["telegram", "fullstack"],
    images: ["cinema_1.jpg", "cinema_2.jpg", "cinema_3.jpg"],
    repo: `${GH}/Nova-cinema_v2`,
    tags: ["Mini App", "FastAPI", "AsyncIO", "Seat Locks"],
    kicker: { ru: "Booking · Telegram Mini App", en: "Booking · Telegram Mini App" },
    title: { ru: "Nova Cinema", en: "Nova Cinema" },
    short: {
      ru: "Бронирование билетов прямо в Telegram: интерактивная карта зала, оплата и временная блокировка кресел без двойных продаж.",
      en: "Cinema ticket booking right inside Telegram: interactive seat map, payments, and atomic seat locks preventing double bookings."
    },
    desc: {
      ru: "Быстрый сервис выбора мест и покупки билетов без регистрации — отличный пример Mini App для кинотеатров, ивентов, клиник и ресторанов.",
      en: "Zero-friction seat selection and checkout in Telegram — ideal blueprint for cinemas, events, clinics, and restaurants."
    },
    features: {
      ru: [
        "Anti-double-booking: атомарная блокировка кресла (TTL) с автоосвобождением",
        "Нативный вход через Telegram — без логинов и паролей",
        "Асинхронный FastAPI-бэкенд с низким потреблением RAM",
        "Вебхуки подтверждения платежей"
      ],
      en: [
        "Anti-double-booking: atomic seat hold with TTL auto-release",
        "Native Telegram sign-in with zero password forms",
        "Lightweight async FastAPI backend with low memory footprint",
        "Idempotent payment confirmation webhooks"
      ]
    },
    code: `# Atomic seat lock
async def lock_seat(hall, seat, user, ttl=600):
    ok = await cache.set(f"seat:{hall}:{seat}", user, ex=ttl, nx=True)
    if not ok:
        raise SeatAlreadyTaken()`
  },
  {
    id: "medcourse",
    category: ["backend", "telegram"],
    images: ["medcourse_1.jpg", "medcourse_2.jpg"],
    repo: `${GH}/Med_Course`,
    tags: ["aiogram 3", "FastAPI", "AES-256", "2 000+ тестов"],
    kicker: { ru: "E-Health · Telegram Platform", en: "E-Health · Telegram Platform" },
    title: { ru: "MedCourse", en: "MedCourse" },
    short: {
      ru: "Telegram-платформа контроля приёма лекарств и работы с пациентами: шифрование данных AES-256 и гарантированная доставка напоминаний.",
      en: "Telegram platform for medication adherence and clinic workflows: AES-256 field encryption and guaranteed reminder delivery."
    },
    desc: {
      ru: "Надёжная медицинская экосистема на aiogram 3 и FastAPI с Outbox-очередью уведомлений и более чем 2 000 автоматических тестов.",
      en: "Reliable e-health bot and backend using the transactional Outbox pattern so critical reminders are never lost during outages."
    },
    features: {
      ru: [
        "Field-level шифрование персональных и медицинских данных (AES-256)",
        "Outbox Pattern: 100% доставка напоминаний даже после падения сервиса",
        "2 000+ модульных и интеграционных тестов",
        "Устойчивые очереди ретраев к сбоям Telegram API"
      ],
      en: [
        "Field-level AES-256 encryption for patient & medical records",
        "Transactional Outbox pattern guarantees delivery after restarts",
        "2,000+ unit and integration tests",
        "Resilient retry queues against Telegram API glitches"
      ]
    },
    code: `# Outbox: event & reminder saved in one transaction
async with db.transaction():
    await record_event(patient_id, encrypted_payload)
    await outbox.enqueue(Notification(type="PILL_REMINDER"))
# ACID: both commit or neither`
  },
  {
    id: "metta",
    category: ["fullstack", "backend"],
    images: ["metta_1.jpg", "metta_2.jpg", "metta_3.jpg", "metta_4.jpg", "metta_5.jpg"],
    repo: GH,
    tags: ["Next.js 14", "TypeScript", "Prisma", "PostgreSQL"],
    kicker: { ru: "E-Commerce · Fullstack Monorepo", en: "E-Commerce · Fullstack Monorepo" },
    title: { ru: "METTA_V2", en: "METTA_V2" },
    short: {
      ru: "Интернет-магазин электроники: быстрая витрина, корзина, фильтры, складские остатки и защищённая админ-панель с ролями.",
      en: "Electronics e-commerce monorepo: fast storefront, cart, spec filters, live inventory control, and role-based admin panel."
    },
    desc: {
      ru: "Масштабируемый магазин на Next.js 14 App Router и Prisma ORM с защитой от продажи несуществующих остатков через транзакции.",
      en: "Scalable Next.js 14 storefront + admin dashboard with Prisma ORM and atomic inventory decrements to prevent overselling."
    },
    features: {
      ru: [
        "RBAC: отдельные роли для администратора, менеджера и покупателя",
        "Next.js App Router и Server Actions — быстрая загрузка и SEO",
        "Типобезопасные запросы к PostgreSQL через Prisma с миграциями",
        "Защита складского остатка при параллельных заказах"
      ],
      en: [
        "RBAC separating admin, manager, and customer permissions",
        "Next.js App Router & Server Actions for speed and SEO",
        "Type-safe PostgreSQL access via Prisma migrations",
        "Atomic stock reservation under concurrent checkouts"
      ]
    },
    code: `// Atomic checkout without overselling
export async function purchase(itemId: string, userId: string) {
  return prisma.$transaction(async (tx) => {
    const item = await tx.item.update({
      where: { id: itemId, stock: { gt: 0 } },
      data: { stock: { decrement: 1 } },
    });
    return tx.order.create({ data: { userId, itemId: item.id } });
  });
}`
  },
  {
    id: "ghost",
    featured: true,
    category: ["security", "backend"],
    images: ["ghost_1.png", "ghost_2.png"],
    repo: `${GH}/Ghost_tool`,
    tags: ["Python", "Textual TUI", "Rich CLI", "nmap", "PDF / CSV"],
    kicker: { ru: "Network Recon · Open Source · Linux & Windows", en: "Network Recon · Open Source · Linux & Windows" },
    title: { ru: "Ghost Tool — сканер и монитор сети в терминале", en: "Ghost Tool — Local Network Security Monitor" },
    short: {
      ru: "Интерактивный терминальный сканер портов и мониторинг ПК без облака и обязательного root: понятный скоринг рисков 0–100 и отчёты «Было / Стало».",
      en: "Interactive TUI/CLI port scanner and network monitor with zero cloud telemetry: 0–100 risk scoring, plain-language advice, and diff reports."
    },
    desc: {
      ru: "Лёгкая утилита на Python (Textual + Rich) для быстрого аудита локальной сети, TLS-сертификатов и открытых служб с экспортом в JSON, CSV, Markdown и PDF.",
      en: "Lightweight Python utility (Textual + Rich) for auditing local networks, TLS certificates, and exposed services with JSON/CSV/Markdown/PDF export."
    },
    features: {
      ru: [
        "Автопоиск подсети, оценка защиты 0–100 и понятные рекомендации, что закрыть",
        "Сравнение «Было / Стало» между повторными проверками сети",
        "Проверка TLS-сертификатов, веб-панелей и 7 правил аномалий соединений",
        "Работает автономно или поверх установленного nmap (--nmap)"
      ],
      en: [
        "Auto LAN discovery, 0–100 security score & plain-language remediation tips",
        "Before / After diffing to spot newly opened ports quickly",
        "TLS certificate checks & 7 connection anomaly detection rules",
        "Standalone engine or seamless nmap integration (--nmap)"
      ]
    },
    code: `# Quick local audit on Linux or Windows
ghost-tool            # interactive TUI dashboard
ghost-tool --lan      # auto-detect local /24 subnet
ghost-tool --scan lan # concise risk table + export`
  }
];

const CHANNEL_POSTS = [
  {
    tag: "#эксплойт",
    tagClass: "t-red",
    url: "https://t.me/phant0m_BIO_channel/167",
    title: {
      ru: "Forgejo CVE-2026-159194 (CVSS 9.9): утечка секретов через CI",
      en: "Forgejo CVE-2026-159194 (CVSS 9.9): CI Secret Leak"
    },
    desc: {
      ru: "Как ошибка в pull_request_target отдаёт токены и секреты репозитория из PR.",
      en: "How a pull_request_target flaw exposes repository secrets from untrusted PRs."
    }
  },
  {
    tag: "#инструменты",
    tagClass: "t-cyan",
    url: "https://t.me/phant0m_BIO_channel/175",
    title: {
      ru: "mitmproxy: разбор HTTPS и API-трафика из терминала",
      en: "mitmproxy: Inspect HTTPS & API Traffic in Terminal"
    },
    desc: {
      ru: "TUI/Web режимы и Python-аддоны для легального аудита мобильных и веб-приложений.",
      en: "TUI/Web modes and Python addons for authorized web & mobile API auditing."
    }
  },
  {
    tag: "#архитектура",
    tagClass: "t-violet",
    url: "https://t.me/phant0m_BIO_channel/152",
    title: {
      ru: "Vanguard Studio: свой DevSecOps-комбайн на Rust + Python",
      en: "Vanguard Studio: Custom Rust + Python DevSecOps Tool"
    },
    desc: {
      ru: "Как я спроектировал кроссплатформенную студию аудита без утечки исходного кода.",
      en: "How I architected a cross-platform code security studio with local redaction."
    }
  }
];

let lang = (() => {
  try {
    const saved = localStorage.getItem("phantom_lang");
    if (saved === "ru" || saved === "en") return saved;
  } catch {}
  return "ru";
})();

const img = (file) => `assets/projects/${file}`;
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ghIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>`;

function getPath(obj, path) {
  return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), obj);
}

let activeFilter = "all";
let openProjectId = null;

/* ---------- Apply static i18n ---------- */
function applyI18n() {
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = getPath(dict, el.dataset.i18n);
    if (val !== undefined) el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const val = getPath(dict, el.dataset.i18nHtml);
    if (val !== undefined) el.innerHTML = val;
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    const on = b.dataset.lang === lang;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  const closeBtn = document.querySelector(".modal-close");
  if (closeBtn) closeBtn.setAttribute("aria-label", dict.projects.closeAria);

  renderProjects();
  renderServices();
  renderChannelPosts();
  applyFilter(activeFilter, false);
  syncTabIndicator();

  if (openProjectId && modal.classList.contains("open")) {
    openModal(openProjectId, gallery.i);
  }
}

/* ---------- Render project cards ---------- */
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const dict = I18N[lang];
  grid.innerHTML = PROJECTS.map((p) => {
    const title = p.title[lang];
    const kicker = p.kicker[lang];
    const short = p.short[lang];
    const mList = p.metrics && p.metrics[lang];
    const metrics = mList
      ? `<div class="metrics">${mList.map((m) => `<div class="metric"><b>${m.v}</b><small>${m.l}</small></div>`).join("")}</div>`
      : "";
    return `
      <article class="card spot reveal in ${p.featured ? "featured" : ""} ${p.id === "ghost" ? "wide-all-only" : ""}" data-id="${p.id}" data-category="${p.category.join(" ")}" tabindex="0" role="button" aria-label="${escapeHtml(title)}">
        <div class="card-media">
          <img src="${img(p.images[0])}" alt="${escapeHtml(title)}" loading="lazy">
          <span class="media-badge">◧ ${p.images.length} ${dict.shotPlural(p.images.length)}</span>
        </div>
        <div class="card-body">
          <span class="card-kicker">${kicker}</span>
          <h3 class="card-title">${title}</h3>
          <p class="card-desc">${short}</p>
          ${metrics}
          <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <div class="card-foot">
            <span class="card-open">${dict.projects.openLabel} <span class="arr">→</span></span>
            <a href="${p.repo}" target="_blank" rel="noopener" class="icon-btn" title="GitHub" aria-label="GitHub" data-stop>${ghIcon}</a>
          </div>
        </div>
      </article>`;
  }).join("");

  grid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop]")) return;
      openModal(card.dataset.id);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(card.dataset.id); }
    });
  });
}

/* ---------- Render services ---------- */
function renderServices() {
  const grid = document.getElementById("servicesGrid");
  const dict = I18N[lang];
  grid.innerHTML = SERVICES.map((s) => `
    <article class="service-card spot reveal in ${s.popular ? "popular" : ""}">
      <div class="service-top">
        <div class="module-icon ${s.iconClass}" style="margin-bottom:0">${s.icon}</div>
        ${s.popular ? `<span class="service-badge">${dict.services.popular}</span>` : ""}
      </div>
      <h3>${s.title[lang]}</h3>
      <p class="service-desc">${s.desc[lang]}</p>
      <div class="service-price-row">
        <span class="service-price">${s.price[lang]}</span>
        <span class="service-turnaround">${s.turnaround[lang]}</span>
      </div>
      <ul class="service-list">
        ${s.items[lang].map((i) => `<li>${i}</li>`).join("")}
      </ul>
      <div class="service-cta">
        <a href="${TG_DIRECT}" target="_blank" rel="noopener" class="btn ${s.popular ? "btn-primary" : "btn-ghost"}">${dict.services.orderBtn}</a>
      </div>
    </article>
  `).join("");
}

/* ---------- Render channel posts ---------- */
function renderChannelPosts() {
  const wrap = document.getElementById("channelPosts");
  const dict = I18N[lang];
  wrap.innerHTML = CHANNEL_POSTS.map((p) => `
    <a class="post reveal spot in" href="${p.url}" target="_blank" rel="noopener">
      <span class="post-tag ${p.tagClass}">${p.tag}</span>
      <h3>${p.title[lang]}</h3>
      <p>${p.desc[lang]}</p>
      <span class="post-link">${dict.channel.readMore}</span>
    </a>
  `).join("");
}

/* ---------- Tabs / filter ---------- */
let syncTabIndicator = () => {};

function applyFilter(f, animate = true) {
  activeFilter = f;
  const grid = document.getElementById("projectsGrid");
  if (grid) grid.classList.toggle("is-filtered", f !== "all");
  document.querySelectorAll("#projectsGrid .card").forEach((card) => {
    const show = f === "all" || card.dataset.category.split(" ").includes(f);
    card.classList.toggle("is-hidden", !show);
    if (show && animate) {
      card.animate(
        [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
        { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    }
  });
}

function initTabs() {
  const tabs = document.getElementById("filterTabs");
  const indicator = tabs.querySelector(".tab-indicator");
  const buttons = [...tabs.querySelectorAll(".tab")];

  const move = (btn) => {
    if (!btn) return;
    indicator.style.width = `${btn.offsetWidth}px`;
    indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
  };

  syncTabIndicator = () => move(tabs.querySelector(".tab.active"));

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      move(btn);
      applyFilter(btn.dataset.filter, true);
    });
  });

  requestAnimationFrame(syncTabIndicator);
  window.addEventListener("resize", syncTabIndicator);
  document.fonts && document.fonts.ready.then(syncTabIndicator);
}

/* ---------- Modal + gallery ---------- */
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
let gallery = { list: [], i: 0 };
let lastFocus = null;

function openModal(id, startIdx = 0) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  const dict = I18N[lang];
  openProjectId = id;
  if (!modal.classList.contains("open")) lastFocus = document.activeElement;
  gallery = { list: p.images.map(img), i: Math.min(startIdx, p.images.length - 1) };

  const title = p.title[lang];
  const commented = escapeHtml(p.code)
    .split("\n")
    .map((line) => (/^\s*(#|\/\/|--)/.test(line) ? `<span class="tok-c">${line}</span>` : line))
    .join("\n");

  modalContent.innerHTML = `
    <span class="m-kicker">${p.kicker[lang]}</span>
    <h2 class="m-title">${title}</h2>
    <p class="m-desc">${p.desc[lang]}</p>

    <div class="gallery">
      <div class="g-stage" id="gStage">
        <img id="gImg" src="${gallery.list[gallery.i]}" alt="${escapeHtml(title)} — ${gallery.i + 1}">
        ${gallery.list.length > 1 ? `
          <button class="g-nav g-prev" data-g="-1" aria-label="Previous">‹</button>
          <button class="g-nav g-next" data-g="1" aria-label="Next">›</button>` : ""}
        <span class="g-count" id="gCount">${gallery.i + 1} / ${gallery.list.length}</span>
      </div>
      ${gallery.list.length > 1 ? `
      <div class="g-thumbs">
        ${gallery.list.map((src, i) => `<button class="g-thumb ${i === gallery.i ? "active" : ""}" data-gi="${i}" aria-label="${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("")}
      </div>` : ""}
    </div>

    <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>

    <div class="m-grid">
      <div class="m-block">
        <h4>${dict.projects.featuresTitle}</h4>
        <ul class="m-list">${p.features[lang].map((f) => `<li>${f}</li>`).join("")}</ul>
      </div>
      <div class="m-block">
        <h4>${dict.projects.codeTitle}</h4>
        <div class="code">
          <div class="code-bar"><span>${p.id}.snippet</span><button class="copy-btn" id="copyBtn">copy</button></div>
          <pre><code>${commented}</code></pre>
        </div>
      </div>
    </div>

    <div class="m-actions">
      <a href="${p.repo}" target="_blank" rel="noopener" class="btn btn-light">${ghIcon} ${dict.projects.githubBtn}</a>
      <a href="${TG_DIRECT}" target="_blank" rel="noopener" class="btn btn-ghost">${dict.projects.discussBtn}</a>
    </div>
  `;

  modalContent.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => step(+b.dataset.g)));
  modalContent.querySelectorAll("[data-gi]").forEach((b) => b.addEventListener("click", () => show(+b.dataset.gi)));
  document.getElementById("copyBtn").addEventListener("click", (e) => {
    navigator.clipboard && navigator.clipboard.writeText(p.code).then(() => {
      e.target.textContent = "copied ✓";
      setTimeout(() => (e.target.textContent = "copy"), 1500);
    });
  });
  initSwipe(document.getElementById("gStage"));

  if (!modal.classList.contains("open")) {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-panel").scrollTop = 0;
    setTimeout(() => modal.querySelector(".modal-close").focus({ preventScroll: true }), 50);
  }
}

function show(i) {
  const n = gallery.list.length;
  gallery.i = (i + n) % n;
  const el = document.getElementById("gImg");
  el.classList.add("fade");
  setTimeout(() => {
    el.src = gallery.list[gallery.i];
    el.onload = () => el.classList.remove("fade");
    if (el.complete) el.classList.remove("fade");
  }, 150);
  document.getElementById("gCount").textContent = `${gallery.i + 1} / ${n}`;
  modalContent.querySelectorAll(".g-thumb").forEach((t, k) => {
    t.classList.toggle("active", k === gallery.i);
    if (k === gallery.i) t.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });
}
const step = (d) => show(gallery.i + d);

function initSwipe(el) {
  if (!el) return;
  let x0 = null;
  el.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  el.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    x0 = null;
  });
}

function closeModal() {
  openProjectId = null;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
}

modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

/* ---------- Nav + Lang switcher ---------- */
function initNav() {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const links = document.getElementById("navLinks");

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    })
  );

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      if (next === lang) return;
      lang = next;
      try { localStorage.setItem("phantom_lang", lang); } catch {}
      applyI18n();
    });
  });
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal, .showcase");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" });
  els.forEach((el, i) => {
    if (el.closest(".hero-inner")) el.style.transitionDelay = `${i * 80}ms`;
    io.observe(el);
  });
}

/* ---------- Spotlight follow ---------- */
function initSpotlight() {
  if (window.matchMedia("(hover: none)").matches) return;
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest(".spot");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ---------- Animated counters ---------- */
function initCounters() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const nums = document.querySelectorAll("[data-count]");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || "";
      const t0 = performance.now();
      const dur = 1200;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        const locale = lang === "en" ? "en-US" : "ru-RU";
        el.textContent = Math.round(target * eased).toLocaleString(locale) + suffix;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach((n) => io.observe(n));
}

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  applyI18n();
  initNav();
  initReveal();
  initSpotlight();
  initCounters();
});

window.openModal = openModal;
window.closeModal = closeModal;
