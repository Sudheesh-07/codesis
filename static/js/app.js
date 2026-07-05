function icon(path, size = 18) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:inline-block;vertical-align:middle;">${path}</svg>`;
}

const Icons = {
    dashboard: icon('<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>'),
    tasks: icon('<path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>'),
    calendar: icon('<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>'),
    admin: icon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>'),
    settings: icon('<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>'),
    support: icon('<circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line>'),
    logout: icon('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>'),
    plus: icon('<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>'),
    edit: icon('<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>'),
    delete: icon('<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line>'),
    search: icon('<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>'),
    lock: icon('<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>'),
    user: icon('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>'),
    mail: icon('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>'),
    check: icon('<polyline points="20 6 9 17 4 12"></polyline>'),
    clock: icon('<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>'),
    alert: icon('<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>')
};

const API = {
    getToken() { return localStorage.getItem('access_token'); },
    getRefreshToken() { return localStorage.getItem('refresh_token'); },
    getUser() {
        try {
            return JSON.parse(localStorage.getItem('user'));
        } catch { return null; }
    },
    setTokens(access, refresh) {
        localStorage.setItem('access_token', access);
        if (refresh) localStorage.setItem('refresh_token', refresh);
    },
    setUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    },
    logout() {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        window.location.hash = '#/login';
        showToast('Logged out successfully', 'info');
    },
    async request(url, options = {}) {
        options.headers = options.headers || {};
        const token = this.getToken();
        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }
        if (!(options.body instanceof FormData) && options.body) {
            options.headers['Content-Type'] = 'application/json';
            if (typeof options.body === 'object') {
                options.body = JSON.stringify(options.body);
            }
        }

        let res = await fetch(url, options);


        if (res.status === 401 && this.getRefreshToken()) {
            try {
                const refreshRes = await fetch('/api/auth/refresh/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ refresh: this.getRefreshToken() })
                });
                if (refreshRes.ok) {
                    const data = await refreshRes.json();
                    this.setTokens(data.access);
                    options.headers['Authorization'] = `Bearer ${data.access}`;
                    res = await fetch(url, options);
                } else {
                    this.logout();
                }
            } catch {
                this.logout();
            }
        }
        return res;
    }
};

function showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '⚠' : 'ℹ'}</span>
        <span class="toast-message">${msg}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

let currentTasksFilters = { page: 1, status: '', priority: '', search: '', ordering: '-created_at' };

function formatDate(dateStr) {
    if (!dateStr) return 'No due date';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function getInitials(user) {
    if (!user) return 'TF';
    if (user.first_name || user.last_name) {
        return `${(user.first_name || '').charAt(0)}${(user.last_name || '').charAt(0)}`.toUpperCase();
    }
    return user.username.slice(0, 2).toUpperCase();
}
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

async function router() {
    const hash = window.location.hash || '#/dashboard';
    const appDiv = document.getElementById('app');

    if (hash === '#/login') {
        renderLogin(appDiv);
        return;
    }
    if (hash === '#/register') {
        renderRegister(appDiv);
        return;
    }


    if (!API.getToken()) {
        window.location.hash = '#/login';
        return;
    }


    if (hash === '#/admin') {
        const user = API.getUser();
        if (!user || user.role !== 'Admin') {
            window.location.hash = '#/dashboard';
            showToast('Access Denied. Admins only.', 'error');
            return;
        }
        renderAdmin(appDiv);
        return;
    }

    if (hash.startsWith('#/tasks/')) {
        const parts = hash.split('/');
        const id = parts[parts.length - 1];
        if (id && id !== 'new') {
            renderTaskDetail(appDiv, id);
            return;
        }
    }

    if (hash === '#/tasks') {
        renderTasksList(appDiv);
        return;
    }

    if (hash === '#/dashboard') {
        renderDashboard(appDiv);
        return;
    }


    window.location.hash = '#/dashboard';
}

function renderAppLayout(activeNav, contentHtml) {
    const user = API.getUser() || { username: 'User', role: 'User' };
    const isAdmin = user.role === 'Admin';
    const initials = getInitials(user);

    return `
        <div class="app-layout">
            <aside class="sidebar">
                <div class="sidebar-brand">
                    <h2>TaskFlow Pro</h2>
                    <span>Focused Productivity</span>
                </div>
                <button class="new-task-btn" id="sidebar-new-task-btn">
                    ${Icons.plus} New Task
                </button>
                <nav class="sidebar-nav">
                    <a href="#/dashboard" class="${activeNav === 'dashboard' ? 'active' : ''}">
                        ${Icons.dashboard} Dashboard
                    </a>
                    <a href="#/tasks" class="${activeNav === 'tasks' ? 'active' : ''}">
                        ${Icons.tasks} Task Board
                    </a>
                    <a href="#/calendar" class="${activeNav === 'calendar' ? 'active' : ''}" style="pointer-events: none; opacity: 0.5;">
                        ${Icons.calendar} Calendar
                    </a>
                    ${isAdmin ? `
                    <a href="#/admin" class="${activeNav === 'admin' ? 'active' : ''}">
                        ${Icons.admin} Admin Panel
                    </a>
                    ` : ''}
                </nav>
                <div class="sidebar-bottom">
                    <a href="#" id="logout-btn">
                        ${Icons.logout} Sign Out
                    </a>
                </div>
                <div class="user-info">
                    <div class="user-avatar">${initials}</div>
                    <div class="user-details">
                        <div class="user-name">${escapeHtml(user.username)}</div>
                        <div class="user-role">${user.role}</div>
                    </div>
                </div>
            </aside>
            <main class="main-content">
                ${contentHtml}
            </main>
        </div>
    `;
}

function setupLayoutListeners() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', (e) => { e.preventDefault(); API.logout(); });

    const newTaskBtn = document.getElementById('sidebar-new-task-btn');
    if (newTaskBtn) newTaskBtn.addEventListener('click', () => openTaskModal());
}

