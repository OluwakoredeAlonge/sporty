/* Shared app behaviour: icons, mobile nav, toasts, card rendering, voting */

function initIcons() {
  if (window.lucide) lucide.createIcons();
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const isHidden = menu.classList.contains('hidden');
    if (isHidden) {
      menu.classList.remove('hidden');
      btn.setAttribute('data-icon', 'x');
      btn.innerHTML = '<i data-lucide="x" class="w-6 h-6"></i>';
    } else {
      menu.classList.add('hidden');
      btn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
    }
    initIcons();
  });
}

function showToast(message, icon = 'check-circle') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 items-center pointer-events-none';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'card-surface glow-brand rounded-full px-4 py-2.5 flex items-center gap-2 text-sm text-white shadow-xl animate-fade-up';
  toast.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4 text-brand"></i><span>${message}</span>`;
  container.appendChild(toast);
  initIcons();
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}

function copyCode(code) {
  navigator.clipboard?.writeText(code).catch(() => {});
  showToast(`Booking code ${code} copied`, 'copy');
}

function statusLabel(status) {
  if (status === 'won') return { text: 'Won', icon: 'check-circle-2' };
  if (status === 'lost') return { text: 'Lost', icon: 'x-circle' };
  return { text: 'Pending', icon: 'clock' };
}

function bookmakerBadgeClass(bookmaker) {
  const map = {
    'SportyBet': 'bg-brand/15 text-brand',
    'Bet9ja': 'bg-emerald-500/15 text-emerald-400',
    '1xBet': 'bg-blue-500/15 text-blue-400',
    'BetKing': 'bg-purple-500/15 text-purple-400',
    'NairaBet': 'bg-gold/15 text-gold',
  };
  return map[bookmaker] || 'bg-white/10 text-white/60';
}

/* Renders a code card. compact=true for sidebar/mini widgets */
function renderCodeCard(code, opts = {}) {
  const { compact = false, linkable = true } = opts;
  const st = statusLabel(code.status);
  const gamesPreview = code.games.slice(0, compact ? 1 : 2).map(g => `${g.home} vs ${g.away}`).join(', ');
  const moreGames = code.games.length > (compact ? 1 : 2) ? ` +${code.games.length - (compact ? 1 : 2)} more` : '';
  const total = code.upvotes + code.downvotes;
  const upPct = total ? Math.round((code.upvotes / total) * 100) : 50;

  const wrapperTag = linkable ? 'a' : 'div';
  const wrapperHref = linkable ? `href="code.html?id=${code.id}"` : '';

  return `
  <${wrapperTag} ${wrapperHref} class="block card-surface rounded-2xl p-4 md:p-5 hover:border-brand/30 transition-colors group animate-fade-up">
    <div class="flex items-start justify-between gap-3 mb-3">
      <div class="flex items-center gap-2.5 min-w-0">
        <img src="${code.user.avatar}" class="w-10 h-10 rounded-full object-cover ring-2 ring-white/5 shrink-0" alt="${code.user.name}">
        <div class="min-w-0">
          <div class="flex items-center gap-1">
            <p class="text-sm font-semibold text-white truncate">${code.user.name}</p>
            ${code.user.verified ? '<i data-lucide="badge-check" class="w-3.5 h-3.5 text-brand shrink-0"></i>' : ''}
          </div>
          <div class="flex items-center gap-2 text-xs text-white/40">
            <span>${code.postedAt}</span>
            <span class="inline-flex items-center gap-0.5 text-orange-400"><i data-lucide="flame" class="w-3 h-3"></i>${code.user.streak}</span>
          </div>
        </div>
      </div>
      <div class="shrink-0 flex flex-col items-end gap-1.5">
        <span class="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${timeAgoBadgeColor(code.status)}">
          <i data-lucide="${st.icon}" class="w-3.5 h-3.5"></i>${st.text}
        </span>
        <span class="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${bookmakerBadgeClass(code.bookmaker)}">
          <i data-lucide="landmark" class="w-3 h-3"></i>${code.bookmaker}
        </span>
      </div>
    </div>

    <div class="flex items-center justify-between bg-black/30 rounded-xl px-3.5 py-2.5 mb-3 border border-white/5">
      <div>
        <p class="text-[10px] uppercase tracking-wider text-white/40 mb-0.5">Booking Code</p>
        <p class="font-display font-bold text-lg text-white tracking-wide">${code.bookingCode}</p>
      </div>
      <button onclick="event.preventDefault(); event.stopPropagation(); copyCode('${code.bookingCode}')" class="p-2 rounded-lg bg-white/5 hover:bg-brand/20 hover:text-brand text-white/70 transition-colors">
        <i data-lucide="copy" class="w-4 h-4"></i>
      </button>
    </div>

    <p class="text-sm text-white/60 mb-3 truncate">
      <i data-lucide="shield" class="w-3.5 h-3.5 inline -mt-0.5 mr-1 text-white/30"></i>${gamesPreview}${moreGames}
    </p>

    <div class="flex items-center justify-between text-sm mb-3">
      <div>
        <span class="text-white/40 text-xs">Total Odds</span>
        <p class="font-semibold text-gold">${code.totalOdds.toFixed(2)}</p>
      </div>
      <div class="text-right">
        <span class="text-white/40 text-xs">Potential Win</span>
        <p class="font-semibold text-emerald-400">${formatNaira(code.potentialWin)}</p>
      </div>
    </div>

    <div class="flex items-center justify-between pt-3 border-t border-white/5">
      <div class="flex items-center gap-4 text-white/50 text-xs">
        <span class="inline-flex items-center gap-1"><i data-lucide="thumbs-up" class="w-4 h-4"></i>${code.upvotes}</span>
        <span class="inline-flex items-center gap-1"><i data-lucide="thumbs-down" class="w-4 h-4"></i>${code.downvotes}</span>
        <span class="inline-flex items-center gap-1"><i data-lucide="message-circle" class="w-4 h-4"></i>${code.comments.length}</span>
      </div>
      <div class="w-16 h-1.5 rounded-full vote-track overflow-hidden">
        <div class="h-full bg-gradient-to-r from-brand to-gold" style="width:${upPct}%"></div>
      </div>
    </div>
  </${wrapperTag}>
  `;
}

