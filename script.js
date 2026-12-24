// ==========================================
//  Personal 365-Day Automatic Website for Ammu
//  Secret code: "I love you ammu"
//
//  Automatically computes the exact Day of Year (1..365/366)
//  and live local time every morning at 5:00 AM — no buttons needed!
//  Every single day of the year brings a unique topic, wish, theme,
//  font pairing, greeting, compliments, letters, checklist & coupons.
// ==========================================

const SECRET_CODES = {
  "i love you ammu": "Ammu",
  "i love you maa": "Me"
};

// ==========================================
//  FREE Firebase Config (Spark Plan — No Card Required!)
//  Paste your config from Firebase Console -> Project settings -> Your apps
//  If left empty, the site runs in Preview mode so you can test the full 3-page flow.
// ==========================================
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBIZGO2H6EP5Ia_FGn83YMeZLJpZ_d7D6o",
  authDomain: "ammu-corner.firebaseapp.com",
  databaseURL: "https://ammu-corner-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ammu-corner",
  storageBucket: "ammu-corner.firebasestorage.app",
  messagingSenderId: "692927280236",
  appId: "1:692927280236:web:c604569710b3536aa05449",
  measurementId: "G-NTQCDDY83C"
};

// Optional: restrict Google Sign-In to only your two Gmail addresses!
// Leave empty [] to allow any Google account during testing.
const ALLOWED_GOOGLE_EMAILS = [
  // "yourname@gmail.com",
  // "ammu@gmail.com"
];

let firebaseAuthInstance = null;
const isFirebaseConfigured = Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.authDomain && FIREBASE_CONFIG.projectId);
if (isFirebaseConfigured && typeof window.firebase !== "undefined") {
  try {
    if (!window.firebase.apps.length) {
      window.firebase.initializeApp(FIREBASE_CONFIG);
    }
    firebaseAuthInstance = window.firebase.auth();
    if (window.firebase.auth.Auth && window.firebase.auth.Auth.Persistence) {
      firebaseAuthInstance.setPersistence(window.firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
    }
  } catch (e) {
    firebaseAuthInstance = null;
  }
}
// Optional: paste your free Firebase Realtime Database URL here
// (e.g. "https://your-project-default-rtdb.firebaseio.com")
// so live chat syncs across two different phones on GitHub Pages!
const DEFAULT_FIREBASE_DB_URL = "";

const STORAGE_KEYS = {
  unlocked: "ammu_site_unlocked_v1",
  favorites: "ammu_open_when_favs_v1",
  checklistPrefix: "ammu_self_care_day_",
  coupons: "ammu_coupons_v1",
  notes: "ammu_mini_notes_v1",
  smiles: "ammu_smile_count_v1",
  chatMessages: "ammu_chat_messages_v1",
  chatRole: "ammu_chat_role_v1",
  firebaseUrl: "ammu_chat_firebase_url_v1",
  deviceUserLabel: "ammu_device_user_label_v1",
  favSongs: "ammu_fav_songs_v1",
  sharedSongs: "ammu_shared_songs_v1",
  activePanel: "ammu_active_panel_v1",
  smileIndexPrefix: "ammu_smile_idx_",
  chatBgCycle: "ammu_chat_bg_cycle_v1",
  chatSound: "ammu_chat_sound_v1",
  chatBgStep: "ammu_chat_bg_step_v1"
};

// 7 cohesive color palettes & Google Font pairings
const VISUAL_THEMES = [
  {
    name: "Blush Rose",
    symbols: ["♡", "♥", "❀", "✦", "♡"],
    confetti: ["#d45d79", "#f4a6b8", "#ffe0e8", "#e8b98a", "#ffffff"],
    vars: {
      "--font-display": "'Playfair Display', Georgia, serif",
      "--font-body": "'Inter', -apple-system, sans-serif",
      "--bg-top": "#fff6f3", "--bg-mid": "#fcebe6", "--bg-bottom": "#f7e3ec",
      "--glow-1": "#ffd1dc", "--glow-2": "#ffe0c9",
      "--hero-a": "rgba(255,255,255,0.93)", "--hero-b": "rgba(255,240,244,0.91)",
      "--surface": "rgba(255,255,255,0.87)", "--surface-soft": "#fff7f9",
      "--border": "rgba(190,115,130,0.20)", "--border-strong": "rgba(190,95,115,0.36)",
      "--text-main": "#3d242b", "--text-muted": "#7a5560", "--text-soft": "#9a7480",
      "--accent": "#d45d79", "--accent-dark": "#b03f5b", "--accent-soft": "#fde8ee",
      "--badge-a": "#ffe2ea", "--badge-b": "#ffc8d6",
      "--btn-a": "#d45d79", "--btn-b": "#c44767",
      "--sage": "#5d9a82", "--sage-soft": "#e6f4ee"
    }
  },
  {
    name: "Sunrise Peach",
    symbols: ["☀", "✦", "♡", "❀", "✧"],
    confetti: ["#d97742", "#f5b082", "#ffe7d6", "#e8a55a", "#ffffff"],
    vars: {
      "--font-display": "'Lora', Georgia, serif",
      "--font-body": "'Nunito', -apple-system, sans-serif",
      "--bg-top": "#fff8f1", "--bg-mid": "#fdeee1", "--bg-bottom": "#fae3d4",
      "--glow-1": "#ffd4b2", "--glow-2": "#ffe8a8",
      "--hero-a": "rgba(255,255,255,0.93)", "--hero-b": "rgba(255,244,232,0.91)",
      "--surface": "rgba(255,255,255,0.88)", "--surface-soft": "#fff9f3",
      "--border": "rgba(205,125,75,0.22)", "--border-strong": "rgba(195,110,60,0.38)",
      "--text-main": "#422a1e", "--text-muted": "#7d5a46", "--text-soft": "#9e7a64",
      "--accent": "#d97742", "--accent-dark": "#b55a2a", "--accent-soft": "#feecdf",
      "--badge-a": "#ffe6d3", "--badge-b": "#ffceb0",
      "--btn-a": "#de814c", "--btn-b": "#c8622f",
      "--sage": "#589172", "--sage-soft": "#e5f3eb"
    }
  },
  {
    name: "Calm Sage",
    symbols: ["🌿", "✿", "♡", "✦", "🍃"],
    confetti: ["#4e8c72", "#8bc4ac", "#e4f4ec", "#d4b483", "#ffffff"],
    vars: {
      "--font-display": "'Cormorant Garamond', Georgia, serif",
      "--font-body": "'Quicksand', -apple-system, sans-serif",
      "--bg-top": "#f3faf6", "--bg-mid": "#e6f3ec", "--bg-bottom": "#dcece5",
      "--glow-1": "#c2ead7", "--glow-2": "#e6f0c4",
      "--hero-a": "rgba(255,255,255,0.92)", "--hero-b": "rgba(232,248,240,0.90)",
      "--surface": "rgba(255,255,255,0.88)", "--surface-soft": "#f4fbf7",
      "--border": "rgba(78,140,114,0.22)", "--border-strong": "rgba(78,140,114,0.38)",
      "--text-main": "#1f3a30", "--text-muted": "#4b6f60", "--text-soft": "#6f9183",
      "--accent": "#4e8c72", "--accent-dark": "#356c55", "--accent-soft": "#e3f3ec",
      "--badge-a": "#d9f0e5", "--badge-b": "#bfe5d3",
      "--btn-a": "#56967b", "--btn-b": "#3b765d",
      "--sage": "#4e8c72", "--sage-soft": "#dff2ea"
    }
  },
  {
    name: "Soft Lavender",
    symbols: ["✦", "♡", "❀", "✧", "⋆"],
    confetti: ["#7f64b5", "#bfa8e8", "#efe8fb", "#e39ec1", "#ffffff"],
    vars: {
      "--font-display": "'Fraunces', Georgia, serif",
      "--font-body": "'Plus Jakarta Sans', -apple-system, sans-serif",
      "--bg-top": "#f8f5ff", "--bg-mid": "#eee8fb", "--bg-bottom": "#f3e5f5",
      "--glow-1": "#ddd0fb", "--glow-2": "#f2cce8",
      "--hero-a": "rgba(255,255,255,0.93)", "--hero-b": "rgba(242,235,255,0.91)",
      "--surface": "rgba(255,255,255,0.87)", "--surface-soft": "#f8f5ff",
      "--border": "rgba(127,100,181,0.20)", "--border-strong": "rgba(127,100,181,0.36)",
      "--text-main": "#2d2342", "--text-muted": "#5d5078", "--text-soft": "#81739c",
      "--accent": "#7f64b5", "--accent-dark": "#5f4594", "--accent-soft": "#efe9fb",
      "--badge-a": "#e9e0fb", "--badge-b": "#d8caf7",
      "--btn-a": "#8b6fc2", "--btn-b": "#6a4ea3",
      "--sage": "#569180", "--sage-soft": "#e5f3ee"
    }
  },
  {
    name: "Sky Breeze",
    symbols: ["☁", "✦", "♡", "⋆", "❀"],
    confetti: ["#4581b5", "#8cc2ec", "#e3f2fd", "#f4b6c2", "#ffffff"],
    vars: {
      "--font-display": "'DM Serif Display', Georgia, serif",
      "--font-body": "'DM Sans', -apple-system, sans-serif",
      "--bg-top": "#f2f8ff", "--bg-mid": "#e5f1fc", "--bg-bottom": "#e8ecfb",
      "--glow-1": "#bfe0ff", "--glow-2": "#d8d4ff",
      "--hero-a": "rgba(255,255,255,0.93)", "--hero-b": "rgba(232,244,255,0.91)",
      "--surface": "rgba(255,255,255,0.88)", "--surface-soft": "#f4f9ff",
      "--border": "rgba(69,129,181,0.20)", "--border-strong": "rgba(69,129,181,0.36)",
      "--text-main": "#1d3247", "--text-muted": "#4b6580", "--text-soft": "#728ca6",
      "--accent": "#4581b5", "--accent-dark": "#2d608e", "--accent-soft": "#e4f0fb",
      "--badge-a": "#d9ecfb", "--badge-b": "#bdddf7",
      "--btn-a": "#4d8bc2", "--btn-b": "#31699c",
      "--sage": "#4a8f82", "--sage-soft": "#e3f3ef"
    }
  },
  {
    name: "Honey Gold",
    symbols: ["✨", "♡", "✦", "★", "♡"],
    confetti: ["#c9882f", "#f0c371", "#fff2d1", "#e5937c", "#ffffff"],
    vars: {
      "--font-display": "'Libre Baskerville', Georgia, serif",
      "--font-body": "'Poppins', -apple-system, sans-serif",
      "--bg-top": "#fffaf0", "--bg-mid": "#fbf0d9", "--bg-bottom": "#f9e7cf",
      "--glow-1": "#ffe29f", "--glow-2": "#ffd5bd",
      "--hero-a": "rgba(255,255,255,0.94)", "--hero-b": "rgba(255,246,224,0.91)",
      "--surface": "rgba(255,255,255,0.88)", "--surface-soft": "#fffbf0",
      "--border": "rgba(201,136,47,0.22)", "--border-strong": "rgba(186,120,35,0.38)",
      "--text-main": "#3e2d14", "--text-muted": "#755c37", "--text-soft": "#997e55",
      "--accent": "#c9882f", "--accent-dark": "#9e6518", "--accent-soft": "#fdf1d7",
      "--badge-a": "#ffefd0", "--badge-b": "#f8da9e",
      "--btn-a": "#d49438", "--btn-b": "#b5741d",
      "--sage": "#588f6f", "--sage-soft": "#e5f2ea"
    }
  },
  {
    name: "Berry Cream",
    symbols: ["🍓", "♡", "✿", "✦", "♡"],
    confetti: ["#b84a6f", "#eb8eae", "#fce4ec", "#f2b880", "#ffffff"],
    vars: {
      "--font-display": "'Merriweather', Georgia, serif",
      "--font-body": "'Manrope', -apple-system, sans-serif",
      "--bg-top": "#fff4f7", "--bg-mid": "#f9e3ea", "--bg-bottom": "#f4dcea",
      "--glow-1": "#f7bfd2", "--glow-2": "#ffd9c7",
      "--hero-a": "rgba(255,255,255,0.93)", "--hero-b": "rgba(255,235,242,0.91)",
      "--surface": "rgba(255,255,255,0.87)", "--surface-soft": "#fff5f8",
      "--border": "rgba(184,74,111,0.20)", "--border-strong": "rgba(184,74,111,0.36)",
      "--text-main": "#3d1e2b", "--text-muted": "#75485b", "--text-soft": "#996c7e",
      "--accent": "#b84a6f", "--accent-dark": "#913051", "--accent-soft": "#fbe4ec",
      "--badge-a": "#fdd9e5", "--badge-b": "#f5bdd0",
      "--btn-a": "#c45379", "--btn-b": "#9f3659",
      "--sage": "#518f78", "--sage-soft": "#e5f3ed"
    }
  }
];

// 12 Monthly chapters so the mood evolves across the whole calendar year
const MONTH_CHAPTERS = [
  "January · Fresh Beginnings",
  "February · Soft Devotion",
  "March · Quiet Blooming",
  "April · Light & Laughter",
  "May · Warm Sunshine",
  "June · Monsoon Serenity",
  "July · Cozy Raindrops",
  "August · Gentle Breeze",
  "September · Golden Calm",
  "October · Warm Ember Days",
  "November · Grateful Hearts",
  "December · Starlit Warmth"
];

// Coprime-stepped pools → guarantees unique daily combinations across all 365 days!
const TOPIC_ADJECTIVES = [
  "Soft", "Golden", "Quiet", "Gentle", "Cozy", "Bright", "Sweet", "Peaceful",
  "Warm", "Dreamy", "Tender", "Radiant", "Calm", "Lovely", "Starlit", "Sunny",
  "Blooming", "Heartfelt", "Misty", "Honeyed", "Serene", "Joyful", "Graceful"
];

const TOPIC_NOUNS = [
  "Mornings", "Promises", "Laughter", "Daydreams", "Kindness", "Stillness",
  "Moments", "Sunshine", "Comfort", "Gratitude", "Wonder", "Courage",
  "Harmony", "Smiles", "Memories", "Breezes", "Belonging", "Tenderness",
  "Patience", "Warmth", "Affection", "Magic", "Quietude", "Light", "Peace",
  "Hugs", "Adventures", "Glow", "Hopes", "Chapters", "Blessings"
]; // 23 * 31 = 713 unique topic titles!

const WISH_OPENINGS = [
  "May today bring you",
  "Wishing you a day wrapped in",
  "I hope every hour today gives you",
  "My morning wish for you is",
  "Sending you a pocket full of",
  "Today, I'm praying your heart finds",
  "From sunrise to moonlight, may you feel",
  "Here is your daily gift of",
  "May the quiet hours today fill you with",
  "Above everything else, I wish you"
];

const WISH_MIDDLES = [
  "warm tea, gentle conversations,",
  "unhurried peace, soft laughter,",
  "unexpected smiles, easy work,",
  "calm thoughts, sweet food,",
  "lightness in your chest, bright moments,",
  "soft sunlight, kind voices,",
  "quiet confidence, cozy pauses,",
  "little green lights, good songs,",
  "deep breaths, warm memories,",
  "sweet surprises, zero rushing,",
  "tender care, peaceful energy,",
  "clear skies, happy messages,"
];

const WISH_ENDINGS = [
  "and the certainty that you are deeply loved.",
  "and a reminder that I'm always in your corner.",
  "and every soft thing your heart has been craving.",
  "and the sweetest rest when tonight arrives.",
  "and reasons to grin when you least expect it.",
  "and my arms waiting whenever you need a hug.",
  "and a quiet voice inside saying you're doing great.",
  "and all the grace you so freely give to everyone else.",
  "and a happy ending to every moment that starts tough.",
  "and the warmth of knowing you are my favorite person."
]; // 10 * 12 * 10 = 1,200 unique daily wishes!

const LOCK_TITLES = [
  "Just for You, Ammu", "Your Daily Love Note", "A Quiet Corner for Two",
  "Fresh Morning, Sweetheart", "Only Our Little World", "Waiting With a Smile",
  "Made Softly for You", "Today's Private Page", "For My Favorite Heart",
  "Open With Our Words", "A New Page Awaits You"
];

const LOCK_SUBTITLES = [
  "Every morning at 5 AM, this page wakes up brand new — just to brighten your day.",
  "Today brought a fresh color, fresh font, and a brand-new wish written for your smile.",
  "A little daily sanctuary meant only for you and me. Enter our secret words to step inside.",
  "Before the world gets loud today, unlock this quiet page made with all my love.",
  "New date, new topic, same endless love. Whisper our secret code to begin today."
];

const BRAND_NAMES = [
  "Our Little Corner", "Daily Notes for Ammu", "Softly Yours",
  "Always & Everyday", "Ammu's Morning Page", "Hearts & Quiet Days",
  "Warm Corner for Two"
];

const HERO_SUBTITLES = [
  "Take today gently — you never have to carry everything all at once.",
  "Even on the busiest days, you deserve a quiet breath and a warm smile.",
  "No matter what's on your schedule, remember you are adored beyond measure.",
  "Let the good moments linger today, and let the heavy ones pass softly by.",
  "You turn ordinary calendar dates into days worth remembering.",
  "Here is your tiny pause button whenever the world moves too fast.",
  "Every morning brings a fresh page — and you are still my favorite chapter."
];

const MOOD_TEMPLATES = {
  smile: [
    "Your smile has a quiet magic that makes my entire day brighter. Keep carrying that lightness today.",
    "You deserve every effortless grin heading your way today, Ammu. Stay soft and glowing.",
    "Even from afar, thinking of you laughing makes everything feel lighter and warmer.",
    "Hold onto the tiny things that make your eyes light up today — they look so good on you."
  ],
  tired: [
    "Running on low battery doesn't make you weak — it makes you human. Rest softly without a shred of guilt.",
    "Close your eyes for a few slow minutes if you can. You've already done more than enough.",
    "I wish I could wrap you in a warm blanket and handle the rest of today for you.",
    "Take everything in slow motion today. Gentle progress is still progress."
  ],
  stressed: [
    "Shrink today down to just the next tiny step. You don't have to solve the whole week in one afternoon.",
    "Exhale a little longer than you inhale. Whatever feels loud right now will eventually quiet down.",
    "You've navigated hard days before with so much grace. You're never alone in it — I'm right beside you.",
    "Drop your shoulders, unclench your jaw, and let the non-urgent things wait until tomorrow."
  ],
  missing: [
    "I'm missing you too, probably more than any text could ever explain. Sending the tightest hug.",
    "No matter how busy the hours get, you're quietly tucked into the center of my mind all day.",
    "Counting down until I get to hear your laugh in person again. Until then, keep this pocket hug close.",
    "Send me one random photo from your day — it always makes me feel closer to you."
  ],
  happy: [
    "Seeing you happy is genuinely my favorite feeling in the world. Soak up every bit of this joy!",
    "That radiant mood suits you so effortlessly. Remember to save this feeling in our note box below.",
    "I love celebrating your bright days just as much as comforting your quiet ones.",
    "Keep shining like this, Ammu — you make the world a much sweeter place."
  ]
};

const MOOD_TIPS = [
  "Tiny idea: Drink a cool sip of water and drop your shoulders.",
  "Tiny idea: Play one song that feels like a warm hug.",
  "Tiny idea: Send me a single emoji that matches your vibe.",
  "Tiny idea: Look away from the screen for 20 peaceful seconds.",
  "Tiny idea: Treat yourself to something small and delicious today."
];

const COMPLIMENTS_POOL = [
  "You make ordinary moments feel quietly unforgettable.",
  "Your laugh is still my favorite melody in the entire world.",
  "I admire how kind and genuine your heart stays, even when life gets tiring.",
  "Being yours is the calmest, luckiest part of my life.",
  "You don't ever have to try hard to be special — you just are.",
  "Talking to you turns the noise of any day down to a soft whisper.",
  "I'm endlessly proud of the strength and softness you carry together.",
  "Every single day on the calendar gets better because you're in it.",
  "You deserve warm mornings, sweet food, gentle people, and peaceful nights.",
  "Thank you for being my safe place, my best friend, and my favorite person.",
  "Your thoughtfulness never goes unnoticed — I treasure every tiny detail about you.",
  "Even on days you feel messy or tired, you are completely wonderful to me.",
  "My favorite view will always be seeing you genuinely happy.",
  "You bring warmth into rooms before you even say a word.",
  "Every single day of the year, loving you is the easiest thing I do."
];

const LETTER_BODIES = {
  miss: [
    "Hey Ammu,\n\nI wish I could hand you your favorite drink and sit right next to you today. Until I can, keep this letter as a pocket-sized hug.\n\nAlways yours ♥",
    "Sweetheart,\n\nBusy hours can keep us apart for a while, but never from each other's hearts. Text me 'I need a hug' anytime — you owe yourself one from me.",
    "My love,\n\nLook up at the sky once today and smile knowing I'm under that same sky thinking fondly of you."
  ],
  heavy: [
    "Dear Ammu,\n\nI'm sorry if today feels a little heavy. You never have to force a smile when you're tired. Drop what can wait, eat something warm, and be gentle with yourself.",
    "Love,\n\nOne rough day never defines your strength or your worth. Let this hour pass slowly, and know I'm quietly cheering for you.",
    "Hey sweetheart,\n\nTake a breath. You've already survived 100% of your toughest days before today. Tonight will bring rest, and tomorrow brings a brand-new page."
  ],
  sleep: [
    "Hi sleepyhead,\n\nDim the screen a little. Tonight's worries aren't allowed in bed — they can wait outside until morning. Sweet dreams, Ammu.",
    "Goodnight, love,\n\nYou did enough today. Let your mind soften like a warm pillow, breathe out slowly, and drift somewhere peaceful.",
    "Close your eyes gently and picture us laughing about something silly with nowhere we need to be. Sleep deeply, sweetheart."
  ],
  reminder: [
    "Just in case you forgot today: you are kinder, brighter, and stronger than your inner critic ever admits. I'm so lucky I get to love you.",
    "You never have to earn rest, love, or softness. You are already enough — just as you are on this exact day.",
    "Reminder for Day {DAY}: out of everyone in the world, you will always be my favorite person to come home to."
  ]
};

const CARE_POOL = [
  "Drink a full glass of water",
  "Drop your shoulders & unclench your jaw",
  "Take 3 slow, deep breaths",
  "Eat something warm or nourishing",
  "Step away from screens for 3 minutes",
  "Stretch your arms above your head",
  "Listen to one song you truly love",
  "Open a window for a breath of fresh air",
  "Send me a tiny hello or cute emoji",
  "Say one kind thing to yourself today",
  "Refill your water bottle once",
  "Rest your eyes looking far away for 20 sec"
];

const COUPONS_POOL = [
  { id: "hug", title: "One Long Hug", sub: "No timer, no rushing, unlimited refills." },
  { id: "food", title: "Your Meal / Snack Pick", sub: "Restaurant, café, or cozy delivery — my treat." },
  { id: "movie", title: "Remote Control Pass", sub: "You pick tonight's movie or comfort show." },
  { id: "walk", title: "Slow Evening Walk", sub: "Good music, hand-holding, and ice cream." },
  { id: "vent", title: "Full Vent Session", sub: "100% listening, zero interruptions." },
  { id: "massage", title: "15-Min Massage", sub: "Melt away shoulder, neck, or head tension." },
  { id: "coffee", title: "Coffee / Chai Date", sub: "Any spot you're craving, anytime." },
  { id: "dessert", title: "Sweet Treat Run", sub: "Cake, brownie, waffles, or ice cream." },
  { id: "drive", title: "Late-Night Drive", sub: "City lights and your favorite playlist." }
];

// Special Calendar Occasions
const SPECIAL_DAYS = {
  "01-01": { topic: "Happy New Year, My Love", wish: "May every single day ahead wrap you in laughter, peace, sweet surprises, and all my love." },
  "02-14": { topic: "Happy Valentine's Day, Ammu", wish: "Every day feels lucky with you, and today I just want to celebrate how deeply I adore you." },
  "12-25": { topic: "Merry Christmas, Sweetheart", wish: "Wishing you cozy lights, sweet treats, warm hugs, and the happiest winter glow." },
  "12-31": { topic: "Cheers to Another Year of Us", wish: "Thank you for every memory you gave me this year — I can't wait to walk into next year holding your hand." }
};

// ==========================================
//  Automatic Live Date & Time Calculation
// ==========================================
function getMorningDateObj() {
  const now = new Date();
  // Rolls over automatically at 5:00 AM local time every morning
  if (now.getHours() < 5) {
    now.setDate(now.getDate() - 1);
  }
  return now;
}

function getDayOfYear(dateObj) {
  const start = new Date(dateObj.getFullYear(), 0, 0);
  const diff = dateObj - start + ((start.getTimezoneOffset() - dateObj.getTimezoneOffset()) * 60 * 1000);
  return Math.floor(diff / 86400000); // 1 .. 365 (or 366 on leap year)
}

function getDaysInYear(year) {
  return ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) ? 366 : 365;
}

function getDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function pickFrom(arr, seed, stride = 1) {
  const len = arr.length;
  return arr[((seed * stride) % len + len) % len];
}

function pickUniqueSubset(arr, count, seed, stride = 5) {
  const result = [];
  const used = new Set();
  let step = 0;
  while (result.length < Math.min(count, arr.length) && step < arr.length * 3) {
    const idx = ((seed * stride) + step * 7) % arr.length;
    if (!used.has(idx)) {
      used.add(idx);
      result.push(arr[idx]);
    }
    step++;
  }
  return result;
}

function buildEditionForDate(dateObj) {
  const year = dateObj.getFullYear();
  const dayOfYear = getDayOfYear(dateObj);
  const totalDays = getDaysInYear(year);
  const mmdd = `${String(dateObj.getMonth() + 1).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")}`;
  const monthIdx = dateObj.getMonth();
  const dateSeed = year * 400 + dayOfYear;

  const visual = VISUAL_THEMES[(dayOfYear - 1) % VISUAL_THEMES.length];
  const special = SPECIAL_DAYS[mmdd];

  const topic = special
    ? special.topic
    : `${pickFrom(TOPIC_ADJECTIVES, dayOfYear, 3)} ${pickFrom(TOPIC_NOUNS, dayOfYear, 5)}`;

  const wish = special
    ? special.wish
    : `${pickFrom(WISH_OPENINGS, dayOfYear, 3)} ${pickFrom(WISH_MIDDLES, dayOfYear, 7)} ${pickFrom(WISH_ENDINGS, dayOfYear, 11)}`;

  // 5 unique compliments rotated per day
  const dailyCompliments = pickUniqueSubset(COMPLIMENTS_POOL, 5, dayOfYear, 3);

  // 5 unique checklist items rotated per day
  const dailyCareLabels = pickUniqueSubset(CARE_POOL, 5, dayOfYear, 4);
  const dailyCare = dailyCareLabels.map((label, i) => ({ id: `c${i + 1}`, label }));

  // 6 unique coupons rotated per day
  const dailyCoupons = pickUniqueSubset(COUPONS_POOL, 6, dayOfYear, 5);

  const moodMeta = [
    { key: "smile", label: "Need a smile" },
    { key: "tired", label: "Feeling tired" },
    { key: "stressed", label: "Stressed out" },
    { key: "missing", label: "Missing you" },
    { key: "happy", label: "Feeling happy" }
  ];
  const dailyMoods = moodMeta.map((m, i) => ({
    key: m.key,
    label: m.label,
    text: pickFrom(MOOD_TEMPLATES[m.key], dayOfYear + i, 3),
    tip: pickFrom(MOOD_TIPS, dayOfYear + i, 2)
  }));

  const dailyLetters = [
    { id: "miss-me", emoji: "💌", title: "Open when you miss me", subtitle: "A pocket hug for today", body: pickFrom(LETTER_BODIES.miss, dayOfYear, 1) },
    { id: "rough-day", emoji: "🌷", title: "Open when today feels heavy", subtitle: "Gentle comforting note", body: pickFrom(LETTER_BODIES.heavy, dayOfYear, 2) },
    { id: "cant-sleep", emoji: "🌙", title: "Open when you can't sleep", subtitle: "Soft night letter", body: pickFrom(LETTER_BODIES.sleep, dayOfYear, 3) },
    { id: "reminder", emoji: "✨", title: "A daily truth for you", subtitle: "Read whenever you need it", body: pickFrom(LETTER_BODIES.reminder, dayOfYear, 2).replace("Day {DAY}: ", "") }
  ];

  return {
    key: getDateKey(dateObj),
    dayOfYear,
    totalDays,
    monthChapter: MONTH_CHAPTERS[monthIdx],
    topic,
    wish,
    visual,
    dateSeed,
    brand: pickFrom(BRAND_NAMES, dayOfYear, 1),
    lockTitle: pickFrom(LOCK_TITLES, dayOfYear, 2),
    lockSubtitle: pickFrom(LOCK_SUBTITLES, dayOfYear, 1),
    heroSubtitle: pickFrom(HERO_SUBTITLES, dayOfYear, 3),
    moods: dailyMoods,
    compliments: dailyCompliments,
    letters: dailyLetters,
    care: dailyCare,
    coupons: dailyCoupons
  };
}

let activeDateObj = getMorningDateObj();
let activeEdition = buildEditionForDate(activeDateObj);

// Safe storage helpers
function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Ignore storage restrictions
  }
}

// State
let favLetters = readStore(STORAGE_KEYS.favorites, []);
let checkedCare = readStore(STORAGE_KEYS.checklistPrefix + activeEdition.key, []);
let redeemedCoupons = readStore(STORAGE_KEYS.coupons, []);
let miniNotes = readStore(STORAGE_KEYS.notes, []);
let smileCount = Number(readStore(STORAGE_KEYS.smiles + '_' + activeEdition.key, 0)) || 0;
let lastComplimentIdx = -1;
let activeLetterId = null;
let breathTimer = null;
let breathingActive = false;

function fireConfetti(options = {}) {
  if (typeof window.confetti === "function") {
    window.confetti(Object.assign({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.65 },
      colors: activeEdition.visual.confetti
    }, options));
  }
}

let toastTimeout = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.remove("show"), 2600);
}

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning, Ammu";
  if (hour >= 12 && hour < 17) return "Good afternoon, Ammu";
  return "Good evening, Ammu";
}

