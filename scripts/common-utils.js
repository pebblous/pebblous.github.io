/**
 * Pebblous Blog - Common Utilities
 * Shared JavaScript utilities for all blog pages
 */

// ========================================
// Theme Management
// ========================================
const PebblousTheme = {
    themes: {
        dark: {
            logoImage: "https://pebblous.github.io/image/Pebblous_BM_Orange_RGB.png",
            name: "dark"
        },
        light: {
            logoImage: "https://pebblous.github.io/image/Pebblous_BM_Black_RGB.png",
            name: "light"
        },
        beige: {
            logoImage: "https://pebblous.github.io/image/Pebblous_BM_Orange_RGB.png",
            name: "beige"
        }
    },

    icons: {
        dark: 'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z',
        light: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z',
        beige: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01'
    },

    /**
     * Initialize theme switcher
     * @param {string} defaultTheme - Default theme name (dark, light, beige)
     */
    currentTheme: null,
    themeOrder: ['dark', 'light', 'beige'],

    init(defaultTheme = 'light') {
        const switcher = document.getElementById('theme-switcher');
        if (!switcher) {
            console.warn('Theme switcher element not found');
            return;
        }

        // Create desktop theme buttons
        Object.keys(this.themes).forEach(name => {
            const btn = document.createElement('button');
            btn.dataset.theme = name;
            btn.className = 'transition-colors duration-300';
            btn.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${this.icons[name]}"></path></svg>`;
            btn.onclick = () => this.apply(name);
            switcher.appendChild(btn);
        });

        // Mobile cycle button
        const cycleBtn = document.getElementById('theme-cycle-btn');
        if (cycleBtn) {
            cycleBtn.onclick = () => {
                const idx = this.themeOrder.indexOf(this.currentTheme);
                const next = this.themeOrder[(idx + 1) % this.themeOrder.length];
                this.apply(next);
            };
        }

        // Apply initial theme: URL param > default (no OS preference override)
        const urlTheme = new URLSearchParams(window.location.search).get('theme');
        let initialTheme = defaultTheme;
        if (urlTheme && this.themes[urlTheme]) {
            initialTheme = urlTheme;
        }
        this.apply(initialTheme);
    },

    /**
     * Apply theme
     * @param {string} themeName - Theme name to apply
     */
    apply(themeName) {
        const theme = this.themes[themeName];
        if (!theme) {
            console.warn(`Theme ${themeName} not found`);
            return;
        }

        this.currentTheme = themeName;

        // Update logo
        const pageLogo = document.getElementById('page-logo');
        if (pageLogo) {
            pageLogo.src = theme.logoImage;
        }

        // Update theme attribute
        document.documentElement.setAttribute('data-theme', themeName);

        // Update desktop active button
        const buttons = document.querySelectorAll('#theme-switcher button');
        buttons.forEach(btn => {
            if (btn.dataset.theme === themeName) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update mobile cycle button icon
        const cycleBtn = document.getElementById('theme-cycle-btn');
        if (cycleBtn) {
            cycleBtn.innerHTML = `<svg class="w-5 h-5 themeable-heading" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${this.icons[themeName]}"></path></svg>`;
        }

        // Update giscus theme if present
        const giscusFrame = document.querySelector('iframe.giscus-frame');
        if (giscusFrame) {
            const giscusTheme = themeName === 'light' ? 'light' : 'dark';
            giscusFrame.contentWindow.postMessage(
                { giscus: { setConfig: { theme: giscusTheme } } },
                'https://giscus.app'
            );
        }
    }
};

// ========================================
// Component Loader
// ========================================
const PebblousComponents = {
    /**
     * Load header component
     */
    async loadHeader() {
        try {
            const response = await fetch('/components/header.html');
            const html = await response.text();
            const placeholder = document.getElementById('header-placeholder');
            if (placeholder) {
                placeholder.innerHTML = html;
                // Initialize mobile menu toggle
                const menuBtn = document.getElementById('mobile-menu-btn');
                const mobileMenu = document.getElementById('mobile-menu');
                const overlay = document.getElementById('mobile-menu-overlay');

                function openSidebar() {
                    mobileMenu.classList.add('is-open');
                    overlay.classList.add('is-open');
                    menuBtn.setAttribute('aria-expanded', 'true');
                    document.body.style.overflow = 'hidden';
                }
                function closeSidebar() {
                    mobileMenu.classList.remove('is-open');
                    overlay.classList.remove('is-open');
                    menuBtn.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                }

                if (menuBtn && mobileMenu) {
                    menuBtn.addEventListener('click', () => {
                        mobileMenu.classList.contains('is-open') ? closeSidebar() : openSidebar();
                    });
                    if (overlay) overlay.addEventListener('click', closeSidebar);
                    mobileMenu.querySelectorAll('a').forEach(link => {
                        link.addEventListener('click', closeSidebar);
                    });
                }
            }
        } catch (error) {
            console.error('Error loading header:', error);
        }
    },

    /**
     * Load footer component
     */
    async loadFooter() {
        try {
            const response = await fetch('/components/footer.html');
            const html = await response.text();
            const placeholder = document.getElementById('footer-placeholder');
            if (placeholder) {
                placeholder.innerHTML = html;
            }
        } catch (error) {
            console.error('Error loading footer:', error);
        }
    },

    /**
     * Load share buttons component
     */
    async loadShareButtons() {
        try {
            const response = await fetch('/components/share-buttons.html');
            const html = await response.text();
            const placeholder = document.getElementById('share-buttons-placeholder');
            if (placeholder) {
                // Extract <style> and move to <head> to prevent flex layout interference
                const temp = document.createElement('div');
                temp.innerHTML = html;
                const styleEl = temp.querySelector('style');
                if (styleEl) {
                    document.head.appendChild(styleEl);
                }
                // Only insert the share-container (not <style> or <script>)
                const container = temp.querySelector('.share-container');
                placeholder.innerHTML = '';
                if (container) {
                    // Remove any <script> inside container to prevent flex height bloat
                    container.querySelectorAll('script').forEach(s => { s.remove(); });
                    // Force tight layout regardless of parent flex context
                    container.style.cssText = 'display:inline-flex !important;gap:0.25rem;width:fit-content;flex:0 0 auto;';
                    placeholder.appendChild(container);
                }
                // Initialize share buttons after HTML is loaded
                this.initShareButtons();
            }
        } catch (error) {
            console.error('Error loading share buttons:', error);
        }
    },

    /**
     * Initialize share buttons event listeners
     */
    initShareButtons() {
        // Localize button titles for EN pages
        if (document.documentElement.lang === 'en') {
            document.querySelectorAll('.share-btn[data-title-en]').forEach(btn => {
                btn.title = btn.dataset.titleEn;
            });
        }

        const pageUrl = window.location.href;

        // Try multiple sources for page title
        let pageTitle = document.title;
        const h1Title = document.getElementById('page-h1-title');
        const metaTitle = document.getElementById('page-title');
        const ogTitle = document.querySelector('meta[property="og:title"]');

        if (h1Title && h1Title.textContent.trim()) {
            pageTitle = h1Title.textContent.trim();
        } else if (metaTitle && metaTitle.textContent.trim()) {
            pageTitle = metaTitle.textContent.trim();
        } else if (ogTitle && ogTitle.getAttribute('content')) {
            pageTitle = ogTitle.getAttribute('content');
        }

        // URL 복사
        const copyBtn = document.getElementById('copy-url-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', async function() {
                try {
                    await navigator.clipboard.writeText(pageUrl);
                    PebblousUI.toast(document.documentElement.lang === 'en' ? 'Link copied' : '주소를 복사했습니다');
                    const span = this.querySelector('span');
                    if (span) {
                        const originalText = span.textContent;
                        span.textContent = '복사됨!';
                        setTimeout(() => {
                            span.textContent = originalText;
                        }, 2000);
                    }
                } catch (err) {
                    console.error('URL 복사 실패:', err);
                    // Fallback for older browsers
                    const textArea = document.createElement('textarea');
                    textArea.value = pageUrl;
                    textArea.style.position = 'fixed';
                    textArea.style.opacity = '0';
                    document.body.appendChild(textArea);
                    textArea.select();
                    try {
                        document.execCommand('copy');
                        PebblousUI.toast(document.documentElement.lang === 'en' ? 'Link copied' : '주소를 복사했습니다');
                        const span = this.querySelector('span');
                        if (span) {
                            const originalText = span.textContent;
                            span.textContent = '복사됨!';
                            setTimeout(() => {
                                span.textContent = originalText;
                            }, 2000);
                        }
                    } catch (err2) {
                        console.error('Fallback 복사 실패:', err2);
                        alert('URL 복사에 실패했습니다.');
                    }
                    document.body.removeChild(textArea);
                }
            });
        }

        // 휴대폰 공유창(카카오톡·문자·메일 등) — 휴대폰 폭이고 공유창이 있는 브라우저에서만.
        // 다른 공유 단추와 같은 아이콘으로 붙인다. 공유창이 없으면 붙이지 않는다(주소 복사 아이콘과 같은 일이 되므로).
        const container = document.querySelector('.share-container');
        if (container && navigator.share && !document.getElementById('share-native-btn') &&
            window.matchMedia('(max-width: 767px)').matches) {
            const isEn = document.documentElement.lang === 'en';
            const canonical = document.querySelector('link[rel="canonical"]');
            const shareUrl = (canonical && canonical.href) || pageUrl;
            const label = isEn ? 'Share' : '공유';
            const btn = document.createElement('button');
            btn.id = 'share-native-btn';
            btn.type = 'button';
            btn.className = 'share-btn m-share-btn';
            btn.title = label;
            btn.setAttribute('aria-label', label);
            btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"/></svg>';
            btn.addEventListener('click', async () => {
                try { await navigator.share({ title: pageTitle, url: shareUrl }); }
                catch (e) { /* 사용자가 공유창을 닫은 경우 — 아무것도 하지 않는다 */ }
            });
            container.insertBefore(btn, container.firstChild);
        }

        // Twitter 공유
        const twitterBtn = document.getElementById('share-twitter-btn');
        if (twitterBtn) {
            twitterBtn.addEventListener('click', function() {
                const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(pageTitle)}`;
                window.open(twitterUrl, '_blank', 'width=550,height=420');
            });
        }

        // Facebook 공유
        const facebookBtn = document.getElementById('share-facebook-btn');
        if (facebookBtn) {
            facebookBtn.addEventListener('click', function() {
                const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
                window.open(facebookUrl, '_blank', 'width=550,height=420');
            });
        }

        // LinkedIn 공유
        const linkedinBtn = document.getElementById('share-linkedin-btn');
        if (linkedinBtn) {
            linkedinBtn.addEventListener('click', function() {
                const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
                window.open(linkedinUrl, '_blank', 'width=550,height=420');
            });
        }
    },

    /**
     * Load all components
     */
    async loadAll() {
        await Promise.all([
            this.loadHeader(),
            this.loadFooter(),
            this.loadShareButtons()
        ]);
    }
};

// ========================================
// UI Utilities
// ========================================
const PebblousUI = {
    /**
     * Initialize scroll-to-top button
     * Auto-injects the button if #scrollTopBtn doesn't exist in the HTML
     */
    initScrollToTop() {
        let scrollTopBtn = document.getElementById('scrollTopBtn');

        // Auto-inject if not present
        if (!scrollTopBtn) {
            scrollTopBtn = document.createElement('button');
            scrollTopBtn.id = 'scrollTopBtn';
            scrollTopBtn.className = 'hidden p-3 rounded-full themeable-accent-bg themeable-accent-text shadow-lg transition-opacity duration-300';
            scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
            scrollTopBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path></svg>';
            document.body.appendChild(scrollTopBtn);
        }

        window.addEventListener('scroll', () => {
            if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
                scrollTopBtn.classList.remove('hidden');
            } else {
                scrollTopBtn.classList.add('hidden');
            }
        }, { passive: true });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    },

    /**
     * Initialize Table of Contents active link tracking
     * @param {string} tocSelector - Selector for TOC links (default: '#toc-links a')
     * @param {string} sectionSelector - Selector for sections (default: 'main section[id]')
     */
    initTOC(tocSelector = '#toc-links a', sectionSelector = 'main section[id]') {
        const tocLinks = document.querySelectorAll(tocSelector);
        if (tocLinks.length === 0) return;

        const sections = Array.from(document.querySelectorAll(sectionSelector));

        window.addEventListener('scroll', () => {
            let currentSectionId = '';
            const scrollY = window.pageYOffset;

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                if (scrollY >= sectionTop) {
                    currentSectionId = section.getAttribute('id');
                }
            });

            tocLinks.forEach(link => {
                link.classList.remove('themeable-toc-link-active');
                link.classList.add('border-transparent');
                const href = link.getAttribute('href');
                if (href === `#${currentSectionId}`) {
                    link.classList.add('themeable-toc-link-active');
                    link.classList.remove('border-transparent');
                }
            });
        }, { passive: true });
    },

    /**
     * Initialize mobile TOC toggle
     * Auto-injects toggle + menu by cloning links from desktop #toc-links if elements are absent
     */
    initMobileTOC() {
        let mobileTocToggle = document.getElementById('mobile-toc-toggle');
        let mobileTocMenu = document.getElementById('mobile-toc-menu');

        // Auto-inject from desktop TOC if not present
        if (!mobileTocToggle || !mobileTocMenu) {
            const desktopTocLinks = document.querySelectorAll('#toc-links a');
            if (desktopTocLinks.length === 0) return;

            const isEn = document.documentElement.lang === 'en';

            // Create toggle button
            mobileTocToggle = document.createElement('button');
            mobileTocToggle.id = 'mobile-toc-toggle';
            mobileTocToggle.className = 'lg:hidden p-3 rounded-full themeable-card border shadow-lg';
            mobileTocToggle.setAttribute('aria-label', 'Toggle table of contents');
            mobileTocToggle.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>';

            // Create menu
            mobileTocMenu = document.createElement('nav');
            mobileTocMenu.id = 'mobile-toc-menu';
            mobileTocMenu.className = 'lg:hidden themeable-card rounded-lg border p-4';
            mobileTocMenu.setAttribute('aria-label', isEn ? 'Table of contents' : '목차');

            const heading = document.createElement('h3');
            heading.className = 'font-bold themeable-heading mb-4 text-lg';
            heading.textContent = isEn ? 'Contents' : '목차';

            const ul = document.createElement('ul');
            ul.className = 'space-y-3 text-sm';

            desktopTocLinks.forEach(link => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = link.getAttribute('href');
                a.className = 'block themeable-toc-link mobile-toc-item';
                a.textContent = link.textContent.trim();
                li.appendChild(a);
                ul.appendChild(li);
            });

            mobileTocMenu.appendChild(heading);
            mobileTocMenu.appendChild(ul);

            document.body.appendChild(mobileTocToggle);
            document.body.appendChild(mobileTocMenu);
        }

        // Toggle menu
        mobileTocToggle.addEventListener('click', () => {
            mobileTocMenu.classList.toggle('show');
        });

        // Close menu when clicking a link
        document.querySelectorAll('.mobile-toc-item').forEach(item => {
            item.addEventListener('click', () => {
                mobileTocMenu.classList.remove('show');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileTocMenu.contains(e.target) && !mobileTocToggle.contains(e.target)) {
                mobileTocMenu.classList.remove('show');
            }
        });
    },

    /**
     * Initialize fade-in card animations
     */
    initFadeInCards() {
        const fadeInCards = document.querySelectorAll('.fade-in-card');
        if (fadeInCards.length === 0) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

        fadeInCards.forEach(card => {
            observer.observe(card);
        });
    },

    /**
     * Calculate and display reading time
     * Korean reading speed: ~400 characters/minute
     * @param {string} contentSelector - Selector for main content (default: 'main')
     */
    initReadingTime(contentSelector = 'main') {
        const readingTimeEl = document.getElementById('reading-time');
        if (!readingTimeEl) return;

        const content = document.querySelector(contentSelector);
        if (!content) return;

        // Get text content, excluding scripts and styles
        const text = content.innerText || content.textContent;

        // Count characters (for Korean) and words (for English)
        const koreanChars = (text.match(/[\uAC00-\uD7AF]/g) || []).length;
        const englishWords = (text.match(/[a-zA-Z]+/g) || []).length;

        // Korean: ~400 chars/min, English: ~200 words/min
        const koreanMinutes = koreanChars / 400;
        const englishMinutes = englishWords / 200;
        const totalMinutes = Math.ceil(koreanMinutes + englishMinutes);

        // Minimum 1 minute
        const minutes = Math.max(1, totalMinutes);

        const isEn = document.documentElement.lang === 'en';
        readingTimeEl.textContent = isEn ? `Reading time: ~${minutes} min` : `읽는 시간: 약 ${minutes}분`;
    },

    /**
     * Mobile reading (≤767px, 2026-11-29)
     * - 3열 이상 표에 m-stack 클래스와 칸마다 data-label(머리 칸 글자)을 붙인다 → CSS 가 휴대폰에서 카드로 편다.
     *   rowspan·colspan 이 있는 표, 머리 줄을 알 수 없는 표는 그대로 둔다(가로 스크롤).
     * - 내려 읽을 때 body.m-scroll-down — CSS 가 휴대폰에서 머리띠·목차 버튼을 숨긴다.
     * - 목차 버튼 아이콘을 메뉴(☰)와 다른 목록 모양으로, 목차 맨 위에 '맨 위로' 항목.
     */
    initMobileReading() {
        document.querySelectorAll('main table').forEach(t => {
            if (t.classList.contains('m-stack') || t.querySelector('[rowspan],[colspan]')) return;
            const headRow = (t.tHead && t.tHead.rows[0]) || t.rows[0];
            if (!headRow) return;
            const inThead = !!(t.tHead && t.tHead.rows[0]);
            if (!inThead && !headRow.querySelector('th')) return;
            const labels = Array.from(headRow.cells).map(c => c.textContent.trim());
            if (labels.length < 3) return;
            const rows = Array.from(t.rows).filter(r => r !== headRow && !(t.tHead && t.tHead.contains(r)));
            rows.forEach(r => Array.from(r.cells).forEach((c, i) => {
                if (i > 0 && labels[i]) c.setAttribute('data-label', labels[i]);
            }));
            if (!inThead) headRow.classList.add('m-stack-head');
            t.classList.add('m-stack');
        });

        let lastY = window.scrollY, ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const y = window.scrollY, dy = y - lastY;
                if (Math.abs(dy) > 6) {
                    document.body.classList.toggle('m-scroll-down', dy > 0 && y > 120);
                    lastY = y;
                }
                ticking = false;
            });
        }, { passive: true });

        const toggle = document.getElementById('mobile-toc-toggle');
        const menu = document.getElementById('mobile-toc-menu');
        if (toggle) {
            toggle.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"></path></svg>';
        }
        if (toggle && menu) {
            const isEn = document.documentElement.lang === 'en';
            toggle.setAttribute('aria-label', isEn ? 'Table of contents' : '목차');
            new MutationObserver(() => toggle.classList.toggle('m-open', menu.classList.contains('show')))
                .observe(menu, { attributes: true, attributeFilter: ['class'] });
            const list = menu.querySelector('ul');
            if (list && !menu.querySelector('.m-to-top')) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.className = 'block themeable-toc-link mobile-toc-item m-to-top';
                a.textContent = isEn ? '↑ Back to top' : '↑ 맨 위로';
                a.addEventListener('click', (e) => {
                    e.preventDefault();
                    menu.classList.remove('show');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
                li.appendChild(a);
                list.insertBefore(li, list.firstChild);
            }
        }
        this.initMobileExtras();
    },

    /**
     * 화면 아래쪽에 잠깐 뜨는 알림 한 줄
     */
    toast(msg) {
        let t = document.getElementById('m-toast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'm-toast';
            t.setAttribute('role', 'status');
            t.setAttribute('aria-live', 'polite');
            document.body.appendChild(t);
        }
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
    },

    /**
     * 휴대폰 편의 기능(2026-11-29 M3) — 휴대폰 폭(≤767px)에서만 보인다(CSS).
     * - 글자 크기 4단계(가−/가+): <html data-m-fs="0~3">, 기기별 저장
     * - 진행 막대: 본문을 읽은 비율
     * - 그림 크게 보기: 줄어 보이는 본문 그림을 눌러 화면 가득 펼침
     */
    initMobileExtras() {
        if (this._mExtras) return;
        this._mExtras = true;
        const isEn = document.documentElement.lang === 'en';
        const mobile = window.matchMedia('(max-width: 767px)');

        // 글자 크기
        const KEY = 'pb-m-font-step';
        let step = 0;
        try { step = Math.max(0, Math.min(3, parseInt(localStorage.getItem(KEY) || '0', 10) || 0)); } catch (e) {}
        const applyStep = () => {
            if (step > 0) document.documentElement.setAttribute('data-m-fs', String(step));
            else document.documentElement.removeAttribute('data-m-fs');
        };
        applyStep();
        const menu = document.getElementById('mobile-toc-menu');
        if (menu && !menu.querySelector('.m-font-row')) {
            const row = document.createElement('div');
            row.className = 'm-font-row';
            row.innerHTML = '<span class="m-font-label">' + (isEn ? 'Text size' : '글자 크기') + '</span>' +
                '<button type="button" class="m-font-btn" data-d="-1" aria-label="' + (isEn ? 'Smaller text' : '글자 작게') + '">' + (isEn ? 'A−' : '가−') + '</button>' +
                '<span class="m-font-dots" aria-hidden="true"></span>' +
                '<button type="button" class="m-font-btn" data-d="1" aria-label="' + (isEn ? 'Larger text' : '글자 크게') + '">' + (isEn ? 'A+' : '가+') + '</button>';
            const dots = row.querySelector('.m-font-dots');
            const paint = () => {
                dots.innerHTML = [0, 1, 2, 3].map(i => '<i class="' + (i <= step ? 'on' : '') + '"></i>').join('');
                row.querySelector('[data-d="-1"]').disabled = step === 0;
                row.querySelector('[data-d="1"]').disabled = step === 3;
            };
            paint();
            row.addEventListener('click', (e) => {
                const b = e.target.closest('.m-font-btn');
                if (!b) return;
                e.stopPropagation();
                step = Math.max(0, Math.min(3, step + parseInt(b.dataset.d, 10)));
                try { localStorage.setItem(KEY, String(step)); } catch (err) {}
                applyStep();
                paint();
            });
            const h = menu.querySelector('h3');
            if (h) h.insertAdjacentElement('afterend', row); else menu.insertBefore(row, menu.firstChild);
        }

        // 진행 막대
        const mainEl = document.querySelector('main');
        if (mainEl && !document.getElementById('m-progress')) {
            const bar = document.createElement('div');
            bar.id = 'm-progress';
            bar.setAttribute('aria-hidden', 'true');
            document.body.appendChild(bar);
            let pending = false;
            const update = () => {
                pending = false;
                const r = mainEl.getBoundingClientRect();
                const total = r.height - window.innerHeight;
                const ratio = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
                bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
            };
            const req = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
            window.addEventListener('scroll', req, { passive: true });
            window.addEventListener('resize', req);
            update();
        }

        // 그림 크게 보기
        const isSmall = (el) => {
            const w = el.getBoundingClientRect().width;
            if (w < 160) return false;
            if (el.tagName === 'IMG') return el.naturalWidth > w * 1.3;
            const vb = el.viewBox && el.viewBox.baseVal;
            return !!(vb && vb.width > w * 1.3 && el.querySelector('text'));
        };
        const open = (el) => {
            const ov = document.createElement('div');
            ov.id = 'm-lightbox';
            ov.setAttribute('role', 'dialog');
            ov.setAttribute('aria-modal', 'true');
            ov.setAttribute('aria-label', isEn ? 'Enlarged figure' : '크게 본 그림');
            const close = document.createElement('button');
            close.type = 'button';
            close.className = 'm-lb-close';
            close.setAttribute('aria-label', isEn ? 'Close' : '닫기');
            close.textContent = '✕';
            const stage = document.createElement('div');
            stage.className = 'm-lb-stage';
            let node;
            if (el.tagName === 'IMG') {
                node = document.createElement('img');
                node.src = el.currentSrc || el.src;
                node.alt = el.alt || '';
                node.style.width = Math.max(window.innerWidth, Math.min(el.naturalWidth, window.innerWidth * 2)) + 'px'; // 사진은 화면 두 배까지
            } else {
                node = el.cloneNode(true);
                node.removeAttribute('class');
                node.removeAttribute('style');
                node.style.width = Math.max(window.innerWidth, el.viewBox.baseVal.width) + 'px';
                node.style.height = 'auto';
                node.style.maxWidth = 'none';
                node.style.background = getComputedStyle(document.body).backgroundColor;
            }
            stage.appendChild(node);
            const hint = document.createElement('p');
            hint.className = 'm-lb-hint';
            hint.textContent = isEn ? 'Drag to move · pinch to zoom' : '끌어서 옮기고, 두 손가락으로 확대';
            ov.append(close, stage, hint);
            document.body.appendChild(ov);
            document.documentElement.classList.add('m-lb-open');
            let closed = false;
            const shut = () => {
                if (closed) return;
                closed = true;
                ov.remove();
                document.documentElement.classList.remove('m-lb-open');
                window.removeEventListener('popstate', onPop);
                document.removeEventListener('keydown', onKey);
            };
            const onPop = () => shut();
            const onKey = (e) => { if (e.key === 'Escape') history.back(); };
            history.pushState({ mLightbox: 1 }, '');
            window.addEventListener('popstate', onPop);
            document.addEventListener('keydown', onKey);
            close.addEventListener('click', () => history.back());
            close.focus();
        };
        const mark = () => {
            if (!mobile.matches) return;
            document.querySelectorAll('main img, main svg').forEach(el => {
                if (el.dataset.mZoom || el.closest('a, button, #m-lightbox, header, .share-container') || !isSmall(el)) return;
                el.dataset.mZoom = '1';
                el.classList.add('m-zoomable');
                const box = el.parentElement;
                // '눌러서 크게 보기' 막대는 글자가 작아지는 도식(SVG)에만. 사진은 눌러서 열기만 한다(막대가 사진마다 붙으면 어수선하다).
                if (el.tagName !== 'IMG' && box && !box.querySelector(':scope > .m-zoom-hint')) {
                    const hint = document.createElement('button');
                    hint.type = 'button';
                    hint.className = 'm-zoom-hint';
                    hint.textContent = isEn ? 'Tap to enlarge' : '눌러서 크게 보기';
                    hint.addEventListener('click', () => open(el));
                    el.insertAdjacentElement('afterend', hint);
                }
                el.addEventListener('click', () => open(el));
            });
        };
        if (document.readyState === 'complete') mark(); else window.addEventListener('load', mark);
        // 늦게 불러오는 그림(loading=lazy)은 다 받은 뒤에 다시 본다
        document.querySelectorAll('main img').forEach(img => {
            if (!img.complete || !img.naturalWidth) img.addEventListener('load', mark, { once: true });
        });
    },

    /**
     * Initialize all UI features
     */
    initAll() {
        this.initScrollToTop();
        this.initTOC();
        this.initMobileTOC();
        this.initMobileReading();
        this.initFadeInCards();
        this.initReadingTime();
    }
};