function renderLogin(container) {
    container.innerHTML = `
        <div class="auth-page">
            <div class="auth-card">
                <div class="logo-icon">${Icons.check}</div>
                <h1>TaskFlow Pro</h1>
                <div class="subtitle">Focused Productivity login</div>
                <form id="login-form">
                    <div class="form-group">
                        <label for="username">Username</label>
                        <div class="input-wrapper">
                            ${Icons.user}
                            <input type="text" id="username" placeholder="Username" required autocomplete="username">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <div class="input-wrapper">
                            ${Icons.lock}
                            <input type="password" id="password" placeholder="••••••••" required autocomplete="current-password">
                        </div>
                    </div>
                    <button type="submit" class="btn btn-primary">Sign In</button>
                </form>
                <div class="auth-footer">
                    Don't have an account? <a href="#/register">Sign up</a>
                </div>
            </div>
        </div>
    `;

    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        try {
            const res = await fetch('/api/auth/login/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            if (res.ok) {
                const data = await res.json();
                API.setTokens(data.access, data.refresh);


                const profileRes = await API.request('/api/auth/profile/');
                if (profileRes.ok) {
                    const userData = await profileRes.json();
                    API.setUser(userData);
                }

                showToast('Welcome back!', 'success');
                window.location.hash = '#/dashboard';
            } else {
                const errorData = await res.json();
                showToast(errorData.detail || 'Invalid username or password', 'error');
            }
        } catch {
            showToast('Connection failed. Please try again.', 'error');
        }
    });
}

function renderRegister(container) {
    container.innerHTML = `
        <div class="auth-page">
            <div class="auth-card">
                <div class="logo-icon">${Icons.user}</div>
                <h1>Create Account</h1>
                <div class="subtitle">Join TaskFlow Pro to manage your tasks</div>
                <form id="register-form">
                    <div class="form-group">
                        <label for="username">Username</label>
                        <div class="input-wrapper">
                            ${Icons.user}
                            <input type="text" id="username" placeholder="Username" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="email">Email Address</label>
                        <div class="input-wrapper">
                            ${Icons.mail}
                            <input type="email" id="email" placeholder="name@company.com" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="first_name">First Name</label>
                        <div class="input-wrapper">
                            ${Icons.user}
                            <input type="text" id="first_name" placeholder="First Name">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="last_name">Last Name</label>
                        <div class="input-wrapper">
                            ${Icons.user}
                            <input type="text" id="last_name" placeholder="Last Name">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <div class="input-wrapper">
                            ${Icons.lock}
                            <input type="password" id="password" placeholder="••••••••" required>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-primary">Create Account</button>
                </form>
                <div class="auth-footer">
                    Already have an account? <a href="#/login">Log In</a>
                </div>
            </div>
        </div>
    `;

    document.getElementById('register-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const first_name = document.getElementById('first_name').value;
        const last_name = document.getElementById('last_name').value;
        const password = document.getElementById('password').value;

        try {
            const res = await fetch('/api/auth/register/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, first_name, last_name, password })
            });

            if (res.ok) {
                const data = await res.json();
                API.setTokens(data.tokens.access, data.tokens.refresh);
                API.setUser(data.user);
                showToast('Registration successful!', 'success');
                window.location.hash = '#/dashboard';
            } else {
                const errorData = await res.json();
                let errors = [];
                for (let field in errorData) {
                    errors.push(`${field}: ${errorData[field]}`);
                }
                showToast(errors.join('\n') || 'Registration failed', 'error');
            }
        } catch {
            showToast('Connection failed. Please try again.', 'error');
        }
    });
}

