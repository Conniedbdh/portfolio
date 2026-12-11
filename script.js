// =====================================================================
// 1. ДАННЫЕ ПРОЕКТОВ (PRO: управление карточками через JS-массив)
// Чтобы добавить шестой проект — достаточно добавить новый объект сюда
// и положить его скриншот в папку assets/.
// =====================================================================
const PROJECTS = [
  {
    id: '01-site',
    number: '01',
    title: 'Мой первый сайт',
    category: 'web',
    status: 'GitHub Pages',
    icon: '🌐',
    image: 'assets/01-site.png',
    gallery: [
      { label: 'Главная страница', src: 'assets/01-site.png' }
    ],
    shortDesc:
      'Персональная одностраничная визитка на HTML, CSS и JavaScript. С этого проекта началась моя работа с сине-бирюзовой палитрой, переключением тем и публикацией на GitHub Pages.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'AI Coding'],
    learned:
      'Ориентироваться в структуре HTML/CSS/JS, настраивать CSS-переменные и адаптивность под смартфон, формулировать задачи ИИ и публиковать сайт на GitHub Pages.',
    personalChanges: [
      'Сменил палитру с фиолетовой на собственную сине-бирюзовую для светлой, тёмной и авто-темы.',
      'Обновил личные данные, карточки интересов (Мобильные приложения, Игры, Компьютерное зрение) и текст главной кнопки.',
      'Добавил секцию «Навыки и инструменты», динамический счётчик проектов и пасхалку по 5 кликам на имя.'
    ],
    problem:
      'Сделать свою первую персональную веб-страницу с нуля и выложить её в открытый доступ.',
    solution:
      'Собрал адаптивный одностраничный сайт с сохранением выбранной темы в localStorage, плавными анимациями появления при скролле и публикацией через GitHub Pages.',
    demoUrl: 'https://Conniedbdh.github.io/my-first-site/',
    demoLabel: 'Открыть сайт',
    repoUrl: 'https://github.com/Conniedbdh/my-first-site',
    runSteps: null
  },
  {
    id: '02-game',
    number: '02',
    title: 'Тетрис (Combo & x2 Лихорадка)',
    category: 'game',
    status: 'GitHub Pages',
    icon: '🎮',
    image: 'assets/02-game.png',
    gallery: [
      { label: 'Игровое поле', src: 'assets/02-game.png' }
    ],
    shortDesc:
      'Классический браузерный тетрис на HTML Canvas с выбором сложности, тенью падения фигуры (Ghost Piece), рекордами в localStorage, звуками через Web Audio API и механикой «x2 Лихорадка».',
    technologies: ['HTML Canvas', 'CSS', 'JavaScript', 'Web Audio API', 'localStorage'],
    learned:
      'Понимать цепочку работы браузерной игры: событие клавиатуры/кнопки → игровая функция → изменение состояния поля → проверка условий → отрисовка, а также отладку через DevTools Console.',
    personalChanges: [
      'Добавил стартовый экран с выбором сложности (Easy / Normal / Hard), меняющей скорость падения и множитель очков.',
      'Реализовал систему уровней и авторскую механику Combo + режим «x2 Лихорадка» при серии от 3 очисток подряд.',
      'Исправил привязку Space (разделил поворот и мгновенный сброс hardDrop), добавил Ghost Piece, Web Audio звуки и сенсорные кнопки для телефона.'
    ],
    problem:
      'Превратить базовый игровой прототип в полноценную браузерную игру с собственной механикой и удобным управлением на ПК и смартфоне.',
    solution:
      'Доработал игровой цикл на Canvas, добавил уровни, комбо-множитель, сохранение лучшего счёта в localStorage и адаптивное управление.',
    demoUrl: 'https://Conniedbdh.github.io/my-first-game/',
    demoLabel: 'Играть',
    repoUrl: 'https://github.com/Conniedbdh/my-first-game',
    runSteps: null
  },
  {
    id: '03-habit-rpg',
    number: '03',
    title: 'QuestFlow — Habit RPG',
    category: 'web',
    status: 'GitHub Pages',
    icon: '⚔️',
    image: 'assets/03-habit-rpg.png',
    gallery: [
      { label: 'Интерфейс трекера', src: 'assets/03-habit-rpg.png' }
    ],
    shortDesc:
      'Геймифицированный трекер привычек с начислением XP, уровнями, фильтрацией и сохранением прогресса в браузере через JSON и localStorage.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'JSON', 'localStorage'],
    learned:
      'Реализовывать все 4 операции CRUD, сериализовать массивы объектов через JSON.stringify / JSON.parse, защищать хранение от повреждённых данных и фильтровать список без удаления записей.',
    personalChanges: [
      'Оформил приложение как QuestFlow в единой сине-бирюзовой палитре с переключением светлой/тёмной/авто-темы.',
      'Добавил статистику процента выполнения и прогресс-бар до следующего уровня по формуле 1 + Math.floor(xp / 100).',
      'Реализовал фильтры «Все / Невыполненные / Выполненные», редактирование названий с валидацией 1–80 символов и резервную копию habits_backup при ошибке JSON.'
    ],
    problem:
      'Хранить список привычек и прогресс пользователя на стороне клиента так, чтобы данные не пропадали после перезагрузки страницы.',
    solution:
      'Связал массив объектов привычек с localStorage через try/catch и JSON-сериализацию, добавил безопасный вывод через textContent и защиту от накрутки XP.',
    demoUrl: 'https://Conniedbdh.github.io/habit-rpg/',
    demoLabel: 'Открыть демо',
    repoUrl: 'https://github.com/Conniedbdh/habit-rpg',
    runSteps: null
  },
  {
    id: '04-smart-tracker',
    number: '04',
    title: 'QuestFlow Cloud — Smart Tracker',
    category: 'cloud',
    status: 'Web App + Telegram',
    icon: '☁️',
    image: 'assets/04-smart-tracker-web.png',
    gallery: [
      { label: 'Веб-приложение', src: 'assets/04-smart-tracker-web.png' },
      { label: 'Telegram-бот: /start и /list', src: 'assets/04-smart-tracker-tg1.png' },
      { label: 'Telegram-бот: /stats за 7 дней', src: 'assets/04-smart-tracker-tg2.png' }
    ],
    shortDesc:
      'Облачный трекер привычек и задач с двумя синхронизированными интерфейсами — веб-приложением и Telegram-ботом — на общем хранилище Google Sheets через Google Apps Script.',
    technologies: [
      'Google Apps Script',
      'Google Sheets',
      'Telegram Bot API',
      'HTML / CSS / JS',
      'Webhook',
      'JSON'
    ],
    learned:
      'Связывать Frontend (Web + Telegram), Backend (Google Apps Script) и Data (Google Sheets) в единую систему через webhook, защищать токены в Script Properties и отлаживать серверный код.',
    personalChanges: [
      'Перенёс дизайн QuestFlow в облачный Web App с категориями, фильтрами, 5 режимами сортировки, сериями дней (🔥) и 7-дневным графиком активности.',
      'Расширил Google Sheets колонкой category, добавил полные CRUD-операции, блокировку LockService и дедупликацию отметок (не более 1 отметки на привычку в день).',
      'Расширил Telegram-бота командами /list, /add (#категория), /done, /del, /stats и /ai (экспорт статистики за 7 дней в промпт для AI).'
    ],
    problem:
      'Сделать так, чтобы привычки можно было отмечать и с сайта, и прямо в Telegram, без потери данных между устройствами.',
    solution:
      'Развернул серверную логику doGet / doPost в Google Apps Script, подключил Telegram webhook и сохранил секреты (TELEGRAM_TOKEN, SPREADSHEET_ID) только в Script Properties.',
    demoUrl:
      'https://script.google.com/macros/s/AKfycbzze_QsFtT7l11a1k8p6mk_W16_7XlG4ZwAmW8_u5Fv8smUEpcFDB03Hx1nhKBnKL0JXQ/exec',
    demoLabel: 'Открыть Web App',
    repoUrl: null,
    runSteps: [
      'Открой живой Web App по кнопке ниже — он подключён к облачной таблице Google Sheets.',
      'Посмотри скриншоты работы Telegram-бота (@KostyaSmartTrackerBot) на вкладках галереи выше.',
      'Секретный токен бота хранится в Script Properties на стороне Google Apps Script и не публикуется.'
    ]
  },
  {
    id: '05-moviematch',
    number: '05',
    title: 'MovieMatch — подбор фильмов по API',
    category: 'python',
    status: 'Python · Streamlit',
    icon: '🎬',
    image: 'assets/05-moviematch.png',
    gallery: [
      { label: 'Интерфейс MovieMatch', src: 'assets/05-moviematch.png' }
    ],
    shortDesc:
      'Веб-приложение на Python и Streamlit, которое подбирает фильмы по реальным данным внешнего TMDB REST API с фильтрами по настроению, жанрам, рейтингу, году, длительности и стране.',
    technologies: ['Python', 'Streamlit', 'requests', 'TMDB REST API', 'JSON', 'python-dotenv'],
    learned:
      'Отправлять авторизованные GET-запросы с query-параметрами к внешнему REST API, разбирать JSON-ответ, хранить токен в .env, обрабатывать HTTP 401/429 и отличать API-фильтры от ML.',
    personalChanges: [
      'Расширил список настроений до 10 вариантов, добавил ручной выбор нескольких жанров (19 жанров TMDB с режимом И / ИЛИ) и сетку выдачи из 6 карточек.',
      'Добавил фильтры по длительности (with_runtime) и стране производства (with_origin_country), а также вывод количества голосов и расшифрованных жанров на карточке.',
      'Реализовал кнопку «🎲 Удиви меня», отдельную вкладку «❤️ Избранное» с сохранением в favorites.json и блок просмотра сырого JSON-ответа API.'
    ],
    problem:
      'Упростить выбор фильма на вечер с помощью реальных актуальных данных, а не зашитого в код статического списка.',
    solution:
      'Подключил endpoint TMDB /3/discover/movie через библиотеку requests, защитил токен через .env и .gitignore и собрал интерактивный интерфейс на Streamlit.',
    demoUrl: null,
    demoLabel: null,
    repoUrl: null,
    runSteps: [
      'Установи зависимости: pip install -r requirements.txt (requests, streamlit, python-dotenv).',
      'Создай локальный файл .env с твоим ключом: TMDB_TOKEN=ваш_токен_TMDB (файл .env не загружается на GitHub).',
      'Запусти приложение командой: python3 -m streamlit run app.py и открой локальный адрес в браузере.',
      'Примечание: GitHub Pages публикует только статические сайты, поэтому серверное Python-приложение запускается локально.'
    ]
  }
];