// ========================================
// Page Configuration Helper
// ========================================
const PebblousPage = {
    /**
     * Load serif fonts for subtitles (Playfair Display for EN, Nanum Myeongjo for KO)
     */
    loadSubtitleFont() {
        if (!document.querySelector('link[href*="Cormorant+Garamond"]')) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Gowun+Batang:wght@400;700&display=swap';
            document.head.appendChild(link);
        }
    },

    /**
     * Apply static page configuration
     * @param {object} config - Page configuration object
     */
    applyConfig(config) {
        const isEn = document.documentElement.lang === 'en';

        // Set title
        if (config.mainTitle && config.subtitle) {
            const h1Element = document.getElementById('page-h1-title');
            if (h1Element) {
                // 제목 머리표 [위클리 데이터 인사이트] 는 주황, 끝 주차 표시 ('26년 49주)·(2026 Week 49) 는 작게.
                // 화면 표시만 바꾼다 — 글자(textContent)는 mainTitle 그대로라 공유 제목·검색 제목은 변하지 않는다.
                let titleHtml = config.mainTitle;
                const kicker = /^\[([^\]]{1,40})\]\s*/.exec(titleHtml);
                if (kicker) {
                    titleHtml = `<span class="hero-title-kicker">[${kicker[1]}]</span> ` + titleHtml.slice(kicker[0].length);
                }
                const issue = /\s*(\((?:'\d{2}년 \d{1,2}주|\d{4} Week \d{1,2})\))\s*$/.exec(titleHtml);
                if (issue) {
                    titleHtml = titleHtml.slice(0, issue.index) + ` <span class="hero-title-issue">${issue[1]}</span>`;
                }
                h1Element.innerHTML = `
                    <span class="block font-bold themeable-heading hero-main-title">${titleHtml}</span>
                    <span class="block font-normal hero-subtitle">${config.subtitle}</span>
                `;

                // Inject unified hero-meta-group after h1
                const heroContainer = h1Element.closest('header');
                if (heroContainer) {
                    // Remove old meta lines and share placeholder
                    heroContainer.querySelectorAll('p.text-sm, .hero-meta-group, #share-buttons-placeholder, div[id="share-buttons-placeholder"]').forEach(el => el.remove());

                    // Date — 발행일. config.dateModified 가 발행일과 다른 실제 날짜(YYYY-MM-DD)면 최종 수정일을 나란히 표시.
                    // 같은 값이 JSON-LD dateModified 에도 쓰인다(injectArticleSchema). 자리표시 값은 표시하지 않는다.
                    const date = config.publishDate || '';
                    const isoDay = /^\d{4}-\d{2}-\d{2}/;
                    const modified = (config.dateModified && isoDay.test(config.dateModified)
                        && config.dateModified.slice(0, 10) !== date.slice(0, 10)) ? config.dateModified.slice(0, 10) : '';

                    // Publisher
                    const publisher = config.publisher || '';

                    // ReadTime: from config.wordCount or count main text
                    let readTime = '';
                    if (config.wordCount) {
                        const mins = Math.max(1, Math.ceil(config.wordCount / 500));
                        readTime = isEn ? `~${mins} min` : `~${mins}분`;
                    } else {
                        const mainEl = document.querySelector('main');
                        if (mainEl) {
                            const textLen = mainEl.textContent.replace(/\s+/g, '').length;
                            if (textLen > 0) {
                                const mins = Math.max(1, Math.ceil(textLen / 500));
                                readTime = isEn ? `~${mins} min` : `~${mins}분`;
                            }
                        }
                    }

                    // Language switch link
                    const langPath = isEn ? '../ko/' : '../en/';
                    const langLabel = isEn ? '🇰🇷 KOR' : '🇺🇸 ENG';

                    // Build meta row
                    const metaDiv = document.createElement('div');
                    metaDiv.className = 'hero-meta-group themeable-muted';

                    let parts = [];
                    if (date && modified) {
                        const pubLabel = isEn ? 'Published' : '발행일';
                        const modLabel = isEn ? 'Last updated' : '최종 수정일';
                        parts.push(`<span class="hero-dates"><span>${pubLabel} <time datetime="${date}">${date}</time></span><span class="hero-dates-sep" aria-hidden="true">·</span><span>${modLabel} <time datetime="${modified}">${modified}</time></span></span>`);
                    } else if (date) {
                        parts.push(`<span>${date}</span>`);
                    }
                    if (publisher) parts.push(`<span>${publisher}</span>`);
                    if (readTime) parts.push(`<span>${readTime}</span>`);

                    // AI 생성 콘텐츠 고지(disclosure) — provenance 에서 사람판독 라벨 derive.
                    // 정책: 항상 고지(§50(4) 면제 충족 여부 무관). docs/blog-service/ai-disclosure.md
                    const disclosure = PebblousProvenance.deriveDisclosure(config.provenance, isEn);
                    if (disclosure) {
                        const safeTitle = disclosure.title.replace(/"/g, '&quot;');
                        parts.push(`<span class="ai-disclosure ai-disclosure-${disclosure.state}" title="${safeTitle}" data-iptc-source-type="${disclosure.iptcSourceType}">${disclosure.label}</span>`);
                    }

                    // Language link with existence check
                    const langLink = document.createElement('a');
                    langLink.href = langPath;
                    langLink.className = 'text-orange-400 hover:text-orange-300 transition-colors';
                    langLink.textContent = langLabel;
                    // Check if alt-lang page exists; if not, redirect to ko
                    fetch(langPath, { method: 'HEAD' }).then(r => {
                        if (!r.ok) {
                            langLink.href = isEn ? langPath : '../ko/';
                            langLink.title = isEn ? 'Korean version' : '한국어 버전만 제공';
                        }
                    }).catch(() => {});

                    parts.push('__LANG__');
                    metaDiv.innerHTML = parts.join('<span class="meta-sep">|</span>') + '<span class="meta-sep">|</span><span id="share-buttons-placeholder" style="display:inline-flex !important;align-items:center;flex:0 0 auto;width:fit-content;"></span>';

                    // Replace __LANG__ placeholder with actual link element
                    const langPlaceholder = metaDiv.querySelector('span:last-of-type');
                    // Find the text node with __LANG__
                    const walker = document.createTreeWalker(metaDiv, NodeFilter.SHOW_TEXT);
                    while (walker.nextNode()) {
                        if (walker.currentNode.textContent.includes('__LANG__')) {
                            const parent = walker.currentNode.parentNode;
                            parent.replaceChild(langLink, walker.currentNode);
                            break;
                        }
                    }

                    heroContainer.appendChild(metaDiv);
                }
            }
        }

        // Set meta info
        if (config.publishDate) {
            const publishDate = document.getElementById('publish-date');
            if (publishDate) {
                publishDate.textContent = isEn ? `Published: ${config.publishDate}` : `발행일: ${config.publishDate}`;
            }
        }

        if (config.publisher) {
            const publisher = document.getElementById('publisher');
            if (publisher) {
                publisher.textContent = isEn ? `By: ${config.publisher}` : `기획: ${config.publisher}`;
            }
        }

        // Set page title
        if (config.pageTitle) {
            document.title = config.pageTitle;
            const pageTitleEl = document.getElementById('page-title');
            if (pageTitleEl) {
                pageTitleEl.textContent = config.pageTitle;
            }
        }
    },

    /**
     * Initialize page with config
     * @param {object} config - Page configuration
     */
    /**
     * Initialize collapsible summary toggle box
     * HTML pattern: #summaryToggle (click target), #summaryContent (collapsible), #toggleIcon (arrow)
     */
    initSummaryToggle() {
        const toggle = document.getElementById('summaryToggle');
        const content = document.getElementById('summaryContent');
        const icon = document.getElementById('toggleIcon');
        if (toggle && content && icon) {
            toggle.addEventListener('click', () => {
                content.classList.toggle('collapsed');
                icon.classList.toggle('collapsed');
            });
        }
    },

    /**
     * '주요 수치' 상자를 기본으로 닫힌 <details> 로 접는다 (2026-12-05, 형님 결정 — 기존 글은 지우지 않고 접어 둔다).
     * 글 HTML 은 고치지 않는다. 제목(h 태그, 글자가 정확히 아래 넷 중 하나)부터 첫 카드 grid 까지를 감싼다.
     * grid 뒤에 오는 figure·문단은 상자 밖에 둔다. grid 가 없으면 접지 않는다.
     */
    initKeyFiguresFold() {
        const LABEL = /^(주요 수치|핵심 수치|Key Figures|Key Numbers)$/;
        document.querySelectorAll('h2, h3, h4').forEach((h) => {
            if (!LABEL.test(h.textContent.trim()) || h.closest('details')) return;
            const parts = [];
            let gridFound = false;
            for (let n = h.nextElementSibling; n; n = n.nextElementSibling) {
                if (/^H[1-6]$/.test(n.tagName)) break;
                parts.push(n);
                if (n.classList.contains('grid')) { gridFound = true; break; }
            }
            if (!gridFound) return;
            const details = document.createElement('details');
            details.className = 'key-figures-fold';
            const grid = parts[parts.length - 1];
            const summary = document.createElement('summary');
            summary.dataset.count = String(grid.children.length);
            h.parentNode.insertBefore(details, h);
            summary.appendChild(h);
            details.appendChild(summary);
            const body = document.createElement('div');
            body.className = 'key-figures-fold-body';
            parts.forEach((p) => body.appendChild(p));
            details.appendChild(body);
        });
    },

    async init(config) {
        // Load subtitle serif font
        this.loadSubtitleFont();

        // Apply default theme immediately (before component fetch) to prevent FOUC
        const defaultTheme = config.defaultTheme || 'light';
        document.documentElement.setAttribute('data-theme', defaultTheme);

        // Initialize DOM-ready UI features immediately (no component dependency)
        PebblousUI.initFadeInCards();
        PebblousUI.initScrollToTop();
        PebblousUI.initTOC();
        PebblousUI.initMobileTOC();
        PebblousUI.initMobileReading();
        PebblousUI.initReadingTime();

        // Apply page config (hero section, metadata)
        this.applyConfig(config);

        // Initialize summary toggle (collapsible summary box)
        this.initSummaryToggle();

        // '주요 수치' 상자를 닫힌 상자로 접기 (기본 닫힘)
        this.initKeyFiguresFold();

        // Load components (header, footer, share buttons) — async fetch
        await PebblousComponents.loadAll();

        // Initialize theme switcher UI (needs header to be loaded for #theme-switcher)
        PebblousTheme.init(defaultTheme);

        // SEO: Inject Article Schema
        PebblousSchema.injectArticleSchema(config);

        // SEO: Inject Author Schema (always for article pages)
        if (config.mainTitle && config.subtitle) {
            PebblousSchema.injectAuthorSchema(config.publisher);
        }

        // SEO: Inject FAQ Schema (if FAQs provided)
        if (config.faqs) {
            PebblousSchema.injectFAQSchema(config.faqs);
        }

        // Render FAQ HTML (if FAQs provided and container exists)
        if (config.faqs && config.faqs.length > 0) {
            this.renderFAQ(config.faqs);
        }

        // SEO: Initialize Breadcrumbs with Schema
        PebblousBreadcrumbs.init(config);

        // SEO: Initialize Related Posts
        await PebblousRelatedPosts.init(config);

        // Initialize CTA section (before comments)
        if (config.enableCTA !== false) {
            PebblousCTA.init();
        }

        // Initialize comments (disabled by default — set enableComments: true to show)
        if (config.enableComments === true) {
            PebblousComments.init(config.commentsMessage);
        }

        // Render math if KaTeX is available
        if (window.renderMathInElement) {
            renderMathInElement(document.body, {
                delimiters: [
                    {left: '$$', right: '$$', display: true},
                    {left: '$', right: '$', display: false}
                ]
            });
        }

        // Align TOC top with first content section (after hero)
        this.alignTOC();

        // Record visit to reading history
        this.recordVisit(config);
    },

    /**
     * Record page visit to localStorage reading history
     * @param {object} config - Page config with articlePath, mainTitle, etc.
     */
    recordVisit(config) {
        if (!config.articlePath || !config.mainTitle) return;
        const STORAGE_KEY = 'pebblous-reading-history';
        const path = config.articlePath;
        const now = new Date().toISOString();

        let history = {};
        try {
            history = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        } catch (e) { history = {}; }

        const existing = history[path] || {};
        history[path] = {
            title: config.mainTitle,
            date: config.publishDate || '',
            visits: (existing.visits || 0) + 1,
            lastVisit: now,
            firstVisit: existing.firstVisit || now
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    },

    /**
     * Render FAQ items into #faq-container as an accessible accordion
     * @param {Array} faqs - Array of {question, answer} objects
     */
    renderFAQ(faqs) {
        let container = document.getElementById('faq-container');
        // 표준 패턴은 빈 <section id="faq"></section> (CLAUDE.md). #faq-container 가 없으면
        // #faq 섹션 안에 heading + container 를 만들어 렌더한다 — 이게 없어서 빈 <section id="faq">
        // 패턴(374개 페이지)에서 가시 FAQ 가 안 그려지고 JSON-LD 스키마만 주입됐다.
        // (레거시 페이지는 자체 #faq-container 를 가져 위 getElementById 에서 바로 잡힘.)
        if (!container) {
            const section = document.getElementById('faq');
            if (section) {
                section.innerHTML = '<h2 class="text-3xl font-bold themeable-heading mb-8">FAQ</h2><div id="faq-container"></div>';
                container = section.querySelector('#faq-container');
            }
        }
        if (!container || !faqs || faqs.length === 0) return;

        container.innerHTML = faqs.map((faq, i) => `
            <details class="faq-item" style="border:1px solid var(--border-color);border-radius:0.75rem;overflow:hidden;">
                <summary style="cursor:pointer;padding:1rem 1.25rem;font-weight:600;list-style:none;display:flex;justify-content:space-between;align-items:center;background:var(--bg-card);color:var(--text-primary);">
                    <span>Q. ${faq.question}</span>
                    <svg class="faq-chevron" style="width:18px;height:18px;flex-shrink:0;transition:transform 0.2s;color:var(--accent-color);" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                </summary>
                <div style="padding:1rem 1.25rem;color:var(--text-muted);line-height:1.75;background:var(--bg-primary);border-top:1px solid var(--border-color);">
                    ${faq.answer}
                </div>
            </details>
        `).join('');

        // Rotate chevron on open/close
        container.querySelectorAll('details').forEach(detail => {
            detail.addEventListener('toggle', () => {
                const chevron = detail.querySelector('.faq-chevron');
                if (chevron) chevron.style.transform = detail.open ? 'rotate(180deg)' : '';
            });
        });
    },

    /**
     * Align desktop TOC so "목차" starts at the same Y as the first section after hero
     */
    alignTOC() {
        const tocNav = document.querySelector('#toc-links')?.closest('nav');
        if (!tocNav) return;

        // Find the first section after hero (executive-summary or first section[id])
        const firstSection = document.querySelector('main section[id]');
        if (!firstSection) return;

        // Get hero header element (the <header> inside <main>)
        const hero = document.querySelector('main > header');
        if (!hero) return;

        // Calculate: how far from flex container top to firstSection
        const flexContainer = tocNav.parentElement;
        if (!flexContainer) return;

        const flexTop = flexContainer.getBoundingClientRect().top;
        const sectionTop = firstSection.getBoundingClientRect().top;
        const offset = sectionTop - flexTop;

        // Apply margin-top to TOC nav so "목차" aligns with firstSection
        if (offset > 0) {
            tocNav.style.marginTop = offset + 'px';
        }
    }
};

// ========================================
// CTA (Call-to-Action) — Blog → Business Funnel
// ========================================
const PebblousCTA = {
    /**
     * Detect language from URL path (/en/ or /ko/)
     * @returns {'en'|'ko'}
     */
    detectLang() {
        return window.location.pathname.includes('/en/') ? 'en' : 'ko';
    },

    /**
     * Initialize CTA section — auto-injected into <main> before comments
     */
    init() {
        const main = document.querySelector('main');
        if (!main) return;

        const lang = this.detectLang();
        const section = document.createElement('section');
        section.id = 'cta-section';
        section.className = 'mb-16 fade-in-card is-visible';

        const i18n = this.getStrings(lang);
        const calendlyUrl = lang === 'en'
            ? 'https://calendly.com/joohaeng-pebblous/joohaeng-lee-pebblous'
            : 'https://calendly.com/jeongwon-mf7/jeongwon-lee-pebblous';

        const privacyLabel = lang === 'en'
            ? '<span>(Required)</span> I agree to the <button type="button" class="text-orange-500 hover:underline cta-privacy-toggle">privacy policy</button>.'
            : '<span>(필수)</span> <button type="button" class="text-orange-500 hover:underline cta-privacy-toggle">개인정보 수집 및 이용</button>에 동의합니다.';
        const privacyText = lang === 'en'
            ? 'We collect minimal personal information for newsletter delivery. Collected data is not used for other purposes and is destroyed immediately upon service termination or unsubscription.'
            : '뉴스레터 발송을 위한 최소한의 개인정보를 수집하고 이용합니다. 수집된 정보는 발송 외 다른 목적으로 이용되지 않으며, 서비스가 종료되거나 구독을 해지할 경우 즉시 파기됩니다.';

        section.innerHTML = `
            <h2 class="text-2xl font-bold themeable-heading mb-6">${i18n.heading}</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <!-- Newsletter (inline form) -->
                <div class="cta-card themeable-card rounded-xl p-6">
                    <div class="text-3xl mb-3">📬</div>
                    <h3 class="text-lg font-bold themeable-heading mb-2">${i18n.newsletter.title}</h3>
                    <p class="text-sm themeable-muted leading-relaxed mb-4">${i18n.newsletter.desc}</p>
                    <form class="cta-subscribe-form" data-action="https://stibee.com/api/v1.0/lists/pet__FOyQpp5sYVTk0iZUI2CO3B9NA==/public/subscribers">
                        <input type="email" name="email" required
                               placeholder="${lang === 'en' ? 'your@email.com' : 'your@email.com'}"
                               class="w-full px-3 py-2 rounded-lg text-sm themeable-bg border border-[var(--border-color)] themeable-text mb-2 focus:outline-none focus:border-orange-500">
                        <label class="flex items-start gap-2 text-xs themeable-muted mb-3 cursor-pointer">
                            <input type="checkbox" name="cta_privacy" required class="mt-0.5 shrink-0">
                            <span>${privacyLabel}</span>
                        </label>
                        <div class="cta-privacy-detail hidden text-xs themeable-muted mb-3 p-2 rounded border border-[var(--border-color)]">
                            ${privacyText}
                        </div>
                        <button type="submit"
                                class="w-full py-2 rounded-lg text-sm font-semibold text-white transition-colors"
                                style="background-color: #F86825;"
                                onmouseover="this.style.backgroundColor='#e55a1b'"
                                onmouseout="this.style.backgroundColor='#F86825'">
                            ${i18n.newsletter.cta}
                        </button>
                        <div class="cta-subscribe-msg hidden mt-2 text-sm font-semibold text-center"></div>
                    </form>
                </div>
                <!-- Meeting -->
                <a href="${calendlyUrl}" target="_blank" rel="noopener"
                   class="cta-card themeable-card rounded-xl p-6 block hover:scale-[1.02] transition-transform no-underline">
                    <div class="text-3xl mb-3">📅</div>
                    <h3 class="text-lg font-bold themeable-heading mb-2">${i18n.meeting.title}</h3>
                    <p class="text-sm themeable-muted leading-relaxed">${i18n.meeting.desc}</p>
                    <span class="inline-block mt-3 text-sm font-semibold text-orange-500">${i18n.meeting.cta} →</span>
                </a>
                <!-- DataClinic -->
                <a href="https://dataclinic.ai/${lang === 'en' ? 'en' : 'ko'}/auth/firebase/login" target="_blank" rel="noopener"
                   class="cta-card themeable-card rounded-xl p-6 block hover:scale-[1.02] transition-transform no-underline">
                    <div class="text-3xl mb-3">🔬</div>
                    <h3 class="text-lg font-bold themeable-heading mb-2">${i18n.dataclinic.title}</h3>
                    <p class="text-sm themeable-muted leading-relaxed">${i18n.dataclinic.desc}</p>
                    <span class="inline-block mt-3 text-sm font-semibold text-orange-500">${i18n.dataclinic.cta} →</span>
                </a>
            </div>
            <p class="text-sm themeable-muted text-center mt-4">
                ${i18n.homeNote}
                <a href="https://pebblous.ai/" target="_blank" rel="noopener" class="text-orange-500 hover:underline font-semibold">${i18n.homeLinkText}</a>
            </p>
        `;

        // Insert before comments-section if exists, otherwise append to main
        const comments = document.getElementById('comments-section');
        if (comments) {
            comments.parentNode.insertBefore(section, comments);
        } else {
            main.appendChild(section);
        }

        // Privacy toggle
        const privacyToggle = section.querySelector('.cta-privacy-toggle');
        const privacyDetail = section.querySelector('.cta-privacy-detail');
        if (privacyToggle && privacyDetail) {
            privacyToggle.addEventListener('click', () => {
                privacyDetail.classList.toggle('hidden');
            });
        }

        // Subscribe form handler
        const form = section.querySelector('.cta-subscribe-form');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const emailInput = form.querySelector('input[name="email"]');
                const privacyCheck = form.querySelector('input[name="cta_privacy"]');
                const msgEl = form.querySelector('.cta-subscribe-msg');
                const submitBtn = form.querySelector('button[type="submit"]');

                if (!privacyCheck.checked) {
                    msgEl.textContent = lang === 'en' ? 'Please agree to the privacy policy.' : '개인정보 수집에 동의해주세요.';
                    msgEl.className = 'cta-subscribe-msg mt-2 text-sm font-semibold text-center text-red-500';
                    msgEl.classList.remove('hidden');
                    return;
                }

                submitBtn.disabled = true;
                submitBtn.textContent = '...';

                try {
                    const res = await fetch(form.dataset.action, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ subscribers: [{ email: emailInput.value }] })
                    });

                    if (res.ok) {
                        msgEl.textContent = lang === 'en' ? 'Subscribed! Check your email.' : '구독 완료! 이메일을 확인해주세요.';
                        msgEl.className = 'cta-subscribe-msg mt-2 text-sm font-semibold text-center text-orange-500';
                        emailInput.value = '';
                        privacyCheck.checked = false;
                    } else {
                        throw new Error('API error');
                    }
                } catch {
                    msgEl.textContent = lang === 'en' ? 'Something went wrong. Try again.' : '오류가 발생했습니다. 다시 시도해주세요.';
                    msgEl.className = 'cta-subscribe-msg mt-2 text-sm font-semibold text-center text-red-500';
                }

                msgEl.classList.remove('hidden');
                submitBtn.disabled = false;
                submitBtn.textContent = lang === 'en' ? 'Subscribe Free' : '무료 구독';
            });
        }
    },

    /**
     * Bilingual strings
     */
    getStrings(lang) {
        if (lang === 'en') {
            return {
                heading: 'Take the Next Step',
                newsletter: {
                    title: 'Newsletter',
                    desc: 'Get weekly insights on AI-Ready Data, Physical AI, and data quality standards.',
                    cta: 'Subscribe Free'
                },
                meeting: {
                    title: 'Schedule a Meeting',
                    desc: 'Talk with our team about your data challenges. 30-min free consultation.',
                    cta: 'Book a Time'
                },
                dataclinic: {
                    title: 'DataClinic™',
                    desc: 'AI-powered data quality diagnostics. Try our platform with a free account.',
                    cta: 'Get Started'
                },
                homeNote: 'Learn more about how Pebblous builds AI-ready data at',
                homeLinkText: 'pebblous.ai'
            };
        }
        return {
            heading: '다음 단계로',
            newsletter: {
                title: '뉴스레터 구독',
                desc: 'AI-Ready 데이터, Physical AI, 데이터 품질 표준에 대한 주간 인사이트를 받아보세요.',
                cta: '무료 구독'
            },
            meeting: {
                title: '미팅 예약',
                desc: '데이터 과제에 대해 페블러스 팀과 상담하세요. 30분 무료 상담.',
                cta: '시간 예약'
            },
            dataclinic: {
                title: 'DataClinic™',
                desc: 'AI 기반 데이터 품질 진단 플랫폼. 무료 계정으로 시작하세요.',
                cta: '시작하기'
            },
            homeNote: '페블러스가 AI-Ready 데이터를 만드는 방법이 궁금하다면',
            homeLinkText: 'pebblous.ai'
        };
    }
};

