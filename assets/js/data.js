/* Mock data shared across all pages. In a real app this would come from an API. */

const BOOKMAKERS = ['SportyBet', 'Bet9ja', '1xBet', 'BetKing', 'NairaBet'];

const CURRENT_USER = {
  id: 'u-me',
  name: 'Tobi Adekunle',
  handle: '@tobi_odds',
  avatar: 'https://i.pravatar.cc/150?img=12',
  city: 'Lagos',
  verified: true,
  streak: 4,
  bestStreak: 11,
  totalPosts: 58,
  winRate: 61,
  upvotes: 1240,
  rank: 7,
  joined: 'Jan 2024',
};

const USERS = [
  { id: 'u1', name: 'Emeka "The Oracle" Okafor', handle: '@oracle_emeka', avatar: 'https://i.pravatar.cc/150?img=33', verified: true, streak: 14, bestStreak: 19, totalPosts: 212, winRate: 78, upvotes: 9840, city: 'Abuja' },
  { id: 'u2', name: 'Blessing Uche', handle: '@blessingslips', avatar: 'https://i.pravatar.cc/150?img=45', verified: true, streak: 11, bestStreak: 15, totalPosts: 176, winRate: 74, upvotes: 8210, city: 'Port Harcourt' },
  { id: 'u3', name: 'Ibrahim Sule', handle: '@sure_ibrahim', avatar: 'https://i.pravatar.cc/150?img=14', verified: true, streak: 9, bestStreak: 13, totalPosts: 143, winRate: 69, upvotes: 6570, city: 'Kano' },
  { id: 'u4', name: 'Chidinma Okoro', handle: '@chichi_codes', avatar: 'https://i.pravatar.cc/150?img=47', verified: false, streak: 8, bestStreak: 12, totalPosts: 98, winRate: 66, upvotes: 4310, city: 'Enugu' },
  { id: 'u5', name: 'Kelechi Obi', handle: '@kelvin_bets', avatar: 'https://i.pravatar.cc/150?img=51', verified: true, streak: 7, bestStreak: 16, totalPosts: 134, winRate: 63, upvotes: 5120, city: 'Lagos' },
  { id: 'u6', name: 'Fatima Bello', handle: '@fatima_locks', avatar: 'https://i.pravatar.cc/150?img=48', verified: false, streak: 6, bestStreak: 9, totalPosts: 76, winRate: 60, upvotes: 3020, city: 'Kaduna' },
  { id: 'u7', name: CURRENT_USER.name, handle: CURRENT_USER.handle, avatar: CURRENT_USER.avatar, verified: true, streak: 4, bestStreak: 11, totalPosts: 58, winRate: 61, upvotes: 1240, city: 'Lagos', isMe: true },
  { id: 'u8', name: 'Samuel Etim', handle: '@sammy_sure10', avatar: 'https://i.pravatar.cc/150?img=15', verified: false, streak: 3, bestStreak: 8, totalPosts: 64, winRate: 55, upvotes: 1890, city: 'Uyo' },
  { id: 'u9', name: 'Grace Nwosu', handle: '@gracey_odds', avatar: 'https://i.pravatar.cc/150?img=49', verified: false, streak: 2, bestStreak: 7, totalPosts: 41, winRate: 52, upvotes: 980, city: 'Onitsha' },
  { id: 'u10', name: 'David Yakubu', handle: '@davido_slips', avatar: 'https://i.pravatar.cc/150?img=18', verified: false, streak: 1, bestStreak: 6, totalPosts: 33, winRate: 48, upvotes: 640, city: 'Jos' },
];

