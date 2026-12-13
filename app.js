/* ==========================================================================
   Digital Signature — Anton Sokolov
   Interactive Node Graph, RU/EN Bilingual Localization & Choreographed UI
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'ds_lang';
  var isEnPath = window.location.pathname.indexOf('/en') !== -1;
  var DEFAULT_LANG = isEnPath ? 'en' : 'ru';

  var TRANSLATIONS = {
    ru: {
      pageTitle: 'Антон Соколов — Anton Sokolov (sokolxv): безопасность, OSINT, помощь',
      pageDescription:
        'Anton Sokolov (Антон Соколов, sokolxv) — исследователь безопасности и ментор: OSINT, помощь в ситуациях обмана, поиск людей, выявление мошенников.',
      skip: 'Перейти к основному содержанию',
      'nav.about': 'Обо мне',
      'nav.interests': 'Интересы',
      'nav.work': 'Проекты',
      'nav.help': 'Помощь',
      'nav.faq': 'Вопросы',
      'nav.contact': 'Контакты',
      'mobile.nav': 'Навигация',
      'menu.open': 'Меню',
      'menu.close': 'Закрыть',
      'menu.openLabel': 'Открыть меню навигации',
      'menu.closeLabel': 'Закрыть меню навигации',
      'hero.eyebrow': 'Digital Signature // 2026',
      'hero.roleAccent': 'Независимый',
      'hero.roleRest': ' исследователь безопасности, разработчик и ментор',
      'hero.desc':
        'Изучаю архитектуру программных систем, поверхности атак и цифровые следы. Создаю минималистичные инструменты и провожу независимые технические исследования.',
      'hero.overview': 'Обзор',
      'about.heading': 'Обо мне',
      'about.leadPre': 'Независимая практика, построенная на ',
      'about.leadAccent': 'ясности, методичном подходе',
      'about.leadPost': ' и сдержанной инженерной точности.',
      'about.p1':
        'Я работаю на стыке разработки программного обеспечения и анализа безопасности — изучаю, как ведут себя системы, где нарушаются базовые допущения и какие следы активности сохраняют цифровые среды.',
      'about.p2':
        'Вместо того чтобы разделять инженерию и безопасность, я рассматриваю их как единую дисциплину. Помимо исследований и разработки, занимаюсь менторством — помогаю выстраивать системное техническое мышление, разбираться в архитектуре, коде и анализе безопасности.',
      'interests.heading': 'Интересы',
      'int.1.title': 'Кибербезопасность',
      'int.1.desc': 'Устойчивость систем, моделирование угроз и структурная защита.',
      'int.2.title': 'OSINT',
      'int.2.desc': 'Структурированная разведка по открытым источникам и верификация данных.',
      'int.3.title': 'Разработка ПО',
      'int.3.desc': 'Минималистичная, поддерживаемая архитектура и надёжный инструментарий.',
      'int.4.title': 'Цифровая криминалистика',
      'int.4.desc': 'Анализ артефактов, реконструкция хронологии и проверка целостности следов.',
      'int.5.title': 'Исследования безопасности',
      'int.5.desc': 'Независимый анализ протоколов, интерфейсов и граничных сценариев.',
      'int.6.title': 'Менторство',
      'int.6.desc': 'Индивидуальное сопровождение, ревью кода и разбор задач в разработке и безопасности.',
      'work.heading': 'Избранные проекты',
      'work.1.tag': 'Фреймворк · Личная инициатива',
      'work.1.summary':
        'Независимая инициатива в формате фреймворка, выстроенная вокруг структурированной методологии и личной инженерной дисциплины.',
      'work.1.status': 'Статус: Личная инициатива',
      'work.2.tag': 'Open Source · Репозиторий',
      'work.2.summary':
        'Pulse Browser for OSINT (PBO) — открытый OSINT-проект, опубликованный на GitHub в рамках текущей исследовательской и инженерной практики.',
      'work.3.tag': 'Telegram · Личный ресурс',
      'work.3.summary':
        'Публичный ресурс в Telegram, связанный с текущей исследовательской и технической практикой.',
      'work.4.tag': 'Open Source · CLI · TypeScript',
      'work.4.summary':
        'CLI-инструмент для сканирования и оценки критичных HTTP-заголовков безопасности (CSP, HSTS, X-Frame-Options и др.): оценка из 100 баллов, грейд и рекомендации.',
      'work.5.tag': 'Open Source · CLI · OSINT',
      'work.5.summary':
        'Консольный инструмент тактической разведки и сетевой диагностики для OSINT-исследователей: DNS-записи, проверка портов, WHOIS и диагностика узла.',
      'work.6.tag': 'Open Source · Desktop',
      'work.6.summary':
        'Офлайн-менеджер паролей с шифрованием AES-256-GCM и PBKDF2-SHA256 (600 000 итераций): автоочистка памяти, автоблокировка, без облаков и телеметрии.',
      'work.7.tag': 'Open Source · Лабораторный прототип',
      'work.7.summary':
        'Экспериментальный лабораторный прототип модульной C2-системы на TypeScript и Node.js: демонстрация асинхронного beaconing и архитектуры удалённого администрирования в исследовательских целях.',
      'academy.heading': 'Академия',
      'academy.mini.desc': 'OSINT — 1 месяц · CYBERSEC — 6 месяцев · RED TEAMING — 2 месяца. Архив 127+ материалов сразу после оплаты, обучение с личным сопровождением основателя.',
      'help.heading': 'Помощь',
      'help.leadPre': 'Помогу разобраться в ситуациях ',
      'help.leadAccent': 'обмана, поиска людей',
      'help.leadPost': ' и выявления мошенников на основе открытых данных и цифровых следов.',
      'help.1.title': 'Ситуации обмана и мошенничества',
      'help.1.desc':
        'Проверка подозрительных аккаунтов, схем обмана, фейковых профилей и сбор первичных цифровых артефактов.',
      'help.2.title': 'Поиск людей',
      'help.2.desc':
        'Аккуратный поиск и сопоставление сведений по открытым источникам при утрате контакта или поиске зацепок.',
      'help.3.title': 'Выявление мошенников и фиксация следов',
      'help.3.desc':
        'Установление связей по открытым данным, структурирование фактов и сохранение материалов для дальнейших шагов.',
      'help.disclaimer':
        'Работа ведётся строго в рамках открытых источников (OSINT) и анализа предоставленных вами материалов; в экстренных случаях и при угрозе безопасности обращайтесь в правоохранительные органы.',
      'help.cta': 'Описать ситуацию',
      'faq.heading': 'Вопрос и ответ',
      'faq.1.q': 'Кто такой Антон Соколов (sokolxv)?',
      'faq.1.a': 'Независимый исследователь безопасности, разработчик и ментор, работающий на стыке разработки ПО и анализа безопасности.',
      'faq.2.q': 'Чем он занимается?',
      'faq.2.a': 'Кибербезопасность, OSINT, разработка ПО, цифровая криминалистика, исследования безопасности и менторство.',
      'faq.3.q': 'Какие у него проекты?',
      'faq.3.a': 'PTS Framework, Pulse Intelligence (Pulse Browser for OSINT), aegis-scan, TacNet Intel, SecureVault и SilentR — открытые проекты на GitHub; sokolxvgod — публичный ресурс в Telegram.',
      'faq.4.q': 'В каких ситуациях поможет Антон?',
      'faq.4.a': 'Обман и мошенничество, поиск людей, выявление мошенников и фиксация следов — строго в рамках открытых источников (OSINT).',
      'faq.5.q': 'Как связаться и пройти менторство?',
      'faq.5.a': 'Предпочтительный канал — Telegram @sokolxv. Открыт к диалогу, помощи, менторству и сотрудничеству; код — на GitHub sokolxv.',
      'contact.heading': 'Контакты',
      'contact.leadPre': 'Открыт к ',
      'contact.leadAccent': 'прямому диалогу',
      'contact.leadPost': ', менторству и точечному сотрудничеству.',
      'contact.tgNote': 'Предпочтительный канал',
      'contact.ghNote': 'Код и заметки',
      'copy.default': 'Копировать',
      'copy.done': 'Скопировано',
      'copy.aria': 'Скопировать ник в Telegram @sokolxv',
      'copy.announced': 'Ник в Telegram @sokolxv скопирован в буфер обмена.',
      'footer.top': 'Наверх',
      ariaMainNav: 'Основная навигация',
      ariaMobileNav: 'Мобильная навигация',
      ariaLangSwitch: 'Выбор языка'
    },
    en: {
      pageTitle: 'Anton Sokolov (sokolxv) — Security Research, OSINT & Help',
      pageDescription:
        'Anton Sokolov (sokolxv) — independent security researcher, developer and mentor: cybersecurity, OSINT, help with scams, finding people, identifying fraudsters.',
      skip: 'Skip to main content',
      'nav.about': 'About',
      'nav.interests': 'Interests',
      'nav.work': 'Selected Work',
      'nav.help': 'Help',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'mobile.nav': 'Navigation',
      'menu.open': 'Menu',
      'menu.close': 'Close',
      'menu.openLabel': 'Open navigation menu',
      'menu.closeLabel': 'Close navigation menu',
      'hero.eyebrow': 'Digital Signature // 2026',
      'hero.roleAccent': 'Independent',
      'hero.roleRest': ' security researcher, developer, and mentor',
      'hero.desc':
        'Investigating software architecture, attack surfaces, and digital traces. Building minimal tools and conducting independent technical research.',
      'hero.overview': 'Overview',
      'about.heading': 'About',
      'about.leadPre': 'An independent practice built around ',
      'about.leadAccent': 'clarity, methodical inquiry',
      'about.leadPost': ', and restrained engineering.',
      'about.p1':
        'I work at the intersection of software development and security analysis—examining how systems behave, where underlying assumptions break down, and what traces digital environments leave behind.',
      'about.p2':
        'Rather than treating engineering and security as separate disciplines, I approach them as a single craft. Alongside research and development, I mentor engineers and analysts—helping build structured technical thinking, architectural judgment, and practical security skills.',
      'interests.heading': 'Interests',
      'int.1.title': 'Cybersecurity',
      'int.1.desc': 'System resilience, threat modeling, and structural defense.',
      'int.2.title': 'OSINT',
      'int.2.desc': 'Structured open-source intelligence and data verification.',
      'int.3.title': 'Software Development',
      'int.3.desc': 'Minimal, maintainable architectures and dependable tooling.',
      'int.4.title': 'Digital Forensics',
      'int.4.desc': 'Artifact inspection, timeline reconstruction, and trace integrity.',
      'int.5.title': 'Security Research',
      'int.5.desc': 'Independent analysis of protocols, interfaces, and edge cases.',
      'int.6.title': 'Mentorship',
      'int.6.desc': 'One-on-one guidance, code review, and problem-solving in development and security.',
      'work.heading': 'Selected Work',
      'work.1.tag': 'Framework · Personal Initiative',
      'work.1.summary':
        'An independent framework initiative centered on structured methodology and personal engineering discipline.',
      'work.1.status': 'Status: Personal Initiative',
      'work.2.tag': 'Open Source · Repository',
      'work.2.summary':
        'Pulse Browser for OSINT (PBO) — an open-source OSINT project published on GitHub as part of ongoing research and development practice.',
      'work.3.tag': 'Telegram · Personal Resource',
      'work.3.summary':
        'A public Telegram resource connected to ongoing research and technical practice.',
      'work.4.tag': 'Open Source · CLI · TypeScript',
      'work.4.summary':
        'A CLI tool that scans and scores critical HTTP security headers (CSP, HSTS, X-Frame-Options, etc.): a score out of 100, a letter grade, and recommendations.',
      'work.5.tag': 'Open Source · CLI · OSINT',
      'work.5.summary':
        'A console tool for tactical reconnaissance and network diagnostics for OSINT researchers: DNS records, port checks, WHOIS, and node diagnostics.',
      'work.6.tag': 'Open Source · Desktop',
      'work.6.summary':
        'An offline password manager with AES-256-GCM encryption and PBKDF2-SHA256 (600,000 iterations): memory scrubbing, auto-lock, no cloud and no telemetry.',
      'work.7.tag': 'Open Source · Research Prototype',
      'work.7.summary':
        'An experimental lab prototype of a modular C2 system in TypeScript and Node.js, demonstrating asynchronous beaconing and lightweight remote-administration architecture for research purposes.',
      'academy.heading': 'Academy',
      'academy.mini.desc': "OSINT — 1 month · CYBERSEC — 6 months · RED TEAMING — 2 months. 127+ archive materials with instant access after payment, training with the founder's personal guidance.",
      'help.heading': 'Help',
      'help.leadPre': 'I can help in cases of ',
      'help.leadAccent': 'deception, finding people',
      'help.leadPost': ', and identifying scammers using open sources and digital traces.',
      'help.1.title': 'Scams & Deception',
      'help.1.desc':
        'Checking suspicious accounts, fraud patterns, fake profiles, and collecting initial digital artifacts.',
      'help.2.title': 'Finding People',
      'help.2.desc':
        'Careful search and cross-referencing via open sources when contact is lost or leads are needed.',
      'help.3.title': 'Identifying Scammers & Preserving Traces',
      'help.3.desc':
        'Mapping connections through open data, structuring findings, and preserving records for next steps.',
      'help.disclaimer':
        'Work is conducted strictly within open-source intelligence (OSINT) and materials you share; in urgent situations or threats to safety, contact law enforcement.',
      'help.cta': 'Describe your situation',
      'faq.heading': 'Questions & answers',
      'faq.1.q': 'Who is Anton Sokolov (sokolxv)?',
      'faq.1.a': 'An independent security researcher, developer and mentor working at the intersection of software engineering and security analysis.',
      'faq.2.q': 'What does he do?',
      'faq.2.a': 'Cybersecurity, OSINT, software development, digital forensics, security research and mentorship.',
      'faq.3.q': 'What are his projects?',
      'faq.3.a': 'PTS Framework, Pulse Intelligence (Pulse Browser for OSINT), aegis-scan, TacNet Intel, SecureVault and SilentR — open-source projects on GitHub; sokolxvgod — a public Telegram resource.',
      'faq.4.q': 'In what situations can Anton help?',
      'faq.4.a': 'Deception and fraud, finding people, identifying scammers and preserving traces — strictly within open sources (OSINT).',
      'faq.5.q': 'How to contact him and get mentorship?',
      'faq.5.a': 'Preferred channel is Telegram @sokolxv. He is open to dialogue, help, mentorship and collaboration; code is on GitHub as sokolxv.',
      'contact.heading': 'Contact',
      'contact.leadPre': 'Open to ',
      'contact.leadAccent': 'direct dialogue',
      'contact.leadPost': ', mentorship, and focused collaboration.',
      'contact.tgNote': 'Preferred channel',
      'contact.ghNote': 'Code and notes',
      'copy.default': 'Copy',
      'copy.done': 'Copied',
      'copy.aria': 'Copy Telegram handle @sokolxv',
      'copy.announced': 'Telegram handle @sokolxv copied to clipboard.',
      'footer.top': 'Top',
      ariaMainNav: 'Primary navigation',
      ariaMobileNav: 'Mobile navigation',
      ariaLangSwitch: 'Language switcher'
    }
  };

  var currentLang = DEFAULT_LANG;
  var isDrawerOpen = false;
  var copyResetTimer = null;

  var menuToggle = document.getElementById('menu-toggle');
  var menuToggleLabel = menuToggle ? menuToggle.querySelector('.menu-toggle-label') : null;
  var mobileDrawer = document.getElementById('mobile-drawer');
  var copyBtn = document.getElementById('copy-telegram');
  var copyStatus = document.getElementById('copy-status');
  var progressBar = document.getElementById('scroll-progress-bar');
  var langButtons = document.querySelectorAll('.lang-btn');
  var navLinks = document.querySelectorAll('.site-nav .nav-link');
  var heroSection = document.getElementById('hero');
  var sections = document.querySelectorAll('main section[id]');

  function t(key) {
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];
    return dict[key] || TRANSLATIONS[DEFAULT_LANG][key] || '';
  }

  function applyLanguage(lang, persist) {
    if (!TRANSLATIONS[lang]) {
      lang = DEFAULT_LANG;
    }
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = t('pageTitle');

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('pageDescription'));
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t('pageDescription'));
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', lang === 'ru' ? 'ru_RU' : 'en_US');

    var i18nNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < i18nNodes.length; i++) {
      var el = i18nNodes[i];
      var key = el.getAttribute('data-i18n');
      var value = t(key);
      if (value) {
        el.textContent = value;
      }
    }

    for (var j = 0; j < langButtons.length; j++) {
      var btn = langButtons[j];
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    var mainNav = document.querySelector('.site-nav');
    if (mainNav) mainNav.setAttribute('aria-label', t('ariaMainNav'));
    var mobNav = document.querySelector('.mobile-nav');
    if (mobNav) mobNav.setAttribute('aria-label', t('ariaMobileNav'));
    var langGroup = document.querySelector('.lang-switch');
    if (langGroup) langGroup.setAttribute('aria-label', t('ariaLangSwitch'));

    updateMenuToggleText();

    if (copyBtn) {
      copyBtn.setAttribute('aria-label', t('copy.aria'));
      copyBtn.textContent = copyBtn.getAttribute('data-copied') === '1' ? t('copy.done') : t('copy.default');
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {
        // Ignore storage restrictions
      }
    }
  }

  function updateMenuToggleText() {
    if (!menuToggle || !menuToggleLabel) return;
    menuToggleLabel.textContent = isDrawerOpen ? t('menu.close') : t('menu.open');
    menuToggle.setAttribute('aria-label', isDrawerOpen ? t('menu.closeLabel') : t('menu.openLabel'));
  }

  function setDrawerState(open) {
    if (!mobileDrawer || !menuToggle) return;
    isDrawerOpen = Boolean(open);
    mobileDrawer.hidden = !isDrawerOpen;
    menuToggle.setAttribute('aria-expanded', isDrawerOpen ? 'true' : 'false');
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    updateMenuToggleText();
  }

  function initLanguage() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      saved = null;
    }
    var initial = isEnPath ? 'en' : saved === 'en' || saved === 'ru' ? saved : DEFAULT_LANG;
    applyLanguage(initial, false);

    for (var i = 0; i < langButtons.length; i++) {
      langButtons[i].addEventListener('click', function () {
        var nextLang = this.getAttribute('data-lang');
        if (nextLang && nextLang !== currentLang) {
          applyLanguage(nextLang, true);
        }
      });
    }
  }

  function initMobileMenu() {
    if (!menuToggle || !mobileDrawer) return;

    menuToggle.addEventListener('click', function () {
      setDrawerState(!isDrawerOpen);
    });

    var drawerLinks = mobileDrawer.querySelectorAll('a');
    for (var i = 0; i < drawerLinks.length; i++) {
      drawerLinks[i].addEventListener('click', function () {
        setDrawerState(false);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isDrawerOpen) {
        setDrawerState(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768 && isDrawerOpen) {
        setDrawerState(false);
      }
    });
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '0';
    textarea.style.fontSize = '16px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function initCopyButton() {
    if (!copyBtn) return;

    copyBtn.addEventListener('click', function () {
      var value = copyBtn.getAttribute('data-copy') || '@sokolxv';

      var onSuccess = function () {
        copyBtn.setAttribute('data-copied', '1');
        copyBtn.textContent = t('copy.done');
        copyBtn.classList.add('is-copied');
        if (copyStatus) {
          copyStatus.textContent = t('copy.announced');
        }
        window.clearTimeout(copyResetTimer);
        copyResetTimer = window.setTimeout(function () {
          copyBtn.setAttribute('data-copied', '0');
          copyBtn.textContent = t('copy.default');
          copyBtn.classList.remove('is-copied');
          if (copyStatus) {
            copyStatus.textContent = '';
          }
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(onSuccess).catch(function () {
          if (fallbackCopy(value)) onSuccess();
        });
      } else if (fallbackCopy(value)) {
        onSuccess();
      }
    });
  }

  function initScrollState() {
    var ticking = false;
    var heroPast = false;

    if ('IntersectionObserver' in window && heroSection) {
      var heroNavObserver = new IntersectionObserver(
        function (entries) {
          var entry = entries[0];
          heroPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          if (heroPast) {
            for (var j = 0; j < navLinks.length; j++) {
              navLinks[j].classList.remove('is-active');
            }
          }
        },
        { threshold: 0.15 }
      );
      heroNavObserver.observe(heroSection);
    }

    function updateOnScroll() {
      ticking = false;
      var scrollTop = window.scrollY || window.pageYOffset || 0;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }

      if (heroSection) {
        var heroRect = heroSection.getBoundingClientRect();
        heroPast = heroRect.bottom <= window.innerHeight * 0.25;
      }

      var activeId = '';
      if (!heroPast) {
        var marker = scrollTop + window.innerHeight * 0.35;
        for (var i = 0; i < sections.length; i++) {
          var sec = sections[i];
          if (sec.id === 'hero') continue;
          if (sec.offsetTop <= marker) {
            activeId = sec.id;
          }
        }
      }

      for (var j = 0; j < navLinks.length; j++) {
        var link = navLinks[j];
        var href = link.getAttribute('href');
        link.classList.toggle('is-active', Boolean(activeId) && href === '#' + activeId);
      }
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateOnScroll();
  }

  function initReveals() {
    window.__dsLoaded = true;

    window.requestAnimationFrame(function () {
      document.documentElement.classList.add('is-loaded');
    });

    var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!reveals.length) return;

    var reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      for (var i = 0; i < reveals.length; i++) {
        reveals[i].classList.add('is-visible');
      }
      return;
    }

    var remaining = reveals.slice();
    var observer = null;
    var scrollTicking = false;

    function markVisible(el) {
      if (el.classList.contains('is-visible')) return;
      el.classList.add('is-visible');
      if (observer) {
        observer.unobserve(el);
      }
      var idx = remaining.indexOf(el);
      if (idx !== -1) {
        remaining.splice(idx, 1);
      }
      if (remaining.length === 0) {
        window.removeEventListener('scroll', checkAboveViewport);
        if (observer) {
          observer.disconnect();
          observer = null;
        }
      }
    }

    function checkAboveViewport() {
      scrollTicking = false;
      var triggerBottom = window.innerHeight * 0.92;
      for (var i = remaining.length - 1; i >= 0; i--) {
        var el = remaining[i];
        var rect = el.getBoundingClientRect();
        if (rect.top <= triggerBottom) {
          markVisible(el);
        }
      }
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            var entry = entries[i];
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
              markVisible(entry.target);
            }
          }
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -40px 0px'
        }
      );

      for (var j = 0; j < remaining.length; j++) {
        observer.observe(remaining[j]);
      }
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!remaining.length) return;
        if (!scrollTicking) {
          window.requestAnimationFrame(checkAboveViewport);
          scrollTicking = true;
        }
      },
      { passive: true }
    );

    checkAboveViewport();
  }

  function initTopAnchors() {
    var topAnchors = document.querySelectorAll('a[href="#top"]');
    var reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    for (var i = 0; i < topAnchors.length; i++) {
      topAnchors[i].addEventListener('click', function (event) {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: reduced ? 'auto' : 'smooth'
        });
      });
    }
  }

  /* ========================================================================
     Interactive Node Graph Canvas
     ======================================================================== */
  function initHeroGraph() {
    var canvas = document.getElementById('hero-graph-canvas');
    var hero = document.getElementById('hero');
    if (!canvas || !hero) return;

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var prefersReducedMotion = Boolean(motionQuery && motionQuery.matches);

    var width = 0;
    var height = 0;
    var dpr = 1;
    var nodes = [];
    var packets = [];
    var rafId = null;
    var resizeRafId = null;
    var isHeroVisible = true;
    var lastTime = 0;

    var pointer = {
      x: -9999,
      y: -9999,
      active: false
    };

    var NODE_RGB = '133, 135, 128';
    var ACCENT_RGB = '196, 185, 159';

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function createNodes() {
      var area = width * height;
      var count = Math.round(area / 23000);
      count = Math.max(26, Math.min(72, count));

      nodes = [];
      packets = [];

      for (var i = 0; i < count; i++) {
        var isAnchor = i % 6 === 0;
        nodes.push({
          x: rand(24, Math.max(25, width - 24)),
          y: rand(24, Math.max(25, height - 24)),
          vx: rand(-0.22, 0.22),
          vy: rand(-0.22, 0.22),
          r: isAnchor ? rand(2.3, 3.1) : rand(1.2, 2.0),
          anchor: isAnchor,
          phase: rand(0, Math.PI * 2)
        });
      }
    }

    function renderFrame(timestamp, staticFrame) {
      var dt = lastTime ? Math.min((timestamp - lastTime) / 16.667, 2) : 1;
      lastTime = timestamp;

      ctx.clearRect(0, 0, width, height);

      var linkDist = Math.max(125, Math.min(185, Math.min(width, height) * 0.24));
      var linkDistSq = linkDist * linkDist;
      var pointerDist = 200;
      var pointerDistSq = pointerDist * pointerDist;

      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];

        if (!staticFrame) {
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          n.phase += 0.02 * dt;

          if (n.x < 18) {
            n.x = 18;
            n.vx *= -1;
          } else if (n.x > width - 18) {
            n.x = width - 18;
            n.vx *= -1;
          }

          if (n.y < 18) {
            n.y = 18;
            n.vy *= -1;
          } else if (n.y > height - 18) {
            n.y = height - 18;
            n.vy *= -1;
          }
        }

        if (pointer.active && !staticFrame) {
          var pdx = pointer.x - n.x;
          var pdy = pointer.y - n.y;
          var pDistSq = pdx * pdx + pdy * pdy;
          if (pDistSq > 1 && pDistSq < pointerDistSq) {
            var pDist = Math.sqrt(pDistSq);
            var pull = (1 - pDist / pointerDist) * 0.018 * dt;
            n.x += (pdx / pDist) * pull * 16;
            n.y += (pdy / pDist) * pull * 16;
          }
        }
      }

      for (var a = 0; a < nodes.length; a++) {
        var na = nodes[a];
        for (var b = a + 1; b < nodes.length; b++) {
          var nb = nodes[b];
          var dx = nb.x - na.x;
          var dy = nb.y - na.y;
          var dSq = dx * dx + dy * dy;

          if (dSq < linkDistSq) {
            var dist = Math.sqrt(dSq);
            var strength = 1 - dist / linkDist;
            var alpha = strength * 0.2;

            var nearPointer = false;
            if (pointer.active) {
              var midX = (na.x + nb.x) * 0.5;
              var midY = (na.y + nb.y) * 0.5;
              var mdx = pointer.x - midX;
              var mdy = pointer.y - midY;
              var mdSq = mdx * mdx + mdy * mdy;
              if (mdSq < pointerDistSq) {
                nearPointer = true;
                alpha += (1 - Math.sqrt(mdSq) / pointerDist) * 0.22;
              }
            }

            ctx.beginPath();
            ctx.moveTo(na.x, na.y);
            ctx.lineTo(nb.x, nb.y);
            ctx.strokeStyle = nearPointer
              ? 'rgba(' + ACCENT_RGB + ', ' + alpha.toFixed(3) + ')'
              : 'rgba(' + NODE_RGB + ', ' + alpha.toFixed(3) + ')';
            ctx.lineWidth = nearPointer ? 0.9 : 0.6;
            ctx.stroke();

            if (!staticFrame && na.anchor && nb.anchor && strength > 0.45 && Math.random() < 0.0022) {
              if (packets.length < 16) {
                packets.push({
                  a: na,
                  b: nb,
                  t: 0,
                  speed: rand(0.008, 0.016)
                });
              }
            }
          }
        }
      }

      if (!staticFrame && packets.length) {
        for (var p = packets.length - 1; p >= 0; p--) {
          var pkt = packets[p];
          pkt.t += pkt.speed * dt;
          if (pkt.t >= 1) {
            packets.splice(p, 1);
            continue;
          }
          var px = pkt.a.x + (pkt.b.x - pkt.a.x) * pkt.t;
          var py = pkt.a.y + (pkt.b.y - pkt.a.y) * pkt.t;
          var pktAlpha = Math.sin(pkt.t * Math.PI) * 0.72;

          ctx.beginPath();
          ctx.arc(px, py, 1.75, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + ACCENT_RGB + ', ' + pktAlpha.toFixed(3) + ')';
          ctx.fill();
        }
      }

      if (pointer.active && !staticFrame) {
        for (var k = 0; k < nodes.length; k++) {
          var nk = nodes[k];
          var kdx = pointer.x - nk.x;
          var kdy = pointer.y - nk.y;
          var kdSq = kdx * kdx + kdy * kdy;
          if (kdSq < pointerDistSq) {
            var kAlpha = (1 - Math.sqrt(kdSq) / pointerDist) * 0.24;
            ctx.beginPath();
            ctx.moveTo(nk.x, nk.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = 'rgba(' + ACCENT_RGB + ', ' + kAlpha.toFixed(3) + ')';
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      for (var m = 0; m < nodes.length; m++) {
        var node = nodes[m];
        var pulse = staticFrame ? 0 : Math.sin(node.phase) * 0.14;

        if (node.anchor) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r + 3.4, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + ACCENT_RGB + ', ' + (0.24 + pulse * 0.35).toFixed(3) + ')';
          ctx.lineWidth = 0.75;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + ACCENT_RGB + ', ' + (0.68 + pulse * 0.4).toFixed(3) + ')';
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + NODE_RGB + ', ' + (0.42 + pulse * 0.35).toFixed(3) + ')';
          ctx.fill();
        }
      }

      if (!staticFrame && isHeroVisible && !document.hidden && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    }

    function startLoop() {
      if (prefersReducedMotion || rafId !== null) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(function (ts) {
        renderFrame(ts, false);
      });
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function applySize() {
      resizeRafId = null;
      var rect = hero.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createNodes();
      renderFrame(0, prefersReducedMotion);
    }

    function scheduleResize() {
      if (resizeRafId !== null) return;
      resizeRafId = window.requestAnimationFrame(applySize);
    }

    if (motionQuery) {
      var onMotionChange = function () {
        prefersReducedMotion = motionQuery.matches;
        if (prefersReducedMotion) {
          stopLoop();
          renderFrame(0, true);
        } else if (isHeroVisible) {
          startLoop();
        }
      };
      if (motionQuery.addEventListener) {
        motionQuery.addEventListener('change', onMotionChange);
      } else if (motionQuery.addListener) {
        motionQuery.addListener(onMotionChange);
      }
    }

    hero.addEventListener(
      'pointermove',
      function (event) {
        if (event.pointerType === 'touch') return;
        var rect = hero.getBoundingClientRect();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
        pointer.active = true;
      },
      { passive: true }
    );

    hero.addEventListener('pointerleave', function () {
      pointer.active = false;
    });

    if ('IntersectionObserver' in window) {
      var heroObserver = new IntersectionObserver(
        function (entries) {
          isHeroVisible = entries[0].isIntersecting;
          if (isHeroVisible && !prefersReducedMotion) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.02 }
      );
      heroObserver.observe(hero);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopLoop();
      } else if (isHeroVisible && !prefersReducedMotion) {
        startLoop();
      }
    });

    window.addEventListener('resize', scheduleResize, { passive: true });

    applySize();
    if (!prefersReducedMotion) {
      startLoop();
    }
  }

  function init() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initLanguage();
    initMobileMenu();
    initCopyButton();
    initScrollState();
    initTopAnchors();
    initReveals();
    initHeroGraph();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();