// =====================================================================
// 2. ДАННЫЕ НАВЫКОВ (PRO: интерактивная шкала развития)
// =====================================================================
const SKILLS = [
  {
    name: 'HTML5 и Canvas',
    group: 'frontend',
    levelLabel: 'Уверенная база',
    percent: 85,
    desc: 'Семантическая вёрстка страниц, формы, модальные окна и отрисовка игрового поля на Canvas.',
    projects: 'Проекты №1, №2, №3, №4, №12'
  },
  {
    name: 'CSS3 и адаптивность',
    group: 'frontend',
    levelLabel: 'Уверенная база',
    percent: 82,
    desc: 'CSS-переменные, светлая/тёмная/авто-темы, Grid/Flexbox, анимации и адаптация под смартфоны.',
    projects: 'Проекты №1, №2, №3, №4, №12'
  },
  {
    name: 'JavaScript (ES6+)',
    group: 'frontend',
    levelLabel: 'Практика',
    percent: 78,
    desc: 'DOM, события, CRUD-логика, фильтрация массивов, localStorage, Web Audio API и отладка в Console.',
    projects: 'Проекты №1, №2, №3, №4, №12'
  },
  {
    name: 'Python и Streamlit',
    group: 'backend',
    levelLabel: 'Практика',
    percent: 70,
    desc: 'Создание интерактивных веб-интерфейсов на Streamlit, работа с состоянием сессии, requests и .env.',
    projects: 'Проект №5 (MovieMatch)'
  },
  {
    name: 'REST API, JSON и Webhook',
    group: 'backend',
    levelLabel: 'Практика',
    percent: 75,
    desc: 'HTTP GET/POST-запросы, Bearer-авторизация, обработка ошибок 401/429, разбор JSON и Telegram webhook.',
    projects: 'Проекты №3, №4, №5'
  },
  {
    name: 'Google Apps Script и Sheets',
    group: 'backend',
    levelLabel: 'Практика',
    percent: 74,
    desc: 'Серверные обработчики doGet/doPost, облачное хранилище в таблицах, LockService и Script Properties.',
    projects: 'Проект №4 (QuestFlow Cloud)'
  },
  {
    name: 'Git, GitHub и GitHub Pages',
    group: 'tools',
    levelLabel: 'Уверенная база',
    percent: 80,
    desc: 'Публикация статических сайтов, настройка .gitignore и защита репозиториев от утечки токенов.',
    projects: 'Проекты №1, №2, №3, №5, №12'
  },
  {
    name: 'AI Coding и ревью кода',
    group: 'tools',
    levelLabel: 'Уверенная база',
    percent: 85,
    desc: 'Постановка инженерных задач ИИ, проверка и понимание сгенерированного кода, самостоятельные доработки.',
    projects: 'Все проекты семестра'
  }
];

