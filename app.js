/* =====================================================================
   OUR 2026 WRAPPED & BLESSED 2027 — Interactive Love Story & Game
   Soundtrack: Forevermore — Juris (local MP3 first, YouTube IFrame fallback)
   ===================================================================== */

const ALL_MEDIA = [
  { id: 'm1', type: 'photo', src: 'img/Snapchat-546098939.jpg', date: 'Hall of Fame', title: 'Hearts Over Our Heads', caption: 'Even Snapchat drew hearts above us because it knew. Officially my #1 frame of 2026 — zero appeals accepted.', tease: 'Look at those smiles… yeah, Empress, we’re stuck together forevermore.' },
  { id: 'm2', type: 'photo', src: 'img/20260918_215956.jpg', date: 'Sep 18, 2026 • 9:59 PM', title: 'Two Jerseys, One Team', caption: 'Black-and-gold jersey meets NY hoodie — late-night selfie proof that my favorite place on earth is literally right next to you.', tease: 'Transfer market status: completely off-limits. 100% signed to the Empress.' },
  { id: 'm3', type: 'photo', src: 'img/20261028_192929.jpg', date: 'Oct 28, 2026 • Bouquet Night', title: 'Roses: 1 • Empress: 1,000', caption: 'Seeing you hug those pink and red roses with that giant grin is a core memory I’ll replay every time I need instant joy.', tease: 'Spoiler: the florist called to say you outshined the whole bouquet.' },
  { id: 'm4', type: 'photo', src: 'img/Snapchat-1278475427.jpg', date: 'Oct 28, 2026 • 7:41 AM VHS', title: 'Retro Empress Energy', caption: 'Vintage VHS filter, timeless royalty. Holding flowers like you casually own the whole movie.', tease: 'Doctor’s note: staring at this photo causes butterflies and spontaneous smiling.' },
  { id: 'm5', type: 'photo', src: 'img/Snapchat-230587612.jpg', date: 'Oct 28, 2026 • Caught Laughing', title: 'Shy Empress Detected!', caption: 'Tried to look away and act mysterious — still got caught dropping the cutest laugh of the entire year.', tease: 'Caught in 4K blushing because of me. Your lawyer can’t save you now!' },
  { id: 'm6', type: 'photo', src: 'img/Snapchat-663788940.jpg', date: 'May 27, 2026 • 11:18 AM', title: 'DJ Empress Mode', caption: 'Red headphones, black beanie, world-class pout. Officially ignoring the rest of the world and taking over my thoughts since May.', tease: 'Be honest: were you listening to music or plotting how to tease me next?' },
  { id: 'm7', type: 'photo', src: 'img/20261017_155354.jpg', date: 'Oct 17, 2026 • 3:53 PM', title: 'Peace Sign, High Blood Pressure', caption: 'Casual balcony flex turning an ordinary afternoon into a full magazine cover.', tease: 'The skyline worked so hard… just for you to steal 100% of the spotlight.' },
  { id: 'm8', type: 'photo', src: 'img/20261128_180439.jpg', date: 'Nov 28, 2026 • 6:04 PM', title: 'Adventure 89 • CEO of Drip', caption: 'Hat tilted, shades on, attitude lethal. My Empress really wakes up and chooses perfection like it’s light work.', tease: 'Please leave at least 5% of the swag for the rest of humanity.' },
  { id: 'm9', type: 'photo', src: 'img/Snapchat-1981351579.jpg', date: 'Chaos Archive', title: 'Certified Goofball Queen', caption: 'Five seconds ago you looked like royalty. Five seconds later? Full playful tongue-out menace. And I love both equally.', tease: 'Ten out of ten — still kissing that goofy face on sight.' },
  { id: 'm10', type: 'video', src: 'vid/2026-11-15-141646006.mp4', date: 'Nov 15, 2026 • 2:16 PM', title: 'Two Thumbs Up for Us', caption: 'Official documentary evidence that surviving each other’s jokes all year deserves a standing ovation.', tease: 'Academy Award for Best Unscripted Couple Comedy goes to… US!' },
  { id: 'm11', type: 'photo', src: 'img/20261114_153144.jpg', date: 'Nov 14, 2026 • 3:31 PM', title: 'Empress’s Loyal Subject', caption: 'Wait, pause! Had to sneak one solo frame so you remember what a suspiciously handsome package deal came with 2026.', tease: 'No shame — admit you zoomed in on the red flannel 😉' },
  { id: 'm12', type: 'photo', src: 'img/Snapchat-759057320.jpg', date: 'Dec 2026 • Shades On', title: 'Cool Vibes & Soft Hearts', caption: 'Hiding behind shades pretending to be tough… while being completely soft for one girl.', tease: 'Verdict: looks cool, actually hopelessly whipped for the Empress.' },
  { id: 'm13', type: 'photo', src: 'img/Snapchat-757655865.jpg', date: 'Dec 25, 2026 • 12:43 PM', title: 'The Thanksgiving Prayer', caption: 'Hands together thanking God for keeping us blessed in 2026 — and asking Him to keep my Empress laughing at my bad jokes in 2027.', tease: 'Amen? Amen! Double blessings incoming.' },
  { id: 'm14', type: 'photo', src: 'img/Snapchat-1875030648.jpg', date: 'Cozy Nights Dept.', title: 'Head-Tilt Sanctuary', caption: 'No VIP club, no fancy reservation — just quiet closeness that heals an entire stressful week in seconds.', tease: 'Five-star hotel review: best company in the galaxy.' },
  { id: 'm15', type: 'photo', src: 'img/Snapchat-1147383139.jpg', date: 'Cozy Archive', title: 'Red Headphones Club', caption: 'Two people looking effortlessly unbothered, dangerously cute, and deeply blessed together.', tease: 'Competition status: not even on the radar.' },
  { id: 'm16', type: 'photo', src: 'img/Snapchat-686848649.jpg', date: 'Core Memory', title: 'Cheek Lean Monopoly', caption: 'One little grin from you right beside me instantly deletes every worry on my mind.', tease: 'Warning: this photo lives rent-free in my head 24/7.' },
  { id: 'm17', type: 'photo', src: 'img/Snapchat-49467681.jpg', date: 'Throwback Gold', title: 'Where My Peace Lives', caption: 'Every picture of us feels like exhaling after a long day. Here’s to a thousand more in 2027.', tease: 'I plead guilty to staring at this picture too long.' },
  { id: 'm18', type: 'photo', src: 'img/Snapchat-1456334754.jpg', date: 'Close-Up Drop', title: 'Professional Photobomber', caption: 'Just casually sneaking into frame behind the prettiest face in the room like it’s my full-time job.', tease: 'Job perks: unlimited access to your smile.' },
  { id: 'm19', type: 'photo', src: 'img/Snapchat-1775189498.jpg', date: 'Floral Shirt Chronicles', title: 'Serious Face Failed', caption: 'I tried my absolute hardest to stay composed while you brought peak chaos energy. Lasted 0.4 seconds.', tease: 'Never stop being delightfully weird with me, Empress.' },
  { id: 'm20', type: 'photo', src: 'img/Snapchat-900183154.jpg', date: 'Joy Archive', title: '100-Watt Empress Smile', caption: 'If happiness ever asked for a passport photo, it would literally hand over this exact selfie.', tease: 'Careful, you’re blinding the camera with all that joy!' },
  { id: 'm21', type: 'video', src: 'vid/Snapchat-2027625046.mp4', date: 'Favorite 5 Seconds', title: 'The “Forevermore” Loop', caption: 'Five seconds that explain my entire 2026 heart better than a 50-page book ever could.', tease: 'Replay count: classified for national security reasons.' },
  { id: 'm22', type: 'photo', src: 'img/20261225_150103.jpg', date: 'Dec 25, 2026 • 3:01 PM', title: 'Fast & Fabulous Drift', caption: 'Christmas Day arcade takeover! Fastest heart-stealer on the neon racing track.', tease: 'Confession time: did you actually beat me or was I distracted by you?' },
  { id: 'm23', type: 'photo', src: 'img/Snapchat-1086523444.jpg', date: 'Dec 25, 2026 • Neon Glow', title: 'Pink Jacket, Brighter Aura', caption: 'Outshining every neon arcade light in the building without even trying.', tease: 'High score unlocked: Owner of My Entire Heart.' },
  { id: 'm24', type: 'photo', src: 'img/Snapchat-1349010148.jpg', date: 'Dec 25, 2026 • Victory Lap', title: 'Champion of 2026', caption: 'Standing tall after winning the year — and warming up to conquer every single goal in 2027.', tease: 'Next stop: doubling the wins together.' },
  { id: 'm25', type: 'photo', src: 'img/Snapchat-871445519.jpg', date: 'Dec 25, 2026 • Split Drop', title: 'Christmas Power Couple', caption: 'His calm prayer + her neon sparkle = the exact formula we’re bringing straight into 2027.', tease: 'Couple of the Year? Keep the trophy, we already have each other.' }
];