// ========================================
// Comments System (giscus)
// ========================================
const PebblousComments = {
    /**
     * Initialize giscus comments with auto-injection
     * Purpose: Commercial - User engagement, question collection, contact point gathering
     * @param {string} customMessage - Optional custom message for this article (e.g., "데이터 품질에 대한 질문이나 의견이 있으신가요?")
     */
    init(customMessage = null) {
        let commentsContainer = document.getElementById('comments-section');

        // Auto-create comments section if it doesn't exist
        if (!commentsContainer) {
            commentsContainer = this.createCommentsSection(customMessage);
            if (!commentsContainer) {
                console.warn('Failed to create comments section');
                return;
            }
        }

        // Find the actual container for giscus (inside the card)
        const giscusContainer = commentsContainer.querySelector('.themeable-card');
        if (!giscusContainer) {
            console.warn('Comments card container not found');
            return;
        }

        // Create giscus script
        const script = document.createElement('script');
        script.src = 'https://giscus.app/client.js';
        script.setAttribute('data-repo', 'pebblous/pebblous.github.io');
        script.setAttribute('data-repo-id', 'R_kgDOP3KO9Q');
        script.setAttribute('data-category', 'Blog Comments');
        script.setAttribute('data-category-id', 'DIC_kwDOP3KO9c4Cxo0P');
        script.setAttribute('data-mapping', 'pathname');
        script.setAttribute('data-strict', '0');
        script.setAttribute('data-reactions-enabled', '1');
        script.setAttribute('data-emit-metadata', '1'); // Enable metadata for contact collection
        script.setAttribute('data-input-position', 'top');
        // Set giscus theme based on current page theme
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const giscusTheme = currentTheme === 'light' ? 'light' : 'dark';
        script.setAttribute('data-theme', giscusTheme);
        script.setAttribute('data-lang', 'ko');
        script.setAttribute('data-loading', 'lazy');
        script.crossOrigin = 'anonymous';
        script.async = true;

        giscusContainer.appendChild(script);

        // Listen for giscus events (for commercial tracking)
        window.addEventListener('message', (event) => {
            if (event.origin !== 'https://giscus.app') return;

            const giscusData = event.data?.giscus;
            if (!giscusData) return;

            // Track user engagement
            if (giscusData.discussion) {
                console.log('📊 Comment engagement:', {
                    discussion: giscusData.discussion,
                    reactions: giscusData.discussion.reactions
                });

                // Future: Send to analytics for contact point collection
                // Analytics tracking can be added here
            }
        });
    },

    /**
     * Create comments section HTML dynamically
     * @param {string} customMessage - Optional custom message
     * @returns {HTMLElement} The created comments section
     */
    createCommentsSection(customMessage) {
        // Find main element to append to
        const mainElement = document.querySelector('main');
        if (!mainElement) {
            console.warn('Main element not found');
            return null;
        }

        // Create section element
        const section = document.createElement('section');
        section.id = 'comments-section';
        section.className = 'mb-16 fade-in-card is-visible';

        // Build intro message
        const introMessage = customMessage
            ? `<p class="mt-2">${customMessage} GitHub 계정으로 로그인하여 댓글을 남겨주세요. 여러분의 소중한 의견은 더 나은 콘텐츠를 만드는 데 큰 도움이 됩니다.</p>`
            : `<p class="mt-2">GitHub 계정으로 로그인하여 댓글을 남겨주세요. 여러분의 소중한 의견은 더 나은 콘텐츠를 만드는 데 큰 도움이 됩니다.</p>`;

        // Build section HTML
        section.innerHTML = `
            <h2 class="text-2xl font-bold themeable-heading mb-6">💬 의견 나누기</h2>
            <div class="themeable-card rounded-xl p-8">
                <div class="comments-info">
                    <strong>독자 여러분의 의견을 듣고 싶습니다!</strong>
                    ${introMessage}
                    <p class="mt-2 text-xs opacity-75">
                        💼 <strong>비즈니스 문의:</strong> 페블러스 DataClinic에 대한 상담이 필요하시다면
                        <a href="https://pebblous.ai/en/request" class="text-orange-500 hover:underline" target="_blank">여기</a>를
                        클릭하거나, GitHub 프로필에 LinkedIn을 연결하여 댓글로 문의해 주세요.
                    </p>
                </div>
                <!-- giscus comments will be loaded here -->
            </div>
        `;

        // Append to main element
        mainElement.appendChild(section);

        return section;
    }
};