// =====================================================================
// 3. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// =====================================================================
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildFallbackMarkup(project) {
  return `
    <div class="project-thumb-fallback">
      <div class="fallback-icon">${escapeHtml(project.icon)}</div>
      <strong>${escapeHtml(project.title)}</strong>
      <span>Положи реальный скриншот в <code>${escapeHtml(project.image)}</code>, и он отобразится здесь автоматически</span>
    </div>
  `;
}

// =====================================================================
// 4. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (Светлая / Тёмная / Авто с сохранением)
// =====================================================================
const themeToggleBtn = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const themes = ['light', 'dark', 'auto'];
const themeIcons = { light: '☀️', dark: '🌙', auto: '💻' };
const themeLabels = { light: 'Светлая', dark: 'Тёмная', auto: 'Авто' };

let currentTheme = 'auto';

try {
  const savedTheme = localStorage.getItem('portfolio_theme') || localStorage.getItem('theme');
  if (themes.includes(savedTheme)) {
    currentTheme = savedTheme;
  }
} catch (error) {
  // localStorage может быть ограничен в приватном режиме
}

function applyTheme(theme) {
  currentTheme = theme;

  if (theme === 'light') {
    htmlElement.setAttribute('data-theme', 'light');
  } else if (theme === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
  } else {
    htmlElement.removeAttribute('data-theme');
  }

  if (themeToggleBtn) {
    themeToggleBtn.textContent = themeIcons[theme];
    themeToggleBtn.setAttribute(
      'aria-label',
      `Текущая тема: ${themeLabels[theme]}. Нажмите для переключения.`
    );
    themeToggleBtn.title = `Тема: ${themeLabels[theme]} (нажми для смены)`;
  }

  try {
    localStorage.setItem('portfolio_theme', theme);
  } catch (error) {}
}