async function renderDashboard(container) {
    container.innerHTML = renderAppLayout('dashboard', `
        <div class="loading"><div class="spinner"></div>Loading Dashboard data...</div>
    `);
    setupLayoutListeners();

    try {
        const res = await API.request('/api/tasks/?page_size=100');
        if (!res.ok) throw new Error();
        const data = await res.json();
        const tasks = data.results || [];


        const total = tasks.length;
        const completed = tasks.filter(t => t.status).length;
        const incomplete = total - completed;
        
        const today = new Date();
        today.setHours(0,0,0,0);
        const overdue = tasks.filter(t => !t.status && t.due_date && new Date(t.due_date) < today).length;

        const recentTasks = tasks.filter(t => !t.status).slice(0, 5);

        const recentTasksHtml = recentTasks.length === 0 
            ? `<div class="empty-state">${Icons.check}<h3>All Caught Up!</h3><p>You have no pending tasks today.</p></div>`
            : `
            <table class="task-table">
                <thead>
                    <tr>
                        <th style="width: 40px;"></th>
                        <th>Task Title</th>
                        <th>Priority</th>
                        <th>Due Date</th>
                    </tr>
                </thead>
                <tbody>
                    ${recentTasks.map(t => `
                        <tr>
                            <td>
                                <div class="task-checkbox" data-id="${t.id}"></div>
                            </td>
                            <td><span class="task-title" data-id="${t.id}">${escapeHtml(t.title)}</span></td>
                            <td><span class="chip chip-${t.priority}">${t.priority}</span></td>
                            <td>${formatDate(t.due_date)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            `;

        const user = API.getUser() || { first_name: 'Alex' };
        const name = user.first_name || user.username || 'Friend';

        const dashboardHtml = `
            <div class="page-header">
                <h1>Good morning, ${escapeHtml(name)}.</h1>
                <p>Here's what's happening with your tasks today.</p>
            </div>

            <div class="stats-grid">
                <div class="stat-card blue">
                    <div class="stat-header">
                        <span class="stat-label">Total Tasks</span>
                        <div class="stat-icon">${Icons.tasks}</div>
                    </div>
                    <div class="stat-value">${total}</div>
                    <span class="stat-sub">Active tasks in workspace</span>
                </div>
                <div class="stat-card green">
                    <div class="stat-header">
                        <span class="stat-label">Tasks Completed</span>
                        <div class="stat-icon">${Icons.check}</div>
                    </div>
                    <div class="stat-value">${completed}</div>
                    <span class="stat-sub">Great job! Keep it up.</span>
                </div>
                <div class="stat-card orange">
                    <div class="stat-header">
                        <span class="stat-label">In Progress</span>
                        <div class="stat-icon">${Icons.clock}</div>
                    </div>
                    <div class="stat-value">${incomplete}</div>
                    <span class="stat-sub">Tasks pending action</span>
                </div>
                <div class="stat-card red">
                    <div class="stat-header">
                        <span class="stat-label">Overdue</span>
                        <div class="stat-icon">${Icons.alert}</div>
                    </div>
                    <div class="stat-value">${overdue}</div>
                    <span class="stat-sub">Requires urgent attention</span>
                </div>
            </div>

            <div class="section-card">
                <div class="section-header">
                    <h3>Tasks for Today</h3>
                    <a href="#/tasks" style="color: var(--primary); text-decoration: none; font-size: 0.875rem; font-weight: 500;">View All →</a>
                </div>
                ${recentTasksHtml}
            </div>
        `;

        container.querySelector('.main-content').innerHTML = dashboardHtml;
        setupDashboardListeners(container);
    } catch {
        container.querySelector('.main-content').innerHTML = `
            <div class="empty-state">${Icons.alert}<h3>Failed to load dashboard</h3><p>Ensure backend server is running.</p></div>
        `;
    }
}

function setupDashboardListeners(container) {
    container.querySelectorAll('.task-checkbox').forEach(box => {
        box.addEventListener('click', async () => {
            const id = box.dataset.id;
            try {
                const res = await API.request(`/api/tasks/${id}/toggle-status/`, { method: 'PATCH' });
                if (res.ok) {
                    showToast('Task updated', 'success');
                    renderDashboard(container);
                }
            } catch { showToast('Failed to update task', 'error'); }
        });
    });

    container.querySelectorAll('.task-title').forEach(title => {
        title.addEventListener('click', () => {
            window.location.hash = `#/tasks/${title.dataset.id}`;
        });
    });
}