// Custom Voice Greeting Audio Clips (exact voice extracted from user video)
const CUSTOM_GREETING_AUDIO = {
  morning: "data:audio/mpeg;base64,SUQzBAAAAAABIlRYWFgAAAASAAADbWFqb3JfYnJhbmQAbXA0MgBUWFhYAAAAEQAAA21pbm9yX3ZlcnNpb24AMABUWFhYAAAAHAAAA2NvbXBhdGlibGVfYnJhbmRzAGlzb21tcDQyAFRYWFgAAAAYAAADY29tLmFuZHJvaWQudmVyc2lvbgAxNABUU1NFAAAADwAAA0xhdmY1OS4yNy4xMDAAAAAAAAAAAAAAAP/zhMAAAAAAAAAAAABJbmZvAAAADwAAAC0AABoQAAwMEhIXFx0dIiIiKCguLjMzOTk+Pj5ERElJT09UVFRaWl9fZWVqanBwcHV1e3uAgIaGhouLkZGXl5ycoqKip6etrbKyuLi4vb3Dw8jIzs7T09PZ2d7e5OTp6env7/T0+vr//wAAAABMYXZjNTkuMzcAAAAAAAAAAAAAAAAkAkAAAAAAAAAaEPy7fDUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/zZMQAAAADSAAAAABMQU1FVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",
  afternoon: "data:audio/mpeg;base64,SUQzBAAAAAABIlRYWFgAAAASAAADbWFqb3JfYnJhbmQAbXA0MgBUWFhYAAAAEQAAA21pbm9yX3ZlcnNpb24AMABUWFhYAAAAHAAAA2NvbXBhdGlibGVfYnJhbmRzAGlzb21tcDQyAFRYWFgAAAAYAAADY29tLmFuZHJvaWQudmVyc2lvbgAxNABUU1NFAAAADwAAA0xhdmY1OS4yNy4xMDAAAAAAAAAAAAAAAP/zhMAAAAAAAAAAAABJbmZvAAAADwAAADMAAB1wAAsQEBUVGhoeHiMjKCgtLTIyNzc8PEFBRkZLS09PVFRZWV5eY2NoaG1tcnJ3d3t7gICFioqPj5SUmZmenqOjp6esrLGxtra7u8DAxcXKys/P09PY2N3d4uLn5+zs8fH29vv7/wAAAABMYXZjNTkuMzcAAAAAAAAAAAAAAAAkAkAAAAAAAAAdcBuTlw0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/zZMQAAAADSAAAAABMQU1FVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",
  evening: "data:audio/mpeg;base64,SUQzBAAAAAABIlRYWFgAAAASAAADbWFqb3JfYnJhbmQAbXA0MgBUWFhYAAAAEQAAA21pbm9yX3ZlcnNpb24AMABUWFhYAAAAHAAAA2NvbXBhdGlibGVfYnJhbmRzAGlzb21tcDQyAFRYWFgAAAAYAAADY29tLmFuZHJvaWQudmVyc2lvbgAxNABUU1NFAAAADwAAA0xhdmY1OS4yNy4xMDAAAAAAAAAAAAAAAP/zhMAAAAAAAAAAAABJbmZvAAAADwAAADgAACBAAAoODhMTFxccICAlJSkpLi4yNzc7O0BAREhITU1RUVZWWl9fY2NoaGxscXV1enp+foKHh4uLkJCUlJmdnaKipqarq6+0tLi4vb3BxcXKys7O09PX3Nzg4OXl6enu8vL39/v7/wAAAABMYXZjNTkuMzcAAAAAAAAAAAAAAAAkA30AAAAAAAAgQK2n/LIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/zZMQAAAADSAAAAABMQU1FVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zZMR8AAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ=="
};

function getTimeGreetingKey() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  return "evening";
}

let hasSpokenGreeting = false;
let voiceGreetingEnabled = true;
let greetingAudioEl = null;

function speakGreeting(force = false) {
  if (!voiceGreetingEnabled && !force) return;
  if (hasSpokenGreeting && !force) return;

  const key = getTimeGreetingKey();
  const src = CUSTOM_GREETING_AUDIO[key];
  if (!src) return;

  try {
    if (!greetingAudioEl) {
      greetingAudioEl = new Audio();
      greetingAudioEl.preload = "auto";
      greetingAudioEl.playsInline = true;
    }
    greetingAudioEl.pause();
    greetingAudioEl.src = src;
    greetingAudioEl.currentTime = 0;
    greetingAudioEl.volume = 1.0;

    const p = greetingAudioEl.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        hasSpokenGreeting = true;
      }).catch(() => {
        // Autoplay blocked on mobile until first tap
      });
    } else {
      hasSpokenGreeting = true;
    }
  } catch (e) {
    // Ignore audio errors on restricted devices
  }
}

function setupAutoVoiceGreeting() {
  setTimeout(() => speakGreeting(false), 350);

  // Fallback for mobile browsers that block autoplay before the first tap
  const triggerOnFirstTap = () => {
    if (!hasSpokenGreeting) speakGreeting(false);
    document.removeEventListener("pointerdown", triggerOnFirstTap);
    document.removeEventListener("keydown", triggerOnFirstTap);
  };
  document.addEventListener("pointerdown", triggerOnFirstTap, { once: true });
  document.addEventListener("keydown", triggerOnFirstTap, { once: true });
}

function applyDailyEdition() {
  const ed = activeEdition;
  const root = document.documentElement;
  Object.entries(ed.visual.vars).forEach(([k, v]) => root.style.setProperty(k, v));

  // Floating ambient symbols
  const layer = document.getElementById("floating-layer");
  if (layer) {
    layer.innerHTML = "";
    for (let i = 0; i < 14; i++) {
      const span = document.createElement("span");
      span.className = "float-item";
      span.textContent = ed.visual.symbols[i % ed.visual.symbols.length];
      span.style.left = `${(i * 7.5 + 3) % 96}%`;
      span.style.fontSize = `${13 + (i % 4) * 5}px`;
      span.style.animationDuration = `${14 + (i % 5) * 4}s`;
      span.style.animationDelay = `${(i * 1.4) % 10}s`;
      span.style.color = i % 2 === 0 ? ed.visual.vars["--accent"] : ed.visual.vars["--accent-dark"];
      layer.appendChild(span);
    }
  }

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  // Lock screen
  setText("lock-eyebrow", ed.visual.name);
  setText("lock-title", getTimeGreeting());
  setText("lock-subtitle", ed.lockSubtitle);
  setText("lock-edition-note", `${ed.monthChapter} · Topic: ${ed.topic}`);

  // Header & Hero
  setText("brand-name", ed.brand);
  setText("edition-pill", ed.topic);
  setText("hero-greeting", getTimeGreeting());
  setText("hero-subtitle", ed.heroSubtitle);
  setText("wish-label", `Today's Wish · ${ed.topic}`);
  setText("wish-text", `"${ed.wish}"`);
  setText("footer-text", `Made with love for Ammu · Automatically updates every morning at 5:00 AM ♥`);

  const dateEl = document.getElementById("hero-date");
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }

  lastComplimentIdx = -1;
  renderMoods();
  restoreLastCompliment();
  renderOpenWhen();
  renderChecklist();
  renderCoupons();
  renderNotes();
  updateStats();
}

// Automatically check every minute so if kept open overnight,
// the entire site flips at 5:00 AM with zero refresh needed!
function startAutoDateWatcher() {
  setInterval(() => {
    const nowMorning = getMorningDateObj();
    const newKey = getDateKey(nowMorning);
    if (newKey !== activeEdition.key) {
      activeDateObj = nowMorning;
      activeEdition = buildEditionForDate(activeDateObj);
      checkedCare = readStore(STORAGE_KEYS.checklistPrefix + activeEdition.key, []);
  smileCount = Number(readStore(STORAGE_KEYS.smiles + '_' + activeEdition.key, 0)) || 0;
      applyDailyEdition();
      fireConfetti({ particleCount: 55, spread: 75 });
      showToast(`${getTimeGreeting()}! Today's fresh edition just bloomed ✨`);
    } else {
      const greetText = getTimeGreeting();
      const greetEl = document.getElementById("hero-greeting");
      const lockTitleEl = document.getElementById("lock-title");
      if (greetEl) greetEl.textContent = greetText;
      if (lockTitleEl) lockTitleEl.textContent = greetText;
    }
  }, 60000);
}

function updateStats() {
  const smileStat = document.getElementById("stat-smiles");
  const careStat = document.getElementById("stat-care");
  const couponStat = document.getElementById("stat-coupons");
  if (smileStat) smileStat.textContent = smileCount;
  if (careStat) careStat.textContent = `${checkedCare.length}/${activeEdition.care.length}`;
  if (couponStat) {
    const left = activeEdition.coupons.filter(c => !redeemedCoupons.includes(c.id)).length;
    couponStat.textContent = `${left} left`;
  }
}

// Lock / Unlock
function showApp() {
  document.getElementById("lock-screen").classList.add("hidden");
  const idScreen = document.getElementById("identity-screen");
  if (idScreen) idScreen.classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  applyDailyEdition();
  if (!hasSpokenGreeting) speakGreeting(false);
  const savedPanel = readStore(STORAGE_KEYS.activePanel, "main");
  if (savedPanel === "songs" && !songsDrawerOpen) {
    setTimeout(() => openSongsDrawer(), 40);
  } else if (savedPanel === "chat" && !chatDrawerOpen) {
    setTimeout(() => openChatDrawer(), 40);
  }
}

function showIdentityPage() {
  document.getElementById("lock-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.add("hidden");
  const idScreen = document.getElementById("identity-screen");
  if (idScreen) idScreen.classList.remove("hidden");
  const savedLabel = readStore(STORAGE_KEYS.deviceUserLabel, "") || signedInGoogleLabel;
  const banner = document.getElementById("mobile-verified-banner");
  if (banner && savedLabel) {
    banner.textContent = `Google verified: ${savedLabel}`;
  }
  const err = document.getElementById("identity-error-msg");
  if (err) err.textContent = "";
  const input = document.getElementById("mobile-secret-input");
  if (input) {
    input.value = "";
    input.focus();
  }
}

function showLock() {
  document.getElementById("app-shell").classList.add("hidden");
  const idScreen = document.getElementById("identity-screen");
  if (idScreen) idScreen.classList.add("hidden");
  document.getElementById("lock-screen").classList.remove("hidden");
  if (firebaseAuthInstance && firebaseAuthInstance.currentUser) {
    firebaseAuthInstance.signOut().catch(() => {});
  }
  stopBreathing();
}

function normalizeSecret(str) {
  return String(str || "").trim().replace(/\s+/g, " ").toLowerCase();
}


// Mood Check-In
function renderMoods() {
  const container = document.getElementById("mood-pills");
  if (!container) return;
  container.innerHTML = "";

  activeEdition.moods.forEach((m, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mood-pill" + (index === 0 ? " active" : "");
    btn.textContent = m.label;
    btn.addEventListener("click", () => {
      container.querySelectorAll(".mood-pill").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      showMoodMessage(m);
    });
    container.appendChild(btn);
  });
  showMoodMessage(activeEdition.moods[0]);
}

function showMoodMessage(moodObj) {
  const box = document.getElementById("mood-response");
  if (!box || !moodObj) return;
  box.innerHTML = `
    <div>${moodObj.text}</div>
    <div class="mood-response-tip">${moodObj.tip}</div>
  `;
}

// Smile Generator (remembers exact quote across refresh)
function restoreLastCompliment() {
  const list = activeEdition.compliments;
  if (!list || !list.length) return;
  const savedIdx = readStore(STORAGE_KEYS.smileIndexPrefix + activeEdition.key, -1);
  if (typeof savedIdx === "number" && savedIdx >= 0 && savedIdx < list.length) {
    lastComplimentIdx = savedIdx;
    const quoteEl = document.getElementById("smile-quote");
    if (quoteEl) quoteEl.textContent = `"${list[savedIdx]}"`;
  }
}

function drawCompliment() {
  const list = activeEdition.compliments;
  if (!list || !list.length) return;
  let idx = (typeof lastComplimentIdx === "number" && lastComplimentIdx >= 0)
    ? (lastComplimentIdx + 1) % list.length
    : 0;
  lastComplimentIdx = idx;
  writeStore(STORAGE_KEYS.smileIndexPrefix + activeEdition.key, idx);
  smileCount += 1;
  writeStore(STORAGE_KEYS.smiles + '_' + activeEdition.key, smileCount);

  const quoteEl = document.getElementById("smile-quote");
  if (quoteEl) {
    quoteEl.textContent = `"${list[idx]}"`;
    quoteEl.classList.remove("pop");
    void quoteEl.offsetWidth;
    quoteEl.classList.add("pop");
  }
  fireConfetti({ particleCount: 28, spread: 50, origin: { y: 0.55 } });
  updateStats();
}

// Open When Letters
function renderOpenWhen() {
  const grid = document.getElementById("open-when-grid");
  if (!grid) return;
  grid.innerHTML = "";

  activeEdition.letters.forEach(letter => {
    const favKey = `${activeEdition.key}_${letter.id}`;
    const isFav = favLetters.includes(favKey);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "envelope-btn";
    btn.innerHTML = `
      <span class="envelope-fav">${isFav ? "❤️" : "🤍"}</span>
      <span class="envelope-icon">${letter.emoji}</span>
      <span class="envelope-label">${letter.title}</span>
      <span class="envelope-sub">${letter.subtitle}</span>
    `;
    btn.addEventListener("click", () => openLetterModal(letter.id));
    grid.appendChild(btn);
  });
}

function openLetterModal(letterId) {
  const letter = activeEdition.letters.find(l => l.id === letterId);
  if (!letter) return;
  activeLetterId = `${activeEdition.key}_${letterId}`;

  document.getElementById("modal-emoji").textContent = letter.emoji;
  document.getElementById("modal-title").textContent = letter.title;
  document.getElementById("modal-body").textContent = letter.body;
  updateModalFavButton();
  document.getElementById("letter-modal").classList.remove("hidden");
}

function updateModalFavButton() {
  const btn = document.getElementById("modal-fav-btn");
  if (!btn || !activeLetterId) return;
  const isFav = favLetters.includes(activeLetterId);
  btn.textContent = isFav ? "❤️ Saved as favorite" : "🤍 Save as favorite";
}

function toggleActiveLetterFav() {
  if (!activeLetterId) return;
  if (favLetters.includes(activeLetterId)) {
    favLetters = favLetters.filter(id => id !== activeLetterId);
    showToast("Removed from favorites");
  } else {
    favLetters.push(activeLetterId);
    showToast("Saved to favorites ❤️");
  }
  writeStore(STORAGE_KEYS.favorites, favLetters);
  updateModalFavButton();
  renderOpenWhen();
}

function closeLetterModal() {
  document.getElementById("letter-modal").classList.add("hidden");
  activeLetterId = null;
}

// Self-Care Checklist (resets fresh every morning!)
function renderChecklist() {
  const items = activeEdition.care;
  const list = document.getElementById("care-list");
  const fill = document.getElementById("care-progress");
  if (!list) return;
  list.innerHTML = "";

  items.forEach(item => {
    const done = checkedCare.includes(item.id);
    const li = document.createElement("li");
    li.className = "check-item" + (done ? " done" : "");
    li.setAttribute("role", "checkbox");
    li.setAttribute("aria-checked", String(done));
    li.tabIndex = 0;
    li.innerHTML = `
      <span class="check-box">${done ? "✓" : ""}</span>
      <span>${item.label}</span>
    `;
    const toggle = () => {
      if (checkedCare.includes(item.id)) {
        checkedCare = checkedCare.filter(id => id !== item.id);
      } else {
        checkedCare.push(item.id);
        if (checkedCare.length === items.length) {
          fireConfetti({ particleCount: 60, spread: 70 });
          showToast("You took care of yourself today! So proud of you 🌸");
        }
      }
      writeStore(STORAGE_KEYS.checklistPrefix + activeEdition.key, checkedCare);
      renderChecklist();
      updateStats();
    };
    li.addEventListener("click", toggle);
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
    list.appendChild(li);
  });

  if (fill) {
    const pct = items.length ? Math.round((checkedCare.length / items.length) * 100) : 0;
    fill.style.width = `${pct}%`;
  }
}

// Love Coupons
function renderCoupons() {
  const coupons = activeEdition.coupons;
  const grid = document.getElementById("coupon-grid");
  if (!grid) return;
  grid.innerHTML = "";

  coupons.forEach(c => {
    const redeemed = redeemedCoupons.includes(c.id);
    const card = document.createElement("div");
    card.className = "coupon-card" + (redeemed ? " redeemed" : "");
    card.innerHTML = `
      <div>
        <div class="coupon-title">${c.title}</div>
        <div class="coupon-sub">${c.sub}</div>
      </div>
      <button type="button" class="coupon-btn">
        ${redeemed ? "Redeemed ✓ (Tap to undo)" : "Redeem Coupon"}
      </button>
    `;
    card.querySelector(".coupon-btn").addEventListener("click", () => {
      if (redeemedCoupons.includes(c.id)) {
        redeemedCoupons = redeemedCoupons.filter(id => id !== c.id);
        showToast("Coupon ready to use again!");
      } else {
        redeemedCoupons.push(c.id);
        fireConfetti({ particleCount: 35, spread: 55 });
        showToast(`Redeemed "${c.title}" — screenshot & send to me! 💕`);
      }
      writeStore(STORAGE_KEYS.coupons, redeemedCoupons);
      renderCoupons();
      updateStats();
    });
    grid.appendChild(card);
  });
}

// Breathing Corner (4-4-4)
function runBreathingCycle() {
  const circle = document.getElementById("breathe-circle");
  if (!circle || !breathingActive) return;

  circle.className = "breathe-circle inhale";
  circle.textContent = "Breathe in...";

  breathTimer = setTimeout(() => {
    if (!breathingActive) return;
    circle.className = "breathe-circle hold";
    circle.textContent = "Hold...";

    breathTimer = setTimeout(() => {
      if (!breathingActive) return;
      circle.className = "breathe-circle exhale";
      circle.textContent = "Breathe out...";

      breathTimer = setTimeout(() => {
        if (!breathingActive) return;
        runBreathingCycle();
      }, 4000);
    }, 4000);
  }, 4000);
}

function toggleBreathing() {
  const btn = document.getElementById("breathe-btn");
  if (breathingActive) {
    stopBreathing();
  } else {
    breathingActive = true;
    if (btn) btn.textContent = "Stop breather";
    runBreathingCycle();
  }
}

function stopBreathing() {
  breathingActive = false;
  clearTimeout(breathTimer);
  const btn = document.getElementById("breathe-btn");
  const circle = document.getElementById("breathe-circle");
  if (btn) btn.textContent = "Start 1-minute breather";
  if (circle) {
    circle.className = "breathe-circle";
    circle.textContent = "Ready";
  }
}

// Mini Notes
function renderNotes() {
  const list = document.getElementById("notes-list");
  if (!list) return;
  list.innerHTML = "";

  if (miniNotes.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No notes yet — leave a craving, a thought, or a tiny reminder for today.";
    list.appendChild(empty);
    return;
  }

  miniNotes.forEach(note => {
    const row = document.createElement("div");
    row.className = "note-item";

    const contentWrap = document.createElement("div");
    const textDiv = document.createElement("div");
    textDiv.textContent = note.text;
    const metaDiv = document.createElement("div");
    metaDiv.className = "note-meta";
    metaDiv.textContent = note.time;
    contentWrap.appendChild(textDiv);
    contentWrap.appendChild(metaDiv);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "note-del";
    delBtn.setAttribute("aria-label", "Delete note");
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      miniNotes = miniNotes.filter(n => n.id !== note.id);
      writeStore(STORAGE_KEYS.notes, miniNotes);
      renderNotes();
    });

    row.appendChild(contentWrap);
    row.appendChild(delBtn);
    list.appendChild(row);
  });
}