applyTheme(currentTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', function () {
    const nextIndex = (themes.indexOf(currentTheme) + 1) % themes.length;
    applyTheme(themes[nextIndex]);
  });
}

// =====================================================================
// 5. МОБИЛЬНОЕ МЕНЮ
// =====================================================================
const menuToggleBtn = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  if (!menuToggleBtn || !mobileMenu) return;
  menuToggleBtn.classList.remove('open');
  menuToggleBtn.setAttribute('aria-expanded', 'false');
  mobileMenu.hidden = true;
}

if (menuToggleBtn && mobileMenu) {
  menuToggleBtn.addEventListener('click', function () {
    const isOpen = !mobileMenu.hidden;
    mobileMenu.hidden = isOpen;
    menuToggleBtn.classList.toggle('open', !isOpen);
    menuToggleBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });
}

// =====================================================================
// 6. РЕНДЕР НАВЫКОВ И ФИЛЬТРАЦИЯ (PRO)
// =====================================================================
const skillsGrid = document.getElementById('skillsGrid');
const skillFilters = document.getElementById('skillFilters');
let activeSkillGroup = 'all';

function renderSkills(group) {
  if (!skillsGrid) return;
  const filtered =
    group === 'all' ? SKILLS : SKILLS.filter((skill) => skill.group === group);

  skillsGrid.innerHTML = filtered
    .map(
      (skill) => `
      <article class="skill-card">
        <div class="skill-top">
          <span class="skill-name">${escapeHtml(skill.name)}</span>
          <span class="skill-level">${escapeHtml(skill.levelLabel)}</span>
        </div>
        <p class="skill-desc">${escapeHtml(skill.desc)}</p>
        <div class="skill-meter-head">
          <span>Уровень практики</span>
          <strong>${skill.percent}%</strong>
        </div>
        <div class="skill-track" role="progressbar" aria-valuenow="${skill.percent}" aria-valuemin="0" aria-valuemax="100">
          <div class="skill-fill" data-percent="${skill.percent}"></div>
        </div>
        <div class="skill-projects">${escapeHtml(skill.projects)}</div>
      </article>
    `
    )
    .join('');

  // Плавно заполняем шкалы после вставки в DOM
  requestAnimationFrame(function () {
    skillsGrid.querySelectorAll('.skill-fill').forEach(function (bar) {
      bar.style.width = `${bar.dataset.percent}%`;
    });
  });
}