async function renderTasksList(container) {
    const user = API.getUser() || { role: 'User' };
    const isAdmin = user.role === 'Admin';

    container.innerHTML = renderAppLayout('tasks', `
        <div class="page-header">
            <h1>Task Board</h1>
            <p>Manage and track your tasks</p>
        </div>

        <div class="filters-bar">
            <div class="search-input">
                ${Icons.search}
                <input type="text" id="filter-search" placeholder="Search tasks by title..." value="${escapeHtml(currentTasksFilters.search)}">
            </div>
            <select id="filter-status">
                <option value="">All Statuses</option>
                <option value="true" ${currentTasksFilters.status === 'true' ? 'selected' : ''}>Completed</option>
                <option value="false" ${currentTasksFilters.status === 'false' ? 'selected' : ''}>Incomplete</option>
            </select>
            <select id="filter-priority">
                <option value="">All Priorities</option>
                <option value="high" ${currentTasksFilters.priority === 'high' ? 'selected' : ''}>High</option>
                <option value="medium" ${currentTasksFilters.priority === 'medium' ? 'selected' : ''}>Medium</option>
                <option value="low" ${currentTasksFilters.priority === 'low' ? 'selected' : ''}>Low</option>
            </select>
            <select id="filter-ordering">
                <option value="-created_at" ${currentTasksFilters.ordering === '-created_at' ? 'selected' : ''}>Newest First</option>
                <option value="created_at" ${currentTasksFilters.ordering === 'created_at' ? 'selected' : ''}>Oldest First</option>
                <option value="due_date" ${currentTasksFilters.ordering === 'due_date' ? 'selected' : ''}>Due Date</option>
            </select>
        </div>

        <div id="tasks-list-container">
            <div class="loading"><div class="spinner"></div>Loading tasks list...</div>
        </div>
    `);
    setupLayoutListeners();
    setupFiltersListeners(container);

    await fetchAndRenderTasks(container);
}