/* ---------- Theme toggle (persisted, respects system preference on first visit) ---------- */

function initTheme() {
  const saved = localStorage.getItem('nc-theme');
  const theme = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcons(theme);
}

function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('nc-theme', next);
  updateThemeIcons(next);
}

function updateThemeIcons(theme) {
  document.querySelectorAll('.theme-toggle-icon').forEach(el => el.setAttribute('data-lucide', theme === 'light' ? 'moon' : 'sun'));
  initIcons();
}

function injectThemeToggle() {
  if (document.getElementById('themeToggleBtn')) return;
  const btn = document.createElement('button');
  btn.id = 'themeToggleBtn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Toggle light and dark theme');
  btn.className = 'fixed z-40 bottom-20 md:bottom-6 right-4 md:right-6 w-11 h-11 rounded-full card-surface glow-brand flex items-center justify-center hover:scale-105 active:scale-95 transition-transform';
  btn.onclick = toggleTheme;
  btn.innerHTML = '<i data-lucide="sun" class="theme-toggle-icon w-5 h-5 text-gold"></i>';
  document.body.appendChild(btn);
  updateThemeIcons(document.documentElement.getAttribute('data-theme') || 'dark');
}

/* ---------- Notifications dropdown (bell icon) ---------- */

window.__notifLists = window.__notifLists || {};

function unreadNotifCount(list) {
  return list.filter(n => !n.read).length;
}

function notifItemHTML(n) {
  return `
    <div class="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.03] transition-colors ${n.read ? '' : 'bg-brand/[0.05]'}">
      <div class="w-9 h-9 rounded-lg ${n.iconBg} flex items-center justify-center shrink-0"><i data-lucide="${n.icon}" class="w-4 h-4 ${n.iconClass}"></i></div>
      <div class="min-w-0 flex-1">
        <p class="text-sm font-medium leading-snug">${n.title}</p>
        <p class="text-xs text-white/40 mt-0.5">${n.body}</p>
        <p class="text-[11px] text-white/30 mt-1">${n.time}</p>
      </div>
      ${n.read ? '' : '<span class="w-2 h-2 rounded-full bg-brand shrink-0 mt-1.5"></span>'}
    </div>
  `;
}

function renderNotifPanel(panelId) {
  const panel = document.getElementById(panelId);
  const list = window.__notifLists[panelId];
  if (!panel || !list) return;
  const unread = unreadNotifCount(list);
  panel.innerHTML = `
    <div class="flex items-center justify-between px-4 py-3 border-b border-white/5">
      <p class="font-display font-bold text-sm">Notifications</p>
      ${unread ? `<button onclick="event.stopPropagation(); markAllNotifsRead('${panelId}')" class="text-xs text-brand hover:underline">Mark all read</button>` : ''}
    </div>
    <div class="max-h-96 overflow-y-auto divide-y divide-white/5">
      ${list.length ? list.map(notifItemHTML).join('') : `<div class="px-4 py-8 text-center text-white/30 text-sm">You're all caught up.</div>`}
    </div>
  `;
  initIcons();
}

function updateNotifDot(panelId) {
  const list = window.__notifLists[panelId];
  const dot = document.querySelector(`[data-notif-dot-for="${panelId}"]`);
  if (dot && list) dot.classList.toggle('hidden', unreadNotifCount(list) === 0);
}

/* Call once per page to wire a bell button to its notification list. */
function initNotifBell(panelId, list) {
  window.__notifLists[panelId] = list;
  updateNotifDot(panelId);
}

function toggleNotifPanel(panelId) {
  const panel = document.getElementById(panelId);
  if (!panel) return;
  const isHidden = panel.classList.contains('hidden');
  document.querySelectorAll('.notif-panel').forEach(p => p.classList.add('hidden'));
  if (isHidden) {
    renderNotifPanel(panelId);
    panel.classList.remove('hidden');
  }
}

function markAllNotifsRead(panelId) {
  const list = window.__notifLists[panelId];
  if (!list) return;
  list.forEach(n => { n.read = true; });
  renderNotifPanel(panelId);
  updateNotifDot(panelId);
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.notif-bell-trigger') && !e.target.closest('.notif-panel')) {
    document.querySelectorAll('.notif-panel').forEach(p => p.classList.add('hidden'));
  }
});

initTheme();

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initMobileMenu();
  injectThemeToggle();
});