const MEDIA_MAP = Object.fromEntries(ALL_MEDIA.map(m => [m.id, m]));

const WRAP_SLIDES = [
  {
    tag: 'RECAP 01 • OUR STORY',
    headline: '2026 looked <span class="text-gradient">unbelievably good</span> on us.',
    text: 'Out of all the days, all the noise, and all the unexpected twists this year — you stayed my favorite part of every single one.',
    stat: '💗 365 Days • 100% Grateful for You',
    bg: 'img/Snapchat-546098939.jpg',
    layout: 'trio',
    items: ['m1', 'm2', 'm17'],
    teaseBtn: { label: 'Psst… tap for a secret confession', modal: { type: 'note', emoji: '🫣', eyebrow: 'CONFESSION #1', title: 'Okay fine, I’ll admit it…', message: 'Every single time my phone lights up with your name, I literally smile like a fool even when I try to act cool.', tease: 'There. Now you know my weakness.' } }
  },
  {
    tag: 'RECAP 02 • BEST SMILE AWARD',
    headline: 'Flowers tried to compete. <span class="text-gradient">You won effortlessly.</span>',
    text: 'October 28th reminded me how easy it is to fall in love with you all over again. One smile from you beats a whole garden.',
    stat: '💐 Cutest Reaction of 2026',
    bg: 'img/Snapchat-1278475427.jpg',
    layout: 'trio',
    items: ['m4', 'm3', 'm5'],
    teaseBtn: { label: 'Click if you deserve more flowers', modal: { type: 'note', emoji: '🌹', eyebrow: 'OFFICIAL PROMISE', title: 'Claim Accepted!', message: 'In 2027, expect way more flowers, way more surprises, and way more reasons to flash that gorgeous smile.', tease: 'Screenshot this as binding legal proof 😉' } }
  },
  {
    tag: 'RECAP 03 • CERTIFIED ICON',
    headline: 'Empress energy, <span class="text-gradient">all year long.</span>',
    text: 'From red-headphone pouts to rooftop peace signs to fearless drip — you kept the bar impossibly high all through 2026.',
    stat: '👑 Zero Bad Angles Detected',
    bg: 'img/20261128_180439.jpg',
    layout: 'quad',
    items: ['m6', 'm7', 'm8', 'm9'],
    teaseBtn: { label: 'Who is my favorite trouble-maker?', modal: { type: 'photo', mediaId: 'm9' } }
  },
  {
    tag: 'RECAP 04 • REEL #1',
    headline: 'Our goofy era <span class="text-gradient">deserves an Oscar.</span>',
    text: 'Press play on the smiles! Thank you for being my safe place to laugh loud, act silly, and just be completely myself.',
    stat: '🎬 Top Played Memory • Nov 15, 2026',
    bg: 'img/Snapchat-900183154.jpg',
    layout: 'video',
    videoId: 'm10',
    teaseBtn: { label: 'Tap to pop a bonus clip review', modal: { type: 'note', emoji: '🏆', eyebrow: 'CRITIC REVIEW', title: '5 / 5 Stars — Instant Classic', message: '“Zero plot, maximum chemistry, unbelievably cute leads. Would gladly watch them together for the next 80 years.”', tease: '— Literally everyone who sees us.' } }
  },
  {
    tag: 'RECAP 05 • BONUS INTERLUDE',
    headline: 'Let’s give your guy <span class="text-gradient">a tiny spotlight too.</span>',
    text: 'Don’t laugh! I’m thanking God for 2026, praying for our 2027, and reminding you that you’re stuck with this guy.',
    stat: '🙏 Thankful • Blessed • Yours',
    bg: 'img/Snapchat-757655865.jpg',
    layout: 'trio',
    items: ['m11', 'm12', 'm13'],
    teaseBtn: { label: 'Admit I look good in red 😏', modal: { type: 'note', emoji: '😎', eyebrow: 'CAUGHT YOU', title: 'Aha! Knew you clicked it!', message: 'You couldn’t resist clicking that button, could you? Good — because I’m all yours in 2027 too.', tease: 'Okay okay, you’re still cuter. Barely. Just kidding — by a mile.' } }
  },
  {
    tag: 'RECAP 06 • OUR COZY SIDE',
    headline: 'Quiet nights &amp; <span class="text-gradient">loud laughter.</span>',
    text: 'My favorite memories weren’t always loud or fancy — they were sitting close, leaning in, teasing each other, and feeling completely at home.',
    stat: '🫂 Cozy Level: Off the Charts',
    bg: 'img/Snapchat-686848649.jpg',
    layout: 'six',
    items: ['m14', 'm15', 'm16', 'm18', 'm19', 'm20'],
    teaseBtn: { label: 'Steal a virtual hug right now', modal: { type: 'note', emoji: '🤗', eyebrow: 'DELIVERY COMPLETE', title: 'Giant Squeeze Delivered!', message: 'Whenever you miss me, remember this exact vibe — warm, safe, silly, and deeply loved.', tease: 'Redeemable for 100 real hugs in person.' } }
  },
  {
    tag: 'RECAP 07 • REEL #2',
    headline: 'Five seconds that <span class="text-gradient">sum up my heart.</span>',
    text: 'If someone asked me what peace, joy, and partnership feel like, I wouldn’t write an essay — I’d just show them this clip.',
    stat: '♾️ Replay Status: Forevermore',
    bg: 'img/Snapchat-49467681.jpg',
    layout: 'video',
    videoId: 'm21',
    teaseBtn: { label: 'Pop our soundtrack secret', modal: { type: 'note', emoji: '🎵', eyebrow: 'SOUNDTRACK NOTE', title: 'Why “Forevermore”?', message: 'Because you walked into my ordinary days and quietly turned them into the greatest love song of my life.', tease: 'Listen closely… every lyric makes me think of you.' } }
  },
  {
    tag: 'RECAP 08 • CHRISTMAS FINALE',
    headline: 'Ending 2026 in <span class="text-gradient">pure neon joy.</span>',
    text: 'Christmas Day arcade runs, glowing smiles, and grateful hearts — the absolute best way to close a chapter and race straight into 2027.',
    stat: '🎄 Dec 25, 2026 • Core Memory Locked',
    bg: 'img/20261225_150103.jpg',
    layout: 'quad',
    items: ['m22', 'm23', 'm24', 'm25'],
    teaseBtn: { label: 'Pop a Christmas secret!', modal: { type: 'photo', mediaId: 'm22' } }
  },
  {
    tag: 'RECAP 09 • NEXT LEVEL',
    headline: 'Ready for <span class="text-gradient">blessed 2027?</span>',
    text: 'Thank you for every moment of 2026. Next stop: pop open all 16 hidden secrets in the Surprise Game, then break the golden wax seal for my letter!',
    stat: '✨ 2027: Prosperous • Blessed • Goals Achieved',
    bg: 'img/Snapchat-546098939.jpg',
    layout: 'finale',
    teaseBtn: null
  }
];