function handleAddNote(e) {
  e.preventDefault();
  const input = document.getElementById("note-input");
  const text = (input.value || "").trim();
  if (!text) return;

  const newNote = {
    id: Date.now().toString(),
    text,
    time: new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
  };
  miniNotes.unshift(newNote);
  writeStore(STORAGE_KEYS.notes, miniNotes);
  input.value = "";
  renderNotes();
  showToast("Note tucked into our box 💌");
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  applyDailyEdition();
  startAutoDateWatcher();
  setupAutoVoiceGreeting();

  const voiceBtn = document.getElementById("voice-btn");
  if (voiceBtn) {
    voiceBtn.addEventListener("click", () => {
      speakGreeting(true);
      showToast(`${getTimeGreeting()} 🔊`);
    });
  }
  initChat();
  initSongs();
  initMsgActions();
  initGoogleAuth();

  const lockBtn = document.getElementById("lock-btn");
  if (lockBtn) {
    lockBtn.addEventListener("click", () => {
      writeStore(STORAGE_KEYS.unlocked, false);
      stopBreathing();
      showIdentityPage();
      showToast("Locked — enter secret code to unlock 🔒");
    });
  }

  const resetCareBtn = document.getElementById("reset-care-btn");
  if (resetCareBtn) {
    resetCareBtn.addEventListener("click", () => {
      checkedCare = [];
      writeStore(STORAGE_KEYS.checklistPrefix + activeEdition.key, checkedCare);
      renderChecklist();
      updateStats();
      showToast("Fresh checklist for a fresh start!");
    });
  }

  const smileBtn = document.getElementById("smile-btn");
  if (smileBtn) smileBtn.addEventListener("click", drawCompliment);

  const breatheBtn = document.getElementById("breathe-btn");
  if (breatheBtn) breatheBtn.addEventListener("click", toggleBreathing);

  const noteForm = document.getElementById("note-form");
  if (noteForm) noteForm.addEventListener("submit", handleAddNote);

  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("letter-modal");
  const modalFavBtn = document.getElementById("modal-fav-btn");
  const modalDoneBtn = document.getElementById("modal-done-btn");
  if (modalClose) modalClose.addEventListener("click", closeLetterModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeLetterModal);
  if (modalFavBtn) modalFavBtn.addEventListener("click", toggleActiveLetterFav);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeLetterModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLetterModal();
  });

  const savedUnlocked = readStore(STORAGE_KEYS.unlocked, false) === true;
  const savedRole = readStore(STORAGE_KEYS.chatRole, "");
  const savedLabel = readStore(STORAGE_KEYS.deviceUserLabel, "");

  if (savedUnlocked && (savedRole === "Ammu" || savedRole === "Me")) {
    chatRole = savedRole;
    showApp();
  } else if (savedLabel) {
    // Already signed in on this device once, just needs identity confirmation
    signedInGoogleLabel = savedLabel;
    const banner = document.getElementById("mobile-verified-banner");
    if (banner) banner.textContent = `Google verified: ${savedLabel}`;
    showIdentityPage();
  } else {
    showLock();
  }

  // Also restore persisted Firebase session automatically on this device
  if (firebaseAuthInstance) {
    firebaseAuthInstance.onAuthStateChanged((user) => {
      if (!user) return;
      const email = (user.email || "").toLowerCase();
      if (ALLOWED_GOOGLE_EMAILS.length > 0) {
        const allowed = ALLOWED_GOOGLE_EMAILS.map(x => String(x).trim().toLowerCase());
        if (!allowed.includes(email)) return;
      }
      const label = (user.displayName || user.email)
        ? `${user.displayName || user.email} ✓`
        : "Signed in with Google ✓";
      writeStore(STORAGE_KEYS.deviceUserLabel, label);

      // Keep user straight inside if already unlocked on this device
      if (readStore(STORAGE_KEYS.unlocked, false) === true) {
        const r = readStore(STORAGE_KEYS.chatRole, "");
        if (r === "Ammu" || r === "Me") {
          chatRole = r;
          showApp();
          return;
        }
      }
      // If sitting on Page 1 login with an already-remembered Google session, advance to Step 2
      const lockEl = document.getElementById("lock-screen");
      if (lockEl && !lockEl.classList.contains("hidden")) {
        const banner = document.getElementById("mobile-verified-banner");
        if (banner) banner.textContent = `Google verified: ${label}`;
        showIdentityPage();
      }
    });
  }
});


// ==========================================
//  Live Chat Module
//  - Works instantly locally (and live across browser tabs via BroadcastChannel)
//  - Connects to a free Firebase Realtime Database URL for real 2-phone live sync!
// ==========================================
let chatMessages = readStore(STORAGE_KEYS.chatMessages, []);
let chatRole = readStore(STORAGE_KEYS.chatRole, "Me");
let firebaseDbUrl = (readStore(STORAGE_KEYS.firebaseUrl, "") || FIREBASE_CONFIG.databaseURL || DEFAULT_FIREBASE_DB_URL || "").trim().replace(/\/+$/, "");
let chatDrawerOpen = false;
let chatPollTimer = null;
let chatUnreadCount = 0;
let chatChannel = null;

try {
  if (typeof BroadcastChannel === "function") {
    chatChannel = new BroadcastChannel("ammu_live_chat");
    chatChannel.onmessage = () => {
      chatMessages = readStore(STORAGE_KEYS.chatMessages, []);
      if (!chatDrawerOpen) {
        chatUnreadCount += 1;
        updateUnreadBadge();
      }
      renderChatMessages();
    };
  }
} catch (e) {
  chatChannel = null;
}