async function fetchAndRenderTasks(container) {
    const listContainer = document.getElementById('tasks-list-container');
    if (!listContainer) return;

    let queryParams = new URLSearchParams();
    queryParams.append('page', currentTasksFilters.page);
    if (currentTasksFilters.status !== '') queryParams.append('status', currentTasksFilters.status);
    if (currentTasksFilters.priority !== '') queryParams.append('priority', currentTasksFilters.priority);
    if (currentTasksFilters.search !== '') queryParams.append('search', currentTasksFilters.search);
    if (currentTasksFilters.ordering !== '') queryParams.append('ordering', currentTasksFilters.ordering);

    try {
        const res = await API.request(`/api/tasks/?${queryParams.toString()}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        const tasks = data.results || [];

        if (tasks.length === 0) {
            listContainer.innerHTML = `
                <div class="section-card">
                    <div class="empty-state">
                        ${Icons.tasks}
                        <h3>No Tasks Found</h3>
                        <p>No tasks match the filter criteria. Add a new task to get started.</p>
                    </div>
                </div>
            `;
            return;
        }

        const user = API.getUser() || { role: 'User' };
        const isAdmin = user.role === 'Admin';

        let listHtml = `
            <div class="section-card">
                <table class="task-table">
                    <thead>
                        <tr>
                            <th style="width: 40px;"></th>
                            <th>Task Title</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Due Date</th>
                            ${isAdmin ? '<th>Owner</th>' : ''}
                            <th style="text-align: right; width: 100px;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tasks.map(t => `
                            <tr>
                                <td>
                                    <div class="task-checkbox ${t.status ? 'checked' : ''}" data-id="${t.id}"></div>
                                </td>
                                <td>
                                    <span class="task-title" data-id="${t.id}" style="${t.status ? 'text-decoration: line-through; color: var(--text-muted);' : ''}">
                                        ${escapeHtml(t.title)}
                                    </span>
                                </td>
                                <td><span class="chip chip-${t.priority}">${t.priority}</span></td>
                                <td><span class="chip chip-${t.status ? 'complete' : 'incomplete'}">${t.status ? 'Complete' : 'Incomplete'}</span></td>
                                <td>${formatDate(t.due_date)}</td>
                                ${isAdmin ? `<td><span class="chip chip-user">${escapeHtml(t.owner_username || 'Admin')}</span></td>` : ''}
                                <td style="text-align: right;">
                                    <div style="display: inline-flex; gap: 0.25rem; justify-content: flex-end;">
                                        <button class="btn-icon edit-task-btn" data-id="${t.id}">${Icons.edit}</button>
                                        <button class="btn-icon delete-task-btn" data-id="${t.id}" style="color: var(--error);">${Icons.delete}</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                
                <div class="pagination">
                    <button id="prev-page-btn" ${!data.previous ? 'disabled' : ''}>Previous</button>
                    <span class="page-info">Page ${currentTasksFilters.page}</span>
                    <button id="next-page-btn" ${!data.next ? 'disabled' : ''}>Next</button>
                </div>
            </div>
        `;

        listContainer.innerHTML = listHtml;
        setupTasksListActions(container, tasks);
    } catch {
        listContainer.innerHTML = `
            <div class="section-card">
                <div class="empty-state">${Icons.alert}<h3>Failed to load tasks list</h3><p>An error occurred. Check connection settings.</p></div>
            </div>
        `;
    }
}

function setupFiltersListeners(container) {
    const searchInput = document.getElementById('filter-search');
    const statusSelect = document.getElementById('filter-status');
    const prioritySelect = document.getElementById('filter-priority');
    const orderingSelect = document.getElementById('filter-ordering');

    let searchTimeout;
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                currentTasksFilters.search = searchInput.value;
                currentTasksFilters.page = 1;
                fetchAndRenderTasks(container);
            }, 300);
        });
    }

    if (statusSelect) {
        statusSelect.addEventListener('change', () => {
            currentTasksFilters.status = statusSelect.value;
            currentTasksFilters.page = 1;
            fetchAndRenderTasks(container);
        });
    }

    if (prioritySelect) {
        prioritySelect.addEventListener('change', () => {
            currentTasksFilters.priority = prioritySelect.value;
            currentTasksFilters.page = 1;
            fetchAndRenderTasks(container);
        });
    }

    if (orderingSelect) {
        orderingSelect.addEventListener('change', () => {
            currentTasksFilters.ordering = orderingSelect.value;
            currentTasksFilters.page = 1;
            fetchAndRenderTasks(container);
        });
    }
}

function setupTasksListActions(container, tasks) {
    container.querySelectorAll('.task-checkbox').forEach(box => {
        box.addEventListener('click', async () => {
            const id = box.dataset.id;
            try {
                const res = await API.request(`/api/tasks/${id}/toggle-status/`, { method: 'PATCH' });
                if (res.ok) {
                    showToast('Task updated', 'success');
                    fetchAndRenderTasks(container);
                }
            } catch { showToast('Failed to update task', 'error'); }
        });
    });

    container.querySelectorAll('.edit-task-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const task = tasks.find(t => t.id == id);
            if (task) openTaskModal(task);
        });
    });

    container.querySelectorAll('.delete-task-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const id = btn.dataset.id;
            if (confirm('Are you sure you want to delete this task?')) {
                try {
                    const res = await API.request(`/api/tasks/${id}/`, { method: 'DELETE' });
                    if (res.status === 244 || res.status === 204 || res.ok) {
                        showToast('Task deleted successfully', 'success');
                        fetchAndRenderTasks(container);
                    } else {
                        showToast('Failed to delete task', 'error');
                    }
                } catch { showToast('Failed to delete task', 'error'); }
            }
        });
    });

    container.querySelectorAll('.task-title').forEach(title => {
        title.addEventListener('click', () => {
            window.location.hash = `#/tasks/${title.dataset.id}`;
        });
    });


    const prevBtn = document.getElementById('prev-page-btn');
    const nextBtn = document.getElementById('next-page-btn');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentTasksFilters.page > 1) {
                currentTasksFilters.page--;
                fetchAndRenderTasks(container);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentTasksFilters.page++;
            fetchAndRenderTasks(container);
        });
    }
}

