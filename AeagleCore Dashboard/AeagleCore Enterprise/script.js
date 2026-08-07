// Core State
        let state = {
            theme: localStorage.getItem('aeglecore_theme') || 'dark',
            currentUser: JSON.parse(localStorage.getItem('aeglecore_user')) || { name: 'Dr. Sarah Vance, MD', role: 'doctor' }
        };

        document.addEventListener('DOMContentLoaded', () => {
            initTheme();
            updateAuthUI();
        });

        /* Theme Handler */
        function initTheme() {
            document.documentElement.setAttribute('data-theme', state.theme);
            updateThemeIcon();
        }

        document.getElementById('theme-toggle').addEventListener('click', () => {
            state.theme = state.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('aeglecore_theme', state.theme);
            document.documentElement.setAttribute('data-theme', state.theme);
            updateThemeIcon();
        });

        function updateThemeIcon() {
            const icon = document.querySelector('#theme-toggle i');
            icon.className = state.theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }

        /* View Router */
        function showView(viewId) {
            ['landing-view', 'auth-view', 'doctor-dashboard'].forEach(id => {
                const element = document.getElementById(id);
                if (element) element.classList.add('hidden');
            });
            document.getElementById(viewId).classList.remove('hidden');
        }

        function showAuth(mode) {
            document.getElementById('auth-title').textContent = mode === 'login' ? 'System Login' : 'Register Account';
            showView('auth-view');
        }

        function handleAuthSubmit(event) {
            event.preventDefault();
            const role = document.getElementById('auth-role').value;
            const email = document.getElementById('auth-email').value;
            const name = email.split('@')[0].toUpperCase();

            state.currentUser = { name: role === 'doctor' ? `Dr. ${name}` : name, role: role };
            localStorage.setItem('aeglecore_user', JSON.stringify(state.currentUser));
            updateAuthUI();
        }

        function updateAuthUI() {
            if (state.currentUser) {
                document.getElementById('auth-buttons').classList.add('hidden');
                document.getElementById('user-profile-badge').classList.remove('hidden');
                document.getElementById('nav-user-name').textContent = state.currentUser.name;
                showView('doctor-dashboard');
            } else {
                document.getElementById('auth-buttons').classList.remove('hidden');
                document.getElementById('user-profile-badge').classList.add('hidden');
                showView('landing-view');
            }
        }

        function logout() {
            state.currentUser = null;
            localStorage.removeItem('aeglecore_user');
            updateAuthUI();
        }

        /* Patient Queue Filter */
        function filterQueue(category, btnElem) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            btnElem.classList.add('active');

            const cards = document.querySelectorAll('#patient-queue-list .patient-card');
            cards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'grid';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        /* Nav Tabs Switcher */
        function switchTab(tabName) {
            document.querySelectorAll('.sub-nav-tabs a').forEach(a => a.classList.remove('active'));
            event.currentTarget.classList.add('active');
            console.log(`Switched to tab: ${tabName}`);
        }

        function openAdmitModal() {
            alert("Opening Patient Admission & Triage Intake Form...");
        }