function updateUnreadBadge() {
  const badge = document.getElementById("chat-unread-badge");
  if (!badge) return;
  if (chatUnreadCount > 0 && !chatDrawerOpen) {
    badge.textContent = chatUnreadCount > 9 ? "9+" : String(chatUnreadCount);
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function updateChatModeUI() {
  const pill = document.getElementById("chat-mode-pill");
  const subtitle = document.getElementById("chat-subtitle");
  const statusText = document.getElementById("sync-status-text");


  if (firebaseDbUrl) {
    if (pill) {
      pill.textContent = "Live Cloud";
      pill.classList.add("live");
    }
    if (subtitle) subtitle.textContent = "Live sync active · Connected via Firebase";
    if (statusText) statusText.textContent = "Live 2-phone sync is connected.";
  } else {
    if (pill) {
      pill.textContent = "Local";
      pill.classList.remove("live");
    }
    if (subtitle) subtitle.textContent = "Live across tabs · Tap ⚙️ for 2-phone sync";
    if (statusText) statusText.textContent = "Local mode";
  }
}

function getRecipientFor(sender) {
  return sender === "Ammu" ? "Me" : "Ammu";
}

function updateRoleUI() {
  const identityEl = document.getElementById("chat-identity-text");
  const dirPill = document.getElementById("chat-direction-pill");
  const input = document.getElementById("chat-input");
  const recipient = getRecipientFor(chatRole);

  if (identityEl) {
    identityEl.innerHTML = `Signed in as <strong>${chatRole}</strong>`;
  }
  if (dirPill) dirPill.textContent = `${chatRole} → ${recipient}`;
  if (input) input.placeholder = `Message to ${recipient}...`;
}

function renderChatMessages() {
  const container = document.getElementById("chat-messages");
  if (!container) return;

  container.innerHTML = "";
  if (chatMessages.length === 0) {
    const empty = document.createElement("div");
    empty.className = "chat-empty";
    empty.textContent = `No messages yet. Say hello to ${getRecipientFor(chatRole)} and start your live chat 💕`;
    container.appendChild(empty);
    return;
  }

  chatMessages.forEach(msg => {
    const isMine = msg.sender === chatRole;
    const row = document.createElement("div");
    row.className = "msg-row " + (isMine ? "mine" : "theirs");

    const senderEl = document.createElement("div");
    senderEl.className = "msg-sender";
    const msgTo = msg.recipient || getRecipientFor(msg.sender);
    senderEl.textContent = `${msg.sender} → ${msgTo}`;

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    if (msg.type === "location" && msg.lat != null && msg.lng != null) {
      const link = document.createElement("a");
      link.className = "msg-location-card";
      link.href = `https://www.google.com/maps?q=${encodeURIComponent(msg.lat)},${encodeURIComponent(msg.lng)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.innerHTML = `<span class="msg-location-pin">📍</span><span>Shared Location<span class="msg-location-sub">Tap to open in Google Maps</span></span>`;
      bubble.appendChild(link);
    } else if ((msg.type === "image" || msg.type === "video") && msg.hasMedia) {
      const holder = document.createElement("div");
      holder.className = "msg-media-loading";
      holder.textContent = msg.type === "video" ? "Loading video..." : "Loading photo...";
      bubble.appendChild(holder);
      resolveChatMedia(msg.id).then((dataUrl) => {
        if (!dataUrl) {
          holder.textContent = msg.type === "video" ? "Video unavailable" : "Photo unavailable";
          return;
        }
        if (msg.type === "video") {
          const vid = document.createElement("video");
          vid.className = "msg-media-video";
          vid.src = dataUrl;
          vid.controls = true;
          vid.playsInline = true;
          holder.replaceWith(vid);
        } else {
          const img = document.createElement("img");
          img.className = "msg-media-img";
          img.src = dataUrl;
          img.alt = "Shared photo";
          holder.replaceWith(img);
        }
        container.scrollTop = container.scrollHeight;
      });
    } else {
      bubble.textContent = msg.text;
    }
    bubble.title = "Hold or right-click to edit or delete";
    attachMessageLongPress(bubble, msg);

    const timeEl = document.createElement("div");
    timeEl.className = "msg-time";
    timeEl.textContent = msg.time || "";
    if (msg.edited) {
      const edSpan = document.createElement("span");
      edSpan.className = "msg-edited";
      edSpan.textContent = "(edited)";
      timeEl.appendChild(edSpan);
    }

    row.appendChild(senderEl);
    row.appendChild(bubble);
    row.appendChild(timeEl);
    container.appendChild(row);
  });

  container.scrollTop = container.scrollHeight;
}

function openChatDrawer() {
  chatDrawerOpen = true;
  writeStore(STORAGE_KEYS.activePanel, "chat");
  chatUnreadCount = 0;
  updateUnreadBadge();
  document.getElementById("chat-backdrop").classList.remove("hidden");
  document.getElementById("chat-drawer").classList.remove("hidden");
  updateRoleUI();
  updateChatModeUI();
  startChatAutoBg();
  renderChatMessages();
  const input = document.getElementById("chat-input");
  if (input) setTimeout(() => input.focus(), 180);
  if (firebaseDbUrl) fetchFirebaseMessages();
}

function closeChatDrawer() {
  chatDrawerOpen = false;
  stopChatAutoBg();
  writeStore(STORAGE_KEYS.activePanel, "main");
  document.getElementById("chat-backdrop").classList.add("hidden");
  document.getElementById("chat-drawer").classList.add("hidden");
}

function formatChatTime(ts) {
  return new Date(ts).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}


async function buildFirebaseUrl(path) {
  let url = `${firebaseDbUrl}${path}`;
  try {
    if (firebaseAuthInstance && firebaseAuthInstance.currentUser) {
      const token = await firebaseAuthInstance.currentUser.getIdToken();
      if (token) url += `${url.includes("?") ? "&" : "?"}auth=${encodeURIComponent(token)}`;
    }
  } catch (e) {}
  return url;
}

async function fetchFirebaseMessages() {
  if (!firebaseDbUrl) return;
  const statusText = document.getElementById("sync-status-text");
  try {
    const url = await buildFirebaseUrl("/ammu_chat.json");
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      if (statusText) {
        if (res.status === 401 || res.status === 403) {
          statusText.textContent = "Blocked by Firebase Rules (" + res.status + ") — allow read/write in Console.";
        } else if (res.status === 404) {
          statusText.textContent = "Database not found (404) — check Realtime Database URL.";
        } else {
          statusText.textContent = "Firebase error (" + res.status + ").";
        }
        statusText.classList.add("song-clear-error");
      }
      return;
    }
    const data = await res.json();
    const list = data
      ? Object.entries(data)
          .map(([key, val]) => Object.assign({ id: key }, val))
          .sort((a, b) => (a.ts || 0) - (b.ts || 0))
      : [];

    if (statusText) {
      statusText.textContent = "Live sync connected ✓";
      statusText.classList.remove("song-clear-error");
    }

    const hadNew = list.length > chatMessages.length;
    const prevLen = chatMessages.length;
    chatMessages = list;
    writeStore(STORAGE_KEYS.chatMessages, chatMessages);
    renderChatMessages();

    if (hadNew && prevLen > 0 && !chatDrawerOpen) {
      const last = list[list.length - 1];
      if (last && last.sender !== chatRole) {
        chatUnreadCount += list.length - prevLen;
        updateUnreadBadge();
      }
    }
  } catch (e) {
    if (statusText) {
      statusText.textContent = "Network error — could not reach Firebase.";
      statusText.classList.add("song-clear-error");
    }
  }
}

function startChatPolling() {
  clearInterval(chatPollTimer);
  if (!firebaseDbUrl) return;
  fetchFirebaseMessages();
  chatPollTimer = setInterval(fetchFirebaseMessages, 2500);
}


// ==========================================
//  Chat Enhancements: Color-Shift, Chime, Location, Photos/Videos
// ==========================================
const CHAT_BG_PALETTES = [
  "linear-gradient(180deg, #fff5f8 0%, #ffe6ee 100%)",
  "linear-gradient(180deg, #f3f7ff 0%, #e1ebff 100%)",
  "linear-gradient(180deg, #f4fbf6 0%, #dff5e6 100%)",
  "linear-gradient(180deg, #fff8ee 0%, #ffebd1 100%)",
  "linear-gradient(180deg, #f7f2ff 0%, #eae0ff 100%)",
  "linear-gradient(180deg, #eefbfc 0%, #d8f3f5 100%)"
];
let chatBgCycleEnabled = readStore(STORAGE_KEYS.chatBgCycle, true) !== false;
let chatSoundEnabled = readStore(STORAGE_KEYS.chatSound, true) !== false;
let chatBgStep = Number(readStore(STORAGE_KEYS.chatBgStep, 0)) || 0;
const chatMediaCache = Object.create(null);
const MAX_CHAT_VIDEO_BYTES = 10 * 1024 * 1024;

function applyChatBackground(step, pulse = false) {
  const box = document.getElementById("chat-messages");
  if (!box) return;
  if (!chatBgCycleEnabled) {
    box.style.background = "";
    return;
  }
  const palette = CHAT_BG_PALETTES[((step % CHAT_BG_PALETTES.length) + CHAT_BG_PALETTES.length) % CHAT_BG_PALETTES.length];
  box.style.background = palette;
  if (pulse) {
    box.classList.remove("bg-pulse");
    void box.offsetWidth;
    box.classList.add("bg-pulse");
  }
}

function cycleChatBackground() {
  if (!chatBgCycleEnabled) return;
  chatBgStep = (chatBgStep + 1) % CHAT_BG_PALETTES.length;
  writeStore(STORAGE_KEYS.chatBgStep, chatBgStep);
  applyChatBackground(chatBgStep, true);
}

let chatAutoBgTimer = null;
function startChatAutoBg() {
  clearInterval(chatAutoBgTimer);
  if (!chatBgCycleEnabled) return;
  applyChatBackground(chatBgStep, false);
  // Auto-timer disabled: background color shifts smoothly ONLY when a message is sent.
}
function stopChatAutoBg() {
  clearInterval(chatAutoBgTimer);
  chatAutoBgTimer = null;
}

function playChatChime() {
  if (!chatSoundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
    setTimeout(() => { if (ctx.close) ctx.close().catch(() => {}); }, 260);
  } catch (e) {}
}

function compressImageToDataUrl(file, maxDim = 1080, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error || new Error("Read failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result || ""));
      img.onload = () => {
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
          else { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

async function resolveChatMedia(msgId) {
  if (chatMediaCache[msgId]) return chatMediaCache[msgId];
  const local = await idbGetAudio(`chatmedia_${msgId}`);
  if (local) {
    chatMediaCache[msgId] = local;
    return local;
  }
  if (firebaseDbUrl) {
    try {
      const res = await fetch(await buildFirebaseUrl(`/ammu_chat_media/${encodeURIComponent(msgId)}.json`), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const dataUrl = typeof data === "string" ? data : (data && data.dataUrl ? data.dataUrl : "");
        if (dataUrl) {
          chatMediaCache[msgId] = dataUrl;
          idbPutAudio(`chatmedia_${msgId}`, dataUrl);
          return dataUrl;
        }
      }
    } catch (e) {}
  }
  return "";
}

async function sendChatLocation() {
  if (!("geolocation" in navigator)) {
    showToast("Location is not supported on this browser.");
    return;
  }
  showToast("Getting your location... 📍");
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = Number(pos.coords.latitude.toFixed(6));
      const lng = Number(pos.coords.longitude.toFixed(6));
      const ts = Date.now();
      const msg = {
        id: `${ts}_${Math.random().toString(36).slice(2, 6)}`,
        sender: chatRole,
        recipient: getRecipientFor(chatRole),
        type: "location",
        lat,
        lng,
        text: "Shared location 📍",
        ts,
        time: formatChatTime(ts)
      };
      chatMessages.push(msg);
      writeStore(STORAGE_KEYS.chatMessages, chatMessages);
      cycleChatBackground();
      playChatChime();
      renderChatMessages();
      if (chatChannel) { try { chatChannel.postMessage({ type: "new_msg" }); } catch (e) {} }
      if (firebaseDbUrl) {
        try {
          await fetch(await buildFirebaseUrl(`/ammu_chat/${encodeURIComponent(msg.id)}.json`), {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(msg)
          });
          fetchFirebaseMessages();
        } catch (e) {}
      }
      showToast("Location shared! 📍");
    },
    () => showToast("Allow location permission to share your location."),
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

async function sendChatMediaFile(file) {
  if (!file) return;
  const isVideo = String(file.type || "").startsWith("video/");
  const isImage = String(file.type || "").startsWith("image/");
  if (!isImage && !isVideo) {
    showToast("Please choose a photo or video file.");
    return;
  }
  if (isVideo && file.size > MAX_CHAT_VIDEO_BYTES) {
    showToast("Video is too large — keep clips under 10 MB.");
    return;
  }

  const ts = Date.now();
  const msgId = `${ts}_${Math.random().toString(36).slice(2, 6)}`;
  showToast(isVideo ? "Uploading video... 🎬" : "Sending photo... 📷");

  let dataUrl = "";
  try {
    dataUrl = isImage
      ? await compressImageToDataUrl(file, 1080, 0.78)
      : await readFileAsDataUrl(file);
  } catch (e) {
    showToast("Could not read that media file.");
    return;
  }

  chatMediaCache[msgId] = dataUrl;
  await idbPutAudio(`chatmedia_${msgId}`, dataUrl);

  const msg = {
    id: msgId,
    sender: chatRole,
    recipient: getRecipientFor(chatRole),
    type: isVideo ? "video" : "image",
    hasMedia: true,
    text: isVideo ? "Video 🎬" : "Photo 📷",
    ts,
    time: formatChatTime(ts)
  };

  chatMessages.push(msg);
  writeStore(STORAGE_KEYS.chatMessages, chatMessages);
  cycleChatBackground();
  playChatChime();
  renderChatMessages();
  if (chatChannel) { try { chatChannel.postMessage({ type: "new_msg" }); } catch (e) {} }

  if (firebaseDbUrl) {
    try {
      const mRes = await fetch(await buildFirebaseUrl(`/ammu_chat_media/${encodeURIComponent(msgId)}.json`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl, ts })
      });
      if (!mRes.ok) throw new Error("Media blocked");
      await fetch(await buildFirebaseUrl(`/ammu_chat/${encodeURIComponent(msgId)}.json`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(msg)
      });
      fetchFirebaseMessages();
    } catch (e) {
      showToast("Saved locally — allow ammu_chat_media in Firebase Rules to sync.");
    }
  }
}

function exportChatAsTxt() {
  if (!chatMessages.length) {
    showToast("No messages to export yet.");
    return;
  }
  const lines = chatMessages.map(m => `[${m.time || ""}] ${m.sender} → ${m.recipient || getRecipientFor(m.sender)}: ${m.text || ""}${m.lat ? ` (https://www.google.com/maps?q=${m.lat},${m.lng})` : ""}`);
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "our-chat.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  showToast("Chat exported as our-chat.txt!");
}

async function sendChatMessage(rawText) {
  const text = String(rawText || "").trim();
  if (!text) return;

  const ts = Date.now();
  const msg = {
    id: `${ts}_${Math.random().toString(36).slice(2, 6)}`,
    sender: chatRole,
    recipient: getRecipientFor(chatRole),
    text,
    ts,
    time: formatChatTime(ts)
  };

  chatMessages.push(msg);
  writeStore(STORAGE_KEYS.chatMessages, chatMessages);
  cycleChatBackground();
  playChatChime();
  renderChatMessages();

  if (chatChannel) {
    try { chatChannel.postMessage({ type: "new_msg" }); } catch (e) {}
  }

  if (firebaseDbUrl) {
    try {
      await fetch(await buildFirebaseUrl(`/ammu_chat/${encodeURIComponent(msg.id)}.json`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(msg)
      });
      fetchFirebaseMessages();
    } catch (e) {
      showToast("Saved locally — couldn't sync to Firebase.");
    }
  }
}

function initChat() {
  const chatBtn = document.getElementById("chat-btn");
  const closeBtn = document.getElementById("chat-close-btn");
  const backdrop = document.getElementById("chat-backdrop");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const syncToggle = document.getElementById("chat-sync-toggle");
  const syncPanel = document.getElementById("chat-sync-panel");

  if (chatBtn) chatBtn.addEventListener("click", openChatDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeChatDrawer);
  if (backdrop) backdrop.addEventListener("click", closeChatDrawer);

  if (syncToggle && syncPanel) {
    syncToggle.addEventListener("click", () => syncPanel.classList.toggle("hidden"));
  }



  const clearChatBtn = document.getElementById("chat-clear-btn");
  let clearChatConfirming = false;
  let clearChatTimer = null;
  if (clearChatBtn) {
    clearChatBtn.addEventListener("click", async () => {
      if (!clearChatConfirming) {
        clearChatConfirming = true;
        clearChatBtn.classList.add("confirming");
        clearChatBtn.textContent = "Tap again to clear";
        clearTimeout(clearChatTimer);
        clearChatTimer = setTimeout(() => {
          clearChatConfirming = false;
          clearChatBtn.classList.remove("confirming");
          clearChatBtn.textContent = "Clear Chat";
        }, 3500);
        return;
      }
      clearChatConfirming = false;
      clearTimeout(clearChatTimer);
      clearChatBtn.classList.remove("confirming");
      clearChatBtn.textContent = "Clear Chat";

      chatMessages = [];
      writeStore(STORAGE_KEYS.chatMessages, chatMessages);
      if (chatChannel) chatChannel.postMessage({ type: "update" });
      renderChatMessages();

      if (firebaseDbUrl) {
        try {
          await fetch(await buildFirebaseUrl("/ammu_chat.json"), { method: "DELETE" });
          await fetch(await buildFirebaseUrl("/ammu_chat_media.json"), { method: "DELETE" });
        } catch (e) {}
      }
      if (syncPanel) syncPanel.classList.add("hidden");
      showToast("Chat cleared!");
    });
  }

  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = "";
      sendChatMessage(val);
    });
  }

  document.querySelectorAll(".quick-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      sendChatMessage(chip.getAttribute("data-quick") || "");
    });
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.chatMessages) {
      chatMessages = readStore(STORAGE_KEYS.chatMessages, []);
      renderChatMessages();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && chatDrawerOpen) closeChatDrawer();
  });

  const exportBtn = document.getElementById("chat-export-btn");
  const locationBtn = document.getElementById("chat-location-btn");
  const mediaInput = document.getElementById("chat-media-input");

  if (exportBtn) exportBtn.addEventListener("click", exportChatAsTxt);
  if (locationBtn) locationBtn.addEventListener("click", sendChatLocation);
  if (mediaInput) {
    mediaInput.addEventListener("change", () => {
      const f = mediaInput.files && mediaInput.files[0];
      mediaInput.value = "";
      if (f) sendChatMediaFile(f);
    });
  }

  applyChatBackground(chatBgStep, false);
  updateRoleUI();
  updateChatModeUI();
  startChatPolling();
}


// ==========================================
//  Google Sign-In Authentication (Firebase Spark Free Plan)
//  + Separate Page 2 Secret Code Identity Step
// ==========================================
let signedInGoogleLabel = "";

async function handleGoogleSignIn() {
  const btn = document.getElementById("google-signin-btn");
  const errorEl = document.getElementById("error-msg");
  const card = document.getElementById("lock-card");
  if (errorEl) errorEl.textContent = "";

  // Live Firebase Google Sign-In when FIREBASE_CONFIG is pasted
  if (firebaseAuthInstance && typeof window.firebase !== "undefined") {
    try {
      if (btn) btn.disabled = true;
      const provider = new window.firebase.auth.GoogleAuthProvider();
      const result = await firebaseAuthInstance.signInWithPopup(provider);
      const user = result && result.user;
      const email = (user && user.email ? user.email : "").toLowerCase();

      if (ALLOWED_GOOGLE_EMAILS.length > 0) {
        const allowed = ALLOWED_GOOGLE_EMAILS.map(x => String(x).trim().toLowerCase());
        if (!allowed.includes(email)) {
          await firebaseAuthInstance.signOut().catch(() => {});
          if (errorEl) errorEl.textContent = "This Google account is not authorized for this private space.";
          if (card) {
            card.classList.remove("shake");
            void card.offsetWidth;
            card.classList.add("shake");
          }
          if (btn) btn.disabled = false;
          return;
        }
      }

      signedInGoogleLabel = user && (user.displayName || user.email)
        ? `${user.displayName || user.email} ✓`
        : "Signed in with Google ✓";
      writeStore(STORAGE_KEYS.deviceUserLabel, signedInGoogleLabel);
      const banner = document.getElementById("mobile-verified-banner");
      if (banner) banner.textContent = `Google verified: ${signedInGoogleLabel}`;
      showIdentityPage();
      showToast("Signed in! Enter your secret code 💕");
    } catch (err) {
      if (errorEl) errorEl.textContent = (err && err.message) ? err.message : "Google Sign-In was canceled or failed.";
      if (card) {
        card.classList.remove("shake");
        void card.offsetWidth;
        card.classList.add("shake");
      }
    } finally {
      if (btn) btn.disabled = false;
    }
    return;
  }

  // Transparent preview mode (when FIREBASE_CONFIG is empty)
  signedInGoogleLabel = "Demo Google Sign-In ✓";
  const banner = document.getElementById("mobile-verified-banner");
  if (banner) banner.textContent = "Preview mode: Google Sign-In verified ✓";
  showIdentityPage();
  showToast("Preview sign-in complete! Enter your secret code 💕");
}

function handleMobileSecretConfirm(e) {
  if (e && e.preventDefault) e.preventDefault();
  const input = document.getElementById("mobile-secret-input");
  const errorEl = document.getElementById("identity-error-msg");
  const card = document.getElementById("identity-card");
  const value = normalizeSecret(input ? input.value : "");
  const matchedRole = SECRET_CODES[value];

  if (matchedRole) {
    chatRole = matchedRole;
    writeStore(STORAGE_KEYS.chatRole, chatRole);
    if (errorEl) errorEl.textContent = "";
    writeStore(STORAGE_KEYS.unlocked, true);
    showApp();
    updateRoleUI();
    renderChatMessages();
    fireConfetti({ particleCount: 75, spread: 80 });
    const greetName = matchedRole === "Ammu" ? "Ammu" : "Love";
    showToast(`${getTimeGreeting()} 💕 (Chatting as ${matchedRole})`);
  } else {
    if (errorEl) errorEl.textContent = "Not quite right — enter your secret code to identify you ❤️";
    if (card) {
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
    }
  }
}

function initGoogleAuth() {
  const googleBtn = document.getElementById("google-signin-btn");
  const statusEl = document.getElementById("google-auth-status");
  if (statusEl) {
    if (isFirebaseConfigured && firebaseAuthInstance) {
      statusEl.textContent = "Secured with free Firebase Google Sign-In.";
    } else {
      statusEl.innerHTML = "Preview mode: paste your free Firebase config in <code>script.js</code> for live Google Sign-In on GitHub Pages.";
    }
  }
  if (googleBtn) googleBtn.addEventListener("click", handleGoogleSignIn);

  const identityForm = document.getElementById("identity-form");
  const mobileSecretInput = document.getElementById("mobile-secret-input");
  const mobileSecretBack = document.getElementById("mobile-secret-back-btn");
  const mobileToggleEye = document.getElementById("mobile-toggle-eye");

  if (identityForm) identityForm.addEventListener("submit", handleMobileSecretConfirm);
  if (mobileSecretBack) {
    mobileSecretBack.addEventListener("click", () => {
      writeStore(STORAGE_KEYS.unlocked, false);
      writeStore(STORAGE_KEYS.deviceUserLabel, "");
      signedInGoogleLabel = "";
      showLock();
    });
  }
  if (mobileToggleEye && mobileSecretInput) {
    mobileToggleEye.addEventListener("click", () => {
      const isPassword = mobileSecretInput.type === "password";
      mobileSecretInput.type = isPassword ? "text" : "password";
      mobileToggleEye.textContent = isPassword ? "🙈" : "👁️";
      mobileToggleEye.setAttribute("aria-label", isPassword ? "Hide secret code" : "Show secret code");
    });
  }
}


// ==========================================
//  Long-Press / Right-Click Message Edit & Delete
// ==========================================
let selectedChatMsg = null;

function attachMessageLongPress(el, msg) {
  let pressTimer = null;
  let moved = false;

  const start = () => {
    moved = false;
    clearTimeout(pressTimer);
    pressTimer = setTimeout(() => {
      if (!moved) {
        if (navigator.vibrate) {
          try { navigator.vibrate(25); } catch (e) {}
        }
        openMsgActionModal(msg);
      }
    }, 450);
  };

  const cancel = () => {
    clearTimeout(pressTimer);
  };

  el.addEventListener("touchstart", start, { passive: true });
  el.addEventListener("touchmove", () => { moved = true; cancel(); }, { passive: true });
  el.addEventListener("touchend", cancel);
  el.addEventListener("touchcancel", cancel);

  el.addEventListener("mousedown", (e) => {
    if (e.button === 0) start();
  });
  el.addEventListener("mouseup", cancel);
  el.addEventListener("mouseleave", cancel);

  el.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    cancel();
    openMsgActionModal(msg);
  });
}

function openMsgActionModal(msg) {
  selectedChatMsg = msg;
  const modal = document.getElementById("msg-action-modal");
  const preview = document.getElementById("msg-preview-box");
  const btnGroup = document.getElementById("msg-action-buttons");
  const editForm = document.getElementById("msg-edit-form");
  const editBtn = document.getElementById("msg-edit-btn");
  const deleteBtn = document.getElementById("msg-delete-btn");

  if (!modal || !preview) return;
  preview.textContent = msg.text;
  if (btnGroup) btnGroup.classList.remove("hidden");
  if (editForm) editForm.classList.add("hidden");

  const isMine = msg.sender === chatRole;
  if (editBtn) editBtn.classList.toggle("hidden", !isMine);
  if (deleteBtn) deleteBtn.classList.toggle("hidden", !isMine);

  modal.classList.remove("hidden");
}

function closeMsgActionModal() {
  const modal = document.getElementById("msg-action-modal");
  if (modal) modal.classList.add("hidden");
  selectedChatMsg = null;
}

function copySelectedMessage() {
  if (!selectedChatMsg) return;
  const text = selectedChatMsg.text || "";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Message copied!");
    }).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
  closeMsgActionModal();
}

function fallbackCopy(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("Message copied!");
  } catch (e) {
    showToast("Could not copy message.");
  }
}

async function saveEditedMessage(e) {
  e.preventDefault();
  if (!selectedChatMsg) return;
  const editInput = document.getElementById("msg-edit-input");
  const updatedText = (editInput ? editInput.value : "").trim();
  if (!updatedText) return;

  const targetId = selectedChatMsg.id;
  const idx = chatMessages.findIndex(m => m.id === targetId);
  if (idx !== -1) {
    chatMessages[idx] = Object.assign({}, chatMessages[idx], {
      text: updatedText,
      edited: true
    });
    writeStore(STORAGE_KEYS.chatMessages, chatMessages);
    renderChatMessages();
    if (chatChannel) {
      try { chatChannel.postMessage({ type: "edit_msg" }); } catch (err) {}
    }
  }

  if (firebaseDbUrl) {
    try {
      await fetch(await buildFirebaseUrl(`/ammu_chat/${encodeURIComponent(targetId)}.json`), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: updatedText, edited: true })
      });
      fetchFirebaseMessages();
    } catch (err) {
      showToast("Edited locally — couldn't sync to Firebase.");
    }
  }

  closeMsgActionModal();
  showToast("Message updated ✓");
}

async function deleteSelectedMessage() {
  if (!selectedChatMsg) return;
  const targetId = selectedChatMsg.id;
  chatMessages = chatMessages.filter(m => m.id !== targetId);
  writeStore(STORAGE_KEYS.chatMessages, chatMessages);
  renderChatMessages();
  if (chatChannel) {
    try { chatChannel.postMessage({ type: "delete_msg" }); } catch (err) {}
  }

  if (firebaseDbUrl) {
    try {
      await fetch(await buildFirebaseUrl(`/ammu_chat/${encodeURIComponent(targetId)}.json`), {
        method: "DELETE"
      });
      fetchFirebaseMessages();
    } catch (err) {
      showToast("Deleted locally — couldn't sync to Firebase.");
    }
  }

  closeMsgActionModal();
  showToast("Message deleted.");
}

function initMsgActions() {
  const modal = document.getElementById("msg-action-modal");
  const closeBtn = document.getElementById("msg-action-close");
  const copyBtn = document.getElementById("msg-copy-btn");
  const editBtn = document.getElementById("msg-edit-btn");
  const deleteBtn = document.getElementById("msg-delete-btn");
  const editForm = document.getElementById("msg-edit-form");
  const editInput = document.getElementById("msg-edit-input");
  const editCancel = document.getElementById("msg-edit-cancel-btn");
  const btnGroup = document.getElementById("msg-action-buttons");

  if (closeBtn) closeBtn.addEventListener("click", closeMsgActionModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeMsgActionModal();
    });
  }
  if (copyBtn) copyBtn.addEventListener("click", copySelectedMessage);
  if (deleteBtn) deleteBtn.addEventListener("click", deleteSelectedMessage);

  if (editBtn && editForm && editInput && btnGroup) {
    editBtn.addEventListener("click", () => {
      if (!selectedChatMsg) return;
      btnGroup.classList.add("hidden");
      editForm.classList.remove("hidden");
      editInput.value = selectedChatMsg.text || "";
      editInput.focus();
    });
  }

  if (editCancel && editForm && btnGroup) {
    editCancel.addEventListener("click", () => {
      editForm.classList.add("hidden");
      btnGroup.classList.remove("hidden");
    });
  }

  if (editForm) editForm.addEventListener("submit", saveEditedMessage);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMsgActionModal();
  });
}


// ==========================================
//  Our Songs — Simple Shared MP3 Upload & Player
// ==========================================
const MAX_UPLOAD_MP3_BYTES = 100 * 1024 * 1024; // 100 MB input limit
const AUTO_COMPRESS_TARGET_BYTES = 5 * 1024 * 1024; // High-clarity recommended MP3 target (~5 MB max)
let sharedSongs = readStore(STORAGE_KEYS.sharedSongs, []);
if (!Array.isArray(sharedSongs)) sharedSongs = [];
let favSongs = readStore(STORAGE_KEYS.favSongs, []);
let songsDrawerOpen = false;
let currentSongId = null;
let songsPollTimer = null;
let pendingDeleteSongId = null;
let pendingDeleteTimer = null;
let selectedMp3File = null;
const audioBlobCache = Object.create(null);
let songsChannel = null;

function openSongIdb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("No IndexedDB"));
    const req = indexedDB.open("ammu_songs_audio_db", 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains("audio")) {
        req.result.createObjectStore("audio");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbPutAudio(id, dataUrl) {
  try {
    const db = await openSongIdb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("audio", "readwrite");
      tx.objectStore("audio").put(dataUrl, id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch (e) {
    return false;
  }
}

async function idbGetAudio(id) {
  try {
    const db = await openSongIdb();
    return new Promise((resolve) => {
      const tx = db.transaction("audio", "readonly");
      const req = tx.objectStore("audio").get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (e) {
    return null;
  }
}

async function idbDeleteAudio(id) {
  try {
    const db = await openSongIdb();
    const tx = db.transaction("audio", "readwrite");
    tx.objectStore("audio").delete(id);
  } catch (e) {}
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

function formatBytesMb(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

try {
  if ("BroadcastChannel" in window) {
    songsChannel = new BroadcastChannel("ammu_shared_songs_channel");
    songsChannel.onmessage = () => {
      const latest = readStore(STORAGE_KEYS.sharedSongs, []);
      if (Array.isArray(latest)) {
        sharedSongs = latest;
        const searchEl = document.getElementById("songs-search-input");
        renderSongsList(searchEl ? searchEl.value : "");
      }
    };
  }
} catch (e) {}

function hasPlayableSource(song) {
  return Boolean(song && (song.hasAudioBlob || song.videoId || song.spotifyTrackId || (song.mp3Url && /^https?:\/\//i.test(song.mp3Url))));
}

function getAllSongs() {
  return sharedSongs.filter(s => s && s.id && s.title && hasPlayableSource(s));
}

function getPlayableSongs() {
  return getAllSongs();
}

function updateSongsModePill() {
  const pill = document.getElementById("songs-mode-pill");
  if (!pill) return;
  pill.textContent = firebaseDbUrl ? "Shared MP3" : "MP3";
  pill.classList.toggle("live", Boolean(firebaseDbUrl));
}

async function fetchFirebaseSongs() {
  if (!firebaseDbUrl) return;
  try {
    const res = await fetch(await buildFirebaseUrl("/ammu_songs.json"), { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    const list = data
      ? Object.entries(data)
          .map(([key, val]) => Object.assign({ id: key }, val))
          .filter(s => s && s.title && hasPlayableSource(s))
          .sort((a, b) => (b.ts || 0) - (a.ts || 0))
      : [];
    sharedSongs = list;
    writeStore(STORAGE_KEYS.sharedSongs, sharedSongs);
    const searchEl = document.getElementById("songs-search-input");
    renderSongsList(searchEl ? searchEl.value : "");
  } catch (e) {}
}

function startSongsPolling() {
  clearInterval(songsPollTimer);
  if (!firebaseDbUrl) return;
  fetchFirebaseSongs();
  songsPollTimer = setInterval(() => {
    if (songsDrawerOpen) fetchFirebaseSongs();
  }, 10000);
}

function resetSelectedMp3File() {
  selectedMp3File = null;
  const fileInput = document.getElementById("song-add-file");
  const fileLabel = document.getElementById("song-file-label");
  const dropEl = document.querySelector(".song-file-drop");
  if (fileInput) fileInput.value = "";
  if (fileLabel) fileLabel.textContent = "Tap to choose MP3 or video file";
  if (dropEl) dropEl.classList.remove("has-file");
}

function toggleAddSongPanel(forceOpen) {
  const form = document.getElementById("songs-add-form");
  const toggleBtn = document.getElementById("songs-add-toggle");
  const errEl = document.getElementById("song-add-error");
  if (!form) return;
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : form.classList.contains("hidden");
  form.classList.toggle("hidden", !shouldOpen);
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-expanded", String(shouldOpen));
    toggleBtn.textContent = shouldOpen ? "Close" : "+ Add Song";
  }
  if (errEl) errEl.textContent = "";
  if (shouldOpen) {
    const lf = document.getElementById('songs-link-form');
    const lt = document.getElementById('songs-link-toggle');
    if (lf) lf.classList.add('hidden');
    if (lt) { lt.setAttribute('aria-expanded', 'false'); lt.textContent = 'Link'; }
  } else {
    resetSelectedMp3File();
  }
}


let lamejsLoadPromise = null;
function loadLameJs() {
  if (window.lamejs && typeof window.lamejs.Mp3Encoder === "function") {
    return Promise.resolve(window.lamejs);
  }
  if (lamejsLoadPromise) return lamejsLoadPromise;
  lamejsLoadPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js";
    s.async = true;
    s.onload = () => {
      if (window.lamejs && typeof window.lamejs.Mp3Encoder === "function") {
        resolve(window.lamejs);
      } else {
        reject(new Error("MP3 encoder unavailable"));
      }
    };
    s.onerror = () => {
      lamejsLoadPromise = null;
      reject(new Error("Could not load MP3 compressor"));
    };
    document.head.appendChild(s);
  });
  return lamejsLoadPromise;
}

function floatToInt16(float32) {
  const out = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out;
}

async function compressMp3ToTarget(file, targetBytes, onProgress) {
  const lamejs = await loadLameJs();
  const arrayBuf = await file.arrayBuffer();
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) throw new Error("Audio compression not supported in this browser");

  const tempCtx = new AudioCtx();
  let decoded;
  try {
    decoded = await tempCtx.decodeAudioData(arrayBuf.slice(0));
  } finally {
    if (tempCtx.close) tempCtx.close().catch(() => {});
  }

  const duration = Math.max(1, decoded.duration);
  // Aim for ~9.2 MB so encoded output stays safely under 10 MB
  const safeBytes = targetBytes * 0.92;
  const rawKbps = Math.floor((safeBytes * 8) / duration / 1000);
  const stdRates = [64, 80, 96, 112, 128];
  let kbps = stdRates[0];
  for (let i = 0; i < stdRates.length; i++) {
    if (stdRates[i] <= rawKbps) kbps = stdRates[i];
  }
  if (rawKbps >= 128) kbps = 128;

  // Recommended high-clarity music settings: stereo 44.1 kHz (drops only if very long track)
  const outChannels = kbps <= 64 ? 1 : Math.min(2, decoded.numberOfChannels);
  const outRate = kbps <= 64 ? 32000 : 44100;

  const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  let rendered = decoded;
  if (OfflineCtx && (decoded.sampleRate !== outRate || decoded.numberOfChannels !== outChannels)) {
    const frameCount = Math.ceil(duration * outRate);
    const offline = new OfflineCtx(outChannels, frameCount, outRate);
    const srcNode = offline.createBufferSource();
    srcNode.buffer = decoded;
    srcNode.connect(offline.destination);
    srcNode.start(0);
    rendered = await offline.startRendering();
  }

  const encoder = new lamejs.Mp3Encoder(outChannels, rendered.sampleRate, kbps);
  const left = floatToInt16(rendered.getChannelData(0));
  const right = outChannels > 1 ? floatToInt16(rendered.getChannelData(1)) : null;

  const blockSize = 1152;
  const mp3Chunks = [];
  const total = left.length;
  let lastYield = 0;

  for (let i = 0; i < total; i += blockSize) {
    const lChunk = left.subarray(i, i + blockSize);
    const buf = outChannels > 1
      ? encoder.encodeBuffer(lChunk, right.subarray(i, i + blockSize))
      : encoder.encodeBuffer(lChunk);
    if (buf.length > 0) mp3Chunks.push(buf);

    if (onProgress && i - lastYield >= blockSize * 40) {
      lastYield = i;
      onProgress(Math.min(99, Math.round((i / total) * 100)));
      await new Promise(r => setTimeout(r, 0));
    }
  }
  const tail = encoder.flush();
  if (tail.length > 0) mp3Chunks.push(tail);
  if (onProgress) onProgress(100);

  return {
    blob: new Blob(mp3Chunks, { type: "audio/mpeg" }),
    kbps
  };
}


function toggleLinkSongPanel(forceOpen) {
  const form = document.getElementById("songs-link-form");
  const toggleBtn = document.getElementById("songs-link-toggle");
  const addForm = document.getElementById("songs-add-form");
  const addToggle = document.getElementById("songs-add-toggle");
  const errEl = document.getElementById("song-link-error");
  if (!form) return;
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : form.classList.contains("hidden");
  form.classList.toggle("hidden", !shouldOpen);
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-expanded", String(shouldOpen));
    toggleBtn.textContent = shouldOpen ? "Close" : "Link";
  }
  if (shouldOpen && addForm) {
    addForm.classList.add("hidden");
    if (addToggle) {
      addToggle.setAttribute("aria-expanded", "false");
      addToggle.textContent = "+ Add Song";
    }
    resetSelectedMp3File();
  }
  if (errEl) errEl.textContent = "";
}


function extractYouTubeId(url) {
  const m = String(url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?.*?v=|shorts\/|embed\/|music\.youtube\.com\/watch\?.*?v=))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

function extractSpotifyTrackId(url) {
  const m = String(url || "").match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?track\/([A-Za-z0-9]+)/i);
  return m ? m[1] : null;
}

async function fetchOEmbedTitle(url, fallback) {
  try {
    const res = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(url)}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.title) return String(data.title).trim();
    }
  } catch (e) {}
  return fallback;
}

async function handleLinkSongSubmit(e) {
  e.preventDefault();
  const urlEl = document.getElementById("song-link-url");
  const titleEl = document.getElementById("song-link-title");
  const errEl = document.getElementById("song-link-error");
  const submitBtn = document.getElementById("song-link-submit");

  const rawUrl = (urlEl ? urlEl.value : "").trim();
  if (!/^https?:\/\//i.test(rawUrl)) {
    if (errEl) errEl.textContent = "Please paste a valid https:// audio link.";
    return;
  }
  const ytId = extractYouTubeId(rawUrl);
  const spotifyId = extractSpotifyTrackId(rawUrl);

  if (ytId || spotifyId) {
    if (errEl) errEl.textContent = "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Adding...";
    }
    try {
      const defaultName = ytId ? "YouTube Song" : "Spotify Track";
      const customTitle = (titleEl ? titleEl.value : "").trim();
      const title = customTitle || await fetchOEmbedTitle(rawUrl, defaultName);
      const addedBy = chatRole === "Ammu" ? "Ammu" : (chatRole === "Me" ? "Me" : "Visitor");
      const songId = `song_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

      const newSong = {
        id: songId,
        title,
        addedBy,
        type: ytId ? "youtube" : "spotify",
        videoId: ytId || "",
        spotifyTrackId: spotifyId || "",
        sourceUrl: rawUrl,
        sizeLabel: ytId ? "YouTube" : "Spotify",
        ts: Date.now()
      };

      sharedSongs = [newSong, ...sharedSongs.filter(s => s.id !== songId)];
      writeStore(STORAGE_KEYS.sharedSongs, sharedSongs);
      if (songsChannel) songsChannel.postMessage({ type: "update" });

      let synced = false;
      if (firebaseDbUrl) {
        const metaRes = await fetch(await buildFirebaseUrl(`/ammu_songs/${encodeURIComponent(songId)}.json`), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newSong)
        });
        synced = metaRes.ok;
      }

      if (urlEl) urlEl.value = "";
      if (titleEl) titleEl.value = "";
      toggleLinkSongPanel(false);
      const searchEl = document.getElementById("songs-search-input");
      renderSongsList(searchEl ? searchEl.value : "");
      showToast(synced ? `Added "${title}" for everyone! 🎵` : `Saved "${title}" locally.`);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Convert & Upload";
      }
    }
    return;
  }

  if (errEl) errEl.textContent = "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Downloading...";
  }

  try {
    const res = await fetch(rawUrl);
    if (!res.ok) throw new Error(`Download failed (${res.status})`);
    const rawBlob = await res.blob();
    if (!rawBlob || rawBlob.size === 0) throw new Error("Empty audio file");
    if (rawBlob.size > MAX_UPLOAD_MP3_BYTES) {
      throw new Error(`File is ${formatBytesMb(rawBlob.size)} (max 100 MB).`);
    }

    const mime = String(rawBlob.type || "").toLowerCase();
    const isDirectMp3 = !mime.startsWith("video/") && (mime.includes("mpeg") || mime.includes("mp3") || /\.mp3(\?|$)/i.test(rawUrl));

    let fileToStore = rawBlob;
    let wasConverted = false;
    if (!isDirectMp3 || rawBlob.size > AUTO_COMPRESS_TARGET_BYTES) {
      if (submitBtn) submitBtn.textContent = "Converting 0%...";
      const fakeFile = new File([rawBlob], "track", { type: rawBlob.type || "audio/mpeg" });
      const result = await compressMp3ToTarget(fakeFile, AUTO_COMPRESS_TARGET_BYTES, (pct) => {
        if (submitBtn) submitBtn.textContent = `Converting ${pct}%...`;
      });
      fileToStore = result.blob;
      wasConverted = true;
    }

    const urlName = decodeURIComponent(rawUrl.split("?")[0].split("/").pop() || "Shared Song")
      .replace(/\.[^/.]+$/, "")
      .replace(/[_-]+/g, " ")
      .trim();
    const title = (titleEl ? titleEl.value : "").trim() || urlName || "Shared Song";
    const addedBy = chatRole === "Ammu" ? "Ammu" : (chatRole === "Me" ? "Me" : "Visitor");
    const songId = `song_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    if (submitBtn) submitBtn.textContent = "Uploading...";
    const audioDataUrl = await readFileAsDataUrl(fileToStore);
    audioBlobCache[songId] = audioDataUrl;
    await idbPutAudio(songId, audioDataUrl);

    const newSong = {
      id: songId,
      title,
      addedBy,
      hasAudioBlob: true,
      sizeLabel: `${formatBytesMb(fileToStore.size)}${wasConverted ? " (128kbps MP3)" : ""}`,
      ts: Date.now()
    };

    sharedSongs = [newSong, ...sharedSongs.filter(s => s.id !== songId)];
    writeStore(STORAGE_KEYS.sharedSongs, sharedSongs);
    if (songsChannel) songsChannel.postMessage({ type: "update" });

    let synced = false;
    if (firebaseDbUrl) {
      const audioRes = await fetch(await buildFirebaseUrl(`/ammu_song_audio/${encodeURIComponent(songId)}.json`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl: audioDataUrl, ts: newSong.ts })
      });
      if (audioRes.ok) {
        const metaRes = await fetch(await buildFirebaseUrl(`/ammu_songs/${encodeURIComponent(songId)}.json`), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newSong)
        });
        synced = metaRes.ok;
      }
    }

    if (urlEl) urlEl.value = "";
    if (titleEl) titleEl.value = "";
    toggleLinkSongPanel(false);
    const searchEl = document.getElementById("songs-search-input");
    renderSongsList(searchEl ? searchEl.value : "");
    showToast(synced ? `Imported "${title}" for everyone! 🎵` : `Saved "${title}" locally.`);
  } catch (err) {
    if (errEl) {
      errEl.textContent = "Could not download or convert this link (many sites block direct browser downloads). Try uploading the audio or video file in + Add Song.";
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Convert & Upload";
    }
  }
}

async function handleAddSongSubmit(e) {
  e.preventDefault();
  const titleEl = document.getElementById("song-add-title");
  const errEl = document.getElementById("song-add-error");
  const submitBtn = document.getElementById("song-add-submit");

  if (!selectedMp3File) {
    if (errEl) errEl.textContent = "Please tap above to choose an audio or video file first.";
    return;
  }
  if (selectedMp3File.size > MAX_UPLOAD_MP3_BYTES) {
    if (errEl) errEl.textContent = `File is ${formatBytesMb(selectedMp3File.size)}. Max upload size is 100 MB.`;
    return;
  }

  const rawName = selectedMp3File.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ").trim();
  const title = (titleEl ? titleEl.value : "").trim() || rawName || "New Song";
  const addedBy = chatRole === "Ammu" ? "Ammu" : (chatRole === "Me" ? "Me" : "Visitor");
  if (errEl) errEl.textContent = "";

  const songId = `song_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Uploading...";
  }

  let fileToStore = selectedMp3File;
  let wasCompressed = false;
  const isMp3File = String(selectedMp3File.type || "").toLowerCase().includes("mpeg") || /\.mp3$/i.test(selectedMp3File.name || "");
  if (!isMp3File || selectedMp3File.size > AUTO_COMPRESS_TARGET_BYTES) {
    try {
      if (submitBtn) submitBtn.textContent = isMp3File ? "Compressing 0%..." : "Converting 0%...";
      const result = await compressMp3ToTarget(selectedMp3File, AUTO_COMPRESS_TARGET_BYTES, (pct) => {
        if (submitBtn) submitBtn.textContent = `${isMp3File ? "Compressing" : "Converting"} ${pct}%...`;
      });
      fileToStore = result.blob;
      wasCompressed = true;
    } catch (compErr) {
      if (errEl) errEl.textContent = "Auto-compress failed (" + (compErr && compErr.message ? compErr.message : "try a smaller MP3") + ").";
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Upload";
      }
      return;
    }
  }

  if (submitBtn) submitBtn.textContent = "Uploading...";
  let audioDataUrl = "";
  try {
    audioDataUrl = await readFileAsDataUrl(fileToStore);
    audioBlobCache[songId] = audioDataUrl;
    await idbPutAudio(songId, audioDataUrl);
  } catch (readErr) {
    if (errEl) errEl.textContent = "Could not read that MP3 file. Please try again.";
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Upload";
    }
    return;
  }

  const sizeLabel = wasCompressed
    ? `${formatBytesMb(fileToStore.size)} (compressed)`
    : formatBytesMb(fileToStore.size);

  const newSong = {
    id: songId,
    title,
    addedBy,
    hasAudioBlob: true,
    sizeLabel,
    ts: Date.now()
  };

  sharedSongs = [newSong, ...sharedSongs.filter(s => s.id !== songId)];
  writeStore(STORAGE_KEYS.sharedSongs, sharedSongs);
  if (songsChannel) songsChannel.postMessage({ type: "update" });

  let synced = false;
  if (firebaseDbUrl) {
    try {
      const audioRes = await fetch(await buildFirebaseUrl(`/ammu_song_audio/${encodeURIComponent(songId)}.json`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl: audioDataUrl, ts: newSong.ts })
      });
      if (!audioRes.ok) throw new Error("Audio upload failed");
      const metaRes = await fetch(await buildFirebaseUrl(`/ammu_songs/${encodeURIComponent(songId)}.json`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSong)
      });
      synced = metaRes.ok;
    } catch (err) {
      synced = false;
    }
  }

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = "Upload";
  }
  if (titleEl) titleEl.value = "";
  resetSelectedMp3File();
  toggleAddSongPanel(false);

  const searchEl = document.getElementById("songs-search-input");
  renderSongsList(searchEl ? searchEl.value : "");
  showToast(synced ? `Uploaded "${title}" for everyone! 🎵` : `Saved "${title}" locally (check Firebase rules to share).`);
}

