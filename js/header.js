/* ==========================================================================
   Raijin BJJ Hanoi - Shared Header Component & Bilingual Navigation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const isVi = window.location.pathname.includes('/vi/');
    const inArticles = window.location.pathname.includes('/articles/');
    const base = (isVi ? '../' : '') + (inArticles ? '../' : '');
    const langBase = inArticles ? '../' : '';

    if (!document.querySelector("link[rel='icon']")) {
        const faviconLink = document.createElement('link');
        faviconLink.rel = 'icon';
        faviconLink.type = 'image/png';
        faviconLink.href = `${base}assets/images/raijin-favourite-icon.png`;
        document.head.appendChild(faviconLink);
    }

    const headerContainer = document.getElementById('site-header');
    if (!headerContainer) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const navItems = isVi ? [
        { href: 'index.html', label: 'Trang chủ' },
        { href: 'beginners.html', label: 'Người mới tập' },
        { href: 'timetable.html', label: 'Lịch tập' },
        { href: 'visiting-hanoi.html', label: 'Khách tập lẻ' },
        { href: 'articles.html', label: 'Bài viết' },
        { href: 'contact.html', label: 'Liên hệ' }
    ] : [
        { href: 'index.html', label: 'Home' },
        { href: 'beginners.html', label: 'New to BJJ?' },
        { href: 'timetable.html', label: 'Timetable' },
        { href: 'visiting-hanoi.html', label: 'Visiting Hanoi' },
        { href: 'articles.html', label: 'Articles' },
        { href: 'contact.html', label: 'Contact' }
    ];

    const navLinksHTML = navItems.map(item => {
        const isActive = inArticles ? item.href === 'articles.html' : item.href === currentPage;
        const activeClass = isActive ? 'nav-link active' : 'nav-link';
        const ariaCurrent = isActive ? ' aria-current="page"' : '';
        const linkHref = item.href === 'index.html' ? (langBase || './') : `${langBase}${item.href}`;
        return `<li><a href="${linkHref}" class="${activeClass}"${ariaCurrent}>${item.label}</a></li>`;
    }).join('');

    function getAltHref(lang, fallback) {
        const tag = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`);
        if (!tag || !tag.getAttribute('href')) return fallback;
        let path = new URL(tag.getAttribute('href'), 'https://raijinbjj.com').pathname;
        return (base + path.slice(1)) || './';
    }

    const selfHref = currentPage === 'index.html' ? './' : currentPage;
    const enHref = isVi
        ? getAltHref('en', `${base}${inArticles ? 'articles.html' : selfHref}`)
        : selfHref;
    const viHref = isVi
        ? selfHref
        : getAltHref('vi', `${base}vi/${inArticles ? 'articles.html' : selfHref}`);
    const currentCode = isVi ? 'VI' : 'EN';
    const toggleAria = isVi ? 'Chuyển ngôn ngữ' : 'Select language';
    const menuAria = isVi ? 'Mở menu điều hướng' : 'Toggle navigation menu';

    headerContainer.innerHTML = `
    <header>
      <div class="container header-inner">
        <a href="${langBase || './'}" class="logo">
          <img src="${base}assets/images/raijin-logo.webp" alt="Raijin BJJ Hanoi Logo" class="logo-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" width="150" height="150" />
          <div class="logo-placeholder" aria-hidden="true" style="display:none;">R</div>
          <img src="${base}assets/images/raijin-header.webp" alt="Raijin BJJ Hanoi" class="header-logo-text" style="height: 40px; width: auto; object-fit: contain;" width="362" height="80" />
        </a>
        <button class="mobile-menu-toggle" aria-label="${menuAria}" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav>
          <ul class="nav-menu">
            ${navLinksHTML}
            <li class="lang-dropdown">
              <button type="button" class="lang-trigger" aria-expanded="false" aria-label="${toggleAria}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                <span>${currentCode}</span>
              </button>
              <div class="lang-menu" role="menu">
                <a href="${enHref}" class="lang-option ${!isVi ? 'active' : ''}" role="menuitem" hreflang="en">
                  <span class="lang-code">EN</span>
                  <svg class="flag-circle" viewBox="0 0 60 60" width="20" height="20" aria-hidden="true">
                    <clipPath id="raijin-uk-clip"><circle cx="30" cy="30" r="30"/></clipPath>
                    <g clip-path="url(#raijin-uk-clip)">
                      <rect width="60" height="60" fill="#012169"/>
                      <path d="M0,0 L60,60 M60,0 L0,60" stroke="#fff" stroke-width="12"/>
                      <path d="M0,0 L60,60 M60,0 L0,60" stroke="#C8102E" stroke-width="6"/>
                      <path d="M30,0 V60 M0,30 H60" stroke="#fff" stroke-width="18"/>
                      <path d="M30,0 V60 M0,30 H60" stroke="#C8102E" stroke-width="10"/>
                    </g>
                  </svg>
                  <span>English</span>
                </a>
                <a href="${viHref}" class="lang-option ${isVi ? 'active' : ''}" role="menuitem" hreflang="vi">
                  <span class="lang-code">VI</span>
                  <svg class="flag-circle" viewBox="0 0 60 60" width="20" height="20" aria-hidden="true">
                    <circle cx="30" cy="30" r="30" fill="#DA251D"/>
                    <polygon points="30,14 33.6,25.1 45.2,25.1 35.8,31.9 39.4,42.9 30,36.1 20.6,42.9 24.2,31.9 14.8,25.1 26.4,25.1" fill="#FFFF00"/>
                  </svg>
                  <span>Tiếng Việt</span>
                </a>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `;

    const menuToggle = headerContainer.querySelector('.mobile-menu-toggle');
    const navMenu = headerContainer.querySelector('.nav-menu');
    const langDropdown = headerContainer.querySelector('.lang-dropdown');
    const langTrigger = headerContainer.querySelector('.lang-trigger');

    if (langTrigger && langDropdown) {
        langTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const open = langDropdown.classList.toggle('open');
            langTrigger.setAttribute('aria-expanded', String(open));
        });
    }

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
        });

        document.addEventListener('click', (event) => {
            if (langDropdown && !langDropdown.contains(event.target)) {
                langDropdown.classList.remove('open');
                if (langTrigger) langTrigger.setAttribute('aria-expanded', 'false');
            }
            if (!menuToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
});