const MYSTERY_CARDS = [
  { id: 'c1', cat: 'photo', emoji: '👀', prompt: 'Don’t click this one…', mediaId: 'm1', tilt: '-1.5deg' },
  { id: 'c2', cat: 'note', emoji: '💌', prompt: 'A secret I kept all year', title: 'I Fall For You Daily', message: 'Thank you for sticking with me through the highs, lows, and crazy moments of 2026. You genuinely made me a happier, better man.', tease: 'Don’t pretend your heart didn’t just melt.' },
  { id: 'c3', cat: 'photo', emoji: '🌹', prompt: 'Steal a peek at beauty', mediaId: 'm4', tilt: '1.4deg' },
  { id: 'c4', cat: 'video', emoji: '🎬', prompt: 'Evidence of us being goofy', mediaId: 'm10', tilt: '-1.1deg' },
  { id: 'c5', cat: 'note', emoji: '😏', prompt: 'Warning: may cause blushing', title: 'Top 3 Things About You', message: '1. That smile that ruins my focus instantly.\n2. Your loyal, warm, precious heart.\n3. The fact that somehow… you chose ME.', tease: 'Blush count just went up, didn’t it?' },
  { id: 'c6', cat: 'photo', emoji: '🎧', prompt: 'Certified cutie alert', mediaId: 'm6', tilt: '1.6deg' },
  { id: 'c7', cat: 'photo', emoji: '🏎️', prompt: 'Our Christmas speedrun', mediaId: 'm22', tilt: '-1.6deg' },
  { id: 'c8', cat: 'note', emoji: '🙏', prompt: 'My biggest prayer for us', title: 'Blessed & Unstoppable 2027', message: 'I pray that 2027 crowns every effort we make with prosperity, favor, peace of mind, strong health, and goals achieved beyond what we imagined.', tease: 'Amen & claim it with me! ✨' },
  { id: 'c9', cat: 'photo', emoji: '🤍', prompt: 'My safe place in one frame', mediaId: 'm2', tilt: '1.2deg' },
  { id: 'c10', cat: 'video', emoji: '💫', prompt: '5 seconds of pure love', mediaId: 'm21', tilt: '-1.4deg' },
  { id: 'c11', cat: 'photo', emoji: '😎', prompt: 'Who’s this handsome guy?', mediaId: 'm11', tilt: '1.5deg' },
  { id: 'c12', cat: 'note', emoji: '🎁', prompt: 'Open if you miss me', title: 'Instant Love Voucher', message: 'Good for: 1 forehead kiss, 1 tight hug that lasts way too long, 1 date night of your choice, and unlimited teasing from yours truly.', tease: 'No expiration date. Ever.' },
  { id: 'c13', cat: 'photo', emoji: '🔥', prompt: 'Warning: extreme drip', mediaId: 'm8', tilt: '-1.3deg' },
  { id: 'c14', cat: 'photo', emoji: '😘', prompt: 'Caught leaning in', mediaId: 'm16', tilt: '1.4deg' },
  { id: 'c15', cat: 'note', emoji: '🥂', prompt: 'Our 2027 cheat code', title: 'Team Us Wins Everything', message: 'No matter how big our goals look in 2027, we’re backing each other up, celebrating every win, and glowing all the way through.', tease: 'Power couple loading… 99% complete!' },
  { id: 'c16', cat: 'photo', emoji: '🎄', prompt: 'Ending the year glowing', mediaId: 'm25', tilt: '-1.2deg' }
];

const DEFAULT_GOALS = [
  { icon: '🙏', title: 'A Blessed Year', desc: 'Covered in grace, peace, divine protection, and steady favor in every season of 2027.' },
  { icon: '💰', title: 'Prosperity & Growth', desc: 'Overflowing opportunities, financial breakthroughs, and big wins for both of us.' },
  { icon: '🎯', title: 'Goals Achieved', desc: 'Turning every private prayer, plan, and dream into real milestones we celebrate together.' },
  { icon: '💖', title: 'Deeper Love & Laughter', desc: 'More dates, more silly videos, more flowers, and choosing each other every single day.' },
  { icon: '🌿', title: 'Health & Soft Peace', desc: 'Strong bodies, calm minds, joyful mornings, and zero unnecessary stress.' },
  { icon: '✈️', title: 'New Adventures', desc: 'Fresh memories, new places explored, and a camera roll even fuller than 2026.' }
];

const BUBBLE_TEXTS = [
  'Psst Empress! 👑', 'Secret! 👀', 'Blush alert! 😏', 'Pop me! ✨',
  'Tiny hug 🤗', '2027 wish 🌟', 'Peek inside 🎁', 'Miss you! 💕'
];

const EMPRESS_AWARDS = [
  { icon: '💐', title: 'Best Bouquet Smile', date: 'Oct 28, 2026', note: 'Outshined a whole bunch of roses effortlessly.', mediaId: 'm4' },
  { icon: '🎧', title: 'Most Iconic Pout', date: 'May 27, 2026', note: 'Red headphones + beanie hall of fame.', mediaId: 'm6' },
  { icon: '🎬', title: 'Best Goofy Duet', date: 'Nov 15, 2026', note: 'Two thumbs up for surviving each other’s jokes.', mediaId: 'm10' },
  { icon: '🧢', title: 'CEO of Drip (89)', date: 'Nov 28, 2026', note: 'Effortless royalty on a random Friday.', mediaId: 'm8' },
  { icon: '🏎️', title: 'Arcade Drift Queen', date: 'Dec 25, 2026', note: 'Stole the neon track & my heart.', mediaId: 'm22' },
  { icon: '👑', title: 'Undefeated Partner', date: 'All 365 Days', note: 'My favorite smile from Jan to Dec.', mediaId: 'm1' }
];

// ==================== STATE ====================
const state = {
  entered: false,
  currentSlide: 0,
  autoPlay: true,
  slideDuration: 6800,
  slideTimerStart: 0,
  rafId: null,
  unlockedIds: new Set(),
  blushScore: 0,
  popMode: true,
  bubbleTimer: null,
  letterOpened: false,
  activeFilter: 'all',
  customWishes: [],
  // Music
  musicMode: 'none', // 'local' | 'youtube'
  isPlaying: false,
  ytPlayer: null,
  ytReady: false,
  ytVideoIds: ['wB5skEiNZF0', 'sdF6Dn5ahbM'],
  ytIndex: 0,
  userPaused: false,
  needsUnmute: false
};

// Load saved progress gently
try {
  const saved = JSON.parse(localStorage.getItem('love2026_state') || '{}');
  if (Array.isArray(saved.unlocked)) saved.unlocked.forEach(id => state.unlockedIds.add(id));
  if (typeof saved.blush === 'number') state.blushScore = saved.blush;
  if (Array.isArray(saved.wishes)) state.customWishes = saved.wishes;
} catch { /* ignore */ }