/* status: 'pending' | 'won' | 'lost' */
const CODES = [
  {
    id: 'c1',
    user: USERS[0],
    bookingCode: 'SB9X7K2M',
    bookmaker: 'SportyBet',
    status: 'won',
    postedAt: '2h ago',
    totalOdds: 24.5,
    stake: 2000,
    potentialWin: 49000,
    tip: 'Solid midweek Champions League combo. All home favourites in great form, banker is Man City to win convincingly.',
    games: [
      { home: 'Man City', away: 'Young Boys', market: '1X2', pick: 'Man City to Win', odds: 1.35 },
      { home: 'Bayern Munich', away: 'Galatasaray', market: '1X2', pick: 'Bayern to Win', odds: 1.28 },
      { home: 'Real Madrid', away: 'Braga', market: 'Over/Under', pick: 'Over 2.5 Goals', odds: 1.55 },
      { home: 'Arsenal', away: 'Sevilla', market: 'BTTS', pick: 'Both Teams to Score', odds: 1.75 },
      { home: 'PSG', away: 'Newcastle', market: '1X2', pick: 'PSG to Win', odds: 1.40 },
    ],
    upvotes: 842,
    downvotes: 36,
    comments: [
      { id: 'cm1', user: USERS[4], text: 'Banked this one, thank you Oracle! 🔥', time: '1h ago', likes: 22 },
      { id: 'cm2', user: USERS[7], text: 'This man never misses honestly', time: '45m ago', likes: 14 },
    ],
  },
  {
    id: 'c2',
    user: USERS[1],
    bookingCode: 'SB4T8L1Q',
    bookmaker: 'Bet9ja',
    status: 'won',
    postedAt: '4h ago',
    totalOdds: 12.8,
    stake: 1000,
    potentialWin: 12800,
    tip: 'NPFL weekend banker + 2 EPL locks. Low risk, steady returns.',
    games: [
      { home: 'Remo Stars', away: 'Enyimba', market: '1X2', pick: 'Remo Stars to Win', odds: 1.90 },
      { home: 'Liverpool', away: 'Brentford', market: '1X2', pick: 'Liverpool to Win', odds: 1.45 },
      { home: 'Man Utd', away: 'Everton', market: 'Double Chance', pick: '1X', odds: 1.30 },
    ],
    upvotes: 611,
    downvotes: 19,
    comments: [
      { id: 'cm3', user: USERS[8], text: 'Blessing with another clean slip 👏', time: '2h ago', likes: 9 },
    ],
  },
  {
    id: 'c3',
    user: USERS[2],
    bookingCode: 'SB1Z9C4R',
    bookmaker: '1xBet',
    status: 'pending',
    postedAt: '25m ago',
    totalOdds: 38.2,
    stake: 500,
    potentialWin: 19100,
    tip: 'Weekend accumulator, 6 games across top 5 leagues. High odds play, stake small.',
    games: [
      { home: 'Chelsea', away: 'Fulham', market: '1X2', pick: 'Chelsea to Win', odds: 1.6 },
      { home: 'Inter Milan', away: 'Lazio', market: '1X2', pick: 'Inter to Win', odds: 1.5 },
      { home: 'Atletico Madrid', away: 'Getafe', market: '1X2', pick: 'Atletico to Win', odds: 1.4 },
      { home: 'Dortmund', away: 'Bochum', market: 'Over/Under', pick: 'Over 2.5 Goals', odds: 1.5 },
      { home: 'Marseille', away: 'Nice', market: 'BTTS', pick: 'Both Teams to Score', odds: 1.7 },
      { home: 'Ajax', away: 'Utrecht', market: '1X2', pick: 'Ajax to Win', odds: 1.35 },
    ],
    upvotes: 288,
    downvotes: 12,
    comments: [
      { id: 'cm4', user: USERS[9], text: 'Rolling with this one today', time: '10m ago', likes: 3 },
    ],
  },
  {
    id: 'c4',
    user: USERS[4],
    bookingCode: 'SB7Y2W6D',
    bookmaker: 'BetKing',
    status: 'pending',
    postedAt: '1h ago',
    totalOdds: 6.4,
    stake: 3000,
    potentialWin: 19200,
    tip: '2-game safety combo for the risk-averse. Both banker level picks.',
    games: [
      { home: 'Barcelona', away: 'Alaves', market: '1X2', pick: 'Barcelona to Win', odds: 1.2 },
      { home: 'Bayer Leverkusen', away: 'Heidenheim', market: '1X2', pick: 'Leverkusen to Win', odds: 1.3 },
    ],
    upvotes: 154,
    downvotes: 8,
    comments: [],
  },
  {
    id: 'c5',
    user: USERS[3],
    bookingCode: 'SB3H5N8P',
    bookmaker: 'NairaBet',
    status: 'lost',
    postedAt: '1d ago',
    totalOdds: 45.0,
    stake: 500,
    potentialWin: 22500,
    tip: 'High risk 7-game acca. Did not go our way this time, back tomorrow with a fresh one.',
    games: [
      { home: 'Villarreal', away: 'Betis', market: '1X2', pick: 'Villarreal to Win', odds: 1.6 },
      { home: 'Monaco', away: 'Lille', market: '1X2', pick: 'Monaco to Win', odds: 1.5 },
      { home: 'Porto', away: 'Braga', market: '1X2', pick: 'Porto to Win', odds: 1.4 },
    ],
    upvotes: 97,
    downvotes: 64,
    comments: [
      { id: 'cm5', user: USERS[6], text: 'Unlucky, Braga equalized on 89 mins smh', time: '20h ago', likes: 5 },
    ],
  },
  {
    id: 'c6',
    user: USERS[5],
    bookingCode: 'SB6M1J3F',
    bookmaker: 'SportyBet',
    status: 'won',
    postedAt: '6h ago',
    totalOdds: 9.3,
    stake: 1500,
    potentialWin: 13950,
    tip: 'Small and steady. 3 correct score bankers from last night.',
    games: [
      { home: 'Wolves', away: 'Burnley', market: '1X2', pick: 'Wolves to Win', odds: 1.5 },
      { home: 'Napoli', away: 'Empoli', market: '1X2', pick: 'Napoli to Win', odds: 1.4 },
      { home: 'Benfica', away: 'Estoril', market: '1X2', pick: 'Benfica to Win', odds: 1.35 },
    ],
    upvotes: 402,
    downvotes: 21,
    comments: [],
  },
  {
    id: 'c7',
    user: USERS[7],
    bookingCode: 'SB2K4V9X',
    bookmaker: 'Bet9ja',
    status: 'pending',
    postedAt: '35m ago',
    totalOdds: 15.6,
    stake: 1000,
    potentialWin: 15600,
    tip: 'Testing my luck with a mid-odds combo tonight, join if you like it.',
    games: [
      { home: 'Sevilla', away: 'Valencia', market: '1X2', pick: 'Draw', odds: 3.2 },
      { home: 'Roma', away: 'Torino', market: '1X2', pick: 'Roma to Win', odds: 1.7 },
      { home: 'Ajax', away: 'PSV', market: 'BTTS', pick: 'Both Teams to Score', odds: 1.65 },
    ],
    upvotes: 63,
    downvotes: 15,
    comments: [],
  },
];