async function renderTaskDetail(container, id) {
    container.innerHTML = renderAppLayout('tasks', `
        <div class="loading"><div class="spinner"></div>Loading task details...</div>
    `);
    setupLayoutListeners();

    try {
        const res = await API.request(`/api/tasks/${id}/`);
        if (!res.ok) {
            container.querySelector('.main-content').innerHTML = `
                <div class="empty-state">${Icons.alert}<h3>Task Not Found</h3><p>Ensure you have the right access permissions.</p></div>
            `;
            return;
        }

        const task = await res.json();

        const detailHtml = `
            <div class="task-detail-page">
                <div style="margin-bottom: 1.5rem;">
                    <a href="#/tasks" style="color: var(--text-secondary); text-decoration: none; font-size: 0.875rem; font-weight: 500;">
                        ← Back to Task Board
                    </a>
                </div>

                <div class="task-detail-header">
                    <div>
                        <h1 style="margin-bottom: 0.5rem;">${escapeHtml(task.title)}</h1>
                        <div class="task-detail-chips">
                            <span class="chip chip-${task.priority}">${task.priority} Priority</span>
                            <span class="chip chip-${task.status ? 'complete' : 'incomplete'}">${task.status ? 'Complete' : 'Incomplete'}</span>
                        </div>
                    </div>
                    <div class="task-detail-actions">
                        <button class="btn btn-secondary" id="detail-edit-btn">${Icons.edit} Edit Task</button>
                        <button class="btn btn-danger" id="detail-delete-btn">${Icons.delete} Delete</button>
                    </div>
                </div>

                <div class="task-detail-meta">
                    <span>${Icons.calendar} Due ${formatDate(task.due_date)}</span>
                    <span>${Icons.user} Assigned to: ${escapeHtml(task.owner_username || 'Me')}</span>
                    <span>${Icons.clock} Created: ${formatDate(task.created_at)}</span>
                </div>

                <div class="task-detail-section">
                    <h3>Description</h3>
                    <div class="task-detail-description">
                        ${task.description ? escapeHtml(task.description).replace(/\n/g, '<br>') : '<em>No description provided for this task.</em>'}
                    </div>
                </div>
            </div>
        `;

        container.querySelector('.main-content').innerHTML = detailHtml;

        document.getElementById('detail-edit-btn').addEventListener('click', () => {
            openTaskModal(task, () => {
                renderTaskDetail(container, id);
            });
        });

        document.getElementById('detail-delete-btn').addEventListener('click', async () => {
            if (confirm('Are you sure you want to delete this task?')) {
                try {
                    const res = await API.request(`/api/tasks/${id}/`, { method: 'DELETE' });
                    if (res.status === 204 || res.ok) {
                        showToast('Task deleted', 'success');
                        window.location.hash = '#/tasks';
                    }
                } catch { showToast('Error deleting task', 'error'); }
            }
        });

    } catch {
        container.querySelector('.main-content').innerHTML = `
            <div class="empty-state">${Icons.alert}<h3>Error loading task details</h3></div>
        `;
    }
}