// ========================================
// Related Posts (Tag-based Recommendations)
// ========================================
const PebblousRelatedPosts = {
    /**
     * Calculate similarity score between two articles based on common tags
     * @param {array} tags1 - Tags of first article
     * @param {array} tags2 - Tags of second article
     * @returns {number} Similarity score (number of common tags)
     */
    calculateSimilarity(tags1, tags2) {
        if (!tags1 || !tags2) return 0;
        const commonTags = tags1.filter(tag => tags2.includes(tag));
        return commonTags.length;
    },

    /**
     * Find related articles based on tag similarity
     * @param {string} currentPath - Current article path
     * @param {array} currentTags - Current article tags
     * @param {number} limit - Maximum number of related posts to return (default: 3)
     * @returns {Promise<array>} Array of related articles
     */
    async findRelatedArticles(currentPath, currentTags, limit = 3) {
        try {
            // Fetch articles.json
            const response = await fetch('/articles.json');
            const data = await response.json();

            // Detect current page language
            const pageLang = document.documentElement.lang || 'ko';

            // Derive base path (without /ko/ or /en/) to exclude self in any language
            const basePath = currentPath.replace(/\/(ko|en|ja)\/(index\.html)?$/, '').replace(/\/index\.html$/, '');

            // ⭐ 빌드타임 related 필드 우선 (tools/compute-related.py 가 굽는다).
            // 태그 유사도 상위 N + reverse-guarantee(orphan 구제)를 CI 에서 1회 계산해 각 글에
            // related:[path,...] 로 저장 → 여기선 O(1) 로 읽기만. 런타임 O(N^2) 회피 + orphan 최소화.
            // related 필드가 없는(옛) 항목은 아래 태그 계산으로 자동 fallback (하위호환).
            const byPath = {};
            data.articles.forEach(a => { if (a.path) byPath[a.path] = a; });
            const self = Object.values(byPath).find(a => {
                const b = (a.path || '').replace(/\/(ko|en|ja)\/(index\.html)?$/, '').replace(/\/index\.html$/, '');
                const aLang = a.language || (a.path && a.path.includes('/en/') ? 'en' : (a.path && a.path.includes('/ja/') ? 'ja' : 'ko'));
                return b === basePath && aLang === pageLang;
            });
            if (self && Array.isArray(self.related) && self.related.length > 0) {
                const resolved = self.related
                    .map(p => byPath[p])
                    .filter(a => a && a.published)
                    .slice(0, limit);
                if (resolved.length > 0) return resolved;
                // related 가 있으나 전부 미해결(경로 변경 등)이면 태그 계산으로 fallback
            }

            // Filter: published, not self (any language), same language, has tags
            const candidates = data.articles.filter(article => {
                if (!article.published || !article.tags || article.tags.length === 0) return false;
                // Exclude self (compare base paths to catch ko/en/ja variants)
                const articleBase = (article.path || '').replace(/\/(ko|en|ja)\/(index\.html)?$/, '').replace(/\/index\.html$/, '');
                if (articleBase === basePath) return false;
                // Match language: article.language field or detect from path
                const articleLang = article.language || (article.path && article.path.includes('/en/') ? 'en' : (article.path && article.path.includes('/ja/') ? 'ja' : 'ko'));
                if (articleLang !== pageLang) return false;
                return true;
            });

            // Calculate similarity scores
            const scored = candidates.map(article => ({
                ...article,
                score: this.calculateSimilarity(currentTags, article.tags)
            }));

            // Sort by score (descending), then by date (newest first)
            scored.sort((a, b) => {
                if (b.score !== a.score) {
                    return b.score - a.score;
                }
                return new Date(b.date) - new Date(a.date);
            });

            // Return top N articles with score > 0
            return scored.filter(article => article.score > 0).slice(0, limit);
        } catch (error) {
            console.error('Error fetching related articles:', error);
            return [];
        }
    },

    /**
     * Render related posts component
     * @param {array} relatedArticles - Array of related articles
     * @returns {HTMLElement} Related posts section element
     */
    renderRelatedPosts(relatedArticles) {
        if (relatedArticles.length === 0) return null;

        const section = document.createElement('section');
        section.className = 'mb-16 fade-in-card is-visible';

        // Use PebblousCardRenderer if available (same style as main/hub pages)
        const useCardRenderer = typeof PebblousCardRenderer !== 'undefined' && PebblousCardRenderer.renderCard;

        let cardsHTML = '';
        relatedArticles.forEach((article, index) => {
            if (useCardRenderer) {
                cardsHTML += PebblousCardRenderer.renderCard(article, index, { initialLimit: 3 });
            } else {
                // Fallback: simple card
                var href = article.path ? (article.path.startsWith('/') ? article.path : '/' + article.path) : '#';
                cardsHTML += '<a href="' + href + '" class="card rounded-lg overflow-hidden group flex flex-col fade-in">'
                    + '<div class="p-6 flex-grow">'
                    + '<span class="text-xs text-slate-500">' + article.date + '</span>'
                    + '<h3 class="text-xl font-bold text-white mt-2">' + (article.cardTitle || article.title) + '</h3>'
                    + '<p class="mt-2 text-sm text-slate-400">' + (article.description || '') + '</p>'
                    + '</div></a>';
            }
        });

        // Related posts grid: 3 columns within 800px content area
        const gridClass = 'grid grid-cols-1 sm:grid-cols-3 gap-4';

        const isKo = document.documentElement.lang !== 'en';
        const heading = isKo ? '관련 글' : 'Related Posts';

        section.innerHTML = '<h2 class="text-2xl font-bold themeable-heading mb-6">' + heading + '</h2>'
            + '<div class="' + gridClass + '">' + cardsHTML + '</div>';

        // Compact card styling for related posts
        section.querySelectorAll('.card h3').forEach(function(h3) {
            h3.classList.remove('text-2xl');
            h3.classList.add('text-lg');
        });
        section.querySelectorAll('.card p.text-sm').forEach(function(p) {
            p.classList.remove('text-sm');
            p.classList.add('text-xs', 'line-clamp-2');
        });
        // Compact tags: smaller font + tighter padding + reduce gap above title
        section.querySelectorAll('.card .tags-container').forEach(function(tc) {
            tc.classList.remove('mb-3');
            tc.classList.add('mb-1');
        });
        section.querySelectorAll('.card .tag').forEach(function(tag) {
            tag.style.fontSize = '0.625rem';
            tag.style.padding = '2px 8px';
        });

        // Initialize card interactions (particles, hover effects) if renderer available
        if (useCardRenderer) {
            requestAnimationFrame(function() {
                var cards = section.querySelectorAll('.card');
                PebblousCardRenderer.initCardInteractions(cards);
            });
        }

        return section;
    },

    /**
     * Initialize related posts component
     * @param {object} config - Page configuration with path and tags
     */
    async init(config) {
        // Only show on article pages
        if (!config.articlePath || !config.tags || config.tags.length === 0) {
            return;
        }

        // Find related articles
        const relatedArticles = await this.findRelatedArticles(config.articlePath, config.tags, 3);

        if (relatedArticles.length === 0) {
            console.log('📊 No related articles found');
            return;
        }

        // Dynamically load card CSS + JS if not already loaded
        if (typeof PebblousCardRenderer === 'undefined') {
            // Load card CSS
            if (!document.querySelector('link[href*="card-styles"]')) {
                const css = document.createElement('link');
                css.rel = 'stylesheet';
                css.href = '/css/card-styles.css';
                document.head.appendChild(css);
            }
            // Load card JS
            await new Promise((resolve) => {
                const s1 = document.createElement('script');
                s1.src = '/scripts/card-particles.js';
                s1.onload = () => {
                    const s2 = document.createElement('script');
                    s2.src = '/scripts/card-renderer.js';
                    s2.onload = resolve;
                    document.head.appendChild(s2);
                };
                document.head.appendChild(s1);
            });
        }

        // Render and inject into page
        const relatedSection = this.renderRelatedPosts(relatedArticles);
        if (relatedSection) {
            const mainElement = document.querySelector('main');
            const commentsSection = document.getElementById('comments-section');

            if (mainElement) {
                // Insert before comments section if it exists, otherwise append to main
                if (commentsSection) {
                    mainElement.insertBefore(relatedSection, commentsSection);
                } else {
                    mainElement.appendChild(relatedSection);
                }

                console.log(`🔗 Related Posts injected: ${relatedArticles.length} articles`);
            }
        }
    }
};