if (skillFilters) {
  skillFilters.addEventListener('click', function (event) {
    const button = event.target.closest('[data-skill-filter]');
    if (!button) return;

    activeSkillGroup = button.dataset.skillFilter;
    skillFilters.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn === button);
    });
    renderSkills(activeSkillGroup);
  });
}

renderSkills(activeSkillGroup);

// =====================================================================
// 7. РЕНДЕР КАРТОЧЕК ПРОЕКТОВ И ФИЛЬТРАЦИЯ (BASE + PRO)
// =====================================================================
const projectsGrid = document.getElementById('projectsGrid');
const projectFilters = document.getElementById('projectFilters');
const projectsCounter = document.getElementById('projectsCounter');
const heroProjectsCount = document.getElementById('heroProjectsCount');
const aboutProjectsCount = document.getElementById('aboutProjectsCount');

if (heroProjectsCount) heroProjectsCount.textContent = String(PROJECTS.length);
if (aboutProjectsCount) aboutProjectsCount.textContent = String(PROJECTS.length);

let activeProjectCategory = 'all';

function renderProjects(category) {
  if (!projectsGrid) return;

  const filtered =
    category === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === category);

  if (projectsCounter) {
    projectsCounter.textContent = `Показано: ${filtered.length} из ${PROJECTS.length}`;
  }

  projectsGrid.innerHTML = filtered
    .map((project) => {
      const techPills = project.technologies
        .map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`)
        .join('');

      const demoButton = project.demoUrl
        ? `<a href="${escapeHtml(project.demoUrl)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">${escapeHtml(project.demoLabel)} ↗</a>`
        : '';

      const repoButton = project.repoUrl
        ? `<a href="${escapeHtml(project.repoUrl)}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer">Код GitHub</a>`
        : '';

      const detailsBtnClass = project.demoUrl ? 'btn-secondary' : 'btn-primary';

      return `
        <article class="project-card" data-project-id="${escapeHtml(project.id)}">
          <div class="project-thumb" data-open-modal="${escapeHtml(project.id)}" role="button" tabindex="0" aria-label="Подробнее о проекте ${escapeHtml(project.title)}">
            <img src="${escapeHtml(project.image)}" alt="Скриншот проекта ${escapeHtml(project.title)}" loading="lazy" data-fallback-id="${escapeHtml(project.id)}">
            <div class="thumb-badges">
              <span class="mission-badge">Миссия ${escapeHtml(project.number)}</span>
              <span class="status-badge">${escapeHtml(project.status)}</span>
            </div>
          </div>

          <div class="project-body">
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-desc">${escapeHtml(project.shortDesc)}</p>

            <div class="tech-list">${techPills}</div>

            <div class="project-meta-notes">
              <div><strong>Чему научился:</strong> ${escapeHtml(project.learned)}</div>
              <div><strong>Личный вклад:</strong> ${escapeHtml(project.personalChanges[0])}</div>
            </div>

            <div class="project-actions">
              ${demoButton}
              ${repoButton}
              <button type="button" class="btn ${detailsBtnClass} btn-sm" data-open-modal="${escapeHtml(project.id)}">Подробнее</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  // Обработка отсутствующего скриншота (например, пока не добавлен assets/05-moviematch.png)
  projectsGrid.querySelectorAll('img[data-fallback-id]').forEach(function (img) {
    img.addEventListener('error', function () {
      const project = PROJECTS.find((item) => item.id === img.dataset.fallbackId);
      if (!project) return;
      const thumb = img.closest('.project-thumb');
      if (!thumb) return;
      img.remove();
      thumb.insertAdjacentHTML('afterbegin', buildFallbackMarkup(project));
    });
  });
}

if (projectFilters) {
  projectFilters.addEventListener('click', function (event) {
    const button = event.target.closest('[data-project-filter]');
    if (!button) return;

    activeProjectCategory = button.dataset.projectFilter;
    projectFilters.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn === button);
    });
    renderProjects(activeProjectCategory);
  });
}