async function renderAdmin(container) {
    container.innerHTML = renderAppLayout('admin', `
        <div class="loading"><div class="spinner"></div>Loading Admin Panel Oversight...</div>
    `);
    setupLayoutListeners();

    try {

        const [tasksRes, usersRes] = await Promise.all([
            API.request('/api/tasks/?page_size=1000'),
            API.request('/api/auth/users/')
        ]);

        if (!tasksRes.ok || !usersRes.ok) throw new Error();

        const tasksData = await tasksRes.json();
        const usersData = await usersRes.json();

        const tasks = tasksData.results || [];
        const users = usersData.results || usersData || [];


        const total = tasks.length;
        const highPriority = tasks.filter(t => t.priority === 'high').length;
        const completed = tasks.filter(t => t.status).length;
        const incomplete = total - completed;
        
        const today = new Date();
        today.setHours(0,0,0,0);
        const overdue = tasks.filter(t => !t.status && t.due_date && new Date(t.due_date) < today).length;


        const workloadMap = {};
        users.forEach(u => {
            workloadMap[u.username] = { active: 0, completed: 0, total: 0 };
        });

        tasks.forEach(t => {
            const owner = t.owner_username;
            if (workloadMap[owner]) {
                workloadMap[owner].total++;
                if (t.status) workloadMap[owner].completed++;
                else workloadMap[owner].active++;
            }
        });

        const adminHtml = `
            <div class="page-header">
                <h1>Admin Overview</h1>
                <p>Monitor global project health and user workload.</p>
            </div>

            <div class="stats-grid">
                <div class="stat-card blue">
                    <div class="stat-header">
                        <span class="stat-label">Total Global Tasks</span>
                        <div class="stat-icon">${Icons.tasks}</div>
                    </div>
                    <div class="stat-value">${total}</div>
                    <span class="stat-sub">Across all user accounts</span>
                </div>
                <div class="stat-card red">
                    <div class="stat-header">
                        <span class="stat-label">High Priority</span>
                        <div class="stat-icon">${Icons.alert}</div>
                    </div>
                    <div class="stat-value">${highPriority}</div>
                    <span class="stat-sub">Requires developer oversight</span>
                </div>
                <div class="stat-card green">
                    <div class="stat-header">
                        <span class="stat-label font-label">Completed</span>
                        <div class="stat-icon">${Icons.check}</div>
                    </div>
                    <div class="stat-value">${completed}</div>
                    <span class="stat-sub">${total > 0 ? Math.round((completed / total) * 100) : 0}% completion rate</span>
                </div>
                <div class="stat-card orange">
                    <div class="stat-header">
                        <span class="stat-label">Global Overdue</span>
                        <div class="stat-icon">${Icons.clock}</div>
                    </div>
                    <div class="stat-value">${overdue}</div>
                    <span class="stat-sub">Missed schedule dates</span>
                </div>
            </div>

            <div class="admin-section">
                <h2>User Workload Allocation</h2>
                <div class="section-card">
                    <table class="task-table">
                        <thead>
                            <tr>
                                <th>User Account</th>
                                <th>Status / Role</th>
                                <th>Active Tasks</th>
                                <th>Completed Tasks</th>
                                <th>Total Allocation</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${users.map(u => {
                                const stats = workloadMap[u.username] || { active: 0, completed: 0, total: 0 };
                                return `
                                    <tr>
                                        <td><strong>${escapeHtml(u.username)}</strong><br><small style="color:var(--text-muted);">${escapeHtml(u.email)}</small></td>
                                        <td><span class="chip chip-${u.role === 'Admin' ? 'admin' : 'user'}">${u.role}</span></td>
                                        <td>${stats.active}</td>
                                        <td>${stats.completed}</td>
                                        <td>${stats.total}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="admin-section" style="margin-top:2rem;">
                <h2>Global Task Registry</h2>
                <div class="section-card">
                    <table class="task-table">
                        <thead>
                            <tr>
                                <th>Task Name</th>
                                <th>Owner</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Due Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tasks.slice(0, 10).map(t => `
                                <tr>
                                    <td><span class="task-title" data-id="${t.id}">${escapeHtml(t.title)}</span></td>
                                    <td><span class="chip chip-user">${escapeHtml(t.owner_username)}</span></td>
                                    <td><span class="chip chip-${t.priority}">${t.priority}</span></td>
                                    <td><span class="chip chip-${t.status ? 'complete' : 'incomplete'}">${t.status ? 'Complete' : 'Incomplete'}</span></td>
                                    <td>${formatDate(t.due_date)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        container.querySelector('.main-content').innerHTML = adminHtml;


        container.querySelectorAll('.task-title').forEach(title => {
            title.addEventListener('click', () => {
                window.location.hash = `#/tasks/${title.dataset.id}`;
            });
        });

    } catch {
        container.querySelector('.main-content').innerHTML = `
            <div class="empty-state">${Icons.alert}<h3>Error loading Admin panel data</h3></div>
        `;
    }
}