/* Streak history for profile heatmap style timeline: 'W' win, 'L' loss, 'P' pending */
const STREAK_HISTORY = ['W','W','W','W','L','W','W','P','W','W','L','W','W','W','P','W','L','W','W','W'];

/* Notification feed for the current user — code results, social activity, streaks, and moderation notices. */
const NOTIFICATIONS = [
  { id: 'n1', type: 'code_won', icon: 'check-circle-2', iconClass: 'text-emerald-400', iconBg: 'bg-emerald-500/15', title: 'Your code SB9X7K2M just won!', body: 'All 5 games hit — ₦49,000 payout.', time: '12m ago', read: false },
  { id: 'n2', type: 'streak', icon: 'flame', iconClass: 'text-orange-400', iconBg: 'bg-orange-500/15', title: "You're on a 4-code winning streak", body: 'Post another winner to keep it alive 🔥', time: '1h ago', read: false },
  { id: 'n3', type: 'comment', icon: 'message-circle', iconClass: 'text-brand', iconBg: 'bg-brand/15', title: 'Kelechi Obi commented on your code', body: '"Banked this one, thank you!"', time: '2h ago', read: false },
  { id: 'n4', type: 'vote', icon: 'thumbs-up', iconClass: 'text-brand', iconBg: 'bg-brand/15', title: 'Your code just crossed 800 upvotes', body: 'SB9X7K2M is trending on the home feed.', time: '3h ago', read: true },
  { id: 'n5', type: 'rank', icon: 'trophy', iconClass: 'text-gold', iconBg: 'bg-gold/15', title: 'You climbed to #7 on the leaderboard', body: 'Up 2 spots from last week — keep posting.', time: '1d ago', read: true },
  { id: 'n6', type: 'follow', icon: 'user-plus', iconClass: 'text-blue-400', iconBg: 'bg-blue-500/15', title: 'Fatima Bello started following you', body: 'You now have 892 followers.', time: '1d ago', read: true },
  { id: 'n7', type: 'moderation', icon: 'shield-alert', iconClass: 'text-gold', iconBg: 'bg-gold/15', title: 'A code you posted was reported', body: 'Under community review — no action needed yet.', time: '2d ago', read: true },
];

function timeAgoBadgeColor(status) {
  if (status === 'won') return 'badge-won';
  if (status === 'lost') return 'badge-lost';
  return 'badge-pending';
}

function formatNaira(n) {
  return '₦' + n.toLocaleString('en-NG');
}