function persistState() {
  try {
    localStorage.setItem('love2026_state', JSON.stringify({
      unlocked: [...state.unlockedIds],
      blush: state.blushScore,
      wishes: state.customWishes
    }));
  } catch { /* ignore */ }
}

// ==================== TINY PLAYFUL WEB AUDIO POP ====================
let sfxCtx = null;
function playPopChime() {
  try {
    if (!sfxCtx) sfxCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (sfxCtx.state === 'suspended') sfxCtx.resume();
    const now = sfxCtx.currentTime;
    const osc = sfxCtx.createOscillator();
    const gain = sfxCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(sfxCtx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  } catch { /* ignore */ }
}

// ==================== CANVAS FX: STARS, CONFETTI, HEARTS, FIREWORKS ====================
const canvas = document.getElementById('fx-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let ambientStars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  ambientStars = Array.from({ length: 42 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.6 + 0.5,
    a: Math.random() * 0.6 + 0.2,
    s: Math.random() * 0.008 + 0.003,
    p: Math.random() * Math.PI * 2
  }));
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function spawnBurst(x, y, count = 42, hearts = false) {
  const palette = ['#f3c98b', '#ffe5be', '#ff6b93', '#ffb3c6', '#a77dff', '#fff8f3'];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 7 + 2.2;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (Math.random() * 2.5 + 1),
      size: hearts ? Math.random() * 10 + 9 : Math.random() * 6 + 3,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 1,
      decay: Math.random() * 0.015 + 0.01,
      gravity: 0.14,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      heart: hearts || Math.random() < 0.28
    });
  }
}

function launchFireworksShow() {
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      const x = canvas.width * (0.18 + Math.random() * 0.64);
      const y = canvas.height * (0.16 + Math.random() * 0.36);
      spawnBurst(x, y, 56, i % 2 === 0);
      playPopChime();
    }, i * 320);
  }
}

function drawHeart(x, y, size, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(0, s * 0.6);
  ctx.bezierCurveTo(-s * 1.2, -s * 0.2, -s * 1.2, -s * 1.1, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 1.2, -s * 1.1, s * 1.2, -s * 0.2, 0, s * 0.6);
  ctx.fill();
  ctx.restore();
}

function tickCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Subtle twinkling stars
  const t = performance.now();
  for (const st of ambientStars) {
    const twinkle = st.a + Math.sin(t * st.s + st.p) * 0.25;
    ctx.beginPath();
    ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 229, 190, ${Math.max(0.05, twinkle)})`;
    ctx.fill();
  }

  // Active particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.99;
    p.rot += p.vrot;
    p.life -= p.decay;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    if (p.heart) {
      drawHeart(p.x, p.y, p.size, p.color, p.life);
    } else {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }
  }
  requestAnimationFrame(tickCanvas);
}
tickCanvas();

// ==================== MUSIC ENGINE: FOREVERMORE — JURIS ====================
const localAudio = document.getElementById('local-audio');
const vinylDisc = document.getElementById('vinyl-disc');
const eqBars = document.getElementById('eq-bars');
const musicLabel = document.getElementById('music-state-label');

function updateMusicUI(playing, subtitle) {
  state.isPlaying = playing;
  vinylDisc.classList.toggle('spinning', playing);
  eqBars.classList.toggle('playing', playing);
  if (subtitle) musicLabel.textContent = subtitle;
  else musicLabel.textContent = playing ? 'Juris • Playing ♪' : 'Juris • Paused';
}

function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    createYTPlayer();
    return;
  }
  if (document.getElementById('yt-api-script')) return;
  const tag = document.createElement('script');
  tag.id = 'yt-api-script';
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.onerror = () => {
    updateMusicUI(false, 'Juris • Add MP3');
  };
  document.head.appendChild(tag);
}

window.onYouTubeIframeAPIReady = function () {
  createYTPlayer();
};

function isYTActuallyAudible() {
  if (!state.ytPlayer || !state.ytReady) return false;
  try {
    return state.ytPlayer.getPlayerState() === 1 && !state.ytPlayer.isMuted();
  } catch {
    return false;
  }
}

function unmuteAndPlayYT() {
  if (!state.ytPlayer || !state.ytReady) return false;
  try {
    state.ytPlayer.unMute();
    state.ytPlayer.setVolume(90);
    state.ytPlayer.playVideo();
    state.needsUnmute = false;
    return true;
  } catch {
    return false;
  }
}

function createYTPlayer() {
  if (state.ytPlayer) return;
  const videoId = state.ytVideoIds[state.ytIndex];
  const playerVars = {
    autoplay: 1,
    controls: 0,
    disablekb: 1,
    fs: 0,
    loop: 1,
    playlist: videoId,
    playsinline: 1,
    rel: 0,
    enablejsapi: 1
  };
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    playerVars.origin = window.location.origin;
  }
  try {
    state.ytPlayer = new window.YT.Player('yt-player', {
      height: '124',
      width: '220',
      host: 'https://www.youtube.com',
      videoId,
      playerVars,
      events: {
        onReady: (ev) => {
          state.ytReady = true;
          state.musicMode = 'youtube';
          const iframe = ev.target.getIframe && ev.target.getIframe();
          if (iframe) {
            iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
            iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
          }
          ev.target.unMute();
          ev.target.setVolume(90);
          if (!state.userPaused) {
            ev.target.playVideo();
            // Verify unmuted playback actually started; if blocked, wait for next tap to unmute
            setTimeout(() => {
              if (state.userPaused) return;
              if (isYTActuallyAudible()) {
                state.needsUnmute = false;
                updateMusicUI(true, 'Juris • Playing ♪');
              } else {
                // Start silently ready ONLY as standby, and clearly keep unlock listener armed!
                state.needsUnmute = true;
                try {
                  ev.target.mute();
                  ev.target.playVideo();
                } catch { /* ignore */ }
                updateMusicUI(false, 'Juris • Tap for Sound');
              }
            }, 900);
          }
        },
        onStateChange: (ev) => {
          if (ev.data === 1) {
            const muted = ev.target.isMuted && ev.target.isMuted();
            if (muted) {
              state.needsUnmute = true;
              updateMusicUI(false, 'Juris • Tap for Sound');
            } else {
              state.needsUnmute = false;
              updateMusicUI(true, 'Juris • Playing ♪');
            }
          } else if (ev.data === 2) {
            updateMusicUI(false, 'Juris • Paused');
          } else if (ev.data === 0 && state.ytPlayer) {
            state.ytPlayer.seekTo(0);
            state.ytPlayer.playVideo();
          }
        },
        onError: () => {
          // Try backup verified Forevermore - Juris ID
          if (state.ytIndex < state.ytVideoIds.length - 1) {
            state.ytIndex++;
            const nextId = state.ytVideoIds[state.ytIndex];
            try {
              state.ytPlayer.loadVideoById({ videoId: nextId, startSeconds: 0 });
              state.ytPlayer.unMute();
              state.ytPlayer.setVolume(90);
            } catch { /* ignore */ }
          } else {
            updateMusicUI(false, 'Juris • Standby');
          }
        }
      }
    });
  } catch {
    updateMusicUI(false, 'Juris • Standby');
  }
}

function tryStartMusic(fromGesture = false) {
  state.userPaused = false;
  // 1) Local MP3 mode (if music/forevermore.mp3 exists)
  if (state.musicMode === 'local') {
    localAudio.muted = false;
    localAudio.volume = 0.9;
    localAudio.play().then(() => {
      state.needsUnmute = false;
      updateMusicUI(true, 'Juris • Playing ♪');
    }).catch(() => {
      state.needsUnmute = true;
      updateMusicUI(false, 'Juris • Tap for Sound');
    });
    return;
  }

  // 2) YouTube mode (already ready)
  if (state.ytReady && state.ytPlayer) {
    state.musicMode = 'youtube';
    if (unmuteAndPlayYT()) {
      setTimeout(() => {
        if (isYTActuallyAudible()) {
          updateMusicUI(true, 'Juris • Playing ♪');
        }
      }, 300);
    }
    return;
  }

  // 3) Boot: load YouTube API right away so it's ready BEFORE her first click,
  //    while still checking if a local music/forevermore.mp3 file is present.
  loadYouTubeAPI();
  const probe = localAudio.play();
  if (probe !== undefined) {
    probe.then(() => {
      state.musicMode = 'local';
      state.needsUnmute = false;
      // Pause YouTube if local MP3 actually exists and plays
      if (state.ytPlayer && state.ytReady) {
        try { state.ytPlayer.pauseVideo(); } catch { /* ignore */ }
      }
      updateMusicUI(true, 'Juris • Playing ♪');
    }).catch(() => {
      if (fromGesture && state.ytReady) {
        unmuteAndPlayYT();
      }
    });
  }
}

function toggleMusic() {
  // If playing silently (muted), clicking the vinyl unmutes instead of pausing!
  if (state.needsUnmute || (state.musicMode === 'youtube' && state.ytReady && !isYTActuallyAudible() && !state.userPaused)) {
    tryStartMusic(true);
    return;
  }
  if (state.isPlaying) {
    state.userPaused = true;
    if (state.musicMode === 'local') localAudio.pause();
    if (state.musicMode === 'youtube' && state.ytPlayer && state.ytReady) {
      state.ytPlayer.pauseVideo();
    }
    updateMusicUI(false, 'Juris • Paused');
  } else {
    tryStartMusic(true);
  }
}

document.getElementById('music-toggle').addEventListener('click', toggleMusic);

// Stay armed on every interaction until audio is genuinely playing & unmuted!
function autoUnlockMusicOnGesture(e) {
  if (state.userPaused) return;
  if (e.target && e.target.closest && e.target.closest('#music-toggle')) return;
  if (state.musicMode === 'local' && !localAudio.paused && !localAudio.muted) return;
  if (isYTActuallyAudible()) return;
  tryStartMusic(true);
}
['pointerdown', 'click', 'touchstart', 'keydown'].forEach(evtName => {
  window.addEventListener(evtName, autoUnlockMusicOnGesture, { passive: true });
});

// Attempt automatic start immediately on load
window.addEventListener('DOMContentLoaded', () => {
  localAudio.addEventListener('error', () => {
    if (state.musicMode !== 'youtube') {
      state.musicMode = 'youtube';
      loadYouTubeAPI();
    }
  });
  tryStartMusic(false);
});

// ==================== ACT 0: TEASING ENTRY GATE ====================
const entryGate = document.getElementById('entry-gate');
const mainApp = document.getElementById('main-app');
const btnEnter = document.getElementById('btn-enter');
const btnRunaway = document.getElementById('btn-runaway');
const gateSubtitle = document.getElementById('gate-subtitle');

const runawayLines = [
  { btn: 'Nope, too slow! 😂', sub: 'Haha! Nice try — you really thought you could dodge this?' },
  { btn: 'Catch me if you can!', sub: 'Still running! Just admit you’re curious already. 👀' },
  { btn: 'Not an option! 😏', sub: 'Error 404: “Shy” button not supported for my Empress.' },
  { btn: 'Click the shiny one!', sub: 'Okay, stop chasing this button and unwrap your gift! 🎁' },
  { btn: 'Fine, I give up 💖', sub: 'Wait… you STILL have to click YES to start the music!' }
];
let dodgeCount = 0;

function dodgeButton(e) {
  e.preventDefault();
  const idx = Math.min(dodgeCount, runawayLines.length - 1);
  btnRunaway.textContent = runawayLines[idx].btn;
  gateSubtitle.textContent = runawayLines[idx].sub;
  const maxX = window.innerWidth < 520 ? 52 : 180;
  const maxY = window.innerWidth < 520 ? 32 : 70;
  const rx = (Math.random() - 0.5) * maxX;
  const ry = (Math.random() - 0.5) * maxY;
  btnRunaway.style.transform = `translate(${rx}px, ${ry}px) rotate(${(Math.random() - 0.5) * 10}deg)`;
  dodgeCount++;
  playPopChime();
}

btnRunaway.addEventListener('mouseenter', dodgeButton);
btnRunaway.addEventListener('click', dodgeButton);
btnRunaway.addEventListener('touchstart', dodgeButton, { passive: false });

btnEnter.addEventListener('click', () => {
  if (state.entered) return;
  state.entered = true;
  playPopChime();
  const rect = btnEnter.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 70, true);

  // Immediately kick off Forevermore - Juris with user gesture!
  tryStartMusic(true);

  entryGate.classList.add('leaving');
  mainApp.classList.remove('is-hidden');
  setTimeout(() => {
    entryGate.classList.add('is-hidden');
    startWrapTimer();
    scheduleNextBubble();
  }, 650);
});

// ==================== ACT 1: ANIMATED WRAPPED DECK ====================
const slidesContainer = document.getElementById('slides-container');
const progressContainer = document.getElementById('story-progress');
const slideCounter = document.getElementById('slide-counter');
const autoBtn = document.getElementById('wrap-autoplay-btn');
const autoIcon = document.getElementById('autoplay-icon');
const autoText = document.getElementById('autoplay-text');

function buildWrapSlides() {
  progressContainer.innerHTML = WRAP_SLIDES.map((_, i) => `
    <div class="progress-seg" data-go="${i}">
      <div class="progress-fill" id="pfill-${i}"></div>
    </div>
  `).join('');

  slidesContainer.innerHTML = WRAP_SLIDES.map((s, i) => {
    let visualHTML = '';
    if (s.layout === 'video') {
      const m = MEDIA_MAP[s.videoId];
      visualHTML = `
        <div class="video-frame">
          <video id="wrap-vid-${i}" src="${m.src}" loop muted playsinline preload="metadata"></video>
          <span class="video-label">OUR REEL • ${m.date}</span>
          <button type="button" class="video-sound-toggle" data-vid-id="wrap-vid-${i}">🔇 Tap for clip audio</button>
        </div>
      `;
    } else if (s.layout === 'finale') {
      visualHTML = `
        <div class="slide-finale-card">
          <div class="finale-big-year text-gradient">2027</div>
          <p class="handwritten" style="font-size:1.5rem;color:var(--rose-soft);margin:0;">Prosperous, Blessed &amp; Ours</p>
          <div class="finale-mini-grid">
            <div class="finale-stat"><strong>23</strong><span>Photos of Us</span></div>
            <div class="finale-stat"><strong>2</strong><span>Favorite Reels</span></div>
            <div class="finale-stat"><strong>16</strong><span>Hidden Secrets</span></div>
            <div class="finale-stat"><strong>∞</strong><span>Love for You</span></div>
          </div>
          <a href="#game-section" class="btn btn-primary btn-sm">Play the Surprise Game ↓</a>
        </div>
      `;
    } else {
      const tiles = s.items.map(id => {
        const m = MEDIA_MAP[id];
        return `
          <button type="button" class="collage-tile" data-open-media="${m.id}" aria-label="Open photo: ${m.title}">
            <img src="${m.src}" alt="${m.title}" loading="${i < 2 ? 'eager' : 'lazy'}" />
            <span class="tile-hint">Tap to pop ✨</span>
          </button>
        `;
      }).join('');
      visualHTML = `<div class="collage-grid layout-${s.layout}">${tiles}</div>`;
    }

    const teaseHTML = s.teaseBtn
      ? `<button type="button" class="slide-tease-btn" data-tease-slide="${i}">🎁 ${s.teaseBtn.label}</button>`
      : `<a href="#letter-section" class="slide-tease-btn" style="text-decoration:none;">💌 Jump to My 2027 Letter</a>`;

    return `
      <article class="wrap-slide ${i === 0 ? 'active' : ''}" data-slide="${i}">
        <div class="slide-backdrop"><img src="${s.bg}" alt="" /></div>
        <div class="slide-copy">
          <span class="slide-tag">${s.tag}</span>
          <h3 class="slide-headline">${s.headline}</h3>
          <p class="slide-text">${s.text}</p>
          <div class="slide-stat-pill">${s.stat}</div>
          <div>${teaseHTML}</div>
        </div>
        <div class="slide-visual">${visualHTML}</div>
      </article>
    `;
  }).join('');

  // Attach click handlers for progress segments, collage photos, video sound toggles, tease buttons
  progressContainer.querySelectorAll('.progress-seg').forEach(seg => {
    seg.addEventListener('click', () => goToSlide(Number(seg.dataset.go)));
  });

  slidesContainer.querySelectorAll('[data-open-media]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const m = MEDIA_MAP[btn.dataset.openMedia];
      openMediaModal(m);
      spawnBurst(e.clientX, e.clientY, 26, true);
    });
  });

  slidesContainer.querySelectorAll('.video-sound-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const vid = document.getElementById(btn.dataset.vidId);
      if (!vid) return;
      vid.muted = !vid.muted;
      btn.textContent = vid.muted ? '🔇 Tap for clip audio' : '🔊 Clip sound ON';
    });
  });

  slidesContainer.querySelectorAll('[data-tease-slide]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const s = WRAP_SLIDES[Number(btn.dataset.teaseSlide)];
      if (!s || !s.teaseBtn) return;
      const cfg = s.teaseBtn.modal;
      spawnBurst(e.clientX, e.clientY, 32, true);
      if (cfg.type === 'photo') openMediaModal(MEDIA_MAP[cfg.mediaId]);
      else openNoteModal(cfg);
    });
  });
}

function syncVideosToActiveSlide() {
  WRAP_SLIDES.forEach((_, i) => {
    const vid = document.getElementById(`wrap-vid-${i}`);
    if (!vid) return;
    if (i === state.currentSlide) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  });
}

function goToSlide(idx) {
  const total = WRAP_SLIDES.length;
  state.currentSlide = ((idx % total) + total) % total;

  slidesContainer.querySelectorAll('.wrap-slide').forEach((el, i) => {
    el.classList.toggle('active', i === state.currentSlide);
  });

  slideCounter.textContent = `${String(state.currentSlide + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  for (let i = 0; i < total; i++) {
    const fill = document.getElementById(`pfill-${i}`);
    if (fill) fill.style.width = i < state.currentSlide ? '100%' : '0%';
  }

  state.slideTimerStart = performance.now();
  syncVideosToActiveSlide();
}

function startWrapTimer() {
  if (state.rafId) cancelAnimationFrame(state.rafId);
  state.slideTimerStart = performance.now();
  syncVideosToActiveSlide();

  function step(now) {
    if (state.autoPlay && state.entered && document.getElementById('secret-modal').hidden) {
      const elapsed = now - state.slideTimerStart;
      const currentSlideDef = WRAP_SLIDES[state.currentSlide];
      const dur = currentSlideDef.layout === 'video' ? 11500 : state.slideDuration;
      const pct = Math.min(100, (elapsed / dur) * 100);
      const fill = document.getElementById(`pfill-${state.currentSlide}`);
      if (fill) fill.style.width = `${pct}%`;
      if (elapsed >= dur) {
        goToSlide(state.currentSlide + 1);
      }
    } else {
      // Shift start forward while paused so progress freezes smoothly
      state.slideTimerStart = now - ((parseFloat((document.getElementById(`pfill-${state.currentSlide}`) || {}).style?.width || '0') / 100) * state.slideDuration);
    }
    state.rafId = requestAnimationFrame(step);
  }
  state.rafId = requestAnimationFrame(step);
}

document.getElementById('wrap-prev').addEventListener('click', () => goToSlide(state.currentSlide - 1));
document.getElementById('wrap-next').addEventListener('click', () => goToSlide(state.currentSlide + 1));
document.querySelectorAll('.tap-zone').forEach(z => {
  z.addEventListener('click', () => goToSlide(state.currentSlide + Number(z.dataset.dir)));
});

autoBtn.addEventListener('click', () => {
  state.autoPlay = !state.autoPlay;
  autoIcon.textContent = state.autoPlay ? '❚❚' : '▶';
  autoText.textContent = state.autoPlay ? 'Auto' : 'Paused';
});

document.getElementById('wrap-fullscreen-surprise').addEventListener('click', (e) => {
  popRandomSurprise(e.clientX, e.clientY);
});

// Keyboard support for carousel
document.getElementById('wrap-stage').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') goToSlide(state.currentSlide + 1);
  if (e.key === 'ArrowLeft') goToSlide(state.currentSlide - 1);
  if (e.key === ' ') {
    e.preventDefault();
    autoBtn.click();
  }
});

