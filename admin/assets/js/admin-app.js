/* Shared admin console behaviour: sidebar toggle + confirmation modal for destructive actions */

function initAdminSidebar() {
  const btn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('adminSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (!btn || !sidebar) return;
  const open = () => { sidebar.classList.remove('-translate-x-full'); overlay?.classList.remove('hidden'); };
  const close = () => { sidebar.classList.add('-translate-x-full'); overlay?.classList.add('hidden'); };
  btn.addEventListener('click', open);
  overlay?.addEventListener('click', close);
}

function ensureModalShell() {
  if (document.getElementById('adminModal')) return;
  const wrap = document.createElement('div');
  wrap.id = 'adminModal';
  wrap.className = 'hidden fixed inset-0 z-[200] items-center justify-center p-4';
  wrap.innerHTML = `
    <div id="adminModalOverlay" class="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
    <div class="relative card-surface rounded-2xl w-full max-w-md p-6 shadow-2xl">
      <div class="flex items-start gap-3 mb-4">
        <div id="modalIconWrap" class="w-11 h-11 rounded-full bg-red-500/15 flex items-center justify-center shrink-0">
          <i id="modalIcon" data-lucide="shield-alert" class="w-5 h-5 text-red-400"></i>
        </div>
        <div class="min-w-0">
          <h3 id="modalTitle" class="font-display font-bold text-lg">Confirm Action</h3>
          <p id="modalSubtitle" class="text-sm text-white/40">This action affects the user's access.</p>
        </div>
      </div>
      <div id="modalBody" class="text-sm text-white/60 mb-5"></div>
      <div id="modalReasonWrap" class="mb-5 hidden">
        <label class="block text-xs text-white/40 mb-1.5">Reason</label>
        <select id="modalReasonSelect" class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand/50">
          <option>Posted fake / unverifiable code</option>
          <option>Repeated spam posting</option>
          <option>Abusive or harassing behavior</option>
          <option>Impersonation of another user</option>
          <option>Multiple community reports</option>
          <option>Other (see notes)</option>
        </select>
        <textarea id="modalNotes" rows="2" placeholder="Additional notes (optional)..." class="w-full mt-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm placeholder:text-white/30 focus:outline-none focus:border-brand/50 resize-none"></textarea>
      </div>
      <div class="flex items-center gap-3">
        <button id="modalCancelBtn" class="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors">Cancel</button>
        <button id="modalConfirmBtn" class="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-sm font-semibold transition-colors">Confirm</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
  document.getElementById('adminModalOverlay').addEventListener('click', closeAdminModal);
  document.getElementById('modalCancelBtn').addEventListener('click', closeAdminModal);
  initIcons();
}

function closeAdminModal() {
  const wrap = document.getElementById('adminModal');
  if (!wrap) return;
  wrap.classList.add('hidden');
  wrap.classList.remove('flex');
}

/**
 * opts: { title, subtitle, body, icon, iconClass, iconBg, confirmLabel, confirmClass, showReason, onConfirm }
 */
function openAdminModal(opts) {
  ensureModalShell();
  const wrap = document.getElementById('adminModal');
  document.getElementById('modalTitle').textContent = opts.title || 'Confirm Action';
  document.getElementById('modalSubtitle').textContent = opts.subtitle || '';
  document.getElementById('modalBody').innerHTML = opts.body || '';
  document.getElementById('modalIcon').setAttribute('data-lucide', opts.icon || 'shield-alert');
  document.getElementById('modalIconWrap').className = `w-11 h-11 rounded-full ${opts.iconBg || 'bg-red-500/15'} flex items-center justify-center shrink-0`;
  document.getElementById('modalIcon').className = `w-5 h-5 ${opts.iconClass || 'text-red-400'}`;

  const reasonWrap = document.getElementById('modalReasonWrap');
  if (opts.showReason) { reasonWrap.classList.remove('hidden'); } else { reasonWrap.classList.add('hidden'); }

  const confirmBtn = document.getElementById('modalConfirmBtn');
  confirmBtn.textContent = opts.confirmLabel || 'Confirm';
  confirmBtn.className = `flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors ${opts.confirmClass || 'bg-red-600 hover:bg-red-500'}`;
  const newBtn = confirmBtn.cloneNode(true);
  confirmBtn.parentNode.replaceChild(newBtn, confirmBtn);
  newBtn.addEventListener('click', () => {
    const reason = document.getElementById('modalReasonSelect').value;
    const notes = document.getElementById('modalNotes').value;
    closeAdminModal();
    opts.onConfirm?.({ reason, notes });
  });

  wrap.classList.remove('hidden');
  wrap.classList.add('flex');
  initIcons();
}

document.addEventListener('DOMContentLoaded', () => {
  initAdminSidebar();
});
