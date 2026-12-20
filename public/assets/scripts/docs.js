(() => {
    const sidebar = document.querySelector('#docs-sidebar');
    const drawerToggle = document.querySelector('.docs-drawer-toggle');
    const searchInput = document.querySelector('#docs-search');
    const navGroups = document.querySelectorAll('.nav-group[data-group]');
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const emptyNote = document.querySelector('#sidebar-empty');

    // Mobile drawer toggle
    if (sidebar && drawerToggle) {
        const setDrawer = (open) => {
            sidebar.classList.toggle('is-open', open);
            drawerToggle.setAttribute('aria-expanded', String(open));
        };

        drawerToggle.addEventListener('click', () => {
            setDrawer(!sidebar.classList.contains('is-open'));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                if (window.matchMedia('(max-width: 900px)').matches) {
                    setDrawer(false);
                }
            });
        });
    }

    // Sidebar live search filter
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.trim().toLowerCase();
            let totalVisible = 0;

            navGroups.forEach((group) => {
                let groupVisible = 0;
                group.querySelectorAll('.nav-link').forEach((link) => {
                    const match = link.textContent.toLowerCase().includes(query);
                    link.hidden = !match;
                    if (match) {
                        groupVisible++;
                        totalVisible++;
                    }
                });
                group.hidden = groupVisible === 0;
            });

            if (emptyNote) {
                emptyNote.hidden = totalVisible > 0;
            }
        });
    }

    // Scroll spy for active sidebar link
    const sections = document.querySelectorAll('.doc-section[id]');
    if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
        const linkMap = new Map();
        navLinks.forEach((link) => {
            const id = link.getAttribute('href')?.replace('#', '');
            if (id) linkMap.set(id, link);
        });

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

                if (visible.length === 0) return;
                const activeLink = linkMap.get(visible[0].target.id);
                if (!activeLink) return;

                navLinks.forEach((link) => link.classList.remove('is-active'));
                activeLink.classList.add('is-active');
            },
            {
                rootMargin: '-100px 0px -65% 0px',
                threshold: 0
            }
        );

        sections.forEach((section) => observer.observe(section));
    }

    // Code tabs (sync language tabs across sections with data-tab-group="lang")
    document.querySelectorAll('.tabbed-code').forEach((container) => {
        const tabs = container.querySelectorAll('.code-tab');
        const panels = container.querySelectorAll('pre[data-panel]');
        const groupName = container.dataset.tabGroup;

        const activate = (block, lang) => {
            block.querySelectorAll('.code-tab').forEach((tab) => {
                const active = tab.dataset.lang === lang;
                tab.classList.toggle('is-active', active);
                tab.setAttribute('aria-selected', String(active));
            });
            block.querySelectorAll('pre[data-panel]').forEach((panel) => {
                panel.classList.toggle('is-active', panel.dataset.panel === lang);
            });
        };

        tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const lang = tab.dataset.lang;
                if (groupName) {
                    document
                        .querySelectorAll(`.tabbed-code[data-tab-group="${groupName}"]`)
                        .forEach((block) => activate(block, lang));
                } else {
                    activate(container, lang);
                }
            });
        });
    });

    // Copy buttons
    const flashCopied = (btn) => {
        const original = btn.dataset.originalLabel || btn.textContent;
        btn.dataset.originalLabel = original;
        btn.textContent = 'Tersalin ✓';
        btn.classList.add('is-copied');

        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
            btn.textContent = original;
            btn.classList.remove('is-copied');
        }, 1600);
    };

    const copyText = async (text, btn) => {
        try {
            await navigator.clipboard.writeText(text);
            flashCopied(btn);
        } catch {
            const temp = document.createElement('textarea');
            temp.value = text;
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            flashCopied(btn);
        }
    };

    document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (btn.dataset.copyText) {
                copyText(btn.dataset.copyText, btn);
                return;
            }
            if (btn.dataset.copyTarget) {
                const target = document.querySelector(btn.dataset.copyTarget);
                if (target) copyText(target.textContent.trim(), btn);
                return;
            }
            if (btn.hasAttribute('data-copy-code')) {
                const code = btn.closest('.code-card')?.querySelector('pre code');
                if (code) copyText(code.textContent, btn);
                return;
            }
            if (btn.hasAttribute('data-copy-active')) {
                const code = btn.closest('.tabbed-code')?.querySelector('pre.is-active code');
                if (code) copyText(code.textContent, btn);
            }
        });
    });
})();