// Touch swipe support
let touchStartX = 0;
document.getElementById('wrap-stage').addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
document.getElementById('wrap-stage').addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 48) {
    goToSlide(state.currentSlide + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

// ==================== ACT 2: MYSTERY GAME + FILM ROLL ====================
const mysteryGrid = document.getElementById('mystery-grid');
const filmRollGrid = document.getElementById('film-roll-grid');
const unlockedCountEl = document.getElementById('unlocked-count');
const totalCardsCountEl = document.getElementById('total-cards-count');
const blushScoreEl = document.getElementById('blush-score');
const rankEl = document.getElementById('player-rank');
const hudProgressFill = document.getElementById('hud-progress-fill');
const hudHint = document.getElementById('hud-hint');

totalCardsCountEl.textContent = MYSTERY_CARDS.length;

function getRank(count) {
  if (count >= 16) return 'Empress of My Heart 👑';
  if (count >= 12) return 'Certified Heart-Stealer 💖';
  if (count >= 8) return 'Golden Vault Unlocked! ✨';
  if (count >= 4) return 'Official Tease Hunter 😉';
  return 'Curious Cutie';
}

function updateHUD() {
  const count = state.unlockedIds.size;
  unlockedCountEl.textContent = count;
  const pct = Math.round((count / MYSTERY_CARDS.length) * 100);
  hudProgressFill.style.width = `${pct}%`;
  blushScoreEl.textContent = `${Math.min(100, state.blushScore)}%`;
  rankEl.textContent = getRank(count);

  if (count >= 16) {
    hudHint.textContent = 'YOU UNLOCKED EVERYTHING, EMPRESS! Absolute legend. Go read your 2027 letter below! 🥂';
  } else if (count >= 8) {
    hudHint.textContent = `Vault unlocked! Keep popping (${16 - count} secrets left) or jump down to break the wax seal!`;
  } else {
    hudHint.textContent = `Pop ${8 - count} more secrets to officially earn the Golden 2027 Vault!`;
  }
}

function renderMysteryCards() {
  const cards = state.activeFilter === 'all'
    ? MYSTERY_CARDS
    : MYSTERY_CARDS.filter(c => c.cat === state.activeFilter);

  mysteryGrid.innerHTML = cards.map((c, idx) => {
    const isUnlocked = state.unlockedIds.has(c.id);
    const thumb = c.mediaId && MEDIA_MAP[c.mediaId] && MEDIA_MAP[c.mediaId].type === 'photo'
      ? `<img class="card-thumb-bg" src="${MEDIA_MAP[c.mediaId].src}" alt="" loading="lazy" />`
      : '';
    return `
      <button type="button" class="mystery-card ${isUnlocked ? 'unlocked' : ''}" data-card-id="${c.id}" style="--hover-tilt:${c.tilt || '-1.2deg'}">
        ${thumb}
        <div class="card-inner">
          <span class="card-number">SECRET ${String(MYSTERY_CARDS.indexOf(c) + 1).padStart(2, '0')}</span>
          <span class="card-emoji">${isUnlocked ? '✨' : c.emoji}</span>
          <h3 class="card-prompt">${c.prompt}</h3>
          <span class="card-cta">${isUnlocked ? '✓ Unlocked — Peek again' : 'Tap to pop open'}</span>
        </div>
      </button>
    `;
  }).join('');

  mysteryGrid.querySelectorAll('.mystery-card').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = MYSTERY_CARDS.find(x => x.id === btn.dataset.cardId);
      if (!card) return;
      const wasNew = !state.unlockedIds.has(card.id);
      if (wasNew) {
        state.unlockedIds.add(card.id);
        state.blushScore = Math.min(100, state.blushScore + 6);
        persistState();
        updateHUD();
        renderMysteryCards();
      }
      playPopChime();
      spawnBurst(e.clientX, e.clientY, wasNew ? 45 : 22, true);
      if (card.cat === 'note') {
        openNoteModal({
          emoji: card.emoji,
          eyebrow: 'SECRET CONFESSION UNLOCKED',
          title: card.title,
          message: card.message,
          tease: card.tease
        });
      } else {
        openMediaModal(MEDIA_MAP[card.mediaId]);
      }
    });
  });
}