let activeSongActionTarget = null;

function openSongActionModal(song) {
  if (!song) return;
  activeSongActionTarget = song;
  const modal = document.getElementById("song-action-modal");
  const preview = document.getElementById("song-action-preview");
  if (preview) {
    preview.textContent = song.title + (song.addedBy ? ` · Added by ${song.addedBy}` : "");
  }
  if (modal) modal.classList.remove("hidden");
}

function closeSongActionModal() {
  activeSongActionTarget = null;
  const modal = document.getElementById("song-action-modal");
  if (modal) modal.classList.add("hidden");
}

async function deleteSharedSong(song) {
  if (!song || !song.id) return;

  if (currentSongId === song.id) stopSongPlayer();
  sharedSongs = sharedSongs.filter(s => s.id !== song.id);
  writeStore(STORAGE_KEYS.sharedSongs, sharedSongs);
  delete audioBlobCache[song.id];
  idbDeleteAudio(song.id);
  if (songsChannel) songsChannel.postMessage({ type: "update" });

  if (firebaseDbUrl) {
    try {
      await fetch(await buildFirebaseUrl(`/ammu_songs/${encodeURIComponent(song.id)}.json`), { method: "DELETE" });
      await fetch(await buildFirebaseUrl(`/ammu_song_audio/${encodeURIComponent(song.id)}.json`), { method: "DELETE" });
    } catch (e) {}
  }

  const searchEl = document.getElementById("songs-search-input");
  renderSongsList(searchEl ? searchEl.value : "");
  showToast(`Deleted "${song.title}"`);
}