// ========================================
// Breadcrumbs Component
// ========================================
const PebblousBreadcrumbs = {
    /**
     * Get category display name
     * @param {string} category - Category ID (art, tech, story)
     * @returns {string} Display name
     */
    getCategoryName(category) {
        const categoryNames = {
            'art': 'Data Art',
            'tech': 'Tech Insights',
            'business': 'Business',
            'story': 'Data Stories'
        };
        return categoryNames[category] || category;
    },

    /**
     * Render breadcrumb navigation as hero-badge style pill
     * @param {string} category - Article category
     * @param {string} title - Article title
     * @returns {HTMLElement} Breadcrumb navigation element
     */
    renderBreadcrumbs(category, title) {
        const nav = document.createElement('nav');
        nav.className = 'mb-4';
        nav.setAttribute('aria-label', 'Breadcrumb');

        const categoryName = this.getCategoryName(category);

        nav.innerHTML = `
            <div class="hero-breadcrumb-pill inline-flex items-center gap-1.5 font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full" style="color: var(--accent-color, #F86825); background: rgba(248, 104, 37, 0.10);">
                <a href="/" class="hover:opacity-70 transition-opacity" style="color: inherit; text-decoration: none;">Home</a>
                <span style="opacity: 0.5;">/</span>
                <a href="/#${category}" class="hover:opacity-70 transition-opacity" style="color: inherit; text-decoration: none;">${categoryName}</a>
            </div>
        `;

        return nav;
    },

    /**
     * Initialize breadcrumbs component
     * @param {object} config - Page configuration
     */
    init(config) {
        // Only show on article pages
        if (!config.category || !config.mainTitle) {
            return;
        }

        // Find the title element to insert breadcrumbs before it
        const titleElement = document.getElementById('page-h1-title');
        if (!titleElement) {
            console.warn('Title element not found for breadcrumbs');
            return;
        }

        // Render and inject breadcrumbs
        const breadcrumbs = this.renderBreadcrumbs(config.category, config.mainTitle);
        titleElement.parentNode.insertBefore(breadcrumbs, titleElement);

        // Inject Breadcrumb Schema
        PebblousSchema.injectBreadcrumbSchema(this.getCategoryName(config.category), config.mainTitle);

        console.log('🍞 Breadcrumbs injected');
    }
};