document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    state.activeFilter = chip.dataset.filter;
    renderMysteryCards();
  });
});

function renderFilmRoll() {
  filmRollGrid.innerHTML = ALL_MEDIA.map(m => `
    <button type="button" class="film-item" data-film-id="${m.id}" aria-label="${m.title}">
      ${m.type === 'video'
        ? `<video src="${m.src}#t=0.5" muted playsinline preload="metadata"></video><span class="film-badge">▶ VIDEO</span>`
        : `<img src="${m.src}" alt="${m.title}" loading="lazy" />`}
      <span class="film-caption">${m.title}</span>
    </button>
  `).join('');

  filmRollGrid.querySelectorAll('.film-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      playPopChime();
      spawnBurst(e.clientX, e.clientY, 24, true);
      openMediaModal(MEDIA_MAP[btn.dataset.filmId]);
    });
  });
}

function popRandomSurprise(x = window.innerWidth / 2, y = window.innerHeight / 2) {
  const locked = MYSTERY_CARDS.filter(c => !state.unlockedIds.has(c.id));
  const pool = locked.length ? locked : MYSTERY_CARDS;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const wasNew = !state.unlockedIds.has(pick.id);
  if (wasNew) {
    state.unlockedIds.add(pick.id);
    state.blushScore = Math.min(100, state.blushScore + 6);
    persistState();
    updateHUD();
    renderMysteryCards();
  }
  playPopChime();
  spawnBurst(x, y, 42, true);
  if (pick.cat === 'note') {
    openNoteModal({
      emoji: pick.emoji,
      eyebrow: 'SURPRISE POPPED!',
      title: pick.title,
      message: pick.message,
      tease: pick.tease
    });
  } else {
    openMediaModal(MEDIA_MAP[pick.mediaId]);
  }
}

document.getElementById('btn-random-pop').addEventListener('click', (e) => {
  popRandomSurprise(e.clientX, e.clientY);
});

// ==================== TEASING MINI-QUIZ ====================
const quizDodge = document.getElementById('quiz-dodge-btn');
const quizResult = document.getElementById('quiz-result');
let quizDodgeCount = 0;

function dodgeQuizBtn(e) {
  e.preventDefault();
  quizDodgeCount++;
  const msgs = [
    'Nice try, liar! I saw you grin! 😂',
    'Nope, that button is allergic to falsehoods!',
    'Okay fine, stop trying to escape the truth 💖'
  ];
  quizResult.textContent = msgs[Math.min(quizDodgeCount - 1, msgs.length - 1)];
  const maxX = window.innerWidth < 520 ? 36 : 140;
  const maxY = window.innerWidth < 520 ? 22 : 44;
  quizDodge.style.transform = `translate(${(Math.random() - 0.5) * maxX}px, ${(Math.random() - 0.5) * maxY}px)`;
  playPopChime();
}
quizDodge.addEventListener('mouseenter', dodgeQuizBtn);
quizDodge.addEventListener('click', dodgeQuizBtn);
quizDodge.addEventListener('touchstart', dodgeQuizBtn, { passive: false });

document.querySelectorAll('.quiz-btn:not(.quiz-dodge)').forEach(btn => {
  btn.addEventListener('click', (e) => {
    state.blushScore = Math.min(100, state.blushScore + 12);
    persistState();
    updateHUD();
    spawnBurst(e.clientX, e.clientY, 50, true);
    playPopChime();
    if (btn.dataset.answer === 'both') {
      quizResult.textContent = 'Correct answer!! Tied for madly in love — and winning 2027 together! 🥂💖';
    } else {
      quizResult.textContent = 'Guilty as charged! 100% head over heels for you — and I’m not stopping in 2027! 😘';
    }
  });
});

// ==================== FLOATING POP BUBBLES (GAME MODE) ====================
const bubbleArena = document.getElementById('bubble-arena');
const popToggleBtn = document.getElementById('btn-pop-toggle');
const popStatusDot = document.getElementById('pop-status');