function openTaskModal(task = null, callback = null) {
    const isEdit = !!task;
    const modalTitle = isEdit ? 'Edit Task' : 'Create New Task';

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2>${modalTitle}</h2>
                <button class="btn-icon" id="modal-close-btn" style="border:none; background:transparent;">✕</button>
            </div>
            <div class="modal-body">
                <form id="task-modal-form">
                    <div class="form-group">
                        <label for="modal-title">Task Title *</label>
                        <div class="input-wrapper" style="border:1px solid var(--border);">
                            <input type="text" id="modal-title" value="${isEdit ? escapeHtml(task.title) : ''}" placeholder="Enter task title" required style="padding-left:12px;">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="modal-description">Description</label>
                        <textarea id="modal-description" placeholder="Provide context or details...">${isEdit ? escapeHtml(task.description) : ''}</textarea>
                    </div>
                    <div class="form-group" style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
                        <div>
                            <label for="modal-priority">Priority</label>
                            <select id="modal-priority">
                                <option value="low" ${isEdit && task.priority === 'low' ? 'selected' : ''}>Low</option>
                                <option value="medium" ${isEdit && task.priority === 'medium' || !isEdit ? 'selected' : ''}>Medium</option>
                                <option value="high" ${isEdit && task.priority === 'high' ? 'selected' : ''}>High</option>
                            </select>
                        </div>
                        <div>
                            <label for="modal-due-date">Due Date</label>
                            <input type="date" id="modal-due-date" value="${isEdit && task.due_date ? task.due_date : ''}" style="width:100%; padding:0.625rem 0.75rem; background:var(--bg-surface-low); border:1px solid var(--border); border-radius:var(--radius); color:#fff; outline:none;">
                        </div>
                    </div>
                    ${isEdit ? `
                    <div class="form-group" style="display:flex; align-items:center; gap:0.5rem; margin-top:1rem;">
                        <input type="checkbox" id="modal-status" ${task.status ? 'checked' : ''} style="width:18px; height:18px; cursor:pointer;">
                        <label for="modal-status" style="margin-bottom:0; cursor:pointer;">Mark task as complete</label>
                    </div>
                    ` : ''}
                </form>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" id="modal-cancel-btn">Cancel</button>
                <button class="btn btn-primary" id="modal-save-btn">${isEdit ? 'Save Changes' : 'Create Task'}</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);


    const closeBtn = overlay.querySelector('#modal-close-btn');
    const cancelBtn = overlay.querySelector('#modal-cancel-btn');
    const saveBtn = overlay.querySelector('#modal-save-btn');
    const form = overlay.querySelector('#task-modal-form');

    const closeModal = () => overlay.remove();

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

    saveBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;

        const title = document.getElementById('modal-title').value;
        const description = document.getElementById('modal-description').value;
        const priority = document.getElementById('modal-priority').value;
        const due_date = document.getElementById('modal-due-date').value || null;
        
        const payload = { title, description, priority, due_date };
        if (isEdit) {
            payload.status = document.getElementById('modal-status').checked;
        }

        try {
            let res;
            if (isEdit) {
                res = await API.request(`/api/tasks/${task.id}/`, {
                    method: 'PUT',
                    body: payload
                });
            } else {
                res = await API.request('/api/tasks/', {
                    method: 'POST',
                    body: payload
                });
            }

            if (res.ok) {
                showToast(isEdit ? 'Task updated successfully' : 'Task created successfully', 'success');
                closeModal();
                if (callback) {
                    callback();
                } else {

                    const hash = window.location.hash || '#/dashboard';
                    if (hash === '#/dashboard') renderDashboard(document.getElementById('app'));
                    else if (hash === '#/tasks') renderTasksList(document.getElementById('app'));
                }
            } else {
                const errors = await res.json();
                showToast(errors.title || 'Error processing request', 'error');
            }
        } catch { showToast('Network request failed.', 'error'); }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('hashchange', router);
    router();
});