// ========================================
// Schema.org Structured Data (SEO)
// ========================================
const PebblousSchema = {
    /**
     * Convert "YYYY-MM-DD" → ISO 8601 with KST timezone ("YYYY-MM-DDT12:00:00+09:00").
     * 이미 timezone 정보가 있는 ISO 문자열이면 그대로 반환. 빈 값/잘못된 형식은 현재 시간.
     * Google Rich Results의 "Datetime missing timezone" 경고 방지용.
     */
    _toIsoDate(value) {
        if (!value) {
            return new Date().toISOString();
        }
        // Already has time component with Z or ±HH:MM offset
        if (typeof value === 'string' && /T.+(Z|[+-]\d{2}:?\d{2})$/.test(value)) {
            return value;
        }
        // YYYY-MM-DD → set to noon KST so date doesn't shift in UTC display
        const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
        if (dateOnly) {
            return value + 'T12:00:00+09:00';
        }
        // Anything else: parse and produce ISO with Z
        const d = new Date(value);
        return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
    },

    /**
     * Inject Article Schema for SEO and AI agent citation
     * @param {object} config - Page configuration
     */
    injectArticleSchema(config) {
        // Only inject on article pages (not main index)
        if (!config.mainTitle || !config.subtitle) return;

        // Check if schema already exists
        const existingSchema = document.querySelector('script[type="application/ld+json"][data-schema="article"]');
        if (existingSchema) return;

        // Build schema object
        const schema = {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            "headline": config.mainTitle,
            "description": config.subtitle,
            "author": {
                "@type": "Person",
                "name": config.publisher || "이주행",
                "url": "https://blog.pebblous.ai/",
                "jobTitle": "CEO & Co-founder",
                "worksFor": {
                    "@type": "Organization",
                    "name": "Pebblous Inc.",
                    "url": "https://www.pebblous.ai"
                }
            },
            "publisher": {
                "@type": "Organization",
                "name": "Pebblous Inc.",
                "url": "https://www.pebblous.ai",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://blog.pebblous.ai/image/Pebblous_BM_Orange_RGB.png",
                    "width": 600,
                    "height": 60
                }
            },
            // ISO 8601 with timezone (Google Rich Results: "missing timezone" 경고 방지).
            // config.publishDate가 "YYYY-MM-DD" 형식이면 KST(+09:00) 정오로 변환.
            "datePublished": this._toIsoDate(config.publishDate),
            "dateModified": this._toIsoDate(config.dateModified || config.publishDate),
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": window.location.href
            }
        };

        // Add image if available in config
        if (config.image) {
            schema.image = config.image;
        }

        // Add keywords if available in config
        if (config.keywords && Array.isArray(config.keywords)) {
            schema.keywords = config.keywords.join(', ');
        }

        // Create script element
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-schema', 'article');
        script.textContent = JSON.stringify(schema, null, 2);

        // Inject into head
        document.head.appendChild(script);

        console.log('📊 Article Schema injected for SEO');
    },

    /**
     * Inject Breadcrumb Schema
     * @param {string} category - Category name
     * @param {string} title - Article title
     */
    injectBreadcrumbSchema(category, title) {
        const existingSchema = document.querySelector('script[type="application/ld+json"][data-schema="breadcrumb"]');
        if (existingSchema) return;

        const schema = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://blog.pebblous.ai/"
                },
                {
                    "@type": "ListItem",
                    "position": 2,
                    "name": category,
                    "item": `https://blog.pebblous.ai/#${category.toLowerCase()}`
                },
                {
                    "@type": "ListItem",
                    "position": 3,
                    "name": title
                }
            ]
        };

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-schema', 'breadcrumb');
        script.textContent = JSON.stringify(schema, null, 2);
        document.head.appendChild(script);
    },

    /**
     * Inject Author (Person) Schema
     * @param {string} authorName - Author name (default: "이주행")
     */
    injectAuthorSchema(authorName = "이주행") {
        const existingSchema = document.querySelector('script[type="application/ld+json"][data-schema="person"]');
        if (existingSchema) return;

        const schema = {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": authorName,
            "url": "https://blog.pebblous.ai/",
            "jobTitle": "CEO & Co-founder",
            "worksFor": {
                "@type": "Organization",
                "name": "Pebblous Inc.",
                "url": "https://www.pebblous.ai",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://blog.pebblous.ai/image/Pebblous_BM_Orange_RGB.png",
                    "width": 600,
                    "height": 60
                }
            },
            "sameAs": [
                "https://www.linkedin.com/company/pebblous",
                "https://github.com/pebblous"
            ]
        };

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-schema', 'person');
        script.textContent = JSON.stringify(schema, null, 2);
        document.head.appendChild(script);

        console.log('👤 Author Schema injected');
    },

    /**
     * Inject FAQ Schema for Google Rich Results
     * @param {array} faqs - Array of FAQ objects with question and answer properties
     */
    injectFAQSchema(faqs) {
        if (!faqs || !Array.isArray(faqs) || faqs.length === 0) return;

        // Check for dynamically injected FAQ schema
        const existingDynamicSchema = document.querySelector('script[type="application/ld+json"][data-schema="faq"]');
        if (existingDynamicSchema) return;

        // Check for static FAQPage in any JSON-LD script (prevents Google duplicate error)
        const allJsonLd = document.querySelectorAll('script[type="application/ld+json"]');
        for (const script of allJsonLd) {
            try {
                const data = JSON.parse(script.textContent);
                if (data['@type'] === 'FAQPage') {
                    console.warn('⚠️ Static FAQPage already exists! Skipping dynamic injection to prevent Google duplicate error.');
                    return;
                }
            } catch (e) { /* ignore parse errors */ }
        }


        // Build FAQ entities
        const mainEntity = faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }));

        const schema = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": mainEntity
        };

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-schema', 'faq');
        script.textContent = JSON.stringify(schema, null, 2);
        document.head.appendChild(script);

        console.log(`❓ FAQ Schema injected: ${faqs.length} questions`);
    }
};