function spawnFloatingBubble() {
  if (!state.popMode || !state.entered || !document.getElementById('secret-modal').hidden) return;
  if (bubbleArena.children.length >= 3) return;

  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'pop-bubble';
  b.textContent = BUBBLE_TEXTS[Math.floor(Math.random() * BUBBLE_TEXTS.length)];
  const isMobile = window.innerWidth < 520;
  const left = isMobile ? 4 + Math.random() * 54 : 6 + Math.random() * 78;
  const dur = 11 + Math.random() * 6;
  const sway = (Math.random() - 0.5) * (isMobile ? 36 : 90);
  b.style.left = `${left}vw`;
  b.style.bottom = '-40px';
  b.style.setProperty('--dur', `${dur}s`);
  b.style.setProperty('--sway', `${sway}px`);

  b.addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = b.getBoundingClientRect();
    b.remove();
    popRandomSurprise(rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  b.addEventListener('animationend', () => b.remove());
  bubbleArena.appendChild(b);
}

function scheduleNextBubble() {
  if (state.bubbleTimer) clearInterval(state.bubbleTimer);
  setTimeout(spawnFloatingBubble, 2600);
  state.bubbleTimer = setInterval(spawnFloatingBubble, 5200);
}

popToggleBtn.addEventListener('click', () => {
  state.popMode = !state.popMode;
  popStatusDot.classList.toggle('on', state.popMode);
  if (!state.popMode) {
    bubbleArena.innerHTML = '';
  } else {
    spawnFloatingBubble();
  }
});

// ==================== POP-OUT MODAL ====================
const modalBackdrop = document.getElementById('secret-modal');
const modalCard = document.getElementById('modal-card');
const modalMedia = document.getElementById('modal-media');
const modalEyebrow = document.getElementById('modal-eyebrow');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const modalTease = document.getElementById('modal-tease');

function openMediaModal(m) {
  if (!m) return;
  modalCard.classList.remove('note-only');
  modalMedia.innerHTML = m.type === 'video'
    ? `<video src="${m.src}" controls autoplay loop playsinline></video>`
    : `<img src="${m.src}" alt="${m.title}" />`;
  modalEyebrow.textContent = m.type === 'video' ? `VIDEO MEMORY • ${m.date}` : `MEMORY • ${m.date}`;
  modalTitle.textContent = m.title;
  modalMessage.textContent = m.caption;
  modalTease.textContent = m.tease;
  modalBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function openNoteModal({ emoji = '💌', eyebrow = 'SECRET NOTE', title, message, tease }) {
  modalCard.classList.add('note-only');
  modalMedia.innerHTML = `<div class="modal-note-art">${emoji}</div>`;
  modalEyebrow.textContent = eyebrow;
  modalTitle.textContent = title;
  modalMessage.style.whiteSpace = 'pre-line';
  modalMessage.textContent = message;
  modalTease.textContent = tease || '';
  modalBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const vid = modalMedia.querySelector('video');
  if (vid) vid.pause();
  modalMedia.innerHTML = '';
  modalMessage.style.whiteSpace = '';
  modalBackdrop.hidden = true;
  document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalBackdrop.hidden) closeModal();
});

document.getElementById('modal-smile-btn').addEventListener('click', (e) => {
  state.blushScore = Math.min(100, state.blushScore + 10);
  persistState();
  updateHUD();
  playPopChime();
  spawnBurst(e.clientX, e.clientY, 44, true);
  modalTease.textContent = 'Knew it! That smile is my favorite sight in 2026 & 2027. 💖';
});

document.getElementById('modal-next-btn').addEventListener('click', (e) => {
  popRandomSurprise(e.clientX, e.clientY);
});

// ==================== ACT 3: WAX-SEAL LETTER & 2027 GOALS ====================
const sealedEnvelope = document.getElementById('sealed-envelope');
const loveLetter = document.getElementById('love-letter');
const goalsGrid = document.getElementById('goals-grid');
const wishForm = document.getElementById('wish-form');
const wishInput = document.getElementById('wish-input');
const wishSavedNote = document.getElementById('wish-saved-note');

function renderGoals() {
  const allGoals = [
    ...DEFAULT_GOALS,
    ...state.customWishes.map(w => ({ icon: '🌟', title: 'Our Added 2027 Wish', desc: w }))
  ];
  goalsGrid.innerHTML = allGoals.map(g => `
    <div class="goal-card" tabindex="0">
      <span class="goal-icon">${g.icon}</span>
      <h5 class="goal-title">${escapeHtml(g.title)}</h5>
      <p class="goal-desc">${escapeHtml(g.desc)}</p>
    </div>
  `).join('');

  goalsGrid.querySelectorAll('.goal-card').forEach(card => {
    card.addEventListener('click', (e) => {
      spawnBurst(e.clientX, e.clientY, 22, true);
      playPopChime();
    });
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

document.getElementById('wax-seal-btn').addEventListener('click', (e) => {
  state.letterOpened = true;
  sealedEnvelope.classList.add('is-hidden');
  loveLetter.classList.remove('is-hidden');
  spawnBurst(e.clientX, e.clientY, 80, true);
  launchFireworksShow();
});

const WISH_EMAIL = 'peter.karanja1561@gmail.com';

wishForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const val = wishInput.value.trim();
  if (!val) return;
  const submitBtn = wishForm.querySelector('button[type="submit"]');
  const origLabel = submitBtn.textContent;

  state.customWishes.push(val);
  persistState();
  renderGoals();
  wishInput.value = '';
  launchFireworksShow();

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending… ✨';
  wishSavedNote.textContent = '✨ Saving your 2027 wish and sending it straight to Peter…';

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${WISH_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: 'New 2027 Wish from Empress ✨',
        _template: 'table',
        _captcha: 'false',
        From: 'Your Empress (2026 → 2027 Website)',
        Wish: val,
        SentAt: new Date().toLocaleString()
      })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && String(data.success) !== 'false') {
      wishSavedNote.textContent = '✨ Claimed, sealed & sent straight to Peter’s email for our 2027! May God bless it!';
    } else {
      throw new Error(data.message || 'Could not send email');
    }
  } catch {
    const subject = encodeURIComponent('New 2027 Wish from Empress');
    const body = encodeURIComponent(`Hey love! Here is my 2027 wish for us:\n\n"${val}"`);
    wishSavedNote.innerHTML = `✨ Saved for our 2027! <a href="mailto:${WISH_EMAIL}?subject=${subject}&body=${body}" style="color:var(--gold-bright);text-decoration:underline;">Send it via your email app →</a>`;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = origLabel;
  }
});

document.getElementById('btn-fireworks').addEventListener('click', launchFireworksShow);

document.getElementById('btn-replay-wrap').addEventListener('click', () => {
  document.getElementById('wrap-section').scrollIntoView({ behavior: 'smooth' });
  goToSlide(0);
  state.autoPlay = true;
  autoIcon.textContent = '❚❚';
  autoText.textContent = 'Auto';
});

// Active nav pill highlight on scroll
const sections = ['wrap-section', 'game-section', 'letter-section'];
window.addEventListener('scroll', () => {
  const y = window.scrollY + 180;
  let active = sections[0];
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= y) active = id;
  }
  document.querySelectorAll('.nav-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.section === active);
  });
}, { passive: true });

// ==================== 2026 EMPRESS AWARDS & 2027 COUNTDOWN ====================
function renderAwards() {
  const grid = document.getElementById('awards-grid');
  if (!grid) return;
  grid.innerHTML = EMPRESS_AWARDS.map(a => `
    <button type="button" class="award-card" data-award-media="${a.mediaId}">
      <span class="award-icon">${a.icon}</span>
      <span class="award-title">${a.title}</span>
      <span class="award-date">${a.date}</span>
      <span class="award-note">${a.note}</span>
    </button>
  `).join('');

  grid.querySelectorAll('.award-card').forEach(btn => {
    btn.addEventListener('click', (e) => {
      playPopChime();
      spawnBurst(e.clientX, e.clientY, 36, true);
      openMediaModal(MEDIA_MAP[btn.dataset.awardMedia]);
    });
  });
}

function updateCountdown2027() {
  const target = new Date('2027-01-01T00:00:00');
  const now = new Date();
  const diff = target - now;
  const grid = document.getElementById('countdown-grid');
  const sub = document.getElementById('countdown-sub');
  if (!grid || !sub) return;

  if (diff <= 0) {
    grid.innerHTML = '<div class="cd-unit" style="min-width:auto;padding:0.65rem 1.2rem;"><strong>HAPPY BLESSED 2027! 🎆</strong></div>';
    sub.textContent = 'May this year overflow with favor, peace, prosperity, and every goal achieved, my Empress! 🥂';
    return;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}

// ==================== INIT ====================
buildWrapSlides();
renderAwards();
renderMysteryCards();
renderFilmRoll();
renderGoals();
updateHUD();
updateCountdown2027();
setInterval(updateCountdown2027, 1000);