renderProjects(activeProjectCategory);

// =====================================================================
// 8. МОДАЛЬНОЕ ОКНО С ПОДРОБНЫМ РАЗБОРОМ ПРОЕКТА (PRO)
// =====================================================================
const modalBackdrop = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const modalCloseBtn = document.getElementById('modalCloseBtn');
let lastFocusedElement = null;

function openProjectModal(projectId) {
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project || !modalBackdrop || !modalContent) return;

  lastFocusedElement = document.activeElement;

  const techHtml = project.technologies
    .map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`)
    .join('');

  const changesHtml = project.personalChanges
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const galleryThumbsHtml =
    project.gallery.length > 1
      ? `
      <div class="modal-thumbs" id="modalThumbs">
        ${project.gallery
          .map(
            (shot, idx) =>
              `<button type="button" class="modal-thumb-btn ${idx === 0 ? 'active' : ''}" data-shot-index="${idx}">${escapeHtml(shot.label)}</button>`
          )
          .join('')}
      </div>
    `
      : '';

  const runStepsHtml = project.runSteps
    ? `
      <div class="modal-block">
        <h4>Как посмотреть / запустить</h4>
        <ol>${project.runSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
      </div>
    `
    : '';

  const demoBtn = project.demoUrl
    ? `<a href="${escapeHtml(project.demoUrl)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">${escapeHtml(project.demoLabel)} ↗</a>`
    : '';

  const repoBtn = project.repoUrl
    ? `<a href="${escapeHtml(project.repoUrl)}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">Исходный код на GitHub ↗</a>`
    : '';

  modalContent.innerHTML = `
    <div class="modal-header">
      <div class="modal-kicker">Практическая работа №${escapeHtml(project.number)} · ${escapeHtml(project.status)}</div>
      <h3 class="modal-title" id="modalTitle">${escapeHtml(project.title)}</h3>
      <div class="tech-list">${techHtml}</div>
    </div>

    <div class="modal-gallery">
      <div class="modal-main-image" id="modalMainImage">
        <img src="${escapeHtml(project.gallery[0].src)}" alt="${escapeHtml(project.gallery[0].label)}" id="modalActiveImg">
      </div>
      ${galleryThumbsHtml}
    </div>

    <div class="modal-sections">
      <div class="modal-block">
        <h4>Задача и решение</h4>
        <p><strong>Задача:</strong> ${escapeHtml(project.problem)}</p>
        <p style="margin-top: 0.45rem;"><strong>Решение:</strong> ${escapeHtml(project.solution)}</p>
      </div>

      <div class="modal-block">
        <h4>Что я изменил и улучшил самостоятельно</h4>
        <ul>${changesHtml}</ul>
      </div>

      <div class="modal-block">
        <h4>Чему научился</h4>
        <p>${escapeHtml(project.learned)}</p>
      </div>

      ${runStepsHtml}
    </div>

    <div class="modal-actions">
      ${demoBtn}
      ${repoBtn}
      <button type="button" class="btn btn-secondary" id="modalFooterClose">Закрыть</button>
    </div>
  `;

  // Fallback в модалке, если файл скриншота ещё не добавлен
  const modalMainImage = document.getElementById('modalMainImage');
  const modalActiveImg = document.getElementById('modalActiveImg');
  if (modalActiveImg && modalMainImage) {
    modalActiveImg.addEventListener('error', function () {
      modalMainImage.innerHTML = buildFallbackMarkup(project);
    });
  }

  // Переключение скриншотов в галерее модалки (например, для QuestFlow Cloud)
  const modalThumbs = document.getElementById('modalThumbs');
  if (modalThumbs && modalMainImage) {
    modalThumbs.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-shot-index]');
      if (!btn) return;
      const shot = project.gallery[Number(btn.dataset.shotIndex)];
      if (!shot) return;

      modalThumbs.querySelectorAll('.modal-thumb-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      modalMainImage.innerHTML = `<img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.label)}">`;
    });
  }

  const footerClose = document.getElementById('modalFooterClose');
  if (footerClose) {
    footerClose.addEventListener('click', closeProjectModal);
  }

  modalBackdrop.hidden = false;
  document.body.classList.add('modal-open');
  if (modalCloseBtn) modalCloseBtn.focus();
}