async function resolveSongAudioSrc(song) {
  if (song.mp3Url && /^https?:\/\//i.test(song.mp3Url)) return song.mp3Url;
  if (audioBlobCache[song.id]) return audioBlobCache[song.id];

  const localData = await idbGetAudio(song.id);
  if (localData) {
    audioBlobCache[song.id] = localData;
    return localData;
  }

  if (firebaseDbUrl && song.hasAudioBlob) {
    const res = await fetch(await buildFirebaseUrl(`/ammu_song_audio/${encodeURIComponent(song.id)}.json`), { cache: "no-store" });
    if (res.ok) {
      const payload = await res.json();
      const dataUrl = typeof payload === "string" ? payload : (payload && payload.dataUrl ? payload.dataUrl : "");
      if (dataUrl) {
        audioBlobCache[song.id] = dataUrl;
        idbPutAudio(song.id, dataUrl);
        return dataUrl;
      }
    }
  }
  return "";
}


// ==========================================
//  2x Loudness Booster (Web Audio Gain + Limiter)
// ==========================================
let songBoostEnabled = true;
let songAudioCtx = null;
let songGainNode = null;
let songSourceWired = false;

function ensureSongBooster() {
  const audio = document.getElementById("song-player-audio");
  if (!audio) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!songAudioCtx) {
      songAudioCtx = new AudioCtx();
    }
    if (songAudioCtx.state === "suspended") {
      songAudioCtx.resume().catch(() => {});
    }
    if (!songSourceWired) {
      const src = songAudioCtx.createMediaElementSource(audio);
      songGainNode = songAudioCtx.createGain();
      const limiter = songAudioCtx.createDynamicsCompressor();
      limiter.threshold.value = -3;
      limiter.knee.value = 12;
      limiter.ratio.value = 8;
      limiter.attack.value = 0.003;
      limiter.release.value = 0.15;
      src.connect(songGainNode);
      songGainNode.connect(limiter);
      limiter.connect(songAudioCtx.destination);
      songSourceWired = true;
    }
    if (songGainNode) {
      songGainNode.gain.value = songBoostEnabled ? 2.0 : 1.0;
    }
  } catch (e) {}
}