// ========================================
// Chart Utilities (Chart.js Wrapper)
// ========================================
const PebblousChart = {
    // Default color palette (Pebblous design-system tokens)
    // 정책(2026-06-22): 오렌지 강조 + 중립 램프가 기본. 부득이 색이 필요할 때만 공식 파랑/초록.
    // ⛔ 틸(#14B8A6)·보라·빨강(범용 부정용)은 페블러스 토큰 아님 — 사용 금지.
    colors: {
        orange:      '#F86825', // orange-50 (brand primary, 강조)
        ink:         '#171719', // 보조 시리즈 1
        neutral:     '#808080', // neutral-50
        orangeTint:  '#FFB092', // orange-70 (오렌지 음영)
        neutralDark: '#585858', // neutral-30
        neutralLight:'#BDBDBD', // neutral-60
        blue:        '#0066FF', // blue-40 — 부득이: 정보
        green:       '#51C57A'  // pgreen-50 — 부득이: 성공/긍정
    },

    // Default palette array for datasets (오렌지+중립 우선, 파랑/초록은 부득이할 때 자동 확장)
    palette: ['#F86825', '#171719', '#808080', '#FFB092', '#585858', '#BDBDBD', '#0066FF', '#51C57A'],

    // Common Chart.js options
    baseOptions: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    usePointStyle: true,
                    boxWidth: 8,
                    font: { family: "'Pretendard', sans-serif" }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                padding: 12,
                cornerRadius: 8,
                titleFont: { family: "'Pretendard', sans-serif" },
                bodyFont: { family: "'Pretendard', sans-serif" }
            }
        }
    },

    /**
     * Split long labels for multi-line display
     * @param {string} str - Label string
     * @param {number} maxLen - Maximum characters per line
     * @returns {string|array} - Original string or array of lines
     */
    splitLabel(str, maxLen = 16) {
        if (!str || str.length <= maxLen) return str;
        const words = str.split(' ');
        const lines = [];
        let currentLine = words[0];

        for (let i = 1; i < words.length; i++) {
            if ((currentLine + ' ' + words[i]).length < maxLen) {
                currentLine += ' ' + words[i];
            } else {
                lines.push(currentLine);
                currentLine = words[i];
            }
        }
        lines.push(currentLine);
        return lines;
    },

    /**
     * Create a Bar Chart
     * @param {string} canvasId - Canvas element ID
     * @param {object} config - Chart configuration
     * @returns {Chart} Chart.js instance
     */
    bar(canvasId, config) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) {
            console.warn(`PebblousChart: Canvas #${canvasId} not found`);
            return null;
        }

        const {
            labels,
            datasets,
            data,           // Simple mode: single dataset
            colors,         // Simple mode: colors for single dataset
            horizontal = false,
            stacked = false,
            showLegend = true,
            yMax = null,
            yFormat = null, // 'percent' or custom callback
            wrapLabels = false,
            wrapLength = 16
        } = config;

        // Process labels
        const processedLabels = wrapLabels
            ? labels.map(l => this.splitLabel(l, wrapLength))
            : labels;

        // Build datasets
        let chartDatasets;
        if (datasets) {
            // Multi-dataset mode
            chartDatasets = datasets.map((ds, i) => ({
                label: ds.label,
                data: ds.data,
                backgroundColor: ds.color || this.palette[i % this.palette.length],
                borderColor: ds.borderColor || ds.color || this.palette[i % this.palette.length],
                borderWidth: ds.borderWidth || 1,
                borderRadius: ds.borderRadius || 4,
                barPercentage: ds.barPercentage || 0.7
            }));
        } else {
            // Simple single dataset mode
            const bgColors = colors === 'auto'
                ? data.map((v, i) => this._autoColor(v, data))
                : (Array.isArray(colors) ? colors : this.palette.slice(0, data.length));

            chartDatasets = [{
                data: data,
                backgroundColor: bgColors,
                borderRadius: 4,
                barPercentage: 0.7
            }];
        }

        // Build scales
        const scales = {
            x: {
                stacked: stacked,
                grid: { display: horizontal },
                ticks: { font: { family: "'Pretendard', sans-serif" } }
            },
            y: {
                stacked: stacked,
                beginAtZero: true,
                grid: { color: 'rgba(0, 0, 0, 0.05)' },
                ticks: { font: { family: "'Pretendard', sans-serif" } }
            }
        };

        if (yMax !== null) scales.y.max = yMax;
        if (yFormat === 'percent') {
            scales.y.ticks.callback = (value) => value + '%';
        } else if (typeof yFormat === 'function') {
            scales.y.ticks.callback = yFormat;
        }

        if (horizontal) {
            scales.x.grid = { display: false };
            scales.y.grid = { display: false };
        }

        return new Chart(ctx, {
            type: 'bar',
            data: {
                labels: processedLabels,
                datasets: chartDatasets
            },
            options: {
                ...this.baseOptions,
                indexAxis: horizontal ? 'y' : 'x',
                scales: scales,
                plugins: {
                    ...this.baseOptions.plugins,
                    legend: { display: showLegend && (datasets?.length > 1 || false) }
                }
            }
        });
    },

    /**
     * Create a Stacked Bar Chart
     * @param {string} canvasId - Canvas element ID
     * @param {object} config - Chart configuration
     * @returns {Chart} Chart.js instance
     */
    stackedBar(canvasId, config) {
        return this.bar(canvasId, { ...config, stacked: true, showLegend: true });
    },

    /**
     * Create a Doughnut/Pie Chart
     * @param {string} canvasId - Canvas element ID
     * @param {object} config - Chart configuration
     * @returns {Chart} Chart.js instance
     */
    doughnut(canvasId, config) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) {
            console.warn(`PebblousChart: Canvas #${canvasId} not found`);
            return null;
        }

        const {
            labels,
            data,
            colors = this.palette,
            cutout = '65%',
            legendPosition = 'bottom',
            wrapLabels = false,
            wrapLength = 16
        } = config;

        const processedLabels = wrapLabels
            ? labels.map(l => this.splitLabel(l, wrapLength))
            : labels;

        return new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: processedLabels,
                datasets: [{
                    data: data,
                    backgroundColor: colors.slice(0, data.length),
                    borderWidth: 0,
                    hoverOffset: 15
                }]
            },
            options: {
                ...this.baseOptions,
                cutout: cutout,
                plugins: {
                    ...this.baseOptions.plugins,
                    legend: {
                        position: legendPosition,
                        labels: { usePointStyle: true }
                    }
                }
            }
        });
    },

    /**
     * Create a Pie Chart (alias for doughnut with cutout: 0)
     */
    pie(canvasId, config) {
        return this.doughnut(canvasId, { ...config, cutout: '0%' });
    },

    /**
     * Create a Bubble Chart
     * @param {string} canvasId - Canvas element ID
     * @param {object} config - Chart configuration
     * @returns {Chart} Chart.js instance
     */
    bubble(canvasId, config) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) {
            console.warn(`PebblousChart: Canvas #${canvasId} not found`);
            return null;
        }

        const {
            data,           // Array of { x, y, r, label, color? }
            xTitle = '',
            yTitle = '',
            xMin = 0,
            xMax = 10,
            yMin = 0,
            yMax = 10,
            colorFn = null  // Function to determine color based on data point
        } = config;

        const defaultColorFn = (point) => {
            const idx = Math.floor(point.x / 2) % this.palette.length;
            return this.palette[idx] + 'B3'; // Add transparency
        };

        return new Chart(ctx, {
            type: 'bubble',
            data: {
                datasets: [{
                    label: 'Data',
                    data: data,
                    backgroundColor: (ctx) => {
                        const fn = colorFn || defaultColorFn;
                        return fn(ctx.raw || {});
                    },
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                ...this.baseOptions,
                scales: {
                    x: {
                        min: xMin, max: xMax,
                        title: { display: !!xTitle, text: xTitle },
                        grid: { display: false }
                    },
                    y: {
                        min: yMin, max: yMax,
                        title: { display: !!yTitle, text: yTitle },
                        grid: { color: '#F3F4F6' }
                    }
                },
                plugins: {
                    ...this.baseOptions.plugins,
                    legend: { display: false },
                    tooltip: {
                        ...this.baseOptions.plugins.tooltip,
                        callbacks: {
                            title: (items) => items[0]?.raw?.label || '',
                            label: (ctx) => `(${ctx.raw.x}, ${ctx.raw.y}) Size: ${ctx.raw.r}`
                        }
                    }
                }
            }
        });
    },

    /**
     * Create a Line Chart
     * @param {string} canvasId - Canvas element ID
     * @param {object} config - Chart configuration
     * @returns {Chart} Chart.js instance
     */
    line(canvasId, config) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) {
            console.warn(`PebblousChart: Canvas #${canvasId} not found`);
            return null;
        }

        const {
            labels,
            datasets,
            data,           // Simple mode: single dataset
            color = this.colors.orange,
            fill = false,
            tension = 0.3,
            showPoints = true,
            showLegend = false
        } = config;

        let chartDatasets;
        if (datasets) {
            chartDatasets = datasets.map((ds, i) => ({
                label: ds.label,
                data: ds.data,
                borderColor: ds.color || this.palette[i % this.palette.length],
                backgroundColor: ds.fill ? (ds.color || this.palette[i % this.palette.length]) + '33' : 'transparent',
                fill: ds.fill || false,
                tension: ds.tension || tension,
                pointRadius: ds.showPoints !== false ? 4 : 0,
                pointHoverRadius: 6
            }));
        } else {
            chartDatasets = [{
                data: data,
                borderColor: color,
                backgroundColor: fill ? color + '33' : 'transparent',
                fill: fill,
                tension: tension,
                pointRadius: showPoints ? 4 : 0,
                pointHoverRadius: 6
            }];
        }

        return new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: chartDatasets
            },
            options: {
                ...this.baseOptions,
                plugins: {
                    ...this.baseOptions.plugins,
                    legend: { display: showLegend || datasets?.length > 1 }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: "'Pretendard', sans-serif" } }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' },
                        ticks: { font: { family: "'Pretendard', sans-serif" } }
                    }
                }
            }
        });
    },

    /**
     * Create a Radar Chart
     * @param {string} canvasId - Canvas element ID
     * @param {object} config - Chart configuration
     * @returns {Chart} Chart.js instance
     */
    radar(canvasId, config) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) {
            console.warn(`PebblousChart: Canvas #${canvasId} not found`);
            return null;
        }

        const {
            labels,
            datasets,
            max = 5,
            min = 0,
            stepSize = 1,
            legendPosition = 'bottom',
            wrapLabels = false,
            wrapLength = 16
        } = config;

        const processedLabels = wrapLabels
            ? labels.map(l => this.splitLabel(l, wrapLength))
            : labels;

        const chartDatasets = datasets.map((ds, i) => ({
            label: ds.label,
            data: ds.data,
            backgroundColor: (ds.color || this.palette[i % this.palette.length]) + '26',
            borderColor: ds.color || this.palette[i % this.palette.length],
            borderWidth: ds.borderWidth || 3,
            pointBackgroundColor: ds.color || this.palette[i % this.palette.length],
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: ds.pointRadius || 5
        }));

        return new Chart(ctx, {
            type: 'radar',
            data: {
                labels: processedLabels,
                datasets: chartDatasets
            },
            options: {
                ...this.baseOptions,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(128, 128, 128, 0.2)' },
                        grid: { color: 'rgba(128, 128, 128, 0.2)' },
                        pointLabels: {
                            font: { size: 13, weight: 'bold' },
                            color: '#111827'
                        },
                        ticks: {
                            display: true,
                            showLabelBackdrop: false,
                            color: '#4B5563',
                            stepSize: stepSize,
                            max: max,
                            min: min,
                            beginAtZero: true,
                            font: { size: 11, weight: 'bold' }
                        },
                        suggestedMin: min,
                        suggestedMax: max
                    }
                },
                plugins: {
                    ...this.baseOptions.plugins,
                    legend: {
                        position: legendPosition,
                        labels: { font: { size: 14 } }
                    },
                    tooltip: {
                        ...this.baseOptions.plugins.tooltip,
                        callbacks: {
                            title: function(tooltipItems) {
                                const item = tooltipItems[0];
                                let label = item.chart.data.labels[item.dataIndex];
                                return Array.isArray(label) ? label.join(' ') : label;
                            }
                        }
                    }
                }
            }
        });
    },

    /**
     * Auto-color based on value thresholds (for single dataset bars)
     * @private
     */
    _autoColor(value, allValues) {
        const max = Math.max(...allValues);
        const ratio = value / max;

        if (ratio >= 0.8) return this.colors.orange;
        if (ratio >= 0.5) return this.colors.orangeTint;
        if (ratio >= 0.3) return this.colors.blue;
        return this.colors.neutralLight;
    }
};

