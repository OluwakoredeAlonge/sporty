/* Admin-only mock data. Loaded after ../../assets/js/data.js so USERS/CODES already exist. */

/* Extend each community user with admin-facing fields (account status, contact, join date). */
const ACCOUNT_META = {
  u1:  { status: 'active', email: 'emeka.okafor@gmail.com', phone: '+234 803 111 2222', joined: 'Feb 2023', reportsAgainst: 1 },
  u2:  { status: 'active', email: 'blessing.uche@gmail.com', phone: '+234 805 222 3333', joined: 'May 2023', reportsAgainst: 0 },
  u3:  { status: 'active', email: 'ibrahim.sule@gmail.com', phone: '+234 706 333 4444', joined: 'Jun 2023', reportsAgainst: 0 },
  u4:  { status: 'suspended', email: 'chidinma.okoro@gmail.com', phone: '+234 802 444 5555', joined: 'Aug 2023', reportsAgainst: 4 },
  u5:  { status: 'active', email: 'kelechi.obi@gmail.com', phone: '+234 810 555 6666', joined: 'Sep 2023', reportsAgainst: 1 },
  u6:  { status: 'active', email: 'fatima.bello@gmail.com', phone: '+234 903 666 7777', joined: 'Nov 2023', reportsAgainst: 0 },
  u7:  { status: 'active', email: 'tobi.adekunle@gmail.com', phone: '+234 811 777 8888', joined: 'Jan 2024', reportsAgainst: 0 },
  u8:  { status: 'active', email: 'samuel.etim@gmail.com', phone: '+234 812 888 9999', joined: 'Feb 2024', reportsAgainst: 2 },
  u9:  { status: 'banned', email: 'grace.nwosu@gmail.com', phone: '+234 813 999 0000', joined: 'Mar 2024', reportsAgainst: 7 },
  u10: { status: 'active', email: 'david.yakubu@gmail.com', phone: '+234 814 000 1111', joined: 'Apr 2024', reportsAgainst: 0 },
};

USERS.forEach(u => { u.admin = ACCOUNT_META[u.id] || { status: 'active', email: '', phone: '', joined: '—', reportsAgainst: 0 }; });

/* Community reports queue — fed by user-submitted flags on codes/comments/profiles. */
const REPORTS = [
  {
    id: 'r1', status: 'pending', type: 'code', reason: 'Fake / never placed', createdAt: '32m ago',
    target: { codeId: 'c5', label: 'Booking Code SB3H5N8P' },
    reportedUser: USERS.find(u => u.id === 'u4'),
    reportedBy: 3,
    notes: 'Three users say this code was posted after the games had already kicked off — booking code timestamp doesn\'t match.',
  },
  {
    id: 'r2', status: 'pending', type: 'user', reason: 'Repeated spam posting', createdAt: '1h ago',
    target: { label: 'Profile: @gracey_odds' },
    reportedUser: USERS.find(u => u.id === 'u9'),
    reportedBy: 6,
    notes: 'Posting near-identical low-quality codes multiple times a day, several flagged as duplicates.',
  },
  {
    id: 'r3', status: 'pending', type: 'comment', reason: 'Abusive language', createdAt: '3h ago',
    target: { codeId: 'c3', label: 'Comment on SB1Z9C4R' },
    reportedUser: USERS.find(u => u.id === 'u8'),
    reportedBy: 2,
    notes: 'Comment directed insults at another user after a losing code.',
  },
  {
    id: 'r4', status: 'resolved', type: 'code', reason: 'Fake / never placed', createdAt: '1d ago', resolvedAction: 'Content removed',
    target: { codeId: 'c5', label: 'Booking Code SB3H5N8P' },
    reportedUser: USERS.find(u => u.id === 'u4'),
    reportedBy: 5,
    notes: 'Confirmed fake after checking bookmaker reference — code did not exist in SportyBet system.',
  },
  {
    id: 'r5', status: 'resolved', type: 'user', reason: 'Impersonation', createdAt: '2d ago', resolvedAction: 'Warning issued',
    target: { label: 'Profile: @sammy_sure10' },
    reportedUser: USERS.find(u => u.id === 'u8'),
    reportedBy: 1,
    notes: 'Display name closely mimicked a verified top poster. Warned and required to update handle.',
  },
];

/* Moderation action log, most recent first, keyed by user id. */
const MODERATION_LOG = {
  u4: [
    { action: 'Suspended (7 days)', admin: 'You', reason: 'Fake code confirmed (SB3H5N8P)', time: '1d ago' },
    { action: 'Warning issued', admin: 'You', reason: 'Low-quality repeated posting', time: '3w ago' },
  ],
  u9: [
    { action: 'Banned (permanent)', admin: 'You', reason: '7 community reports, repeated spam after 2 warnings', time: '2d ago' },
    { action: 'Warning issued', admin: 'You', reason: 'Duplicate spam codes', time: '1mo ago' },
  ],
  u8: [
    { action: 'Warning issued', admin: 'You', reason: 'Impersonation of verified poster', time: '2d ago' },
  ],
};

/* Admin-facing notifications — new reports, signups, and platform activity that needs attention. */
const ADMIN_NOTIFICATIONS = [
  { id: 'an1', type: 'report', icon: 'flag', iconClass: 'text-red-400', iconBg: 'bg-red-500/15', title: 'New report: Fake code', body: 'SB3H5N8P flagged by 3 users as never placed.', time: '32m ago', read: false },
  { id: 'an2', type: 'report', icon: 'flag', iconClass: 'text-red-400', iconBg: 'bg-red-500/15', title: 'New report: Repeated spam', body: '@gracey_odds flagged by 6 users.', time: '1h ago', read: false },
  { id: 'an3', type: 'signup', icon: 'user-plus', iconClass: 'text-emerald-400', iconBg: 'bg-emerald-500/15', title: '48 new signups today', body: 'Growth is up 8.2% week over week.', time: '3h ago', read: false },
  { id: 'an4', type: 'verified', icon: 'badge-check', iconClass: 'text-brand', iconBg: 'bg-brand/15', title: '3 posters auto-verified today', body: 'They crossed the win-rate and post-count thresholds.', time: '5h ago', read: true },
  { id: 'an5', type: 'system', icon: 'server', iconClass: 'text-gold', iconBg: 'bg-gold/15', title: 'Weekly moderation summary ready', body: '94% of reports resolved within 24 hours.', time: '1d ago', read: true },
];

function accountStatusBadge(status) {
  if (status === 'suspended') return { text: 'Suspended', cls: 'badge-pending' };
  if (status === 'banned') return { text: 'Revoked', cls: 'badge-lost' };
  return { text: 'Active', cls: 'badge-won' };
}