async function playSongInPage(song) {
  if (!song) return;
  const playerBox = document.getElementById("song-player-box");
  const audio = document.getElementById("song-player-audio");
  const audioWrap = document.getElementById("song-audio-wrap");
  const embedWrap = document.getElementById("song-embed-wrap");
  const embedIframe = document.getElementById("song-embed-iframe");
  const boostBtn = document.getElementById("song-boost-btn");
  const titleEl = document.getElementById("song-player-title");
  const statusEl = document.getElementById("song-player-status");
  if (!playerBox || !audio) return;

  if (currentSongId === song.id) {
    stopSongPlayer();
    return;
  }

  // Stop previous playback cleanly
  audio.pause();
  audio.removeAttribute("src");
  if (embedIframe) embedIframe.src = "about:blank";

  currentSongId = song.id;
  if (titleEl) titleEl.textContent = song.title;

  if (song.videoId || song.spotifyTrackId) {
    if (audioWrap) audioWrap.classList.add("hidden");
    if (boostBtn) boostBtn.classList.add("hidden");
    if (embedWrap) {
      embedWrap.classList.remove("hidden");
      embedWrap.classList.toggle("spotify-mode", Boolean(song.spotifyTrackId));
    }
    if (embedIframe) {
      embedIframe.src = song.videoId
        ? `https://www.youtube.com/embed/${song.videoId}?autoplay=1&rel=0&playsinline=1`
        : `https://open.spotify.com/embed/track/${song.spotifyTrackId}`;
    }
    playerBox.classList.remove("hidden");
    updateMediaSession(song);
    updateMiniBgPlayer();
    const searchEl = document.getElementById("songs-search-input");
    renderSongsList(searchEl ? searchEl.value : "");
    return;
  }

  if (audioWrap) audioWrap.classList.remove("hidden");
  if (boostBtn) boostBtn.classList.remove("hidden");
  if (embedWrap) {
    embedWrap.classList.add("hidden");
    embedWrap.classList.remove("spotify-mode");
  }
  if (statusEl) {
    statusEl.textContent = song.hasAudioBlob && !audioBlobCache[song.id] ? "Loading MP3..." : "";
    statusEl.classList.toggle("hidden", !statusEl.textContent);
  }
  playerBox.classList.remove("hidden");

  const searchEl = document.getElementById("songs-search-input");
  renderSongsList(searchEl ? searchEl.value : "");

  const src = await resolveSongAudioSrc(song);
  if (currentSongId !== song.id) return;
  if (!src) {
    if (statusEl) {
      statusEl.textContent = "Could not load this MP3. Try re-uploading it.";
      statusEl.classList.remove("hidden");
    }
    return;
  }

  if (statusEl) {
    statusEl.textContent = "";
    statusEl.classList.add("hidden");
  }
  audio.src = src;
  audio.load();
  ensureSongBooster();
  updateMediaSession(song);
  updateMiniBgPlayer();
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      if (statusEl) {
        statusEl.textContent = "Tap ▶ on the audio bar above to start playback.";
        statusEl.classList.remove("hidden");
      }
    });
  }
}

function stepPlayableSong(dir) {
  const playable = getPlayableSongs();
  if (playable.length === 0) return;
  if (playable.length === 1 && currentSongId === playable[0].id) {
    const audio = document.getElementById("song-player-audio");
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
      updateMiniBgPlayer();
      return;
    }
  }
  const idx = playable.findIndex(s => s.id === currentSongId);
  const nextIdx = idx === -1 ? 0 : (idx + dir + playable.length) % playable.length;
  const nextSong = playable[nextIdx];
  currentSongId = null;
  playSongInPage(nextSong);
}

function stopSongPlayer() {
  currentSongId = null;
  const playerBox = document.getElementById("song-player-box");
  const audio = document.getElementById("song-player-audio");
  const audioWrap = document.getElementById("song-audio-wrap");
  const embedWrap = document.getElementById("song-embed-wrap");
  const embedIframe = document.getElementById("song-embed-iframe");
  const boostBtn = document.getElementById("song-boost-btn");
  const statusEl = document.getElementById("song-player-status");
  if (audio) {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  if (embedIframe) embedIframe.src = "about:blank";
  if (embedWrap) {
    embedWrap.classList.add("hidden");
    embedWrap.classList.remove("spotify-mode");
  }
  if (audioWrap) audioWrap.classList.remove("hidden");
  if (boostBtn) boostBtn.classList.remove("hidden");
  if (statusEl) {
    statusEl.textContent = "";
    statusEl.classList.add("hidden");
  }
  if (playerBox) playerBox.classList.add("hidden");
  if ("mediaSession" in navigator) {
    try { navigator.mediaSession.playbackState = "none"; } catch (e) {}
  }
  updateMiniBgPlayer();

  const searchEl = document.getElementById("songs-search-input");
  renderSongsList(searchEl ? searchEl.value : "");
}

function renderSongsList(filterText = "") {
  const listEl = document.getElementById("songs-list");
  if (!listEl) return;
  const q = String(filterText || "").trim().toLowerCase();

  const allSongs = getAllSongs();
  const matches = allSongs.filter(s => {
    if (!q) return true;
    return (
      String(s.title || "").toLowerCase().includes(q) ||
      String(s.addedBy || "").toLowerCase().includes(q)
    );
  });

  matches.sort((a, b) => {
    const favDiff = Number(favSongs.includes(b.id)) - Number(favSongs.includes(a.id));
    if (favDiff !== 0) return favDiff;
    return (b.ts || 0) - (a.ts || 0);
  });

  listEl.innerHTML = "";
  if (matches.length === 0) {
    const empty = document.createElement("div");
    empty.className = "chat-empty";
    empty.textContent = q
      ? "No matching song found."
      : "No songs yet — tap + Add Song to upload your first MP3 🎵";
    listEl.appendChild(empty);
    return;
  }

  matches.forEach(song => {
    const isFav = favSongs.includes(song.id);
    const isPlaying = currentSongId === song.id;

    const card = document.createElement("div");
    card.className = "song-card" + (isPlaying ? " playing" : "");

    const disc = document.createElement("div");
    disc.className = "song-disc";
    disc.textContent = isPlaying ? "♫" : "♪";

    const info = document.createElement("div");
    info.className = "song-info";

    const title = document.createElement("div");
    title.className = "song-title";
    title.textContent = song.title;

    const meta = document.createElement("div");
    meta.className = "song-meta";
    meta.textContent = [song.addedBy ? `Added by ${song.addedBy}` : "", song.sizeLabel || "MP3"].filter(Boolean).join(" · ");

    info.appendChild(title);
    info.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "song-actions";

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = "song-fav-btn";
    favBtn.setAttribute("aria-label", isFav ? "Remove from favorites" : "Add to favorites");
    favBtn.textContent = isFav ? "❤️" : "🤍";
    favBtn.addEventListener("click", () => {
      if (favSongs.includes(song.id)) {
        favSongs = favSongs.filter(id => id !== song.id);
      } else {
        favSongs.push(song.id);
      }
      writeStore(STORAGE_KEYS.favSongs, favSongs);
      const searchEl = document.getElementById("songs-search-input");
      renderSongsList(searchEl ? searchEl.value : "");
    });

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "song-play-btn" + (isPlaying ? " is-playing" : "");
    playBtn.textContent = isPlaying ? "Stop ■" : "Play ▶";
    playBtn.addEventListener("click", () => playSongInPage(song));

    actions.appendChild(favBtn);
    actions.appendChild(playBtn);

    let pressTimer = null;
    const clearPress = () => {
      clearTimeout(pressTimer);
      pressTimer = null;
      card.classList.remove("holding");
    };
    const startPress = (e) => {
      if (e.target && e.target.closest && e.target.closest("button")) return;
      card.classList.add("holding");
      pressTimer = setTimeout(() => {
        card.classList.remove("holding");
        openSongActionModal(song);
      }, 450);
    };
    card.addEventListener("touchstart", startPress, { passive: true });
    card.addEventListener("touchend", clearPress);
    card.addEventListener("touchmove", clearPress);
    card.addEventListener("touchcancel", clearPress);
    card.addEventListener("mousedown", startPress);
    card.addEventListener("mouseup", clearPress);
    card.addEventListener("mouseleave", clearPress);
    card.addEventListener("contextmenu", (e) => {
      if (e.target && e.target.closest && e.target.closest("button")) return;
      e.preventDefault();
      clearPress();
      openSongActionModal(song);
    });

    card.appendChild(disc);
    card.appendChild(info);
    card.appendChild(actions);
    listEl.appendChild(card);
  });
}

function updateMediaSession(song) {
  if (!("mediaSession" in navigator) || !song) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title || "Our Song",
      artist: song.addedBy ? `Added by ${song.addedBy}` : "Ammu's Corner",
      album: "Shared MP3 Playlist"
    });
    navigator.mediaSession.setActionHandler("play", () => {
      const audio = document.getElementById("song-player-audio");
      if (audio) audio.play().catch(() => {});
    });
    navigator.mediaSession.setActionHandler("pause", () => {
      const audio = document.getElementById("song-player-audio");
      if (audio) audio.pause();
    });
    navigator.mediaSession.setActionHandler("previoustrack", () => stepPlayableSong(-1));
    navigator.mediaSession.setActionHandler("nexttrack", () => stepPlayableSong(1));
    navigator.mediaSession.setActionHandler("stop", () => stopSongPlayer());
  } catch (e) {}
}

function updateMiniBgPlayer() {
  const bar = document.getElementById("mini-bg-player");
  const titleEl = document.getElementById("mini-bg-title");
  const subEl = document.getElementById("mini-bg-sub");
  const toggleBtn = document.getElementById("mini-bg-toggle-btn");
  const dot = document.getElementById("mini-bg-dot");
  const audio = document.getElementById("song-player-audio");
  if (!bar) return;

  if (!currentSongId || songsDrawerOpen) {
    bar.classList.add("hidden");
    return;
  }

  const song = getAllSongs().find(s => s.id === currentSongId);
  if (!song) {
    bar.classList.add("hidden");
    return;
  }

  const isPaused = audio ? audio.paused : false;
  if (titleEl) titleEl.textContent = song.title;
  if (subEl) subEl.textContent = isPaused ? "Paused · Tap to open playlist" : "Playing in background";
  if (toggleBtn) toggleBtn.textContent = isPaused ? "▶" : "⏸";
  if (dot) dot.classList.toggle("paused", isPaused);
  bar.classList.remove("hidden");

  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.playbackState = isPaused ? "paused" : "playing";
    } catch (e) {}
  }
}

function openSongsDrawer() {
  songsDrawerOpen = true;
  writeStore(STORAGE_KEYS.activePanel, "songs");
  updateSongsModePill();
  document.getElementById("songs-backdrop").classList.remove("hidden");
  document.getElementById("songs-drawer").classList.remove("hidden");
  const searchEl = document.getElementById("songs-search-input");
  renderSongsList(searchEl ? searchEl.value : "");
  updateMiniBgPlayer();
  startSongsPolling();
}

function closeSongsDrawer() {
  songsDrawerOpen = false;
  writeStore(STORAGE_KEYS.activePanel, "main");
  clearInterval(songsPollTimer);
  document.getElementById("songs-backdrop").classList.add("hidden");
  document.getElementById("songs-drawer").classList.add("hidden");
  updateMiniBgPlayer();
}

function initSongs() {
  const songsBtn = document.getElementById("songs-btn");
  const closeBtn = document.getElementById("songs-close-btn");
  const backdrop = document.getElementById("songs-backdrop");
  const searchInput = document.getElementById("songs-search-input");
  const addToggle = document.getElementById("songs-add-toggle");
  const addForm = document.getElementById("songs-add-form");
  const fileInput = document.getElementById("song-add-file");
  const fileLabel = document.getElementById("song-file-label");
  const dropEl = document.querySelector(".song-file-drop");
  const titleEl = document.getElementById("song-add-title");
  const errEl = document.getElementById("song-add-error");
  const playerCloseBtn = document.getElementById("song-player-close-btn");
  const prevBtn = document.getElementById("song-prev-btn");
  const nextBtn = document.getElementById("song-next-btn");
  const audio = document.getElementById("song-player-audio");
  const statusEl = document.getElementById("song-player-status");

  if (songsBtn) songsBtn.addEventListener("click", openSongsDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeSongsDrawer);
  if (backdrop) backdrop.addEventListener("click", closeSongsDrawer);
  const linkToggle = document.getElementById("songs-link-toggle");
  const linkForm = document.getElementById("songs-link-form");
  if (linkToggle) linkToggle.addEventListener("click", () => toggleLinkSongPanel());
  if (linkForm) linkForm.addEventListener("submit", handleLinkSongSubmit);
  if (addToggle) addToggle.addEventListener("click", () => toggleAddSongPanel());
  if (addForm) addForm.addEventListener("submit", handleAddSongSubmit);
  const boostBtn = document.getElementById("song-boost-btn");
  if (boostBtn) {
    boostBtn.addEventListener("click", () => {
      songBoostEnabled = !songBoostEnabled;
      boostBtn.classList.toggle("active", songBoostEnabled);
      boostBtn.setAttribute("aria-pressed", String(songBoostEnabled));
      boostBtn.textContent = songBoostEnabled ? "2× 🔊" : "1× 🔉";
      if (songGainNode) songGainNode.gain.value = songBoostEnabled ? 2.0 : 1.0;
      showToast(songBoostEnabled ? "2× Loudness Boost ON 🔊" : "Normal 1× Volume");
    });
  }
  if (playerCloseBtn) playerCloseBtn.addEventListener("click", stopSongPlayer);
  if (prevBtn) prevBtn.addEventListener("click", () => stepPlayableSong(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepPlayableSong(1));

  if (fileInput) {
    fileInput.addEventListener("change", () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) {
        resetSelectedMp3File();
        return;
      }
      if (f.size > MAX_UPLOAD_MP3_BYTES) {
        resetSelectedMp3File();
        if (errEl) errEl.textContent = `That file is ${formatBytesMb(f.size)}. Please choose an MP3 under 100 MB.`;
        return;
      }
      selectedMp3File = f;
      if (errEl) errEl.textContent = "";
      if (fileLabel) fileLabel.textContent = f.size > AUTO_COMPRESS_TARGET_BYTES ? `${f.name} (${formatBytesMb(f.size)} → auto ~5 MB)` : `${f.name} (${formatBytesMb(f.size)})`;
      if (dropEl) dropEl.classList.add("has-file");
      if (titleEl) {
        titleEl.value = f.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ").trim();
      }
    });
  }

  if (audio) {
    audio.addEventListener("play", () => { ensureSongBooster(); updateMiniBgPlayer(); });
    audio.addEventListener("pause", updateMiniBgPlayer);
    audio.addEventListener("ended", () => stepPlayableSong(1));
    audio.addEventListener("error", () => {
      if (statusEl && currentSongId) {
        statusEl.textContent = "Could not play this MP3. Try re-uploading it.";
        statusEl.classList.remove("hidden");
      }
    });
  }

  const miniOpen = document.getElementById("mini-bg-open-btn");
  const miniToggle = document.getElementById("mini-bg-toggle-btn");
  const miniNext = document.getElementById("mini-bg-next-btn");
  const miniStop = document.getElementById("mini-bg-stop-btn");
  if (miniOpen) miniOpen.addEventListener("click", openSongsDrawer);
  if (miniNext) miniNext.addEventListener("click", () => stepPlayableSong(1));
  if (miniStop) miniStop.addEventListener("click", stopSongPlayer);
  if (miniToggle) {
    miniToggle.addEventListener("click", () => {
      if (!audio) return;
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => renderSongsList(searchInput.value));
  }
  const songActionModal = document.getElementById("song-action-modal");
  const songActionClose = document.getElementById("song-action-close");
  const songActionCancel = document.getElementById("song-action-cancel");
  const songDeleteBtn = document.getElementById("song-delete-btn");
  if (songActionClose) songActionClose.addEventListener("click", closeSongActionModal);
  if (songActionCancel) songActionCancel.addEventListener("click", closeSongActionModal);
  if (songActionModal) {
    songActionModal.addEventListener("click", (e) => {
      if (e.target === songActionModal) closeSongActionModal();
    });
  }
  if (songDeleteBtn) {
    songDeleteBtn.addEventListener("click", () => {
      const target = activeSongActionTarget;
      closeSongActionModal();
      if (target) deleteSharedSong(target);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (songActionModal && !songActionModal.classList.contains("hidden")) {
        closeSongActionModal();
      } else if (songsDrawerOpen) {
        closeSongsDrawer();
      }
    }
  });

  updateSongsModePill();
  if (firebaseDbUrl) fetchFirebaseSongs();
}