function closeProjectModal() {
  if (!modalBackdrop || modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

if (projectsGrid) {
  projectsGrid.addEventListener('click', function (event) {
    const trigger = event.target.closest('[data-open-modal]');
    if (!trigger) return;
    openProjectModal(trigger.dataset.openModal);
  });

  projectsGrid.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const trigger = event.target.closest('.project-thumb[data-open-modal]');
    if (!trigger) return;
    event.preventDefault();
    openProjectModal(trigger.dataset.openModal);
  });
}

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeProjectModal);
}

if (modalBackdrop) {
  modalBackdrop.addEventListener('click', function (event) {
    if (event.target === modalBackdrop) {
      closeProjectModal();
    }
  });
}

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeProjectModal();
    closeMobileMenu();
  }
});

// =====================================================================
// 9. АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ, АКТИВНАЯ НАВИГАЦИЯ И КНОПКА НАВЕРХ
// =====================================================================
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('visible'));
}

// Подсветка активного раздела в шапке и кнопка «Наверх»
const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
const trackedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);
const scrollTopBtn = document.getElementById('scrollTopBtn');

function handleScroll() {
  const scrollPos = window.scrollY;

  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', scrollPos > 480);
  }

  let activeId = '';
  trackedSections.forEach((section) => {
    if (scrollPos + 130 >= section.offsetTop) {
      activeId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
  });
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =====================================================================
// 10. ПАСХАЛКА ИЗ ПРАКТИКИ №1: 5 КЛИКОВ ПО ИМЕНИ
// =====================================================================
const heroName = document.getElementById('heroName');
const secretToast = document.getElementById('secretToast');
let nameClicks = 0;
let toastTimer = null;

if (heroName && secretToast) {
  heroName.addEventListener('click', function () {
    nameClicks += 1;
    if (nameClicks >= 5) {
      nameClicks = 0;
      secretToast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        secretToast.classList.remove('show');
      }, 4200);
    }
  });
}