// ========================================
// Tab Component
// ========================================
const PebblousTabs = {
    /**
     * Initialize tab functionality
     * @param {object} options - Configuration options
     */
    init(options = {}) {
        const {
            containerSelector = '[data-tabs]',
            buttonSelector = '[data-tab-button]',
            contentSelector = '[data-tab-content]',
            activeClass = 'active',
            hiddenClass = 'hidden',
            onChange = null
        } = options;

        const containers = document.querySelectorAll(containerSelector);

        containers.forEach(container => {
            const buttons = container.querySelectorAll(buttonSelector);
            const contents = container.querySelectorAll(contentSelector);

            if (buttons.length === 0) {
                // Fallback: look for common tab patterns
                this._initLegacyTabs(container);
                return;
            }

            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const targetId = button.dataset.tabButton || button.dataset.target;

                    // Deactivate all
                    buttons.forEach(b => b.classList.remove(activeClass));
                    contents.forEach(c => c.classList.add(hiddenClass));

                    // Activate selected
                    button.classList.add(activeClass);
                    const targetContent = container.querySelector(`[data-tab-content="${targetId}"]`)
                        || document.getElementById(targetId);

                    if (targetContent) {
                        targetContent.classList.remove(hiddenClass);
                    }

                    // Callback
                    if (typeof onChange === 'function') {
                        onChange(targetId, button, targetContent);
                    }
                });
            });
        });

        console.log(`🗂️ PebblousTabs: Initialized ${containers.length} tab container(s)`);
    },

    /**
     * Initialize legacy tab patterns (for backward compatibility)
     * @private
     */
    _initLegacyTabs(container) {
        // Pattern 1: .tab-button + .tab-content
        const tabButtons = container.querySelectorAll('.tab-button, .tab-btn');
        const tabContents = container.querySelectorAll('.tab-content, .tab-panel');

        if (tabButtons.length === 0) return;

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetId = button.dataset.target || button.dataset.tab;

                // Deactivate all
                tabButtons.forEach(b => {
                    b.classList.remove('active', 'bg-orange-500', 'text-white');
                    b.classList.add('bg-slate-700', 'text-slate-300');
                });
                tabContents.forEach(c => c.classList.add('hidden'));

                // Activate selected
                button.classList.add('active', 'bg-orange-500', 'text-white');
                button.classList.remove('bg-slate-700', 'text-slate-300');

                const target = document.getElementById(targetId);
                if (target) {
                    target.classList.remove('hidden');
                }
            });
        });
    },

    /**
     * Programmatically switch to a specific tab
     * @param {string} tabId - Tab ID to activate
     * @param {string} containerSelector - Container selector (optional)
     */
    switchTo(tabId, containerSelector = '[data-tabs]') {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        const button = container.querySelector(`[data-tab-button="${tabId}"], [data-target="${tabId}"]`);
        if (button) {
            button.click();
        }
    }
};

// ===== PebblousProvenance — AI 생성 콘텐츠 고지(disclosure) =====
// provenance(증적, articles.json/엔진 기록)에서 사람판독 byline 라벨 + 기계판독 IPTC
// Digital Source Type 을 derive 한다. 2축 직교 모델:
//   생성 방식(IPTC/C2PA) ⊥ 편집 책임(EU AI Act §50(4)).
// 표준 근거·결정: docs/blog-service/ai-disclosure.md (이슈 #39)
const PebblousProvenance = {
    // provenance → { state, label, iptcSourceType, title } | null
    //   state: 'human' | 'reviewed' | 'auto'
    //   - humanReviewed:true                          → 'human'    AI 작성·사람 편집
    //   - humanReviewed:false + publishReview.reviewed → 'reviewed' AI 생성·사람 검수
    //   - humanReviewed:false + 검토 없음              → 'auto'     AI 자동 생성
    // provenance 없거나 humanReviewed 불명 → null (수동·레거시: 고지 없음)
    deriveDisclosure(prov, isEn) {
        if (!prov || typeof prov.humanReviewed !== 'boolean') return null;
        const reviewedBeforePublish = !!(prov.publishReview && prov.publishReview.reviewed === true);
        const state = prov.humanReviewed ? 'human' : (reviewedBeforePublish ? 'reviewed' : 'auto');

        let label, iptcSourceType;
        if (state === 'human') {
            label = isEn ? 'AI-assisted, human-edited' : 'AI 작성·사람 편집';
            iptcSourceType = 'compositeWithTrainedAlgorithmicMedia';
        } else if (state === 'reviewed') {
            label = isEn ? 'AI-generated, editor-reviewed' : 'AI 생성·사람 검수';
            iptcSourceType = 'trainedAlgorithmicMedia';
        } else {
            label = isEn ? 'AI-generated' : 'AI 자동 생성';
            iptcSourceType = 'trainedAlgorithmicMedia';
        }

        // 툴팁: 증적 라벨 + 책임자(또는 trigger) + 기록일
        const reviewer = (state !== 'auto' && prov.publishReview && prov.publishReview.reviewedBy)
            ? String(prov.publishReview.reviewedBy) : '';
        const source = (prov.trigger && prov.trigger.source) ? String(prov.trigger.source) : '';
        const date = prov.recordedAt ? String(prov.recordedAt).slice(0, 10) : '';
        const title = (isEn ? 'Provenance: ' : '증적: ') + label
            + (reviewer ? ' · ' + reviewer : (source ? ' · ' + source : ''))
            + (date ? ' · ' + date : '');

        return { state, label, iptcSourceType, title };
    }
};

// Export to global scope
window.PebblousProvenance = PebblousProvenance;
window.PebblousTheme = PebblousTheme;
window.PebblousComponents = PebblousComponents;
window.PebblousUI = PebblousUI;
window.PebblousPage = PebblousPage;
window.PebblousComments = PebblousComments;
window.PebblousRelatedPosts = PebblousRelatedPosts;
window.PebblousBreadcrumbs = PebblousBreadcrumbs;
window.PebblousSchema = PebblousSchema;
window.PebblousChart = PebblousChart;
window.PebblousTabs = PebblousTabs;

// ── 소프트 회원 게이트 로더 (2026-07-24) ──
// 게이트 로직은 별도 모듈 pbls-gate.js 에 격리 — 여기선 로드만. pbls-gate.js 는 자체적으로
// /gated.json 을 확인해 잠글 글에서만 동작하고, 아니면 아무것도 안 한다. 실패해도 페이지 무사.
try {
    var pblsGateScript = document.createElement('script');
    pblsGateScript.src = '/scripts/pbls-gate.js?v=20260724';
    pblsGateScript.defer = true;
    document.head.appendChild(pblsGateScript);
} catch (e) { /* 게이트 로드 실패는 무시 — 본문 렌더에 영향 없음 */ }
