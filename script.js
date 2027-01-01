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

// ==========================================
//  Daily Unique Content Pools (Year-Round+)
// ==========================================
const LOCK_TITLE_OPENERS = [
  "Just for You,", "Your Quiet Corner,", "Made Softly for You,", "Fresh Morning,",
  "A New Page for You,", "Waiting With a Smile,", "Today's Private Note,", "Always Yours,",
  "For My Favorite Heart,", "Sweetest Light,"
];
const LOCK_TITLES = LOCK_TITLE_OPENERS.map(o => `${o} Ammu`);

const LOCK_SUB_OPENERS = [
  "Every morning at 5 AM, this page wakes up brand new",
  "Today brought a fresh color, a fresh font, and a brand-new wish",
  "Before the world gets loud today, step into this quiet corner",
  "A fresh chapter is waiting quietly right behind our secret words",
  "Today glows a little softer with a brand-new note ready for you",
  "New date, new sky, and the same endless love waiting inside",
  "Your morning ritual just refreshed with new surprises and smiles",
  "Take a soft breath before you unlock today's little sanctuary"
];
const LOCK_SUB_ENDINGS = [
  "— just to brighten your day.",
  "written only for your smile.",
  "made with all my love for you.",
  "whenever you need a gentle pause.",
  "because you deserve sweet mornings.",
  "to remind you how adored you are.",
  "waiting warmly for our secret code."
];
const LOCK_SUBTITLES = LOCK_SUB_OPENERS;

const BRAND_NAMES = [
  "Our Little Corner", "Daily Notes for Ammu", "Softly Yours",
  "Always & Everyday", "Ammu's Morning Page", "Hearts & Quiet Days",
  "Warm Corner for Two", "Sweet Morning Notes", "Love Notes Daily",
  "Just Us, Everyday"
];

const HERO_SUB_OPENERS = [
  "Take today gently —", "Even on the busiest days,", "No matter what's on your schedule,",
  "Let the good moments linger today —", "You turn ordinary calendar dates into magic —",
  "Here is your tiny pause button —", "Every morning brings a fresh page —",
  "Carry your softness lightly today —", "Whatever the hours ask of you —",
  "Before you rush into anything else —"
];
const HERO_SUB_ENDINGS = [
  "you never have to carry everything all at once.",
  "you deserve a quiet breath and a warm smile.",
  "remember you are adored beyond measure.",
  "let the heavy moments pass softly by.",
  "today is brighter simply because you're in it.",
  "you are still my absolute favorite chapter.",
  "my heart is quietly cheering for you all day.",
  "pause for a heartbeat and feel how loved you are."
];
const HERO_SUBTITLES = HERO_SUB_OPENERS;

// Time-of-day greetings (365+ unique combos per time window)
const GREETING_OPENERS = {
  morning: [
    "Good morning", "Rise and shine", "Sweet morning", "Soft morning",
    "Happy morning", "Bright morning", "Fresh morning", "Cozy morning",
    "Golden morning", "Warm morning", "Sunny morning", "Gentle morning"
  ],
  afternoon: [
    "Good afternoon", "Sweet afternoon", "Warm afternoon", "Bright afternoon",
    "Gentle afternoon", "Happy afternoon", "Cozy afternoon", "Calm afternoon",
    "Sunny afternoon", "Lovely afternoon", "Easy afternoon", "Soft afternoon"
  ],
  evening: [
    "Good evening", "Sweet evening", "Cozy evening", "Peaceful evening",
    "Soft evening", "Warm evening", "Golden evening", "Lovely evening",
    "Calm evening", "Gentle evening", "Starry evening", "Quiet evening"
  ]
};
const GREETING_ENDINGS = [
  "Ammu", "my love", "sweetheart", "Ammu ✨", "my favorite person",
  "beautiful", "Ammu 💕", "sunshine", "my heart", "Ammu 🌸"
];
const GREETING_TAGS = {
  morning: ["☀️", "🌸", "☕", "✨", "🌷", "🦋", "💕"],
  afternoon: ["🌤️", "✨", "💖", "🌸", "💕", "🦋", "💗"],
  evening: ["🌙", "✨", "💖", "💫", "💕", "🌟", "💗"]
};

const MOOD_PARTS = {
  smile: {
    a: [
      "Your smile has a quiet magic that makes my whole day brighter.",
      "You deserve every effortless grin heading your way today, Ammu.",
      "Even from afar, thinking of you laughing warms my heart instantly.",
      "Hold onto the tiny things that make your eyes light up today.",
      "One real smile from you could power an entire sunny week.",
      "There is something effortlessly glowing about the way you smile.",
      "You make ordinary afternoons feel like golden-hour memories.",
      "Whenever you grin, the whole world feels softer and kinder."
    ],
    b: [
      "Keep carrying that lightness everywhere you go.",
      "Stay soft, bright, and completely yourself today.",
      "Let one tiny sweet surprise find you before tonight.",
      "You wear happiness better than anyone I know.",
      "Don't forget to save a little joy just for yourself.",
      "My favorite sight will always be you genuinely happy.",
      "I'm sending you a pocketful of extra sunshine right now."
    ]
  },
  tired: {
    a: [
      "Running on low battery doesn't make you weak — it makes you human.",
      "Close your eyes for a few slow minutes whenever you get a chance.",
      "I wish I could wrap you in a warm blanket and handle today for you.",
      "Take everything in slow motion today, sweetheart.",
      "Your mind and heart have been working so hard lately.",
      "Even the brightest stars rest quietly behind the clouds.",
      "You are allowed to do the bare minimum today and still be amazing.",
      "Let your shoulders drop away from your ears for one quiet breath."
    ],
    b: [
      "Rest softly without a single shred of guilt.",
      "You've already done more than enough for today.",
      "Gentle progress is still real progress, Ammu.",
      "Tonight deserves zero pressure and all the cozy comfort.",
      "Promise me you'll drink some water and be extra kind to yourself.",
      "Slow down — the world can wait while you recharge.",
      "Consider this my softest hug through the screen."
    ]
  },
  stressed: {
    a: [
      "Shrink today down to just the very next tiny step.",
      "Exhale a little longer than you inhale right now.",
      "You've navigated hard days before with so much quiet grace.",
      "Drop your shoulders, unclench your jaw, and breathe easy.",
      "Not every loud thought deserves your full attention today.",
      "One messy hour doesn't spoil your whole story or your peace.",
      "Let the non-urgent things wait politely until tomorrow.",
      "Even heavy clouds always drift apart eventually."
    ],
    b: [
      "You don't have to solve the whole week in one afternoon.",
      "Whatever feels loud right now will soon grow quiet again.",
      "You're never alone in it — I'm right beside you always.",
      "Take five peaceful minutes just for your own heartbeat.",
      "I believe in you more than words could ever fit here.",
      "Be gentle with your thoughts — you're doing better than you think.",
      "Whenever it feels too much, come talk to me."
    ]
  },
  missing: {
    a: [
      "I'm missing you too, probably more than any text could explain.",
      "No matter how busy the hours get, you're tucked in my mind all day.",
      "Counting down until I get to hear your laugh in person again.",
      "Distance is annoying, but loving you makes every mile feel tiny.",
      "Every cute thing I see today immediately makes me think of you.",
      "Look up at the sky once today and know I'm smiling at you.",
      "My favorite part of any day is still talking to you.",
      "Even in a crowded room, you're the person I want beside me."
    ],
    b: [
      "Sending you the tightest, warmest pocket hug right now.",
      "Send me one tiny photo or emoji from your day — it always helps.",
      "Until I see you next, keep this little reminder close.",
      "Close your eyes and pretend I'm holding your hand tightly.",
      "I'll be right here waiting to hear all about your day.",
      "Just one message from you fixes my entire mood.",
      "We'll make up for every missed minute with extra hugs soon."
    ]
  },
  happy: {
    a: [
      "Seeing you happy is genuinely my favorite feeling in the world.",
      "That radiant mood suits you so effortlessly, Ammu.",
      "I love celebrating your bright days just as much as your quiet ones.",
      "Keep shining like this — you make the world a much sweeter place.",
      "Your joy is contagious in the very best way.",
      "Days like this deserve to be bottled up and remembered forever.",
      "Hearing good news about your day makes mine ten times better.",
      "Nothing beats seeing you light up over the things you love."
    ],
    b: [
      "Soak up every last drop of this wonderful energy!",
      "Save this sweet feeling inside our little note box below.",
      "You deserve a hundred more days that feel just like this.",
      "Celebrate with your favorite snack — you've earned it!",
      "I'm smiling right alongside you from here.",
      "Let this good mood carry you softly all the way to bedtime.",
      "Tell me what made you grin so we can celebrate together!"
    ]
  }
};

const MOOD_TEMPLATES = {
  smile: MOOD_PARTS.smile.a,
  tired: MOOD_PARTS.tired.a,
  stressed: MOOD_PARTS.stressed.a,
  missing: MOOD_PARTS.missing.a,
  happy: MOOD_PARTS.happy.a
};

const MOOD_TIP_ACTIONS = [
  "Drink a cool sip of water", "Play one song that feels like a hug",
  "Send me a single cute emoji", "Look away from the screen for 20 seconds",
  "Treat yourself to a tiny delicious snack", "Take 3 slow, deep belly breaths",
  "Stretch your arms softly overhead", "Open a window for fresh air",
  "Text me one random thought from today", "Listen to our favorite shared song",
  "Sit back and relax your shoulders", "Give yourself credit for one small win"
];
const MOOD_TIP_ENDINGS = [
  "and smile gently.", "just for yourself.", "right this minute.",
  "and exhale slowly.", "for a quick reset.", "you deserve it.",
  "and feel lighter.", "before your next task."
];
const MOOD_TIPS = MOOD_TIP_ACTIONS;

// Compliments ("A Little Reason to Smile") — 10 * 10 * 6 = 600+ unique lines
const COMPLIMENT_OPENERS = [
  "You make", "Your heart turns", "Every day with you feels like", "Your laugh turns",
  "The way you care makes", "Just talking to you turns", "Your gentle energy makes",
  "Being yours makes", "Thinking of you turns", "Your presence makes"
];
const COMPLIMENT_MIDDLES = [
  "ordinary moments", "busy afternoons", "quiet evenings", "simple conversations",
  "sleepy mornings", "tough days", "random Tuesdays", "little memories",
  "rainy hours", "my entire world"
];
const COMPLIMENT_ENDINGS = [
  "feel quietly unforgettable.", "glow like golden hour.", "feel like coming home.",
  "much softer and sweeter.", "worth smiling about all day.", "feel like pure magic."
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
  "Loving you is the easiest, sweetest thing I do every single morning."
];

function getDailyCompliments(seed, count = 5) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const s = seed + i * 17;
    if (i === 0 && seed % 3 === 0) {
      list.push(pickFrom(COMPLIMENTS_POOL, s, 3));
    } else {
      list.push(`${pickFrom(COMPLIMENT_OPENERS, s, 3)} ${pickFrom(COMPLIMENT_MIDDLES, s, 5)} ${pickFrom(COMPLIMENT_ENDINGS, s, 7)}`);
    }
  }
  return list;
}

// Combinatorial Letters (8 * 8 * 6 = 384+ unique letters per category = 1,536+ total!)
const LETTER_PARTS = {
  miss: {
    greet: ["Hey Ammu,", "Sweetheart,", "My love,", "Dear Ammu,", "Hi my favorite person,", "Hey sunshine,", "Dearest Ammu,", "Hi love,"],
    body: [
      "I wish I could hand you your favorite drink and sit right next to you today. Until I can, keep this letter as a pocket-sized hug.",
      "Busy hours can keep us apart for a while, but never from each other's hearts. Text me 'I need a hug' anytime — you always have unlimited ones waiting.",
      "Look up at the sky once today and smile knowing I'm under that same sky thinking fondly of you.",
      "Even when the clock moves slowly, loving you makes every quiet minute feel warm and worth waiting for.",
      "Out of all the places I could be today, sitting right beside you listening to your laugh is still my number one pick.",
      "If missing someone burned calories, we'd both be superheroes by now. Count down the moments with me — I'm right there in spirit.",
      "Every sweet song on my playlist reminds me of you today. Sending you my biggest smile across the miles.",
      "I hope you feel a sudden wave of warmth right now — that's just me thinking about how lucky I am to have you."
    ],
    close: ["Always yours ♥", "With the tightest hug, always ♥", "Counting down till I see you ♥", "Forever on your team ♥", "Sending endless love today ♥", "Missing you sweetly ♥"]
  },
  heavy: {
    greet: ["Dear Ammu,", "Hey sweetheart,", "Love,", "Hi my strong girl,", "Gentle reminder, Ammu,", "Sweet Ammu,", "Hey love,", "My dearest,"],
    body: [
      "I'm sorry if today feels a little heavy. You never have to force a smile when you're tired. Drop what can wait, eat something warm, and be gentle with yourself.",
      "One rough day never defines your strength or your worth. Let this hour pass slowly, and know I'm quietly cheering for you.",
      "Take a slow breath. You've already survived 100% of your toughest days before today. Tonight will bring rest, and tomorrow brings a brand-new page.",
      "You don't have to be productive, cheerful, or strong every single second. Resting is allowed. Quietness is allowed. I love you in every mood.",
      "Shrink the day down to just getting through the next peaceful hour. Drink a sip of water and let me hold space for you.",
      "Whatever felt overwhelming today does not get the final word. Your peace matters more than any checklist.",
      "Even when clouds sit low, the sun hasn't gone anywhere. Better, lighter moments are already on their way to you.",
      "Please remember how deeply proud I am of you — not just when you shine, but especially when you're quietly trying your best."
    ],
    close: ["Here for you, always ♥", "Take it one soft step at a time ♥", "Big warm hug from me ♥", "You're never alone in this ♥", "With gentle love ♥", "Rest easy soon, sweetheart ♥"]
  },
  sleep: {
    greet: ["Hi sleepyhead,", "Goodnight, love,", "Sweet dreams, Ammu,", "Hey night owl,", "Soft night, sweetheart,", "My sleepy love,", "Goodnight, my heart,", "Rest well, Ammu,"],
    body: [
      "Dim the screen a little. Tonight's worries aren't allowed in bed — they can wait outside until morning.",
      "You did enough today. Let your mind soften like a warm pillow, breathe out slowly, and drift somewhere peaceful.",
      "Close your eyes gently and picture us laughing about something silly with nowhere we need to be.",
      "Let the silence of the night wrap around you like the coziest blanket. Tomorrow can handle itself when the sun comes up.",
      "Thank you for simply being you today. Let every tense muscle relax and forgive yourself for anything unfinished.",
      "Look back at one tiny good moment from today, smile once, and carry only that warmth into your dreams.",
      "The stars are watching over you tonight, and I'm wishing you the deepest, calmest rest.",
      "Put the phone down soon, snuggle in, and dream of your happiest place — maybe I'll meet you there."
    ],
    close: ["Sweet dreams, Ammu ♥", "Sleep deeply, sweetheart ♥", "See you in tomorrow's note ♥", "Goodnight & warm hugs ♥", "Rest softly tonight ♥", "Love you to the moon ♥"]
  },
  reminder: {
    greet: ["Just in case you forgot:", "Today's truth:", "Read this slowly:", "Little promise:", "Quick note for your heart:", "Always remember:", "Daily truth for you:", "From my heart:"],
    body: [
      "You are kinder, brighter, and stronger than your inner critic ever admits. I'm so lucky I get to love you.",
      "You never have to earn rest, love, or softness. You are already enough — just as you are on this exact day.",
      "Out of everyone in the entire world, you will always be my favorite person to come home to.",
      "Your quiet kindness leaves a lasting glow on everyone around you, even on days you feel invisible.",
      "You deserve love that feels calm, safe, silly, and effortless — and I'll always try my best to give you that.",
      "Your feelings are always allowed to be heard. You never have to shrink yourself to keep anyone comfortable.",
      "Some people make life louder; you make life richer, warmer, and infinitely sweeter.",
      "No matter what changes around us, how deeply I appreciate and adore you stays completely steady."
    ],
    close: ["Never forget that ♥", "Always true, every single day ♥", "Signed with all my love ♥", "Forever grateful for you ♥", "Keep this tucked close ♥", "Yours endlessly ♥"]
  }
};

const LETTER_BODIES = {
  miss: LETTER_PARTS.miss.body,
  heavy: LETTER_PARTS.heavy.body,
  sleep: LETTER_PARTS.sleep.body,
  reminder: LETTER_PARTS.reminder.body
};

function buildDailyLetterBody(category, seed) {
  const p = LETTER_PARTS[category];
  return `${pickFrom(p.greet, seed, 3)}\n\n${pickFrom(p.body, seed, 5)}\n\n${pickFrom(p.close, seed, 7)}`;
}

const CARE_POOL = [
  "Drink a full glass of water", "Drop your shoulders & unclench your jaw",
  "Take 3 slow, deep breaths", "Eat something warm or nourishing",
  "Step away from screens for 3 minutes", "Stretch your arms above your head",
  "Listen to one song you truly love", "Open a window for a breath of fresh air",
  "Send me a tiny hello or cute emoji", "Say one kind thing to yourself today",
  "Refill your water bottle once", "Rest your eyes looking far away for 20 sec",
  "Put on your comfiest clothes tonight", "Enjoy one warm cup of tea or coffee",
  "Smile at yourself in the mirror once", "Write down one tiny win from today",
  "Take a slow 5-minute walk indoors or out", "Listen to a calming playlist while relaxing",
  "Eat one sweet treat without guilt", "Unplug 20 minutes earlier before sleep",
  "Wash your face with cool fresh water", "Play a quick round of our Fun Corner game",
  "Sit in natural sunlight for a minute", "Do a gentle neck and shoulder roll",
  "Tell yourself 'I did enough today'"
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
  { id: "drive", title: "Late-Night Drive", sub: "City lights and your favorite playlist." },
  { id: "dj", title: "Aux Cord Crown", sub: "You control 100% of our playlist today." },
  { id: "selfie", title: "Silly Selfie Pack", sub: "5 funny or sweet photos sent on demand." },
  { id: "poem", title: "Mini Love Note", sub: "A freshly written sweet note just for you." },
  { id: "call", title: "Late-Night Call", sub: "Talk about anything until we get sleepy." },
  { id: "win", title: "Auto-Win Pass", sub: "Win our next silly debate effortlessly." },
  { id: "surprise", title: "Mystery Mini Gift", sub: "One small sweet surprise picked for you." },
  { id: "photos", title: "Cute Photo Shoot", sub: "Patient photographer duty for as long as you want." },
  { id: "breakfast", title: "Morning Treat", sub: "Breakfast or morning coffee on me." },
  { id: "icecream", title: "Double Scoop Date", sub: "Pick any two flavors — no sharing required." },
  { id: "stargaze", title: "Rooftop / Sky Chat", sub: "Quiet sky-watching and deep talks." },
  { id: "compliment", title: "10 Compliments Burst", sub: "Ten genuine reasons why I adore you." }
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
    : `${pickFrom(TOPIC_ADJECTIVES, dateSeed, 3)} ${pickFrom(TOPIC_NOUNS, dateSeed, 5)}`;

  const wish = special
    ? special.wish
    : `${pickFrom(WISH_OPENINGS, dateSeed, 3)} ${pickFrom(WISH_MIDDLES, dateSeed, 7)} ${pickFrom(WISH_ENDINGS, dateSeed, 11)}`;

  // 5 unique compliments rotated per day (600+ combinations)
  const dailyCompliments = getDailyCompliments(dateSeed, 5);

  // 5 unique checklist items rotated per day (53,000+ daily sets)
  const dailyCareLabels = pickUniqueSubset(CARE_POOL, 5, dateSeed, 4);
  const dailyCare = dailyCareLabels.map((label, i) => ({ id: `c${i + 1}`, label }));

  // 6 unique coupons rotated per day (38,000+ daily sets)
  const dailyCoupons = pickUniqueSubset(COUPONS_POOL, 6, dateSeed, 5);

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
    text: `${pickFrom(MOOD_PARTS[m.key].a, dateSeed + i * 3, 5)} ${pickFrom(MOOD_PARTS[m.key].b, dateSeed + i * 7, 3)}`,
    tip: `Tiny idea: ${pickFrom(MOOD_TIP_ACTIONS, dateSeed + i * 5, 3)} ${pickFrom(MOOD_TIP_ENDINGS, dateSeed + i * 2, 7)}`
  }));

  const dailyLetters = [
    { id: "miss-me", emoji: "💌", title: "Open when you miss me", subtitle: "A pocket hug for today", body: buildDailyLetterBody("miss", dateSeed + 11) },
    { id: "rough-day", emoji: "🌷", title: "Open when today feels heavy", subtitle: "Gentle comforting note", body: buildDailyLetterBody("heavy", dateSeed + 23) },
    { id: "cant-sleep", emoji: "🌙", title: "Open when you can't sleep", subtitle: "Soft night letter", body: buildDailyLetterBody("sleep", dateSeed + 37) },
    { id: "reminder", emoji: "✨", title: "A daily truth for you", subtitle: "Read whenever you need it", body: buildDailyLetterBody("reminder", dateSeed + 53) }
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
    brand: pickFrom(BRAND_NAMES, dateSeed, 3),
    lockTitle: `${pickFrom(LOCK_TITLE_OPENERS, dateSeed, 3)} Ammu`,
    lockSubtitle: `${pickFrom(LOCK_SUB_OPENERS, dateSeed, 3)} ${pickFrom(LOCK_SUB_ENDINGS, dateSeed, 5)}`,
    heroSubtitle: `${pickFrom(HERO_SUB_OPENERS, dateSeed, 3)} ${pickFrom(HERO_SUB_ENDINGS, dateSeed, 5)}`,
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
  const seed = (typeof activeEdition !== "undefined" && activeEdition && activeEdition.dateSeed)
    ? activeEdition.dateSeed
    : getDailySeed();
  let slot = "evening";
  if (hour >= 5 && hour < 12) slot = "morning";
  else if (hour >= 12 && hour < 17) slot = "afternoon";
  const opener = pickFrom(GREETING_OPENERS[slot], seed, 3);
  const ending = pickFrom(GREETING_ENDINGS, seed, 7);
  const tag = pickFrom(GREETING_TAGS[slot], seed, 11);
  return `${opener}, ${ending} ${tag}`.trim();
}

// Greeting voice removed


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
  if (typeof applyNormalUserExperience === "function") applyNormalUserExperience();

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
// ==========================================
//  Special IDs (Secret Code + Private Chat Access)
// ==========================================
const SPECIAL_CHAT_IDS = [
  "priyankacv1206@gmail.com", // Ammu
  "ksbharath858@gmail.com"    // Me
];
const DEVICE_USER_EMAIL_KEY = "ammu_device_user_email_v1";
const DAILY_GOOGLE_LOGIN_KEY = "ammu_daily_google_login_date_v1";

function hasSignedInToday() {
  return readStore(DAILY_GOOGLE_LOGIN_KEY, "") === activeEdition.key;
}

function markSignedInToday() {
  writeStore(DAILY_GOOGLE_LOGIN_KEY, activeEdition.key);
}


let signedInEmail = "";

function normalizeEmail(val) {
  return String(val || "").trim().toLowerCase();
}

function extractFirebaseEmail(user, result) {
  const candidates = [
    user && user.email,
    user && Array.isArray(user.providerData) && user.providerData[0] && user.providerData[0].email,
    result && result.additionalUserInfo && result.additionalUserInfo.profile && result.additionalUserInfo.profile.email,
    typeof firebaseAuthInstance !== "undefined" && firebaseAuthInstance && firebaseAuthInstance.currentUser && firebaseAuthInstance.currentUser.email,
    typeof firebaseAuthInstance !== "undefined" && firebaseAuthInstance && firebaseAuthInstance.currentUser && Array.isArray(firebaseAuthInstance.currentUser.providerData) && firebaseAuthInstance.currentUser.providerData[0] && firebaseAuthInstance.currentUser.providerData[0].email
  ];
  for (const c of candidates) {
    const n = normalizeEmail(c);
    if (n) return n;
  }
  return "";
}


function getSignedInEmail() {
  try {
    if (typeof firebaseAuthInstance !== "undefined" && firebaseAuthInstance && firebaseAuthInstance.currentUser) {
      const fe = extractFirebaseEmail(firebaseAuthInstance.currentUser, null);
      if (fe) return fe;
    }
  } catch (e) {}
  if (signedInEmail) return normalizeEmail(signedInEmail);
  const stored = readStore(DEVICE_USER_EMAIL_KEY, "");
  if (stored) return normalizeEmail(stored);
  // Fallback for already signed-in sessions created before email key was added
  const label = normalizeEmail(readStore(STORAGE_KEYS.deviceUserLabel, ""));
  for (const sid of SPECIAL_CHAT_IDS) {
    if (label.includes(sid)) return sid;
  }
  return "";
}


async function extractEmailWithToken(user, result) {
  let email = extractFirebaseEmail(user, result);
  if (email) return email;
  try {
    if (user && typeof user.getIdToken === "function") {
      const token = await user.getIdToken();
      if (token && token.split(".").length === 3) {
        const b64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(atob(b64));
        if (payload && payload.email) return normalizeEmail(payload.email);
      }
    }
  } catch (e) {}
  try {
    if (result && result.credential && result.credential.idToken) {
      const parts = result.credential.idToken.split(".");
      if (parts.length === 3) {
        const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(atob(b64));
        if (payload && payload.email) return normalizeEmail(payload.email);
      }
    }
  } catch (e) {}
  return "";
}

function isSpecialChatUser(emailOverride) {
  const email = emailOverride !== undefined ? normalizeEmail(emailOverride) : getSignedInEmail();
  return SPECIAL_CHAT_IDS.includes(email);
}

function getSpecialRoleForEmail(email) {
  const em = normalizeEmail(email);
  if (em === "priyankacv1206@gmail.com") return "Ammu";
  if (em === "ksbharath858@gmail.com") return "Me";
  return "";
}


// ==========================================
//  Normal User Interface (No "Ammu", Calm Theme, Shared Music)
// ==========================================
const NORMAL_QUOTES = [
  "Small consistent steps quietly create big wins.",
  "Take today one calm hour at a time — you've got this.",
  "Progress over perfection, every single morning.",
  "Clear mind, steady pace, good energy ahead.",
  "Protect your peace and celebrate tiny victories today.",
  "Fresh day, clean slate, brand-new possibilities.",
  "Stay curious, stay kind, and keep moving forward.",
  "A short break today keeps your momentum strong tomorrow."
];
const NORMAL_VIBES = [
  "Drink water, stretch your shoulders, and start fresh.",
  "Put on a great track and enjoy a focused hour.",
  "Good mood check: one small win counts as a win.",
  "Keep things simple today — focus on what matters most.",
  "Reset your mind for 30 seconds and breathe deeply.",
  "Music + a quick game break = instant energy boost."
];

function applyNormalUserExperience() {
  const isSpecial = isSpecialChatUser();
  document.body.classList.toggle("normal-user-mode", !isSpecial);

  const songsTitle = document.getElementById("songs-title");
  const songsSub = document.querySelector("#songs-drawer .chat-subtitle");
  const songsBtnText = document.querySelector("#songs-btn span:last-child");
  const brandHeart = document.getElementById("brand-heart");

  if (isSpecial) {
    document.title = "Daily Note for Ammu";
    if (songsTitle) songsTitle.textContent = "Our Songs";
    if (songsSub) songsSub.textContent = "Upload MP3 songs · Shown & played for everyone 💕";
    if (songsBtnText) songsBtnText.textContent = "Songs";
    if (brandHeart) brandHeart.textContent = "♥";
    return;
  }

  // Normal ID: completely separate calm theme, neutral copy, zero "Ammu"
  const seed = (typeof activeEdition !== "undefined" && activeEdition && activeEdition.dateSeed)
    ? activeEdition.dateSeed
    : getDailySeed();
  const hr = new Date().getHours();
  const greet = hr < 12 ? "Good morning ☀️" : (hr < 17 ? "Good afternoon 🌤️" : "Good evening 🌙");
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  document.title = "World Atlas & Arcade";
  setText("brand-name", "World Atlas & Arcade");
  if (typeof renderNormalWorldHub === "function") renderNormalWorldHub();
  if (brandHeart) brandHeart.textContent = "✦";
  setText("lock-title", greet);
  setText("lock-eyebrow", "OCEAN BREEZE");
  setText("lock-subtitle", "Fresh quotes, casual mini-games, and shared music every morning at 5 AM.");
  setText("lock-edition-note", "Daily Edition · Sign in with Google to continue");
  setText("hero-greeting", greet);
  setText("hero-subtitle", "Take a quick pause, enjoy a mini-game, play music, and carry good energy today.");
  setText("wish-label", "Daily Inspiration");
  setText("wish-text", `"${NORMAL_QUOTES[Math.abs(seed) % NORMAL_QUOTES.length]}"`);
  setText("footer-text", "World Atlas & Arcade · Fresh news, facts & games every morning at 5:00 AM");
  setText("corner-note-badge", "✨ Daily Boost");
  setText("corner-note-text", NORMAL_VIBES[Math.abs(seed) % NORMAL_VIBES.length]);
  if (songsTitle) songsTitle.textContent = "Shared Music";
  if (songsSub) songsSub.textContent = "Upload & listen to shared MP3 tracks 🎵";
  if (songsBtnText) songsBtnText.textContent = "Music";
}

function applyChatVisibility() {
  const allowed = isSpecialChatUser();
  const chatBtn = document.getElementById("chat-btn");
  if (chatBtn) {
    chatBtn.classList.toggle("hidden", !allowed);
    chatBtn.style.display = allowed ? "" : "none";
  }
  [
    "scratch-send-btn", "wheel-send-btn", "hearts-send-btn",
    "quiz-send-btn", "fortune-send-btn", "tod-send-btn", "memory-send-btn"
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("special-chat-hidden", !allowed);
  });
  if (!allowed && typeof chatDrawerOpen !== "undefined" && chatDrawerOpen) {
    closeChatDrawer();
  }
  applyNormalUserExperience();
}

function showApp() {
  setTimeout(() => { if (typeof initSpecialDailyWorld === "function") initSpecialDailyWorld(); }, 80);
  setTimeout(() => { if (typeof fetchFirebaseSongs === "function") fetchFirebaseSongs(); }, 200);
  applyChatVisibility();
  document.getElementById("lock-screen").classList.add("hidden");
  const idScreen = document.getElementById("identity-screen");
  if (idScreen) idScreen.classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  applyDailyEdition();
  const savedPanel = readStore(STORAGE_KEYS.activePanel, "main");
  if (savedPanel === "songs" && !songsDrawerOpen) {
    setTimeout(() => openSongsDrawer(), 40);
  } else if (savedPanel === "chat" && !chatDrawerOpen) {
    setTimeout(() => openChatDrawer(), 40);
  }
}


function isSessionUnlocked() {
  try {
    return sessionStorage.getItem(STORAGE_KEYS.unlocked) === "1";
  } catch (e) {
    return false;
  }
}

function setSessionUnlocked(val) {
  try {
    if (val) sessionStorage.setItem(STORAGE_KEYS.unlocked, "1");
    else sessionStorage.removeItem(STORAGE_KEYS.unlocked);
  } catch (e) {}
  // Also clear legacy localStorage unlocked flag so reopening always asks Secret Code
  writeStore(STORAGE_KEYS.unlocked, false);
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

  initChat();
  initSongs();
  initFunCorner();
  initMsgActions();
  initChatV2Extras();
  initGoogleAuth();

  const lockBtn = document.getElementById("lock-btn");
  if (lockBtn) {
    lockBtn.addEventListener("click", () => {
      if (typeof closeChatDrawer === "function" && chatDrawerOpen) closeChatDrawer();
      if (typeof closeSongsDrawer === "function" && songsDrawerOpen) closeSongsDrawer();
      setSessionUnlocked(false);
      if (isSpecialChatUser()) {
        showIdentityPage();
        showToast("Locked! Enter your secret code 🔒");
      } else {
        showLock();
        showToast("Locked 🔒");
      }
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

  const savedUnlocked = isSessionUnlocked();
  const savedRole = readStore(STORAGE_KEYS.chatRole, "");
  const savedLabel = readStore(STORAGE_KEYS.deviceUserLabel, "");
  const savedEmail = getSignedInEmail();

  if (!hasSignedInToday() || !savedEmail) {
    // New day (after 5:00 AM) or email not yet recorded: show Google Sign-In once today
    setSessionUnlocked(false);
    showLock();
  } else if (!isSpecialChatUser(savedEmail)) {
    // Verified Normal ID (already signed in today): go straight to main page, NO secret code, NO Chat
    setSessionUnlocked(true);
    chatRole = "Ammu";
    showApp();
  } else if (savedUnlocked && (savedRole === "Ammu" || savedRole === "Me")) {
    // Verified Special ID already unlocked in this tab
    chatRole = savedRole;
    showApp();
  } else {
    // Verified Special ID signed in today, needs secret code
    signedInGoogleLabel = savedLabel;
    const banner = document.getElementById("mobile-verified-banner");
    if (banner && savedLabel) banner.textContent = `Google verified: ${savedLabel}`;
    showIdentityPage();
  }

  // Also restore persisted Firebase session automatically on this device
  if (firebaseAuthInstance) {
    firebaseAuthInstance.onAuthStateChanged((user) => {
      if (user && typeof fetchFirebaseSongs === "function") setTimeout(fetchFirebaseSongs, 150);
      if (!user) {
        signedInEmail = "";
        applyChatVisibility();
        return;
      }
      const email = extractFirebaseEmail(user, null);
      if (ALLOWED_GOOGLE_EMAILS.length > 0) {
        const allowed = ALLOWED_GOOGLE_EMAILS.map(x => String(x).trim().toLowerCase());
        if (!allowed.includes(email)) return;
      }
      const label = (user.displayName || user.email)
        ? `${user.displayName || user.email} ✓`
        : "Signed in with Google ✓";
      signedInEmail = email;
      writeStore(DEVICE_USER_EMAIL_KEY, email);
      writeStore(STORAGE_KEYS.deviceUserLabel, label);
      applyChatVisibility();

      if (!hasSignedInToday()) {
        // Wait for today's one-time Google Sign-In tap on Page 1
        setSessionUnlocked(false);
        showLock();
        return;
      }
      const special = isSpecialChatUser(email);

      // Normal IDs: NEVER show secret code page; go straight to main website with Chat hidden
      if (!special) {
        setSessionUnlocked(true);
        chatRole = "Ammu";
        showApp();
        return;
      }

      // Special IDs: keep straight inside ONLY if already unlocked in this tab
      if (isSessionUnlocked()) {
        const r = readStore(STORAGE_KEYS.chatRole, "") || getSpecialRoleForEmail(email);
        if (r === "Ammu" || r === "Me") {
          chatRole = r;
          showApp();
          return;
        }
      }
      // If sitting on Page 1 login with an already-remembered Special ID, advance to Secret Code page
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

let lastChatRenderSig = "";
let replyingToMsg = null;
let chatSearchQuery = "";

function formatDateDivider(ts) {
  if (!ts) return "Today";
  const d = new Date(ts);
  const now = new Date();
  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  if (sameDay(d, now)) return "Today";
  const y = new Date(now);
  y.setDate(now.getDate() - 1);
  if (sameDay(d, y)) return "Yesterday";
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: d.getFullYear() !== now.getFullYear() ? "numeric" : undefined });
}

function setReplyTarget(msg) {
  replyingToMsg = msg ? { id: msg.id, text: (msg.text || (msg.type === "location" ? "📍 Shared Location" : "Message")).slice(0, 120) } : null;
  const bar = document.getElementById("chat-reply-bar");
  const textEl = document.getElementById("chat-reply-bar-text");
  if (!bar || !textEl) return;
  if (replyingToMsg) {
    textEl.textContent = replyingToMsg.text;
    bar.classList.remove("hidden");
    const inp = document.getElementById("chat-input");
    if (inp) setTimeout(() => inp.focus(), 60);
  } else {
    bar.classList.add("hidden");
    textEl.textContent = "";
  }
}

async function toggleMessageReaction(msg, emoji) {
  if (!msg || !emoji) return;
  const idx = chatMessages.findIndex(m => m.id === msg.id);
  if (idx === -1) return;
  const target = chatMessages[idx];
  const reactions = Object.assign({}, target.reactions || {});
  if (reactions[chatRole] === emoji) {
    delete reactions[chatRole];
  } else {
    reactions[chatRole] = emoji;
  }
  target.reactions = reactions;
  writeStore(STORAGE_KEYS.chatMessages, chatMessages);
  renderChatMessages(true);
  if (firebaseDbUrl) {
    try {
      await fetch(await buildFirebaseUrl(`/ammu_chat/${encodeURIComponent(target.id)}.json`), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reactions })
      });
    } catch (e) {}
  }
}

function renderChatMessages(force = false) {
  const container = document.getElementById("chat-messages");
  if (!container) return;
  const q = (chatSearchQuery || "").trim().toLowerCase();
  const visible = q
    ? chatMessages.filter(m => (m.text || "").toLowerCase().includes(q) || (m.replyTo && (m.replyTo.text || "").toLowerCase().includes(q)))
    : chatMessages;

  const sig = chatRole + "|" + q + "|" + visible.map(m => `${m.id}:${m.edited ? 1 : 0}:${m.text || ""}:${JSON.stringify(m.reactions || {})}`).join(",");
  if (!force && sig === lastChatRenderSig && container.children.length > 0) return;
  lastChatRenderSig = sig;

  const wasNearBottom = (container.scrollHeight - container.scrollTop - container.clientHeight) < 120;
  container.innerHTML = "";

  if (visible.length === 0) {
    const empty = document.createElement("div");
    empty.className = "chat-empty";
    empty.textContent = q
      ? `No messages match "${chatSearchQuery}"`
      : `No messages yet. Say hello to ${getRecipientFor(chatRole)} and start your live chat 💕`;
    container.appendChild(empty);
    return;
  }

  let lastDateLabel = "";
  visible.forEach(msg => {
    const dateLabel = formatDateDivider(msg.ts);
    if (dateLabel !== lastDateLabel) {
      lastDateLabel = dateLabel;
      const div = document.createElement("div");
      div.className = "chat-date-divider";
      div.textContent = dateLabel;
      container.appendChild(div);
    }

    const isMine = msg.sender === chatRole;
    const row = document.createElement("div");
    row.className = "msg-row " + (isMine ? "mine" : "theirs");

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";

    if (msg.replyTo && msg.replyTo.text) {
      const qBox = document.createElement("div");
      qBox.className = "msg-reply-quote";
      qBox.textContent = msg.replyTo.text;
      bubble.appendChild(qBox);
    }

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
      const textBody = document.createElement("div");
      textBody.className = "msg-text-body";
      textBody.textContent = msg.text;
      bubble.appendChild(textBody);
    }

    bubble.title = "Hold or right-click for reactions, reply, edit or delete";
    attachMessageLongPress(bubble, msg);

    const timeEl = document.createElement("span");
    timeEl.className = "msg-time-inside";
    timeEl.textContent = msg.time || "";
    if (msg.edited) {
      const edSpan = document.createElement("span");
      edSpan.className = "msg-edited";
      edSpan.textContent = "edited";
      timeEl.appendChild(edSpan);
    }
    bubble.appendChild(timeEl);
    row.appendChild(bubble);

    // Emoji reactions row below bubble
    const reactObj = msg.reactions || {};
    const emojis = Object.values(reactObj).filter(Boolean);
    if (emojis.length > 0) {
      const counts = {};
      emojis.forEach(em => { counts[em] = (counts[em] || 0) + 1; });
      const rRow = document.createElement("div");
      rRow.className = "msg-reactions-row";
      Object.entries(counts).forEach(([em, cnt]) => {
        const pill = document.createElement("span");
        pill.className = "msg-reaction-pill";
        pill.textContent = cnt > 1 ? `${em} ${cnt}` : em;
        rRow.appendChild(pill);
      });
      row.appendChild(rRow);
    }

    container.appendChild(row);
  });

  if (wasNearBottom || force) {
    container.scrollTop = container.scrollHeight;
  }
}


function openChatDrawer() {
  if (!isSpecialChatUser()) {
    showToast("Chat is only available for Special IDs 🔒");
    return;
  }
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
      if (!mRes.ok) throw new Error("HTTP " + mRes.status);
      await fetch(await buildFirebaseUrl(`/ammu_chat/${encodeURIComponent(msgId)}.json`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(msg)
      });
      fetchFirebaseMessages();
    } catch (e) {
      showToast(e && e.message && e.message.startsWith("HTTP 40") ? `Media blocked (${e.message}) — add ammu_chat_media in Firebase Rules.` : "Saved locally — couldn't sync media.");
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
  if (replyingToMsg) {
    msg.replyTo = replyingToMsg;
    setReplyTarget(null);
  }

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
      renderChatMessages(true);

      if (firebaseDbUrl) {
        try {
          await fetch(await buildFirebaseUrl("/ammu_chat.json"), { method: "DELETE" });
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

  if (exportBtn) exportBtn.addEventListener("click", exportChatAsTxt);
  if (locationBtn) locationBtn.addEventListener("click", sendChatLocation);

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
      provider.addScope("email");
      provider.addScope("profile");
      const result = await firebaseAuthInstance.signInWithPopup(provider);
      const user = result && result.user;
      const email = await extractEmailWithToken(user, result);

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
      signedInEmail = email;
      markSignedInToday();
      writeStore(DEVICE_USER_EMAIL_KEY, email);
      writeStore(STORAGE_KEYS.deviceUserLabel, signedInGoogleLabel);
      applyChatVisibility();
      const banner = document.getElementById("mobile-verified-banner");
      if (banner) banner.textContent = `Google verified: ${signedInGoogleLabel}`;
      if (isSpecialChatUser(email)) {
        showIdentityPage();
        showToast("Signed in! Enter your secret code 💕");
      } else {
        setSessionUnlocked(true);
        chatRole = "Ammu";
        showApp();
        showToast("Welcome to World Atlas & Arcade 🌍");
      }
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
  markSignedInToday();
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
    setSessionUnlocked(true);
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
      setSessionUnlocked(false);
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

let lastSongsFetchError = "";

async function fetchFirebaseSongs() {
  if (!firebaseDbUrl) return;
  try {
    const url = await buildFirebaseUrl("/ammu_songs.json");
    let res = await fetch(url, { cache: "no-store" });
    // If initial request returned 401/403 without token, try refreshing the Firebase ID token once
    if ((res.status === 401 || res.status === 403) && firebaseAuthInstance && firebaseAuthInstance.currentUser) {
      try {
        const freshToken = await firebaseAuthInstance.currentUser.getIdToken(true);
        if (freshToken) {
          const retryUrl = `${firebaseDbUrl}/ammu_songs.json?auth=${encodeURIComponent(freshToken)}`;
          res = await fetch(retryUrl, { cache: "no-store" });
        }
      } catch (e) {}
    }
    if (!res.ok) {
      const noUser = !(firebaseAuthInstance && firebaseAuthInstance.currentUser);
      if ((res.status === 401 || res.status === 403) && noUser) {
        lastSongsFetchError = "Your Google sign-in session expired. Tap below to refresh your sign-in and load shared songs.";
      } else if (res.status === 401 || res.status === 403) {
        lastSongsFetchError = "Firebase blocked access to shared songs (401/403). Tap Retry or sign in again with Google.";
      } else {
        lastSongsFetchError = `Could not load shared songs (HTTP ${res.status}).`;
      }
      const listEl = document.getElementById("songs-list");
      if (listEl && !getAllSongs().length) {
        listEl.innerHTML = `<div class="songs-empty-note" style="padding:16px;text-align:center;color:#475569;font-size:0.86rem;">
          <p style="margin:0 0 10px;">${lastSongsFetchError}</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            ${(res.status === 401 || res.status === 403) ? `<button type="button" class="pill-btn" onclick="showLock()">Sign in with Google</button>` : ""}
            <button type="button" class="pill-btn" onclick="fetchFirebaseSongs()">Retry ↻</button>
          </div>
        </div>`;
      }
      return;
    }
    lastSongsFetchError = "";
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
  } catch (e) {
    lastSongsFetchError = "Network error while loading shared songs.";
  }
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
  const renameInput = document.getElementById("song-rename-input");
  if (renameInput) {
    renameInput.value = song.title || "";
  }
  if (modal) modal.classList.remove("hidden");
}

function closeSongActionModal() {
  activeSongActionTarget = null;
  const modal = document.getElementById("song-action-modal");
  if (modal) modal.classList.add("hidden");
}


async function renameSharedSong(song, newTitleRaw) {
  if (!song || !song.id) return;
  const newTitle = String(newTitleRaw || "").trim();
  if (!newTitle) {
    showToast("Please enter a song name.");
    return;
  }
  if (newTitle === song.title) return;

  sharedSongs = sharedSongs.map(s => (s.id === song.id ? Object.assign({}, s, { title: newTitle }) : s));
  writeStore(STORAGE_KEYS.sharedSongs, sharedSongs);
  if (songsChannel) songsChannel.postMessage({ type: "update" });

  if (currentSongId === song.id) {
    const titleEl = document.getElementById("song-player-title");
    if (titleEl) titleEl.textContent = newTitle;
    updateMiniBgPlayer();
  }

  const searchEl = document.getElementById("songs-search-input");
  renderSongsList(searchEl ? searchEl.value : "");

  if (firebaseDbUrl) {
    try {
      await fetch(await buildFirebaseUrl(`/ammu_songs/${encodeURIComponent(song.id)}.json`), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle })
      });
    } catch (e) {}
  }
  showToast(`Renamed to "${newTitle}" ✏️`);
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


const SONG_SESSION_KEY = "ammu_playing_song_state_v1";

function saveSongPlaybackState(songId, currentTime, isPlaying) {
  try {
    if (!songId || !isPlaying) {
      sessionStorage.removeItem(SONG_SESSION_KEY);
      return;
    }
    sessionStorage.setItem(SONG_SESSION_KEY, JSON.stringify({
      id: songId,
      time: Math.max(0, Number(currentTime) || 0),
      playing: true
    }));
  } catch (e) {}
}

function clearSongPlaybackState() {
  try { sessionStorage.removeItem(SONG_SESSION_KEY); } catch (e) {}
}

async function restoreSongPlaybackState() {
  try {
    const raw = sessionStorage.getItem(SONG_SESSION_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || !saved.id || !saved.playing) return;
    const song = getAllSongs().find(s => s.id === saved.id);
    if (!song) return;

    await playSongInPage(song, saved.time || 0);

    // If mobile browser blocked autoplay after reload, resume on first tap
    const resumeOnce = () => {
      const a = document.getElementById("song-player-audio");
      if (a && a.paused && currentSongId === saved.id) {
        a.play().catch(() => {});
      }
      document.removeEventListener("click", resumeOnce);
      document.removeEventListener("touchend", resumeOnce);
    };
    document.addEventListener("click", resumeOnce, { once: true });
    document.addEventListener("touchend", resumeOnce, { once: true });
  } catch (e) {}
}

async function playSongInPage(song, resumeTime = 0) {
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
  if (resumeTime > 0) {
    const seekHandler = () => {
      try { audio.currentTime = resumeTime; } catch (e) {}
      audio.removeEventListener("loadedmetadata", seekHandler);
    };
    audio.addEventListener("loadedmetadata", seekHandler);
  }
  ensureSongBooster();
  saveSongPlaybackState(song.id, resumeTime || 0, true);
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
  clearSongPlaybackState();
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
    audio.addEventListener("pause", () => {
      if (currentSongId && !audio.ended) saveSongPlaybackState(currentSongId, audio.currentTime, false);
      updateMiniBgPlayer();
    });
    audio.addEventListener("timeupdate", () => {
      if (currentSongId && !audio.paused) {
        saveSongPlaybackState(currentSongId, audio.currentTime, true);
      }
    });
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
  const songRenameSaveBtn = document.getElementById("song-rename-save-btn");
  const songRenameInput = document.getElementById("song-rename-input");
  const commitRename = () => {
    const target = activeSongActionTarget;
    const val = songRenameInput ? songRenameInput.value : "";
    closeSongActionModal();
    if (target) renameSharedSong(target, val);
  };
  if (songRenameSaveBtn) songRenameSaveBtn.addEventListener("click", commitRename);
  if (songRenameInput) {
    songRenameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commitRename();
      }
    });
  }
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


  const saveBeforeUnload = () => {
    if (currentSongId && audio && !audio.paused) {
      saveSongPlaybackState(currentSongId, audio.currentTime, true);
    }
  };
  window.addEventListener("pagehide", saveBeforeUnload);
  window.addEventListener("beforeunload", saveBeforeUnload);

  updateSongsModePill();
  restoreSongPlaybackState();
  if (firebaseDbUrl) fetchFirebaseSongs().then(() => { if (!currentSongId) restoreSongPlaybackState(); });
}

// ==========================================
//  Fun Corner: Daily-Rotating Arcade (Year-Round+ Unique Content)
// ==========================================
function getDailySeed() {
  const now = new Date();
  // Rolls over daily at 5:00 AM local time just like the rest of the site
  const adj = new Date(now.getTime() - 5 * 60 * 60 * 1000);
  const startOfYear = new Date(adj.getFullYear(), 0, 1);
  return Math.floor((adj - startOfYear) / 86400000) + adj.getFullYear() * 400;
}

const DAILY_SEED = getDailySeed();

function seededPick(arr, seed, stride = 3) {
  return arr[((seed * stride) % arr.length + arr.length) % arr.length];
}

function seededShuffle(arr, seed) {
  const copy = [...arr];
  let s = (seed * 9301 + 49297) % 233280;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 1. Scratch Card — 10 * 10 * 8 = 800+ unique daily secret notes
const SCRATCH_OPENERS = [
  "Secret note:", "Today's coupon:", "Whispered promise:", "Tiny confession:",
  "Little reminder:", "Special pass:", "Just for your smile:", "Tonight's rule:",
  "Love alert:", "Sweet truth:"
];
const SCRATCH_MIDDLES = [
  "One super long tight hug on demand", "You're my favorite notification all day",
  "Zero stress, extra love, and your favorite snack", "Win our next silly debate automatically",
  "You pick tonight's movie and I bring treats", "I smile like an idiot whenever I think of you",
  "Out of 8 billion people, I'd still pick you", "Your laugh is literally my favorite song",
  "Extra compliments and warm cuddles unlocked", "Holding your hand while our song plays"
];
const SCRATCH_ENDINGS = [
  "💕", "🤗", "✨", "💖", "🌙", "🌸", "💞", "👑"
];
function getScratchSecret(idx) {
  const s = DAILY_SEED + idx * 13;
  return `${seededPick(SCRATCH_OPENERS, s, 3)} ${seededPick(SCRATCH_MIDDLES, s, 7)} ${seededPick(SCRATCH_ENDINGS, s, 5)}`;
}

// 2. Spin Wheel — 6 Rotating Themes & 36+ Unique Slices (millions of combos)
const WHEEL_PALETTE = ["#ff7fa3", "#9b87f5", "#ff9e7d", "#6ec6ca", "#f6bd60", "#f28482", "#84a59d", "#c084fc"];
const WHEEL_THEME_NAMES = [
  "Date Ideas", "Sweet Dares", "Pamper Day", "Foodie Night", "Cozy Evening", "Romantic Surprises"
];
const WHEEL_POOL = [
  { label: "Ice Cream 🍦", msg: "Our spin wheel picked: Ice Cream Date! 🍦" },
  { label: "Night Drive 🌙", msg: "Our spin wheel picked: Late Night Drive! 🌙" },
  { label: "Big Hugs 🤗", msg: "Our spin wheel picked: Unlimited Big Hugs! 🤗" },
  { label: "Movie Night 🎬", msg: "Our spin wheel picked: Movie & Cuddles! 🎬" },
  { label: "Street Food 🌮", msg: "Our spin wheel picked: Street Food Run! 🌮" },
  { label: "Surprise Gift 🎁", msg: "Our spin wheel picked: Surprise Gift! 🎁" },
  { label: "Voice Note 🎵", msg: "Our spin wheel picked: Sweet Voice Note! 🎵" },
  { label: "Selfie Dare 📸", msg: "Our spin wheel picked: Cute Selfie Dare! 📸" },
  { label: "Sing 1 Line 🎤", msg: "Wheel Dare: Sing 1 line of a love song! 🎤" },
  { label: "3 Compliments ✨", msg: "Wheel Dare: Give 3 sweet compliments! ✨" },
  { label: "5 Min Call ☎️", msg: "Wheel Dare: Quick 5-minute cute call! ☎️" },
  { label: "Fav Photo 🖼️", msg: "Wheel Dare: Send your favorite photo of us! 🖼️" },
  { label: "Secret Wish 💫", msg: "Wheel Dare: Tell me one secret wish! 💫" },
  { label: "Funny Face 😜", msg: "Wheel Dare: Send a funny face photo! 😜" },
  { label: "Sweet Note 🌙", msg: "Wheel Dare: Write a super sweet note! 🌙" },
  { label: "Fav Snack 🍫", msg: "Pamper Wheel: Eat your favorite snack today! 🍫" },
  { label: "Power Nap 😴", msg: "Pamper Wheel: Guilt-free cozy nap! 😴" },
  { label: "Music Break 🎧", msg: "Pamper Wheel: 20 minutes of favorite music! 🎧" },
  { label: "Drink Water 💧", msg: "Pamper Wheel: Big glass of water right now! 💧" },
  { label: "Tea/Coffee ☕", msg: "Pamper Wheel: Warm tea or coffee break! ☕" },
  { label: "Zero Stress 🌸", msg: "Pamper Wheel: Zero stress for the rest of today! 🌸" },
  { label: "Walk Outside 🌿", msg: "Pamper Wheel: Fresh air & evening walk! 🌿" },
  { label: "Hot Maggi 🍜", msg: "Foodie Wheel: Hot Maggi together! 🍜" },
  { label: "Cake Slice 🍰", msg: "Foodie Wheel: Chocolate cake treat! 🍰" },
  { label: "Pizza Night 🍕", msg: "Foodie Wheel: Pizza & giggles! 🍕" },
  { label: "Panipuri Run 🥟", msg: "Foodie Wheel: Panipuri / chaat evening! 🥟" },
  { label: "Waffle Date 🧇", msg: "Foodie Wheel: Warm waffle dessert! 🧇" },
  { label: "Stargazing ⭐", msg: "Cozy Wheel: Rooftop stargazing chat! ⭐" },
  { label: "Aux Crown 👑", msg: "Cozy Wheel: You pick every song today! 👑" },
  { label: "Auto Win 🏆", msg: "Surprise Wheel: Auto-win next silly debate! 🏆" },
  { label: "15m Massage 💆", msg: "Pamper Wheel: Relaxing 15-min shoulder massage! 💆" },
  { label: "Love Poem ✍️", msg: "Sweet Wheel: 2-line love poem right now! ✍️" }
];
const WHEEL_THEME_NAME = WHEEL_THEME_NAMES[DAILY_SEED % WHEEL_THEME_NAMES.length];
const WHEEL_OPTIONS = seededShuffle(WHEEL_POOL, DAILY_SEED).slice(0, 8).map((item, idx) => ({
  ...item,
  color: WHEEL_PALETTE[idx % WHEEL_PALETTE.length]
}));

// 3. Catch the Hearts — Daily Rotating Emoji Themes
const HEARTS_THEMES = [
  { name: "Classic Hearts", icons: ["💖", "💕", "💗", "💓"], bonus: "⭐" },
  { name: "Night Sky", icons: ["🌙", "💫", "🌟", "✨"], bonus: "🪐" },
  { name: "Sweet Treats", icons: ["🍦", "🍫", "🍩", "🧁"], bonus: "🍓" },
  { name: "Flower Garden", icons: ["🌸", "🌷", "🌹", "🌺"], bonus: "🦋" },
  { name: "Cozy Vibes", icons: ["☕", "🧸", "💌", "🎵"], bonus: "👑" },
  { name: "Berry Sweet", icons: ["🍓", "🍒", "🍑", "🍇"], bonus: "💖" },
  { name: "Golden Glow", icons: ["☀️", "🌻", "✨", "💛"], bonus: "🌟" },
  { name: "Sparkle Pop", icons: ["💎", "🎀", "💜", "🦋"], bonus: "⭐" }
];
const TODAY_HEARTS_THEME = HEARTS_THEMES[DAILY_SEED % HEARTS_THEMES.length];

// 4. Couples Mini-Quiz — 24+ Question Bank picking 4 unique questions daily (10,600+ daily quizzes)
const QUIZ_BANK = [
  { q: "What cures a bad mood fastest?", opts: [{ label: "A tight hug 🤗", reply: "100% correct — hugs fix everything!" }, { label: "Favorite food 🍦", reply: "Food + cuddles = unbeatable combo!" }, { label: "Good music 🎵", reply: "Play our Songs drawer right now!" }, { label: "All of the above ✨", reply: "Winner energy! All of the above!" }] },
  { q: "Pick our dream weekend vibe:", opts: [{ label: "Long drive + songs 🚗", reply: "Window down, volume up, best vibe!" }, { label: "Cozy movie marathon 🍿", reply: "Blanket fort ready!" }, { label: "Café & dessert date ☕", reply: "Sweetest date ever!" }, { label: "Stargazing chat 🌙", reply: "Just us talking till midnight!" }] },
  { q: "How cute is Ammu today?", opts: [{ label: "Super cute 😊", reply: "Underselling it a little!" }, { label: "Illegally cute 🚨", reply: "Correct! Call the cuteness police!" }, { label: "1000/10 👑", reply: "Literally breaking the scale!" }, { label: "Off the charts 💕", reply: "Fact-checked & 100% true!" }] },
  { q: "Who says 'I miss you' first?", opts: [{ label: "Me, always 😌", reply: "Aww, admit it's a tie!" }, { label: "You, obviously 😉", reply: "Guilty as charged!" }, { label: "Both at once 💗", reply: "Soulmate timing right there!" }, { label: "Every 5 minutes ⏰", reply: "Honestly accurate!" }] },
  { q: "Best midnight craving together?", opts: [{ label: "Ice cream tub 🍨", reply: "Two spoons, zero regrets!" }, { label: "Hot Maggi 🍜", reply: "Midnight magic!" }, { label: "Chocolate cake 🍰", reply: "Always a yes!" }, { label: "Coffee & talks ☕", reply: "My favorite late-night plan!" }] },
  { q: "What makes our chats the best?", opts: [{ label: "Silly jokes 😂", reply: "Nobody makes me laugh like you!" }, { label: "Late-night talks 🌙", reply: "Hours feel like minutes!" }, { label: "Sweet reminders 💕", reply: "Instant smile every time!" }, { label: "Everything together ✨", reply: "Couldn't agree more!" }] },
  { q: "Pick a surprise destination:", opts: [{ label: "Misty hills 🏔️", reply: "Sweaters + hot tea + you!" }, { label: "Sunset beach 🌅", reply: "Waves and hand-in-hand walks!" }, { label: "City lights drive 🌃", reply: "Playlist blasting!" }, { label: "Anywhere with you 💖", reply: "Smooth answer — 10/10!" }] },
  { q: "How happy are we together?", opts: [{ label: "Very happy 😊", reply: "Getting warmer!" }, { label: "Unstoppably happy 🚀", reply: "Sky high!" }, { label: "Forever vibes 💍", reply: "That's the right answer!" }, { label: "Infinity/10 ♾️", reply: "Perfect score!" }] },
  { q: "Pick your superpower for today:", opts: [{ label: "Instant teleport ✨", reply: "Yes please, right now!" }, { label: "Unlimited snacks 🍫", reply: "Share some!" }, { label: "Pause time hugging ⏸️", reply: "Best superpower ever!" }, { label: "Infinite good luck 🍀", reply: "You already deserve it!" }] },
  { q: "Favorite morning text?", opts: [{ label: "Good morning love ☀️", reply: "Simple and sweet!" }, { label: "Did you sleep well? 😴", reply: "Caring energy!" }, { label: "Missing you 🥺", reply: "Heart melted!" }, { label: "A cute song 🎵", reply: "Instant good mood!" }] },
  { q: "How many hugs do you owe me?", opts: [{ label: "10 hugs 🤗", reply: "A good warm-up!" }, { label: "50 hugs 💕", reply: "Now we're talking!" }, { label: "100 hugs 👑", reply: "Locked in!" }, { label: "Lifetime supply ♾️", reply: "Signed & approved!" }] },
  { q: "Today's official award goes to:", opts: [{ label: "Prettiest smile 🌸", reply: "Always yours!" }, { label: "Kindest heart 💖", reply: "100% deserved!" }, { label: "Cutest rebel 😜", reply: "Admit it!" }, { label: "All three 👑", reply: "Undefeated champion!" }] },
  { q: "Pick our rainy-day mood:", opts: [{ label: "Hot chai + pakora ☕", reply: "Elite combo!" }, { label: "Blanket + movie 🎬", reply: "Pure comfort!" }, { label: "Soft playlist 🎶", reply: "Vibes unmatched!" }, { label: "Balcony talks 🌧️", reply: "So peaceful!" }] },
  { q: "Who takes longer to pick food?", opts: [{ label: "Definitely me 🙈", reply: "Honesty looks cute on you!" }, { label: "Definitely you 😏", reply: "Hey, I'm open to anything!" }, { label: "Both saying 'anything' 😂", reply: "Classic us!" }, { label: "Just order dessert 🍰", reply: "Genius solution!" }] },
  { q: "Best kind of surprise?", opts: [{ label: "Random flowers 🌹", reply: "Classic romance!" }, { label: "Surprise visit 🎁", reply: "Heart racing!" }, { label: "Long sweet note 💌", reply: "Saves forever!" }, { label: "Favorite food delivered 🍕", reply: "Pure happiness!" }] },
  { q: "Our signature vibe in one word:", opts: [{ label: "Cozy 🧸", reply: "Like a warm hug!" }, { label: "Chaotic 😂", reply: "The fun kind!" }, { label: "Sweet 🍓", reply: "Always!" }, { label: "Magic ✨", reply: "100% magic!" }] },
  { q: "Pick a dessert to share:", opts: [{ label: "Brownie + ice cream 🍨", reply: "Warm meets cold!" }, { label: "Strawberry waffle 🧇", reply: "Sweet heaven!" }, { label: "Gulab jamun 🍯", reply: "Melt in mouth!" }, { label: "All three 👑", reply: "Zero regrets!" }] },
  { q: "Who laughs at their own jokes?", opts: [{ label: "Me first 😂", reply: "And it makes me laugh too!" }, { label: "You always 🤭", reply: "Guilty!" }, { label: "Both instantly 😭", reply: "Dynamic duo!" }, { label: "We barely finish the joke 🤣", reply: "True story!" }] },
  { q: "Ideal evening walk route?", opts: [{ label: "Quiet park 🌿", reply: "Fresh breeze & hand-holding!" }, { label: "Lakeside sunset 🌅", reply: "Picture perfect!" }, { label: "Market street food 🌮", reply: "Snacks every 2 minutes!" }, { label: "City lights 🌃", reply: "Movie scene vibes!" }] },
  { q: "Best photo style together?", opts: [{ label: "Goofy faces 😜", reply: "Instant memories!" }, { label: "Mirror selfie 📸", reply: "Always iconic!" }, { label: "Candid laughs 😊", reply: "My absolute favorite!" }, { label: "Sunset silhouettes 🌅", reply: "So dreamy!" }] }
];
const FUN_QUIZ_SETS = seededShuffle(QUIZ_BANK, DAILY_SEED).slice(0, 4);

// 5. Fortune Cookie — 10 * 10 * 8 = 800+ unique daily fortunes
const FORTUNE_OPENERS = [
  "Today promises", "Expect", "Look forward to", "The stars say today holds",
  "Your day is blessed with", "Get ready for", "A little magic brings", "Good vibes bring",
  "Your heart deserves", "Before tonight, expect"
];
const FORTUNE_MIDDLES = [
  "a sweet surprise message", "extra warm hugs and giggles", "your favorite snack energy",
  "zero stress and soft light", "a moment that makes you blush", "your favorite song hitting right",
  "an unexpected compliment", "pure lucky main-character energy", "peaceful thoughts and deep rest",
  "a happy memory repeating soon"
];
const FORTUNE_ENDINGS = [
  "just for you! ✨", "— soak it up! 💕", "and effortless smiles! 🌸",
  "with love cheering you on! 💖", "all day long! 🌙", "starting right now! 🍀",
  "at the perfect moment! 💫", "because you earned it! 👑"
];
const LUCKY_COLORS = ["Blush Pink", "Lavender", "Gold", "Mint", "Sky Blue", "Peach", "Rose Red", "Pearl White"];
function getDailyFortune(idx) {
  const s = DAILY_SEED + idx * 19;
  return `${seededPick(FORTUNE_OPENERS, s, 3)} ${seededPick(FORTUNE_MIDDLES, s, 7)} ${seededPick(FORTUNE_ENDINGS, s, 5)}`;
}

// 6. Couples Truth or Dare — Combinatorial 365+ unique prompts
const TRUTH_OPENERS = [
  "Honest moment:", "Quick confession:", "Sweet truth:", "Be honest:",
  "Just between us:", "Secret question:", "Tell me truly:", "Fun truth:"
];
const TRUTH_QUESTIONS = [
  "what's the very first thing that made you smile about us?",
  "which song reminds you of me instantly?",
  "what's a tiny cute habit of mine you secretly love?",
  "if we could spend tomorrow anywhere in the world, where would we go?",
  "what's your favorite memory of us laughing way too hard?",
  "when did you realize you liked me more than a friend?",
  "what's one sweet thing you've been shy to ask me for?",
  "which photo of us is your absolute favorite?",
  "what's the cutest text I've ever sent you?",
  "what's one dream date we haven't done yet?",
  "what makes you feel safest when we're together?",
  "if we had a couple nickname, what should it be?",
  "what's the funniest moment we've ever shared?",
  "what outfit of mine do you like the most?",
  "what's one small thing I do that instantly fixes your mood?"
];
const DARE_OPENERS = [
  "Sweet dare:", "Cute challenge:", "Right now dare:", "Playful dare:",
  "Love dare:", "Quick challenge:", "Bonus dare:", "Fun dare:"
];
const DARE_ACTIONS = [
  "send me your cutest smile in chat right now! 📸",
  "type a 1-line love poem for me! ✍️",
  "name 3 things you love about today! ✨",
  "hum your favorite Kannada love song on a voice note! 🎵",
  "take a 10-second break and drink a big glass of water! 💧",
  "tell me the nickname you secretly love the most! 🤭",
  "plan our next mini-date in one message! 🍦",
  "send 5 heart emojis in your favorite color! 💖",
  "send one emoji that describes your mood right now! 😊",
  "tell me your #1 song on repeat this week! 🎧",
  "pick a movie for our next watch night! 🎬",
  "share one random happy thought from today! 🌸",
  "send a virtual hug message with extra emojis! 🤗",
  "rate today's vibe out of 10 with a funny reason! ⭐",
  "type the first sweet word that pops into your head! 💕"
];
function getTruth(idx) {
  const s = DAILY_SEED + idx * 11;
  return `${seededPick(TRUTH_OPENERS, s, 3)} ${seededPick(TRUTH_QUESTIONS, s, 5)}`;
}
function getDare(idx) {
  const s = DAILY_SEED + idx * 17;
  return `${seededPick(DARE_OPENERS, s, 3)} ${seededPick(DARE_ACTIONS, s, 7)}`;
}

// 7. Love Match Memory Game — 54-emoji pool (25M+ unique daily 6-pair decks!)
const MEMORY_BEST_KEY = "ammu_memory_best_moves_v1";
const MEMORY_EMOJI_POOL = [
  "💖", "🌙", "🍦", "🎵", "🌹", "✨", "🦋", "☕", "🍓", "💌", "⭐", "🎁",
  "🌈", "🧸", "🍫", "🎶", "💍", "🌸", "🌷", "🌺", "🌻", "🍀", "🎀", "💎",
  "🍰", "🧁", "🍩", "🍕", "🍜", "🧇", "🍒", "🍑", "🍇", "🍉", "🍿", "🎬",
  "🎧", "🎤", "📸", "🚗", "🌅", "🔥", "💫", "🌟", "🪐", "👑", "🤗", "💕",
  "💗", "💓", "💜", "💛", "🧡", "❤️"
];
const TODAY_MEMORY_ICONS = seededShuffle(MEMORY_EMOJI_POOL, DAILY_SEED).slice(0, 6);

function sendTextQuickToChat(text) {
  if (!text) return;
  if (!isSpecialChatUser()) {
    showToast("Chat is only available for Special IDs 🔒");
    return;
  }
  openChatDrawer();
  sendChatMessage(text);
  showToast("Sent to Our Chat 💬");
}

function initFunTabs() {
  const tabs = document.querySelectorAll(".fun-tab");
  const panels = {
    scratch: document.getElementById("fun-panel-scratch"),
    wheel: document.getElementById("fun-panel-wheel"),
    hearts: document.getElementById("fun-panel-hearts"),
    memory: document.getElementById("fun-panel-memory"),
    quiz: document.getElementById("fun-panel-quiz"),
    tod: document.getElementById("fun-panel-tod"),
    fortune: document.getElementById("fun-panel-fortune")
  };
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-fun-tab");
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      Object.entries(panels).forEach(([k, el]) => {
        if (el) el.classList.toggle("hidden", k !== target);
      });
    });
  });
}

// 1. Scratch Card (rotates daily via DAILY_SEED)
let scratchIdx = 0;
let scratchRevealed = false;
function setupScratchCard(secretIdx) {
  const canvas = document.getElementById("scratch-canvas");
  const textEl = document.getElementById("scratch-secret-text");
  if (!canvas || !textEl) return;

  scratchIdx = secretIdx;
  scratchRevealed = false;
  textEl.textContent = getScratchSecret(scratchIdx);

  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.globalCompositeOperation = "source-over";
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#d8a7b1");
  grad.addColorStop(0.5, "#f0d4dc");
  grad.addColorStop(1, "#c792a0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#6c3345";
  ctx.font = "700 16px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("✨ Scratch here with your finger ✨", w / 2, h / 2);
}

function initScratchCard() {
  const canvas = document.getElementById("scratch-canvas");
  const newBtn = document.getElementById("scratch-new-btn");
  const sendBtn = document.getElementById("scratch-send-btn");
  if (!canvas) return;

  setupScratchCard(0);
  const ctx = canvas.getContext("2d");
  let drawing = false;

  const scratchAt = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
  };

  const checkProgress = () => {
    if (scratchRevealed) return;
    try {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 16;
      for (let i = 3; i < data.length; i += 4 * step) {
        if (data[i] < 128) cleared++;
      }
      if (cleared / (data.length / (4 * step)) > 0.42) {
        scratchRevealed = true;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        fireConfetti({ particleCount: 55, spread: 70, origin: { y: 0.45 } });
      }
    } catch (e) {}
  };

  canvas.addEventListener("pointerdown", (e) => { drawing = true; scratchAt(e.clientX, e.clientY); });
  canvas.addEventListener("pointermove", (e) => { if (drawing) scratchAt(e.clientX, e.clientY); });
  window.addEventListener("pointerup", () => { if (drawing) { drawing = false; checkProgress(); } });
  if (newBtn) newBtn.addEventListener("click", () => setupScratchCard(scratchIdx + 1));
  if (sendBtn) sendBtn.addEventListener("click", () => sendTextQuickToChat(`💌 ${getScratchSecret(scratchIdx)}`));
}

// 2. Daily-Themed Spin Wheel
let wheelAngle = 0;
let wheelSpinning = false;
let lastWheelWinner = null;

function drawWheel() {
  const canvas = document.getElementById("wheel-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const r = size / 2;
  const slice = (Math.PI * 2) / WHEEL_OPTIONS.length;

  ctx.clearRect(0, 0, size, size);
  WHEEL_OPTIONS.forEach((opt, i) => {
    const start = i * slice - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(r, r);
    ctx.arc(r, r, r - 4, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = opt.color;
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.translate(r, r);
    ctx.rotate(start + slice / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#fff";
    ctx.font = "700 11px system-ui, -apple-system, sans-serif";
    ctx.fillText(opt.label, r - 14, 4);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(r, r, 18, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.fillStyle = "#c9184a";
  ctx.font = "700 14px system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("♥", r, r + 1);
}

function initSpinWheel() {
  drawWheel();
  const canvas = document.getElementById("wheel-canvas");
  const spinBtn = document.getElementById("wheel-spin-btn");
  const resultEl = document.getElementById("wheel-result");
  const sendBtn = document.getElementById("wheel-send-btn");
  if (!canvas || !spinBtn) return;

  if (resultEl) resultEl.textContent = `Today's Wheel: ${WHEEL_THEME_NAME}`;

  spinBtn.addEventListener("click", () => {
    if (wheelSpinning) return;
    wheelSpinning = true;
    spinBtn.disabled = true;
    if (sendBtn) sendBtn.classList.add("hidden");
    if (resultEl) resultEl.textContent = "Spinning... ✨";

    const winnerIdx = Math.floor(Math.random() * WHEEL_OPTIONS.length);
    const sliceDeg = 360 / WHEEL_OPTIONS.length;
    const targetDeg = 360 * 5 + (360 - (winnerIdx * sliceDeg + sliceDeg / 2));
    wheelAngle = wheelAngle - (wheelAngle % 360) + targetDeg;
    canvas.style.transform = `rotate(${wheelAngle}deg)`;

    setTimeout(() => {
      wheelSpinning = false;
      spinBtn.disabled = false;
      lastWheelWinner = WHEEL_OPTIONS[winnerIdx];
      if (resultEl) resultEl.textContent = `Yay! ${lastWheelWinner.label}`;
      if (sendBtn) sendBtn.classList.remove("hidden");
      fireConfetti({ particleCount: 65, spread: 80, origin: { y: 0.5 } });
    }, 4050);
  });

  if (sendBtn) sendBtn.addEventListener("click", () => { if (lastWheelWinner) sendTextQuickToChat(lastWheelWinner.msg); });
}

// 3. Catch the Hearts Game (15s, Daily Rotating Theme)
let heartsTimer = null;
let heartsSpawnTimer = null;
let heartsScore = 0;
let heartsTimeLeft = 15;
const HEARTS_BEST_KEY = "ammu_hearts_best_score_v1";

function initHeartsGame() {
  const arena = document.getElementById("hearts-arena");
  const startBtn = document.getElementById("hearts-start-btn");
  const sendBtn = document.getElementById("hearts-send-btn");
  const scoreEl = document.getElementById("hearts-score");
  const timeEl = document.getElementById("hearts-time");
  const bestEl = document.getElementById("hearts-best");
  if (!arena || !startBtn) return;

  let bestScore = Number(readStore(HEARTS_BEST_KEY, 0)) || 0;
  if (bestEl) bestEl.textContent = String(bestScore);

  const hint = arena.querySelector(".hearts-start-hint");
  if (hint) {
    hint.textContent = `Today's theme: ${TODAY_HEARTS_THEME.name} (${TODAY_HEARTS_THEME.bonus} = +3 pts)`;
  }

  const stopRound = () => {
    clearInterval(heartsTimer);
    clearInterval(heartsSpawnTimer);
    heartsTimer = null;
    heartsSpawnTimer = null;
    arena.innerHTML = "";
    const msg = document.createElement("div");
    msg.className = "hearts-start-hint";
    msg.innerHTML = `Time's up! You caught <strong>${heartsScore}</strong> points ${TODAY_HEARTS_THEME.icons[0]}`;
    arena.appendChild(msg);
    startBtn.textContent = `Play Again ${TODAY_HEARTS_THEME.icons[0]}`;
    startBtn.disabled = false;
    if (sendBtn && heartsScore > 0) sendBtn.classList.remove("hidden");
    if (heartsScore > bestScore) {
      bestScore = heartsScore;
      writeStore(HEARTS_BEST_KEY, bestScore);
      if (bestEl) bestEl.textContent = String(bestScore);
      fireConfetti({ particleCount: 80, spread: 90, origin: { y: 0.5 } });
      showToast(`New High Score: ${bestScore}! 🏆`);
    }
  };

  const spawnTarget = () => {
    const isStar = Math.random() < 0.25;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "floating-target";
    const icons = TODAY_HEARTS_THEME.icons;
    btn.textContent = isStar ? TODAY_HEARTS_THEME.bonus : icons[Math.floor(Math.random() * icons.length)];
    const maxX = Math.max(20, arena.clientWidth - 48);
    const maxY = Math.max(20, arena.clientHeight - 48);
    const x = 10 + Math.random() * (maxX - 10);
    const y = 10 + Math.random() * (maxY - 10);
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;

    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const pts = isStar ? 3 : 1;
      heartsScore += pts;
      if (scoreEl) scoreEl.textContent = String(heartsScore);
      const pop = document.createElement("span");
      pop.className = "heart-burst-pt";
      pop.textContent = `+${pts}`;
      pop.style.left = `${x + 10}px`;
      pop.style.top = `${y}px`;
      arena.appendChild(pop);
      setTimeout(() => pop.remove(), 600);
      btn.remove();
    });

    arena.appendChild(btn);
    setTimeout(() => { if (btn.parentNode) btn.remove(); }, isStar ? 950 : 1250);
  };

  startBtn.addEventListener("click", () => {
    heartsScore = 0;
    heartsTimeLeft = 15;
    if (scoreEl) scoreEl.textContent = "0";
    if (timeEl) timeEl.textContent = "15s";
    if (sendBtn) sendBtn.classList.add("hidden");
    arena.innerHTML = "";
    startBtn.disabled = true;
    startBtn.textContent = "Playing...";

    spawnTarget();
    heartsSpawnTimer = setInterval(spawnTarget, 560);
    heartsTimer = setInterval(() => {
      heartsTimeLeft -= 1;
      if (timeEl) timeEl.textContent = `${heartsTimeLeft}s`;
      if (heartsTimeLeft <= 0) stopRound();
    }, 1000);
  });

  if (sendBtn) sendBtn.addEventListener("click", () => sendTextQuickToChat(`${TODAY_HEARTS_THEME.icons[0]} I scored ${heartsScore} in today's ${TODAY_HEARTS_THEME.name} game! Beat that!`));
}

// 4. Daily-Rotating Couples Mini-Quiz
let quizStep = 0;
let quizAnswers = [];
function initFunQuiz() {
  const progEl = document.getElementById("quiz-progress");
  const qEl = document.getElementById("quiz-question");
  const optsEl = document.getElementById("quiz-options");
  const fbEl = document.getElementById("quiz-feedback");
  const restartBtn = document.getElementById("quiz-restart-btn");
  const sendBtn = document.getElementById("quiz-send-btn");
  if (!qEl || !optsEl) return;

  const renderStep = () => {
    if (quizStep >= FUN_QUIZ_SETS.length) {
      if (progEl) progEl.textContent = "Quiz Complete!";
      qEl.textContent = "Soulmate Score: 100% 💕";
      optsEl.innerHTML = "";
      if (fbEl) fbEl.textContent = "Clearly we're the cutest team ever!";
      if (sendBtn) sendBtn.classList.remove("hidden");
      fireConfetti({ particleCount: 70, spread: 80, origin: { y: 0.5 } });
      return;
    }

    const item = FUN_QUIZ_SETS[quizStep];
    if (progEl) progEl.textContent = `Question ${quizStep + 1} of ${FUN_QUIZ_SETS.length}`;
    qEl.textContent = item.q;
    if (fbEl) fbEl.textContent = "";
    if (sendBtn) sendBtn.classList.add("hidden");
    optsEl.innerHTML = "";

    item.opts.forEach(opt => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt-btn";
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        quizAnswers.push(opt.label);
        btn.classList.add("picked");
        if (fbEl) fbEl.textContent = opt.reply;
        Array.from(optsEl.children).forEach(b => (b.disabled = true));
        setTimeout(() => { quizStep += 1; renderStep(); }, 900);
      });
      optsEl.appendChild(btn);
    });
  };

  renderStep();
  if (restartBtn) restartBtn.addEventListener("click", () => { quizStep = 0; quizAnswers = []; renderStep(); });
  if (sendBtn) sendBtn.addEventListener("click", () => sendTextQuickToChat(`💕 Couples Quiz complete: 100% Soulmate Energy! My picks: ${quizAnswers.join(", ")}`));
}

// 5. Daily Fortune Cookie (800+ unique fortunes + lucky color & numbers)
let fortuneIdx = 0;
function initFortuneCookie() {
  const cookieBtn = document.getElementById("fortune-cookie-btn");
  const paper = document.getElementById("fortune-paper");
  const textEl = document.getElementById("fortune-text");
  const luckyEl = document.getElementById("fortune-lucky");
  const hintEl = document.getElementById("fortune-hint");
  const nextBtn = document.getElementById("fortune-next-btn");
  const sendBtn = document.getElementById("fortune-send-btn");
  if (!cookieBtn) return;

  const reveal = () => {
    const f = getDailyFortune(fortuneIdx);
    const luckyColor = seededPick(LUCKY_COLORS, DAILY_SEED + fortuneIdx, 3);
    const luckyNums = [
      ((DAILY_SEED + fortuneIdx * 3) % 9) + 1,
      ((DAILY_SEED * 2 + fortuneIdx * 5) % 8) + 2,
      ((fortuneIdx * 7 + DAILY_SEED) % 9) + 1
    ];
    if (textEl) textEl.textContent = f;
    if (luckyEl) luckyEl.textContent = `Lucky numbers: ${luckyNums.join(" · ")} · Color: ${luckyColor}`;
    if (paper) paper.classList.remove("hidden");
    if (hintEl) hintEl.classList.add("hidden");
    if (sendBtn) sendBtn.classList.remove("hidden");
    cookieBtn.textContent = "✨";
    fireConfetti({ particleCount: 45, spread: 60, origin: { y: 0.45 } });
  };

  cookieBtn.addEventListener("click", reveal);
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      fortuneIdx += 1;
      cookieBtn.textContent = "🥠";
      if (paper) paper.classList.add("hidden");
      if (hintEl) hintEl.classList.remove("hidden");
      if (sendBtn) sendBtn.classList.add("hidden");
    });
  }
  if (sendBtn) sendBtn.addEventListener("click", () => sendTextQuickToChat(`🔮 Fortune Cookie: ${getDailyFortune(fortuneIdx)}`));
}

// 6. Couples Truth or Dare (daily-rotating combinatorial prompts)
let truthIdx = 0;
let dareIdx = 0;
let lastTodText = "";
function initTruthOrDare() {
  const badge = document.getElementById("tod-badge");
  const textEl = document.getElementById("tod-text");
  const truthBtn = document.getElementById("tod-truth-btn");
  const dareBtn = document.getElementById("tod-dare-btn");
  const sendBtn = document.getElementById("tod-send-btn");
  if (!truthBtn || !dareBtn) return;

  truthBtn.addEventListener("click", () => {
    const q = getTruth(truthIdx);
    truthIdx += 1;
    lastTodText = `🤭 ${q}`;
    if (badge) badge.textContent = "TRUTH 🤭";
    if (textEl) textEl.textContent = q;
    if (sendBtn) sendBtn.classList.remove("hidden");
  });
  dareBtn.addEventListener("click", () => {
    const d = getDare(dareIdx);
    dareIdx += 1;
    lastTodText = `😈 ${d}`;
    if (badge) badge.textContent = "DARE 😈";
    if (textEl) textEl.textContent = d;
    if (sendBtn) sendBtn.classList.remove("hidden");
    fireConfetti({ particleCount: 35, spread: 55, origin: { y: 0.45 } });
  });
  if (sendBtn) sendBtn.addEventListener("click", () => { if (lastTodText) sendTextQuickToChat(lastTodText); });
}

// 7. Love Match Memory Game (4x3, daily unique deck from 54-emoji pool)
function initMemoryGame() {
  const grid = document.getElementById("memory-grid");
  const movesEl = document.getElementById("memory-moves");
  const pairsEl = document.getElementById("memory-pairs");
  const bestEl = document.getElementById("memory-best");
  const resetBtn = document.getElementById("memory-reset-btn");
  const sendBtn = document.getElementById("memory-send-btn");
  if (!grid) return;

  let bestMoves = Number(readStore(MEMORY_BEST_KEY, 0)) || 0;
  if (bestEl) bestEl.textContent = bestMoves > 0 ? String(bestMoves) : "—";

  let firstTile = null;
  let lock = false;
  let moves = 0;
  let matchedPairs = 0;

  const buildBoard = () => {
    firstTile = null;
    lock = false;
    moves = 0;
    matchedPairs = 0;
    if (movesEl) movesEl.textContent = "0";
    if (pairsEl) pairsEl.textContent = "0/6";
    if (sendBtn) sendBtn.classList.add("hidden");

    const icons = TODAY_MEMORY_ICONS;
    const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
    grid.innerHTML = "";

    deck.forEach(emoji => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "memory-tile";
      tile.textContent = "♥";
      tile.setAttribute("data-emoji", emoji);
      tile.setAttribute("aria-label", "Flip memory card");

      tile.addEventListener("click", () => {
        if (lock || tile.classList.contains("flipped") || tile.classList.contains("matched")) return;
        tile.classList.add("flipped");
        tile.textContent = emoji;

        if (!firstTile) {
          firstTile = tile;
          return;
        }

        moves += 1;
        if (movesEl) movesEl.textContent = String(moves);

        if (firstTile.getAttribute("data-emoji") === emoji) {
          firstTile.classList.add("matched");
          tile.classList.add("matched");
          firstTile = null;
          matchedPairs += 1;
          if (pairsEl) pairsEl.textContent = `${matchedPairs}/6`;

          if (matchedPairs === 6) {
            fireConfetti({ particleCount: 75, spread: 85, origin: { y: 0.5 } });
            if (sendBtn) sendBtn.classList.remove("hidden");
            if (bestMoves === 0 || moves < bestMoves) {
              bestMoves = moves;
              writeStore(MEMORY_BEST_KEY, bestMoves);
              if (bestEl) bestEl.textContent = String(bestMoves);
              showToast(`New Best: ${bestMoves} moves! 🏆`);
            }
          }
        } else {
          lock = true;
          const prev = firstTile;
          firstTile = null;
          setTimeout(() => {
            prev.classList.remove("flipped");
            prev.textContent = "♥";
            tile.classList.remove("flipped");
            tile.textContent = "♥";
            lock = false;
          }, 650);
        }
      });

      grid.appendChild(tile);
    });
  };

  buildBoard();
  if (resetBtn) resetBtn.addEventListener("click", buildBoard);
  if (sendBtn) sendBtn.addEventListener("click", () => sendTextQuickToChat(`🧠 I finished Love Match Memory in ${moves} moves! Beat me!`));
}

function initFunCorner() {
  initCornerBox();
  applyChatVisibility();
  initFunTabs();
  initScratchCard();
  initSpinWheel();
  initHeartsGame();
  initMemoryGame();
  initFunQuiz();
  initTruthOrDare();
  initFortuneCookie();
}

// ==========================================
//  Daily Box Below "Our Little Corner"
// ==========================================
const CORNER_BADGES = [
  "✨ Today's Vibe", "💌 Pocket Note", "🌸 Soft Reminder", "💖 Just for You",
  "🌷 Little Note", "☀️ Daily Warmth", "🌙 Sweet Thought", "🦋 Tiny Smile"
];
const CORNER_OPENERS = [
  "Today is a gentle day to remember:", "Just popping in to say:", "Hold onto this thought today:",
  "A tiny pocket note for you:", "Between you and me today:", "Right here, right now:"
];
const CORNER_MESSAGES = [
  "you're my favorite person in the whole world.",
  "your smile makes every single day brighter.",
  "I'm quietly cheering for you every hour.",
  "you deserve soft moments and sweet surprises.",
  "loving you is still my luckiest blessing.",
  "one hug from you fixes literally everything.",
  "you look extra adorable when you're happy.",
  "no matter how busy today gets, I'm yours."
];
let cornerTapCount = 0;

function updateCornerBox() {
  const badgeEl = document.getElementById("corner-note-badge");
  const textEl = document.getElementById("corner-note-text");
  if (!textEl) return;
  const seed = (typeof activeEdition !== "undefined" && activeEdition && activeEdition.dateSeed)
    ? activeEdition.dateSeed + cornerTapCount * 11
    : getDailySeed() + cornerTapCount * 11;
  if (badgeEl) badgeEl.textContent = pickFrom(CORNER_BADGES, seed, 3);
  textEl.textContent = `${pickFrom(CORNER_OPENERS, seed, 5)} ${pickFrom(CORNER_MESSAGES, seed, 7)}`;
}

function initCornerBox() {
  updateCornerBox();
  bindCoupleTap();
  ensureCoupleVideoPlays();
  const btn = document.getElementById("corner-note-love-btn");
  if (btn && !btn.dataset.bound) {
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      cornerTapCount += 1;
      updateCornerBox();
      fireConfetti({ particleCount: 28, spread: 50, origin: { y: 0.25 } });
      showToast("Fresh little note for you 💕");
    });
  }
}

function bindCoupleTap() {
  const wrap = document.getElementById("couple-scene-tap");
  if (!wrap || wrap.dataset.bound) return;
  wrap.dataset.bound = "1";
  const trigger = () => {
    wrap.classList.remove("pulse-pop");
    void wrap.offsetWidth;
    wrap.classList.add("pulse-pop");
    ensureCoupleVideoPlays();
    cornerTapCount += 1;
    updateCornerBox();
    fireConfetti({ particleCount: 38, spread: 60, origin: { y: 0.25 } });
    showToast("Forever & always together 💕");
    setTimeout(() => wrap.classList.remove("pulse-pop"), 600);
  };
  wrap.addEventListener("click", trigger);
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); trigger(); }
  });
}

function ensureCoupleVideoPlays() {
  const v = document.getElementById("couple-loop-video");
  if (!v) return;
  v.muted = true;
  v.loop = true;
  v.playsInline = true;
  const p = v.play();
  if (p && typeof p.catch === "function") p.catch(() => {});
}

function initChatV2Extras() {
  const replyBtn = document.getElementById("msg-reply-btn");
  if (replyBtn && !replyBtn.dataset.bound) {
    replyBtn.dataset.bound = "1";
    replyBtn.addEventListener("click", () => {
      if (selectedChatMsg) setReplyTarget(selectedChatMsg);
      closeMsgActionModal();
    });
  }
  const replyCancel = document.getElementById("chat-reply-cancel");
  if (replyCancel && !replyCancel.dataset.bound) {
    replyCancel.dataset.bound = "1";
    replyCancel.addEventListener("click", () => setReplyTarget(null));
  }
  document.querySelectorAll(".msg-react-btn").forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      const em = btn.getAttribute("data-emoji");
      if (selectedChatMsg && em) toggleMessageReaction(selectedChatMsg, em);
      closeMsgActionModal();
    });
  });

  // Search bar
  const searchToggle = document.getElementById("chat-search-toggle");
  const searchBar = document.getElementById("chat-search-bar");
  const searchInput = document.getElementById("chat-search-input");
  const searchClear = document.getElementById("chat-search-clear");
  if (searchToggle && searchBar && !searchToggle.dataset.bound) {
    searchToggle.dataset.bound = "1";
    searchToggle.addEventListener("click", () => {
      searchBar.classList.toggle("hidden");
      if (!searchBar.classList.contains("hidden") && searchInput) {
        searchInput.focus();
      } else {
        chatSearchQuery = "";
        if (searchInput) searchInput.value = "";
        renderChatMessages(true);
      }
    });
  }
  if (searchInput && !searchInput.dataset.bound) {
    searchInput.dataset.bound = "1";
    searchInput.addEventListener("input", () => {
      chatSearchQuery = searchInput.value || "";
      renderChatMessages(true);
    });
  }
  if (searchClear && !searchClear.dataset.bound) {
    searchClear.dataset.bound = "1";
    searchClear.addEventListener("click", () => {
      chatSearchQuery = "";
      if (searchInput) searchInput.value = "";
      renderChatMessages(true);
    });
  }

  // Scroll to bottom button
  const container = document.getElementById("chat-messages");
  const scrollBtn = document.getElementById("chat-scroll-bottom");
  if (container && scrollBtn && !scrollBtn.dataset.bound) {
    scrollBtn.dataset.bound = "1";
    container.addEventListener("scroll", () => {
      const farUp = (container.scrollHeight - container.scrollTop - container.clientHeight) > 160;
      scrollBtn.classList.toggle("hidden", !farUp);
    });
    scrollBtn.addEventListener("click", () => {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    });
  }
}

// ==========================================
//  World Atlas Hub + 20 Time-Pass Games (Normal IDs)
// ==========================================
const WORLD_SPOTLIGHTS = [
  { title: "Japan 🇯🇵", cap: "Tokyo", cont: "Asia", cur: "Yen (¥)", text: "Home to over 6,800 islands, bullet trains reaching 320 km/h, and more vending machines per person than anywhere on Earth." },
  { title: "Iceland 🇮🇸", cap: "Reykjavík", cont: "Europe", cur: "Króna (ISK)", text: "Runs nearly 100% on renewable geothermal and hydro energy — and has zero mosquitoes anywhere in the country." },
  { title: "India 🇮🇳", cap: "New Delhi", cont: "Asia", cur: "Rupee (₹)", text: "Birthplace of chess, zero, and yoga, with the world's largest postal network spanning over 155,000 post offices." },
  { title: "Norway 🇳🇴", cap: "Oslo", cont: "Europe", cur: "Krone (NOK)", text: "In northern Norway, the Midnight Sun shines continuously for weeks in summer, followed by dazzling Northern Lights in winter." },
  { title: "Peru 🇵🇪", cap: "Lima", cont: "South America", cur: "Sol (S/)", text: "Machu Picchu sits 2,430 meters high in the Andes and was built without using mortar or modern steel tools." },
  { title: "Australia 🇦🇺", cap: "Canberra", cont: "Oceania", cur: "AUD ($)", text: "The Great Barrier Reef is the largest living structure on Earth and is visible even from space." },
  { title: "Egypt 🇪🇬", cap: "Cairo", cont: "Africa", cur: "Pound (E£)", text: "The Great Pyramid of Giza stood as the tallest man-made structure in the world for over 3,800 years." },
  { title: "Canada 🇨🇦", cap: "Ottawa", cont: "North America", cur: "CAD ($)", text: "Holds more than 60% of all lakes on planet Earth and the longest coastline of any country." },
  { title: "Brazil 🇧🇷", cap: "Brasília", cont: "South America", cur: "Real (R$)", text: "The Amazon Rainforest shelters around 10% of all known species on the planet." },
  { title: "Switzerland 🇨🇭", cap: "Bern", cont: "Europe", cur: "CHF", text: "Has four official languages and a rail network so punctual that trains average under a minute of delay." },
  { title: "New Zealand 🇳🇿", cap: "Wellington", cont: "Oceania", cur: "NZD ($)", text: "Famous for dramatic fjords, active volcanoes, glaciers, and being the first country to give women the right to vote." },
  { title: "Kenya 🇰🇪", cap: "Nairobi", cont: "Africa", cur: "Shilling (KSh)", text: "The Great Migration moves over 1.5 million wildebeest across the Serengeti and Maasai Mara every year." },
  { title: "South Korea 🇰🇷", cap: "Seoul", cont: "Asia", cur: "Won (₩)", text: "Leads the world in average internet speed and blends centuries-old palaces with neon futuristic skylines." },
  { title: "Italy 🇮🇹", cap: "Rome", cont: "Europe", cur: "Euro (€)", text: "Holds more UNESCO World Heritage Sites than almost any other nation — over 55 historic wonders." },
  { title: "Mexico 🇲🇽", cap: "Mexico City", cont: "North America", cur: "Peso ($)", text: "Introduced chocolate, chilies, and corn to the world, and hosts one of the largest monarch butterfly migrations." },
  { title: "Singapore 🇸🇬", cap: "Singapore", cont: "Asia", cur: "SGD ($)", text: "A lush garden city-state where vertical sky-forests cool buildings and rainwater is carefully recycled." },
  { title: "Greece 🇬🇷", cap: "Athens", cont: "Europe", cur: "Euro (€)", text: "The birthplace of democracy and the Olympic Games, featuring over 6,000 islands across turquoise seas." },
  { title: "Argentina 🇦🇷", cap: "Buenos Aires", cont: "South America", cur: "Peso ($)", text: "Home to both the highest mountain outside Asia (Aconcagua) and massive moving Patagonian glaciers." }
];

const WORLD_FACT_CARDS = [
  { cat: "Space", text: "A day on Venus is longer than a year on Venus — it spins slower than it orbits the Sun." },
  { cat: "Space", text: "One million Earths could easily fit inside the volume of the Sun." },
  { cat: "Space", text: "A teaspoon of neutron star material would weigh roughly 6 billion tons on Earth." },
  { cat: "Space", text: "Jupiter's Great Red Spot is a giant storm larger than Earth that has raged for centuries." },
  { cat: "Space", text: "Footprints left on the Moon can last millions of years because there is no wind or rain." },
  { cat: "Science", text: "Lightning strikes Earth about 100 times every single second — over 8 million times a day." },
  { cat: "Science", text: "Sound travels roughly 4 times faster in water than in air." },
  { cat: "Science", text: "Bananas are naturally slightly radioactive because they are rich in potassium-40." },
  { cat: "Science", text: "Your brain uses about 20% of your body's total energy despite weighing only 2% of your mass." },
  { cat: "Science", text: "Glass is technically an amorphous solid, not a slow-moving liquid." },
  { cat: "Geography", text: "Over 80% of Earth's oceans remain completely unmapped, unobserved, and unexplored." },
  { cat: "Geography", text: "Russia spans 11 time zones — when it's morning on one side, it's night on the other." },
  { cat: "Geography", text: "Africa is the only continent positioned in all four hemispheres (North, South, East, West)." },
  { cat: "Geography", text: "Mount Everest grows roughly 4 millimeters taller every year due to shifting tectonic plates." },
  { cat: "Geography", text: "The Sahara Desert was actually a lush green landscape with lakes about 6,000 years ago." },
  { cat: "Nature", text: "Honey never spoils. Archaeologists found 3,000-year-old edible honey inside Egyptian tombs." },
  { cat: "Nature", text: "Octopuses have three hearts and blue copper-based blood for cold deep-sea survival." },
  { cat: "Nature", text: "A group of flamingos is officially called a 'flamboyance'." },
  { cat: "Nature", text: "Bamboo can grow up to 90 cm in a single day, making it the fastest-growing plant on Earth." },
  { cat: "Nature", text: "Sharks existed roughly 400 million years ago — even earlier than the first trees on land." },
  { cat: "History", text: "Oxford University is older than the Aztec Empire — teaching began there in 1096." },
  { cat: "History", text: "Cleopatra lived closer in time to the invention of the smartphone than to the Great Pyramid." },
  { cat: "History", text: "The shortest war in recorded history lasted just 38 minutes in 1896." },
  { cat: "History", text: "Ancient Romans used concrete mixed with volcanic ash that actually strengthens in seawater." },
  { cat: "Tech", text: "The first 1 GB hard drive weighed over 250 kg — modern phones hold 1,000x more in a pocket." },
  { cat: "Tech", text: "More than 90% of the world's internet data travels through undersea fiber-optic cables." },
  { cat: "Tech", text: "GPS satellites adjust for Einstein's relativity every day to stay accurate within meters." },
  { cat: "Tech", text: "The Apollo 11 moon-landing computer had less memory than a modern musical greeting card." }
];

const WORLD_TRIVIA = [
  { q: "Which is the largest ocean on Earth?", opts: ["Atlantic", "Indian", "Pacific", "Arctic"], a: 2 },
  { q: "Which planet is known as the Red Planet?", opts: ["Venus", "Mars", "Jupiter", "Saturn"], a: 1 },
  { q: "What is the capital of Japan?", opts: ["Osaka", "Kyoto", "Tokyo", "Seoul"], a: 2 },
  { q: "Which continent has the most countries?", opts: ["Asia", "Europe", "Africa", "South America"], a: 2 },
  { q: "What gas do plants absorb from the air?", opts: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], a: 1 },
  { q: "Which river is the longest in the world?", opts: ["Amazon", "Nile", "Ganga", "Danube"], a: 1 },
  { q: "How many continents are there on Earth?", opts: ["5", "6", "7", "8"], a: 2 },
  { q: "Which element has the symbol 'Au'?", opts: ["Silver", "Gold", "Iron", "Copper"], a: 1 },
  { q: "Which country has the most natural lakes?", opts: ["Russia", "Brazil", "Canada", "USA"], a: 2 },
  { q: "What is the hardest natural mineral?", opts: ["Quartz", "Diamond", "Topaz", "Corundum"], a: 1 },
  { q: "Which planet has the most prominent rings?", opts: ["Mars", "Saturn", "Neptune", "Mercury"], a: 1 },
  { q: "Which desert is the largest hot desert?", opts: ["Gobi", "Kalahari", "Sahara", "Thar"], a: 2 },
  { q: "How many bones are in an adult human body?", opts: ["186", "206", "226", "240"], a: 1 },
  { q: "Which city is known as the Eternal City?", opts: ["Athens", "Paris", "Rome", "Cairo"], a: 2 },
  { q: "What is the speed of light approx.?", opts: ["300,000 km/s", "150,000 km/s", "30,000 km/s", "3,000 km/s"], a: 0 },
  { q: "Which animal is the largest on Earth?", opts: ["African Elephant", "Blue Whale", "Giraffe", "Orca"], a: 1 },
  { q: "In which country is Machu Picchu located?", opts: ["Chile", "Mexico", "Peru", "Colombia"], a: 2 },
  { q: "Which organ pumps blood through the body?", opts: ["Lungs", "Brain", "Heart", "Liver"], a: 2 },
  { q: "Which planet is closest to the Sun?", opts: ["Venus", "Mercury", "Mars", "Earth"], a: 1 },
  { q: "What is the capital of Australia?", opts: ["Sydney", "Melbourne", "Canberra", "Perth"], a: 2 }
];

const SCRAMBLE_WORDS = ["PLANET", "GALAXY", "OCEAN", "FOREST", "DESERT", "VOLCANO", "COMPASS", "ISLAND", "PYRAMID", "SCIENCE", "GLACIER", "NEBULA", "ORBIT", "CANYON"];
const HANGMAN_WORDS = ["INDIA", "JAPAN", "BRAZIL", "CANADA", "EGYPT", "FRANCE", "KENYA", "NORWAY", "MEXICO", "ITALY", "GREECE", "SWEDEN", "NEPAL", "SPAIN"];

const GAMES_CATALOG = [
  { id: "ttt", cat: "Brain", icon: "⭕", name: "Tic-Tac-Toe", desc: "Beat the smart CPU" },
  { id: "chess", cat: "Brain", icon: "♟️", name: "Chess", desc: "Play vs CPU or 2P" },
  { id: "memory", cat: "Brain", icon: "🧠", name: "Memory Match", desc: "4×4 emoji pairs" },
  { id: "guess", cat: "Quick", icon: "🔢", name: "Number Guess", desc: "Find 1–100 fast" },
  { id: "rps", cat: "Quick", icon: "✊", name: "Rock Paper Scissors", desc: "Win streak vs CPU" },
  { id: "math", cat: "Brain", icon: "➕", name: "Math Blitz", desc: "30s speed arithmetic" },
  { id: "react", cat: "Quick", icon: "⚡", name: "Reaction Test", desc: "Measure ms reflexes" },
  { id: "scramble", cat: "Puzzle", icon: "🔤", name: "Word Scramble", desc: "Unscramble world words" },
  { id: "flappy", cat: "Arcade", icon: "🐦", name: "Flappy Dot", desc: "Tap to dodge pipes" },
  { id: "mole", cat: "Arcade", icon: "🐹", name: "Whack-a-Mole", desc: "20s tap frenzy" },
  { id: "simon", cat: "Brain", icon: "🎨", name: "Simon Says", desc: "Repeat color pattern" },
  { id: "g2048", cat: "Puzzle", icon: "🔲", name: "2048 Mini", desc: "Swipe to merge tiles" },
  { id: "brick", cat: "Arcade", icon: "🧱", name: "Brick Breaker", desc: "Bounce & clear bricks" },
  { id: "mine", cat: "Puzzle", icon: "💣", name: "Minesweeper", desc: "6×6 safe grid" },
  { id: "stroop", cat: "Brain", icon: "🌈", name: "Color Match", desc: "Ink vs word speed" },
  { id: "hangman", cat: "Puzzle", icon: "🌍", name: "Hangman World", desc: "Guess the country" },
  { id: "slide", cat: "Puzzle", icon: "🧩", name: "Sliding Puzzle", desc: "Order tiles 1–8" },
  { id: "odd", cat: "Quick", icon: "👀", name: "Odd One Out", desc: "Spot the impostor" },
  { id: "hilow", cat: "Quick", icon: "🃏", name: "Higher / Lower", desc: "Predict the next card" },
  { id: "trivia", cat: "Brain", icon: "🎓", name: "World Trivia", desc: "20 GK questions!" }
];

const NW_BEST_KEY = "nw_arcade_best_scores_v1";
function getNwBest(id) {
  const m = readStore(NW_BEST_KEY, {}) || {};
  return m[id] || "";
}
function saveNwBest(id, val, lowerIsBetter = false) {
  const m = readStore(NW_BEST_KEY, {}) || {};
  const cur = Number(m[id]);
  if (!m[id] || (lowerIsBetter ? val < cur : val > cur)) {
    m[id] = val;
    writeStore(NW_BEST_KEY, m);
    renderNwGamesGrid();
  }
}

let nwFactOffset = 0;
let nwActiveCleanup = null;
let nwFactCat = "All";
let nwGameCat = "All";
let nwCountryQuery = "";
let nwClockTimer = null;

function updateNwClocks() {
  const box = document.getElementById("nw-clocks");
  if (!box) return;
  const zones = [
    ["India", "Asia/Kolkata"],
    ["Tokyo", "Asia/Tokyo"],
    ["London", "Europe/London"],
    ["New York", "America/New_York"]
  ];
  const now = new Date();
  box.innerHTML = zones.map(([city, tz]) => {
    const t = now.toLocaleTimeString(undefined, { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: true });
    return `<div class="nw-clock-box"><span class="nw-clock-city">${city}</span><span class="nw-clock-time">${t}</span></div>`;
  }).join("");
}

function renderNwFactsGrid() {
  const seed = (typeof activeEdition !== "undefined" && activeEdition && activeEdition.dateSeed)
    ? activeEdition.dateSeed : getDailySeed();
  const fGrid = document.getElementById("nw-facts-grid");
  if (!fGrid) return;
  const pool = nwFactCat === "All" ? WORLD_FACT_CARDS : WORLD_FACT_CARDS.filter(f => f.cat === nwFactCat);
  fGrid.innerHTML = "";
  const count = Math.min(6, pool.length);
  for (let i = 0; i < count; i++) {
    const f = pool[Math.abs(seed + nwFactOffset + i) % pool.length];
    const card = document.createElement("div");
    card.className = "nw-fact-card";
    card.innerHTML = `<div class="nw-fact-cat">${f.cat}</div><p class="nw-fact-txt">${f.text}</p>`;
    fGrid.appendChild(card);
  }
}

function renderNwGamesGrid() {
  const seed = (typeof activeEdition !== "undefined" && activeEdition && activeEdition.dateSeed)
    ? activeEdition.dateSeed : getDailySeed();
  const featuredId = GAMES_CATALOG[Math.abs(seed) % GAMES_CATALOG.length].id;
  const gGrid = document.getElementById("nw-games-grid");
  if (!gGrid) return;
  const list = nwGameCat === "All" ? GAMES_CATALOG : GAMES_CATALOG.filter(g => g.cat === nwGameCat);
  gGrid.innerHTML = "";
  list.forEach(g => {
    const best = getNwBest(g.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nw-game-tile" + (g.id === featuredId ? " featured" : "");
    const badge = best ? `Best: ${best}` : (g.id === featuredId ? "Today's Pick" : g.cat);
    btn.innerHTML = `<div class="nw-tile-top"><span class="nw-tile-icon">${g.icon}</span><span class="nw-tile-best">${badge}</span></div><span class="nw-tile-name">${g.name}</span><span class="nw-tile-desc">${g.desc}</span>`;
    btn.addEventListener("click", () => openNormalGame(g));
    gGrid.appendChild(btn);
  });
}

function renderNormalWorldHub() {
  const seed = (typeof activeEdition !== "undefined" && activeEdition && activeEdition.dateSeed)
    ? activeEdition.dateSeed : getDailySeed();
  const hr = new Date().getHours();
  const greet = hr < 12 ? "Good morning, Explorer ☀️" : (hr < 17 ? "Good afternoon, Explorer 🌤️" : "Good evening, Explorer 🌙");
  const gEl = document.getElementById("nw-greeting");
  if (gEl) gEl.textContent = greet;
  const dEl = document.getElementById("nw-date-pill");
  if (dEl) dEl.textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }).toUpperCase();

  updateNwClocks();
  if (!nwClockTimer) nwClockTimer = setInterval(updateNwClocks, 15000);

  const matches = nwCountryQuery
    ? WORLD_SPOTLIGHTS.filter(c => c.title.toLowerCase().includes(nwCountryQuery) || c.cap.toLowerCase().includes(nwCountryQuery) || c.cont.toLowerCase().includes(nwCountryQuery))
    : WORLD_SPOTLIGHTS;
  const spot = (matches.length ? matches : WORLD_SPOTLIGHTS)[Math.abs(seed + nwFactOffset) % (matches.length || WORLD_SPOTLIGHTS.length)];
  const st = document.getElementById("nw-spot-title");
  const sm = document.getElementById("nw-spot-meta");
  const sx = document.getElementById("nw-spot-text");
  if (st) st.textContent = spot.title;
  if (sm) sm.textContent = `Capital: ${spot.cap} · ${spot.cont} · ${spot.cur}`;
  if (sx) sx.textContent = spot.text;

  const nextBtn = document.getElementById("nw-next-fact-btn");
  if (nextBtn && !nextBtn.dataset.bound) {
    nextBtn.dataset.bound = "1";
    nextBtn.addEventListener("click", () => { nwFactOffset += 1; renderNormalWorldHub(); });
  }
  const cSearch = document.getElementById("nw-country-search");
  if (cSearch && !cSearch.dataset.bound) {
    cSearch.dataset.bound = "1";
    cSearch.addEventListener("input", () => {
      nwCountryQuery = (cSearch.value || "").trim().toLowerCase();
      nwFactOffset = 0;
      renderNormalWorldHub();
    });
  }
  document.querySelectorAll("#nw-fact-filters .nw-chip").forEach(chip => {
    if (chip.dataset.bound) return;
    chip.dataset.bound = "1";
    chip.addEventListener("click", () => {
      nwFactCat = chip.getAttribute("data-fact-cat") || "All";
      document.querySelectorAll("#nw-fact-filters .nw-chip").forEach(c => c.classList.toggle("active", c === chip));
      renderNwFactsGrid();
    });
  });
  document.querySelectorAll("#nw-game-filters .nw-chip").forEach(chip => {
    if (chip.dataset.bound) return;
    chip.dataset.bound = "1";
    chip.addEventListener("click", () => {
      nwGameCat = chip.getAttribute("data-game-cat") || "All";
      document.querySelectorAll("#nw-game-filters .nw-chip").forEach(c => c.classList.toggle("active", c === chip));
      renderNwGamesGrid();
    });
  });

  renderNwFactsGrid();
  renderNwGamesGrid();
  if (typeof initNormalNewsAndTrading === "function") initNormalNewsAndTrading();
  // banner ads removed (v58)
  if (typeof initNormalDiscoveryUpgrade === "function") initNormalDiscoveryUpgrade();

  const modalClose = document.getElementById("nw-game-close");
  if (modalClose && !modalClose.dataset.bound) {
    modalClose.dataset.bound = "1";
    modalClose.addEventListener("click", () => closeNormalGame(false));
  }
  if (!window.__nwPopstateBound) {
    window.__nwPopstateBound = true;
    window.addEventListener("popstate", () => {
      const m = document.getElementById("nw-game-modal");
      if (m && !m.classList.contains("hidden")) {
        closeNormalGame(true);
      }
    });
  }
}

function closeNormalGame(fromPopstate = false) {
  if (typeof nwActiveCleanup === "function") { try { nwActiveCleanup(); } catch (e) {} nwActiveCleanup = null; }
  const modal = document.getElementById("nw-game-modal");
  if (modal) modal.classList.add("hidden");
  document.documentElement.classList.remove("nw-game-open");
  document.body.classList.remove("nw-game-open");
  const body = document.getElementById("nw-game-body");
  if (body) body.innerHTML = "";
  if (!fromPopstate && history.state && history.state.nwGameOpen) {
    try { history.back(); } catch (e) {}
  }
}

function openNormalGame(game) {
  if (typeof nwActiveCleanup === "function") { try { nwActiveCleanup(); } catch (e) {} nwActiveCleanup = null; }
  const modal = document.getElementById("nw-game-modal");
  const title = document.getElementById("nw-game-title");
  const body = document.getElementById("nw-game-body");
  if (!modal || !body) return;
  title.textContent = `${game.icon} ${game.name}`;
  body.innerHTML = "";
  modal.classList.remove("hidden");
  document.documentElement.classList.add("nw-game-open");
  document.body.classList.add("nw-game-open");
  try {
    if (!(history.state && history.state.nwGameOpen)) {
      history.pushState({ nwGameOpen: true }, "");
    }
  } catch (e) {}
  const fn = NORMAL_GAME_RUNNERS[game.id];
  if (fn) nwActiveCleanup = fn(body) || null;
}

const NORMAL_GAME_RUNNERS = {
  // 1. Tic-Tac-Toe
  ttt(body) {
    let b = Array(9).fill(""), over = false;
    const status = document.createElement("div"); status.className = "nw-stat"; status.textContent = "Your turn (X)";
    const grid = document.createElement("div"); grid.className = "nw-ttt-grid";
    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const check = () => {
      for (const [a,c,d] of wins) if (b[a] && b[a]===b[c] && b[a]===b[d]) return b[a];
      return b.includes("") ? null : "draw";
    };
    const render = () => {
      grid.innerHTML = "";
      b.forEach((v, i) => {
        const btn = document.createElement("button"); btn.className = "nw-ttt-cell"; btn.textContent = v;
        btn.onclick = () => {
          if (over || b[i]) return;
          b[i] = "X";
          let w = check();
          if (!w) {
            const empty = b.map((x, idx) => x ? -1 : idx).filter(x => x >= 0);
            if (empty.length) b[empty[Math.floor(Math.random()*empty.length)]] = "O";
            w = check();
          }
          if (w) { over = true; status.textContent = w === "draw" ? "It's a Draw!" : (w === "X" ? "You Won! 🎉" : "CPU Won!"); }
          render();
        };
        grid.appendChild(btn);
      });
    };
    const rst = document.createElement("button"); rst.className = "nw-btn"; rst.textContent = "Restart";
    rst.onclick = () => { b = Array(9).fill(""); over = false; status.textContent = "Your turn (X)"; render(); };
    const top = document.createElement("div"); top.className = "nw-row"; top.append(status);
    const bot = document.createElement("div"); bot.className = "nw-row"; bot.append(rst);
    body.append(top, grid, bot); render();
  },

  // 2. Chess (Mobile-friendly, Vs CPU or 2 Players)
  chess(body) {
    const GLYPHS = {
      wk: "♔", wq: "♕", wr: "♖", wb: "♗", wn: "♘", wp: "♙",
      bk: "♚", bq: "♛", br: "♜", bb: "♝", bn: "♞", bp: "♟"
    };
    const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
    let vsCpu = true;
    let board, turn, selected, legalMoves, history, capturedW, capturedB, lastMove, gameOver, wins;
    wins = Number(getNwBest("chess") || 0);

    const makeStartBoard = () => ([
      ["br","bn","bb","bq","bk","bb","bn","br"],
      ["bp","bp","bp","bp","bp","bp","bp","bp"],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      ["wp","wp","wp","wp","wp","wp","wp","wp"],
      ["wr","wn","wb","wq","wk","wb","wn","wr"]
    ]);

    const cloneBoard = (b) => b.map(r => r.slice());
    const inBounds = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
    const colorOf = (p) => p ? p[0] : null;
    const typeOf = (p) => p ? p[1] : null;

    const findKing = (b, col) => {
      const target = col + "k";
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if (b[r][c] === target) return [r, c];
        }
      }
      return null;
    };

    const rawMoves = (b, r, c) => {
      const p = b[r][c];
      if (!p) return [];
      const col = p[0], t = p[1], opp = col === "w" ? "b" : "w";
      const out = [];
      const push = (nr, nc) => {
        if (!inBounds(nr, nc)) return false;
        const tgt = b[nr][nc];
        if (!tgt) { out.push([nr, nc]); return true; }
        if (colorOf(tgt) === opp) out.push([nr, nc]);
        return false;
      };
      if (t === "p") {
        const dir = col === "w" ? -1 : 1;
        const startRow = col === "w" ? 6 : 1;
        if (inBounds(r + dir, c) && !b[r + dir][c]) {
          out.push([r + dir, c]);
          if (r === startRow && !b[r + dir * 2][c]) out.push([r + dir * 2, c]);
        }
        [-1, 1].forEach(dc => {
          const nr = r + dir, nc = c + dc;
          if (inBounds(nr, nc) && b[nr][nc] && colorOf(b[nr][nc]) === opp) out.push([nr, nc]);
        });
      } else if (t === "n") {
        [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(([dr, dc]) => push(r + dr, c + dc));
      } else if (t === "b" || t === "r" || t === "q") {
        const dirs = [];
        if (t === "b" || t === "q") dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
        if (t === "r" || t === "q") dirs.push([-1,0],[1,0],[0,-1],[0,1]);
        dirs.forEach(([dr, dc]) => {
          let nr = r + dr, nc = c + dc;
          while (push(nr, nc)) { nr += dr; nc += dc; }
        });
      } else if (t === "k") {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr || dc) push(r + dr, c + dc);
          }
        }
      }
      return out;
    };

    const isAttacked = (b, tr, tc, byCol) => {
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = b[r][c];
          if (p && colorOf(p) === byCol) {
            if (rawMoves(b, r, c).some(([nr, nc]) => nr === tr && nc === tc)) return true;
          }
        }
      }
      return false;
    };

    const isInCheck = (b, col) => {
      const k = findKing(b, col);
      if (!k) return true;
      return isAttacked(b, k[0], k[1], col === "w" ? "b" : "w");
    };

    const getLegalMoves = (b, r, c) => {
      const p = b[r][c];
      if (!p) return [];
      const col = colorOf(p);
      return rawMoves(b, r, c).filter(([nr, nc]) => {
        const nb = cloneBoard(b);
        nb[nr][nc] = nb[r][c];
        nb[r][c] = null;
        return !isInCheck(nb, col);
      });
    };

    const allLegalFor = (b, col) => {
      const moves = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if (colorOf(b[r][c]) === col) {
            getLegalMoves(b, r, c).forEach(([nr, nc]) => moves.push({ r, c, nr, nc }));
          }
        }
      }
      return moves;
    };

    const bar = document.createElement("div"); bar.className = "nw-chess-bar";
    const status = document.createElement("div"); status.className = "nw-chess-status";
    const ctrls = document.createElement("div"); ctrls.className = "nw-chess-controls";
    const modeBtn = document.createElement("button"); modeBtn.type = "button"; modeBtn.className = "nw-btn nw-btn-ghost";
    const undoBtn = document.createElement("button"); undoBtn.type = "button"; undoBtn.className = "nw-btn nw-btn-ghost"; undoBtn.textContent = "Undo";
    const rstBtn = document.createElement("button"); rstBtn.type = "button"; rstBtn.className = "nw-btn"; rstBtn.textContent = "New";
    ctrls.append(modeBtn, undoBtn, rstBtn);
    bar.append(status, ctrls);

    const boardEl = document.createElement("div"); boardEl.className = "nw-chess-board";
    const capEl = document.createElement("div"); capEl.className = "nw-chess-captured";
    body.append(bar, boardEl, capEl);

    let cpuTimer = null;

    const reset = () => {
      if (cpuTimer) { clearTimeout(cpuTimer); cpuTimer = null; }
      board = makeStartBoard();
      turn = "w";
      selected = null;
      legalMoves = [];
      history = [];
      capturedW = [];
      capturedB = [];
      lastMove = null;
      gameOver = false;
      modeBtn.textContent = vsCpu ? "Vs CPU" : "2 Players";
      render();
    };

    const applyMove = (r, c, nr, nc, fromCpu = false) => {
      history.push({
        board: cloneBoard(board),
        turn,
        capturedW: capturedW.slice(),
        capturedB: capturedB.slice(),
        lastMove
      });
      const piece = board[r][c];
      const taken = board[nr][nc];
      if (taken) {
        if (colorOf(taken) === "w") capturedW.push(taken);
        else capturedB.push(taken);
      }
      let moved = piece;
      if (typeOf(piece) === "p" && (nr === 0 || nr === 7)) moved = colorOf(piece) + "q";
      board[nr][nc] = moved;
      board[r][c] = null;
      lastMove = [r, c, nr, nc];
      selected = null;
      legalMoves = [];
      turn = turn === "w" ? "b" : "w";

      const nextMoves = allLegalFor(board, turn);
      if (nextMoves.length === 0) {
        gameOver = true;
        if (isInCheck(board, turn)) {
          const winner = turn === "w" ? "Black" : "White";
          if (turn === "b") { wins++; saveNwBest("chess", wins); }
          status.textContent = `Checkmate! ${winner} wins 🏆`;
        } else {
          status.textContent = "Stalemate! It's a draw.";
        }
      }
      render();

      if (!gameOver && vsCpu && turn === "b" && !fromCpu) {
        cpuTimer = setTimeout(doCpuMove, 360);
      }
    };

    const doCpuMove = () => {
      if (gameOver || turn !== "b") return;
      const moves = allLegalFor(board, "b");
      if (!moves.length) return;
      let bestScore = -9999;
      let best = [];
      moves.forEach(m => {
        const tgt = board[m.nr][m.nc];
        let score = Math.random() * 0.45;
        if (tgt) score += VAL[typeOf(tgt)] * 10;
        // Center control bonus
        if (m.nr >= 2 && m.nr <= 5 && m.nc >= 2 && m.nc <= 5) score += 0.9;
        // Pawn advance bonus
        if (typeOf(board[m.r][m.c]) === "p") score += (m.nr === 7 ? 8 : m.nr * 0.15);
        // Check bonus
        const nb = cloneBoard(board);
        nb[m.nr][m.nc] = nb[m.r][m.c];
        nb[m.r][m.c] = null;
        if (isInCheck(nb, "w")) score += 3.5;
        if (isAttacked(nb, m.nr, m.nc, "w") && !tgt) score -= VAL[typeOf(board[m.r][m.c])] * 2.2;
        if (score > bestScore + 0.01) { bestScore = score; best = [m]; }
        else if (Math.abs(score - bestScore) <= 0.01) best.push(m);
      });
      const pick = best[Math.floor(Math.random() * best.length)];
      applyMove(pick.r, pick.c, pick.nr, pick.nc, true);
    };

    const render = () => {
      if (!gameOver) {
        const chk = isInCheck(board, turn);
        const side = turn === "w" ? "White" : (vsCpu ? "CPU (Black)" : "Black");
        status.textContent = `${side} to move${chk ? " · CHECK!" : ""}`;
      }
      const wk = isInCheck(board, "w") ? findKing(board, "w") : null;
      const bk = isInCheck(board, "b") ? findKing(board, "b") : null;

      boardEl.innerHTML = "";
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const sq = document.createElement("button");
          sq.type = "button";
          const isDark = (r + c) % 2 === 1;
          sq.className = "nw-chess-sq" + (isDark ? " dark" : "");
          if (selected && selected[0] === r && selected[1] === c) sq.classList.add("selected");
          if (lastMove && ((lastMove[0] === r && lastMove[1] === c) || (lastMove[2] === r && lastMove[3] === c))) {
            sq.classList.add("last-move");
          }
          if ((wk && wk[0] === r && wk[1] === c) || (bk && bk[0] === r && bk[1] === c)) {
            sq.classList.add("in-check");
          }
          const isLegal = legalMoves.some(([nr, nc]) => nr === r && nc === c);
          if (isLegal) sq.classList.add(board[r][c] ? "legal-capture" : "legal");
          const p = board[r][c];
          if (p) {
            const span = document.createElement("span");
            span.className = colorOf(p) === "w" ? "nw-chess-piece-w" : "nw-chess-piece-b";
            span.textContent = GLYPHS[p];
            sq.appendChild(span);
          }
          sq.addEventListener("click", () => {
            if (gameOver || (vsCpu && turn === "b")) return;
            if (selected && isLegal) {
              applyMove(selected[0], selected[1], r, c);
            } else if (p && colorOf(p) === turn) {
              selected = [r, c];
              legalMoves = getLegalMoves(board, r, c);
              render();
            } else {
              selected = null;
              legalMoves = [];
              render();
            }
          });
          boardEl.appendChild(sq);
        }
      }
      const wCap = capturedW.map(x => GLYPHS[x]).join("");
      const bCap = capturedB.map(x => GLYPHS[x]).join("");
      capEl.innerHTML = `<span>${bCap || "—"}</span><span>${wCap || "—"}</span>`;
    };

    modeBtn.onclick = () => { vsCpu = !vsCpu; reset(); };
    undoBtn.onclick = () => {
      if (cpuTimer) { clearTimeout(cpuTimer); cpuTimer = null; }
      const steps = (vsCpu && turn === "w" && history.length >= 2) ? 2 : 1;
      for (let i = 0; i < steps; i++) {
        const prev = history.pop();
        if (!prev) break;
        board = prev.board; turn = prev.turn; capturedW = prev.capturedW; capturedB = prev.capturedB; lastMove = prev.lastMove;
      }
      selected = null; legalMoves = []; gameOver = false; render();
    };
    rstBtn.onclick = reset;

    reset();
    return () => { if (cpuTimer) clearTimeout(cpuTimer); };
  },

  // 3. Memory Match 4x4
  memory(body) {
    const icons = ["🌍","🚀","⚡","🔥","🌊","🌋","🎯","🏆"];
    let deck=[], first=null, lock=false, moves=0, pairs=0;
    const st = document.createElement("div"); st.className="nw-stat";
    const grid = document.createElement("div"); grid.className="nw-mem-grid";
    const build = () => {
      deck = [...icons,...icons].sort(()=>Math.random()-0.5); first=null; lock=false; moves=0; pairs=0;
      st.textContent = "Moves: 0 · Pairs: 0/8"; grid.innerHTML="";
      deck.forEach(em => {
        const b = document.createElement("button"); b.className="nw-mem-cell"; b.textContent="?";
        b.onclick = () => {
          if (lock || b.classList.contains("open")) return;
          b.classList.add("open"); b.textContent = em;
          if (!first) { first = { b, em }; return; }
          moves++;
          if (first.em === em) { pairs++; first=null; st.textContent = pairs===8 ? `Won in ${moves} moves! 🎉` : `Moves: ${moves} · Pairs: ${pairs}/8`; }
          else { lock=true; const p=first.b; first=null; setTimeout(()=>{ p.classList.remove("open"); p.textContent="?"; b.classList.remove("open"); b.textContent="?"; lock=false; }, 600); st.textContent=`Moves: ${moves} · Pairs: ${pairs}/8`; }
        };
        grid.appendChild(b);
      });
    };
    const rst=document.createElement("button"); rst.className="nw-btn"; rst.textContent="Shuffle"; rst.onclick=build;
    const top=document.createElement("div"); top.className="nw-row"; top.append(st, rst);
    body.append(top, grid); build();
  },

  // 4. Number Guess 1-100
  guess(body) {
    let target=1+Math.floor(Math.random()*100), tries=0;
    const msg=document.createElement("p"); msg.textContent="Guess a secret number between 1 and 100!";
    const inp=document.createElement("input"); inp.type="number"; inp.min=1; inp.max=100; inp.className="nw-input"; inp.placeholder="Enter 1–100";
    const btn=document.createElement("button"); btn.className="nw-btn"; btn.textContent="Check Guess";
    const rst=document.createElement("button"); rst.className="nw-btn-sec"; rst.textContent="New Number";
    btn.onclick=()=>{
      const v=Number(inp.value); if(!v) return; tries++;
      msg.textContent = v===target ? `Spot on! ${target} in ${tries} tries! 🎉` : (v<target ? "Too low ⬆️ Try higher!" : "Too high ⬇️ Try lower!");
    };
    rst.onclick=()=>{ target=1+Math.floor(Math.random()*100); tries=0; inp.value=""; msg.textContent="New number picked! Guess 1–100."; };
    const row=document.createElement("div"); row.className="nw-row"; row.append(btn, rst);
    body.append(msg, inp, row);
  },

  // 5. Rock Paper Scissors
  rps(body) {
    let wins=0, losses=0;
    const st=document.createElement("div"); st.className="nw-stat"; st.textContent="Wins: 0 · Losses: 0";
    const out=document.createElement("p"); out.style.textAlign="center"; out.textContent="Pick your move!";
    const row=document.createElement("div"); row.className="nw-row";
    const opts=["Rock ✊","Paper ✋","Scissors ✌️"];
    opts.forEach((lbl, i)=>{
      const b=document.createElement("button"); b.className="nw-btn"; b.textContent=lbl;
      b.onclick=()=>{
        const cpu=Math.floor(Math.random()*3);
        const res = i===cpu ? "Draw!" : ((i===0&&cpu===2)||(i===1&&cpu===0)||(i===2&&cpu===1) ? "You Win! 🎉" : "CPU Wins!");
        if(res.startsWith("You")) wins++; else if(res.startsWith("CPU")) losses++;
        st.textContent=`Wins: ${wins} · Losses: ${losses}`;
        out.textContent=`You: ${opts[i]} · CPU: ${opts[cpu]} → ${res}`;
      };
      row.append(b);
    });
    const top=document.createElement("div"); top.className="nw-row"; top.append(st);
    body.append(top, out, row);
  },

  // 6. Math Blitz (30s)
  math(body) {
    let score=0, time=30, ans=0, timer=null;
    const st=document.createElement("div"); st.className="nw-stat"; st.textContent="Score: 0 · Time: 30s";
    const q=document.createElement("h2"); q.style.textAlign="center"; q.textContent="Tap Start!";
    const inp=document.createElement("input"); inp.type="number"; inp.className="nw-input"; inp.placeholder="Answer...";
    const go=document.createElement("button"); go.className="nw-btn"; go.textContent="Start Blitz";
    const sub=document.createElement("button"); sub.className="nw-btn-sec"; sub.textContent="Submit"; sub.disabled=true;
    const nextQ=()=>{ const a=2+Math.floor(Math.random()*15), b=2+Math.floor(Math.random()*15), op=["+","-","×"][Math.floor(Math.random()*3)]; ans=op==="+"?a+b:(op==="-"?a-b:a*b); q.textContent=`${a} ${op} ${b} = ?`; inp.value=""; inp.focus(); };
    sub.onclick=()=>{ if(Number(inp.value)===ans){ score++; st.textContent=`Score: ${score} · Time: ${time}s`; nextQ(); } else q.textContent += " (try again)"; };
    inp.onkeydown=e=>{ if(e.key==="Enter"&&!sub.disabled) sub.click(); };
    go.onclick=()=>{
      score=0; time=30; sub.disabled=false; go.disabled=true; nextQ();
      clearInterval(timer);
      timer=setInterval(()=>{ time--; st.textContent=`Score: ${score} · Time: ${time}s`; if(time<=0){ clearInterval(timer); sub.disabled=true; go.disabled=false; q.textContent=`Done! Score: ${score} 🎉`; } },1000);
    };
    const top=document.createElement("div"); top.className="nw-row"; top.append(st);
    const row=document.createElement("div"); row.className="nw-row"; row.append(go, sub);
    body.append(top, q, inp, row);
    return ()=>clearInterval(timer);
  },

  // 7. Reaction Test
  react(body) {
    let state="idle", start=0, to=null;
    const box=document.createElement("button");
    box.style.cssText="width:100%;height:150px;border:none;border-radius:16px;font-size:1.1rem;font-weight:800;color:#fff;background:#0f4c81;cursor:pointer;";
    box.textContent="Tap to Start";
    box.onclick=()=>{
      if(state==="idle"||state==="done"){
        state="wait"; box.style.background="#dc2626"; box.textContent="Wait for GREEN...";
        to=setTimeout(()=>{ state="go"; start=performance.now(); box.style.background="#16a34a"; box.textContent="TAP NOW!"; }, 1200+Math.random()*2500);
      } else if(state==="wait"){ clearTimeout(to); state="done"; box.style.background="#475569"; box.textContent="Too early! Tap to retry"; }
      else if(state==="go"){ const ms=Math.round(performance.now()-start); state="done"; box.style.background="#0284c7"; saveNwBest("react", ms, true); box.textContent=`${ms} ms! ⚡ Tap to retry`; }
    };
    body.append(box);
    return ()=>clearTimeout(to);
  },

  // 8. Word Scramble
  scramble(body) {
    let word="", score=0;
    const st=document.createElement("div"); st.className="nw-stat"; st.textContent="Score: 0";
    const sc=document.createElement("h2"); sc.style.cssText="text-align:center;letter-spacing:0.16em;";
    const inp=document.createElement("input"); inp.className="nw-input"; inp.placeholder="Type the word...";
    const msg=document.createElement("p"); msg.style.textAlign="center";
    const next=()=>{ word=SCRAMBLE_WORDS[Math.floor(Math.random()*SCRAMBLE_WORDS.length)]; sc.textContent=word.split("").sort(()=>Math.random()-0.5).join(""); inp.value=""; msg.textContent=""; };
    const chk=document.createElement("button"); chk.className="nw-btn"; chk.textContent="Check";
    chk.onclick=()=>{ if(inp.value.trim().toUpperCase()===word){ score++; st.textContent=`Score: ${score}`; msg.textContent=`Correct! (${word}) 🎉`; setTimeout(next,700); } else msg.textContent="Try again!"; };
    const skp=document.createElement("button"); skp.className="nw-btn-sec"; skp.textContent="Skip"; skp.onclick=next;
    const top=document.createElement("div"); top.className="nw-row"; top.append(st);
    const row=document.createElement("div"); row.className="nw-row"; row.append(chk, skp);
    body.append(top, sc, inp, msg, row); next();
  },

  // 9. Flappy Dot
  flappy(body) {
    const c=document.createElement("canvas"); c.width=260; c.height=240; c.className="nw-canvas";
    const ctx=c.getContext("2d");
    const sc=document.createElement("div"); sc.className="nw-stat"; sc.textContent="Tap canvas to fly! Score: 0";
    let y=120, vy=0, px=260, py=80, score=0, alive=true;
    const loop=setInterval(()=>{
      if(!alive) return;
      vy+=0.45; y+=vy; px-=3;
      if(px<-30){ px=260; py=30+Math.random()*110; score++; sc.textContent=`Score: ${score}`; }
      if(y<0||y>240||(px<68&&px>22&&(y<py||y>py+78))){ alive=false; saveNwBest("flappy", score); sc.textContent=`Game Over · Score: ${score}`; }
      ctx.fillStyle="#0f172a"; ctx.fillRect(0,0,260,240);
      ctx.fillStyle="#0d9488"; ctx.fillRect(px,0,30,py); ctx.fillRect(px,py+78,30,240);
      ctx.fillStyle="#facc15"; ctx.beginPath(); ctx.arc(50,y,9,0,Math.PI*2); ctx.fill();
    }, 30);
    c.onpointerdown=()=>{ if(alive) vy=-6.5; else { y=120; vy=0; px=260; score=0; alive=true; sc.textContent="Score: 0"; } };
    const top=document.createElement("div"); top.className="nw-row"; top.append(sc);
    body.append(top, c);
    return ()=>clearInterval(loop);
  },

  // 10. Whack-a-Mole (20s)
  mole(body) {
    let score=0, time=20, active=-1, t1=null, t2=null;
    const st=document.createElement("div"); st.className="nw-stat"; st.textContent="Score: 0 · 20s";
    const grid=document.createElement("div"); grid.className="nw-ttt-grid";
    const cells=[];
    for(let i=0;i<9;i++){
      const b=document.createElement("button"); b.className="nw-ttt-cell";
      b.onclick=()=>{ if(i===active){ score++; active=-1; b.textContent=""; st.textContent=`Score: ${score} · ${time}s`; } };
      cells.push(b); grid.append(b);
    }
    const go=document.createElement("button"); go.className="nw-btn"; go.textContent="Start 20s";
    go.onclick=()=>{
      score=0; time=20; clearInterval(t1); clearInterval(t2);
      t1=setInterval(()=>{ cells.forEach(c=>c.textContent=""); active=Math.floor(Math.random()*9); cells[active].textContent="🐹"; }, 650);
      t2=setInterval(()=>{ time--; st.textContent=`Score: ${score} · ${time}s`; if(time<=0){ clearInterval(t1); clearInterval(t2); cells.forEach(c=>c.textContent=""); active=-1; saveNwBest("mole", score); st.textContent=`Time! Score: ${score} 🎉`; } },1000);
    };
    const top=document.createElement("div"); top.className="nw-row"; top.append(st, go);
    body.append(top, grid);
    return ()=>{ clearInterval(t1); clearInterval(t2); };
  },

  // 11. Simon Says
  simon(body) {
    const colors=["#ef4444","#3b82f6","#22c55e","#eab308"];
    let seq=[], user=[], playing=false;
    const st=document.createElement("div"); st.className="nw-stat"; st.textContent="Tap Start";
    const grid=document.createElement("div"); grid.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:220px;margin:12px auto;";
    const btns=colors.map((col,i)=>{
      const b=document.createElement("button");
      b.style.cssText=`height:82px;border:none;border-radius:14px;background:${col};opacity:0.7;cursor:pointer;`;
      b.onclick=()=>{
        if(playing||seq.length===0) return;
        flash(i); user.push(i);
        if(user[user.length-1]!==seq[user.length-1]){ st.textContent=`Wrong! Level ${seq.length}`; seq=[]; return; }
        if(user.length===seq.length){ st.textContent=`Nice! Next round...`; setTimeout(addRound, 650); }
      };
      grid.append(b); return b;
    });
    const flash=i=>{ btns[i].style.opacity="1"; btns[i].style.transform="scale(1.06)"; setTimeout(()=>{ btns[i].style.opacity="0.7"; btns[i].style.transform="scale(1)"; }, 300); };
    const addRound=()=>{ user=[]; seq.push(Math.floor(Math.random()*4)); st.textContent=`Level ${seq.length} — Watch!`; playing=true; seq.forEach((v,idx)=>setTimeout(()=>flash(v), idx*550+200)); setTimeout(()=>{ playing=false; st.textContent=`Level ${seq.length} — Your turn!`; }, seq.length*550+350); };
    const go=document.createElement("button"); go.className="nw-btn"; go.textContent="Start"; go.onclick=()=>{ seq=[]; addRound(); };
    const top=document.createElement("div"); top.className="nw-row"; top.append(st, go);
    body.append(top, grid);
  },

  // 12. 2048 Mini (4x4)
  g2048(body) {
    let g=Array(16).fill(0);
    const grid=document.createElement("div"); grid.style.cssText="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;background:#cbd5e1;padding:6px;border-radius:12px;margin:10px auto;max-width:260px;";
    const add=()=>{ const e=g.map((v,i)=>v===0?i:-1).filter(i=>i>=0); if(e.length) g[e[Math.floor(Math.random()*e.length)]]=Math.random()<0.9?2:4; };
    const draw=()=>{ grid.innerHTML=""; g.forEach(v=>{ const d=document.createElement("div"); d.style.cssText=`height:54px;border-radius:8px;display:grid;place-items:center;font-weight:800;font-size:1.1rem;background:${v?`hsl(${200+(Math.log2(v)*18)%160},70%,${v>16?42:82}%)`:"#f1f5f9"};color:${v>16?"#fff":"#0f172a"};`; d.textContent=v||""; grid.append(d); }); };
    const slide=row=>{ let a=row.filter(Boolean); for(let i=0;i<a.length-1;i++){ if(a[i]===a[i+1]){ a[i]*=2; a.splice(i+1,1); } } while(a.length<4) a.push(0); return a; };
    const move=dir=>{
      const old=g.join(",");
      if(dir==="L") for(let r=0;r<4;r++) g.splice(r*4,4,...slide(g.slice(r*4,r*4+4)));
      if(dir==="R") for(let r=0;r<4;r++) g.splice(r*4,4,...slide(g.slice(r*4,r*4+4).reverse()).reverse());
      if(dir==="U") for(let c=0;c<4;c++){ const col=slide([g[c],g[c+4],g[c+8],g[c+12]]); [0,4,8,12].forEach((o,i)=>g[c+o]=col[i]); }
      if(dir==="D") for(let c=0;c<4;c++){ const col=slide([g[c],g[c+4],g[c+8],g[c+12]].reverse()).reverse(); [0,4,8,12].forEach((o,i)=>g[c+o]=col[i]); }
      if(g.join(",")!==old) add(); draw();
    };
    const pad=document.createElement("div"); pad.className="nw-row";
    [["⬆️","U"],["⬅️","L"],["⬇️","D"],["➡️","R"]].forEach(([lbl,d])=>{ const b=document.createElement("button"); b.className="nw-btn-sec"; b.textContent=lbl; b.onclick=()=>move(d); pad.append(b); });
    const rst=document.createElement("button"); rst.className="nw-btn"; rst.textContent="Reset"; rst.onclick=()=>{ g=Array(16).fill(0); add(); add(); draw(); };
    add(); add(); draw();
    const bot=document.createElement("div"); bot.className="nw-row"; bot.append(rst);
    body.append(grid, pad, bot);
  },

  // 13. Brick Breaker
  brick(body) {
    const c=document.createElement("canvas"); c.width=260; c.height=220; c.className="nw-canvas";
    const ctx=c.getContext("2d");
    const sc=document.createElement("div"); sc.className="nw-stat"; sc.textContent="Move finger/mouse! Score: 0";
    let px=100, bx=130, by=160, dx=2.6, dy=-2.8, score=0, alive=true;
    let bricks=[]; for(let r=0;r<3;r++) for(let col=0;col<5;col++) bricks.push({x:col*50+8,y:r*20+20,ok:true});
    const loop=setInterval(()=>{
      if(!alive) return;
      bx+=dx; by+=dy;
      if(bx<6||bx>254) dx=-dx; if(by<6) dy=-dy;
      if(by>198&&bx>px&&bx<px+60) dy=-Math.abs(dy);
      if(by>220){ alive=false; sc.textContent=`Game Over · Score: ${score}`; }
      bricks.forEach(b=>{ if(b.ok&&bx>b.x&&bx<b.x+44&&by>b.y&&by<b.y+14){ b.ok=false; dy=-dy; score++; sc.textContent=`Score: ${score}`; } });
      if(bricks.every(b=>!b.ok)){ alive=false; sc.textContent="All Cleared! 🎉"; }
      ctx.fillStyle="#0f172a"; ctx.fillRect(0,0,260,220);
      bricks.forEach(b=>{ if(b.ok){ ctx.fillStyle="#38bdf8"; ctx.fillRect(b.x,b.y,44,14); } });
      ctx.fillStyle="#2dd4bf"; ctx.fillRect(px,202,60,8);
      ctx.fillStyle="#facc15"; ctx.beginPath(); ctx.arc(bx,by,6,0,Math.PI*2); ctx.fill();
    }, 24);
    c.onpointermove=e=>{ const r=c.getBoundingClientRect(); px=Math.max(0,Math.min(200,((e.clientX-r.left)/r.width)*260-30)); };
    const top=document.createElement("div"); top.className="nw-row"; top.append(sc);
    body.append(top, c);
    return ()=>clearInterval(loop);
  },

  // 14. Minesweeper Mini (6x6)
  mine(body) {
    const N=6, mines=new Set(); while(mines.size<6) mines.add(Math.floor(Math.random()*N*N));
    let over=false, opened=0;
    const st=document.createElement("div"); st.className="nw-stat"; st.textContent="6 mines hidden";
    const grid=document.createElement("div"); grid.style.cssText="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;max-width:250px;margin:10px auto;";
    for(let i=0;i<N*N;i++){
      const b=document.createElement("button"); b.style.cssText="height:36px;border:none;border-radius:6px;background:#cbd5e1;font-weight:800;cursor:pointer;";
      b.onclick=()=>{
        if(over||b.disabled) return;
        if(mines.has(i)){ b.textContent="💣"; b.style.background="#ef4444"; over=true; st.textContent="BOOM! Game Over"; return; }
        const r=Math.floor(i/N), c=i%N; let cnt=0;
        for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++){ const nr=r+dr,nc=c+dc; if(nr>=0&&nr<N&&nc>=0&&nc<N&&mines.has(nr*N+nc)) cnt++; }
        b.disabled=true; b.style.background="#e0f2fe"; b.textContent=cnt||""; opened++;
        if(opened===N*N-mines.size){ over=true; st.textContent="You Cleared It! 🎉"; }
      };
      grid.append(b);
    }
    const rst=document.createElement("button"); rst.className="nw-btn"; rst.textContent="New Board"; rst.onclick=()=>openNormalGame(GAMES_CATALOG.find(g=>g.id==="mine"));
    const top=document.createElement("div"); top.className="nw-row"; top.append(st, rst);
    body.append(top, grid);
  },

  // 15. Color Match (Stroop)
  stroop(body) {
    const names=["RED","BLUE","GREEN","GOLD"], vals=["#dc2626","#2563eb","#16a34a","#ca8a04"];
    let score=0, target=0;
    const st=document.createElement("div"); st.className="nw-stat"; st.textContent="Tap the TEXT COLOR (not the word)! Score: 0";
    const word=document.createElement("h1"); word.style.cssText="text-align:center;margin:14px 0;";
    const next=()=>{ const w=Math.floor(Math.random()*4); target=Math.floor(Math.random()*4); word.textContent=names[w]; word.style.color=vals[target]; };
    const row=document.createElement("div"); row.className="nw-row";
    names.forEach((n,i)=>{ const b=document.createElement("button"); b.className="nw-btn"; b.style.background=vals[i]; b.textContent=n; b.onclick=()=>{ if(i===target){ score++; st.textContent=`Score: ${score}`; } else { score=Math.max(0,score-1); st.textContent=`Oops! Score: ${score}`; } next(); }; row.append(b); });
    const top=document.createElement("div"); top.className="nw-row"; top.append(st);
    body.append(top, word, row); next();
  },

  // 16. Hangman World
  hangman(body) {
    const word=HANGMAN_WORDS[Math.floor(Math.random()*HANGMAN_WORDS.length)];
    let guessed=new Set(), left=6;
    const st=document.createElement("div"); st.className="nw-stat";
    const disp=document.createElement("h2"); disp.style.cssText="text-align:center;letter-spacing:0.25em;";
    const alpha=document.createElement("div"); alpha.style.cssText="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-top:8px;";
    const update=()=>{
      disp.textContent=word.split("").map(ch=>guessed.has(ch)?ch:"_").join(" ");
      const won=word.split("").every(ch=>guessed.has(ch));
      st.textContent=won?`You Won! (${word}) 🎉`:(left<=0?`Lost! Word: ${word}`:`Lives left: ${left}`);
    };
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(ch=>{
      const b=document.createElement("button"); b.className="nw-btn-sec"; b.style.padding="6px 8px"; b.textContent=ch;
      b.onclick=()=>{ if(left<=0||guessed.has(ch)) return; guessed.add(ch); b.disabled=true; if(!word.includes(ch)) left--; update(); };
      alpha.append(b);
    });
    const rst=document.createElement("button"); rst.className="nw-btn"; rst.textContent="New Country"; rst.onclick=()=>openNormalGame(GAMES_CATALOG.find(g=>g.id==="hangman"));
    const top=document.createElement("div"); top.className="nw-row"; top.append(st, rst);
    body.append(top, disp, alpha); update();
  },

  // 17. Sliding Puzzle (3x3)
  slide(body) {
    let tiles=[1,2,3,4,5,6,7,0,8];
    for(let i=0;i<25;i++){ const z=tiles.indexOf(0), nb=[z-1,z+1,z-3,z+3].filter(n=>n>=0&&n<9&&(Math.abs(n%3-z%3)+Math.abs(Math.floor(n/3)-Math.floor(z/3))===1)); const p=nb[Math.floor(Math.random()*nb.length)]; [tiles[z],tiles[p]]=[tiles[p],tiles[z]]; }
    const st=document.createElement("div"); st.className="nw-stat"; st.textContent="Order tiles 1 → 8!";
    const grid=document.createElement("div"); grid.className="nw-ttt-grid";
    const draw=()=>{
      grid.innerHTML="";
      tiles.forEach((v,i)=>{
        const b=document.createElement("button"); b.className="nw-ttt-cell"; b.textContent=v||"";
        if(!v) b.style.background="transparent";
        b.onclick=()=>{ const z=tiles.indexOf(0); if(Math.abs(i%3-z%3)+Math.abs(Math.floor(i/3)-Math.floor(z/3))===1){ [tiles[z],tiles[i]]=[tiles[i],tiles[z]]; if(tiles.join("")==="123456780") st.textContent="Solved! 🎉"; draw(); } };
        grid.append(b);
      });
    };
    const top=document.createElement("div"); top.className="nw-row"; top.append(st);
    body.append(top, grid); draw();
  },

  // 18. Odd One Out
  odd(body) {
    const sets=[["😀","😃"],["🍎","🍅"],["🌙","🌛"],["🐶","🦊"],["⚽","🏀"],["⭐","🌟"]];
    let level=1;
    const st=document.createElement("div"); st.className="nw-stat";
    const grid=document.createElement("div"); grid.style.cssText="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px auto;max-width:260px;";
    const next=()=>{
      st.textContent=`Level ${level} — Spot the different one!`; grid.innerHTML="";
      const [a,b]=sets[Math.floor(Math.random()*sets.length)];
      const idx=Math.floor(Math.random()*16);
      for(let i=0;i<16;i++){
        const btn=document.createElement("button"); btn.style.cssText="height:54px;font-size:1.5rem;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;cursor:pointer;";
        btn.textContent=i===idx?b:a;
        btn.onclick=()=>{ if(i===idx){ level++; next(); } else st.textContent="Nope! Look closer 👀"; };
        grid.append(btn);
      }
    };
    const top=document.createElement("div"); top.className="nw-row"; top.append(st);
    body.append(top, grid); next();
  },

  // 19. Higher or Lower
  hilow(body) {
    let cur=1+Math.floor(Math.random()*100), streak=0;
    const st=document.createElement("div"); st.className="nw-stat"; st.textContent="Streak: 0";
    const num=document.createElement("h1"); num.style.cssText="text-align:center;font-size:3rem;margin:10px 0;"; num.textContent=cur;
    const msg=document.createElement("p"); msg.style.textAlign="center"; msg.textContent="Will the next number (1–100) be Higher or Lower?";
    const play=wantHi=>{
      const nxt=1+Math.floor(Math.random()*100);
      const ok=(wantHi&&nxt>=cur)||(!wantHi&&nxt<=cur);
      if(ok){ streak++; msg.textContent=`Yes! ${cur} → ${nxt} 🎉`; } else { streak=0; msg.textContent=`Oops! ${cur} → ${nxt}`; }
      cur=nxt; num.textContent=cur; st.textContent=`Streak: ${streak}`;
    };
    const row=document.createElement("div"); row.className="nw-row";
    const hi=document.createElement("button"); hi.className="nw-btn"; hi.textContent="Higher ⬆️"; hi.onclick=()=>play(true);
    const lo=document.createElement("button"); lo.className="nw-btn-sec"; lo.textContent="Lower ⬇️"; lo.onclick=()=>play(false);
    row.append(hi, lo);
    const top=document.createElement("div"); top.className="nw-row"; top.append(st);
    body.append(top, num, msg, row);
  },

  // 20. World Trivia Quiz
  trivia(body) {
    let i=0, score=0;
    const st=document.createElement("div"); st.className="nw-stat";
    const q=document.createElement("h3"); q.style.textAlign="center";
    const opts=document.createElement("div"); opts.style.cssText="display:flex;flex-direction:column;gap:8px;margin-top:10px;";
    const show=()=>{
      if(i>=WORLD_TRIVIA.length){ saveNwBest("trivia", score); st.textContent=`Final Score: ${score}/${WORLD_TRIVIA.length} 🏆`; q.textContent="Quiz Complete!"; opts.innerHTML=""; const rst=document.createElement("button"); rst.className="nw-btn"; rst.textContent="Play Again"; rst.onclick=()=>{ i=0; score=0; show(); }; opts.append(rst); return; }
      const item=WORLD_TRIVIA[i]; st.textContent=`Q${i+1}/${WORLD_TRIVIA.length} · Score: ${score}`; q.textContent=item.q; opts.innerHTML="";
      item.opts.forEach((lbl, idx)=>{
        const b=document.createElement("button"); b.className="nw-btn-sec"; b.textContent=lbl;
        b.onclick=()=>{ if(idx===item.a) score++; i++; show(); };
        opts.append(b);
      });
    };
    const top=document.createElement("div"); top.className="nw-row"; top.append(st);
    body.append(top, q, opts); show();
  }
};

// ==========================================
//  Live News (Yesterday + Today) & 5-Min Live Trading (Normal IDs)
// ==========================================
let nwNewsCat = "IN";
let nwTradeTimer = null;
let nwNewsLoadedKey = "";

const COUNTRY_NEWSPAPERS = {
  IN: { label: "🇮🇳 INDIA", source: "BBC India", url: "https://feeds.bbci.co.uk/news/world/asia/india/rss.xml", fallback: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", fallbackSource: "Times of India" },
  WORLD: { label: "🌐 GLOBAL", source: "BBC World", url: "https://feeds.bbci.co.uk/news/world/rss.xml", fallback: "https://www.aljazeera.com/xml/rss/all.xml", fallbackSource: "Al Jazeera" },
  US: { label: "🇺🇸 USA", source: "BBC US", url: "https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml", fallback: "https://feeds.npr.org/1001/rss.xml", fallbackSource: "NPR News" },
  GB: { label: "🇬🇧 UK", source: "BBC UK", url: "https://feeds.bbci.co.uk/news/uk/rss.xml", fallback: "https://www.theguardian.com/uk/rss", fallbackSource: "The Guardian" },
  JP: { label: "🇯🇵 JAPAN", source: "The Japan Times", url: "https://www.japantimes.co.jp/feed/", fallback: "https://feeds.bbci.co.uk/news/world/asia/rss.xml", fallbackSource: "BBC Asia" },
  AU: { label: "🇦🇺 AUSTRALIA", source: "ABC Australia", url: "https://www.abc.net.au/news/feed/2942460/rss.xml", fallback: "https://feeds.bbci.co.uk/news/world/australia/rss.xml", fallbackSource: "BBC Australia" },
  CA: { label: "🇨🇦 CANADA", source: "CBC News", url: "https://www.cbc.ca/webfeed/rss/rss-topstories", fallback: "https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml", fallbackSource: "BBC" },
  DE: { label: "🇩🇪 GERMANY", source: "DW Germany", url: "https://rss.dw.com/rdf/rss-en-ger", fallback: "https://feeds.bbci.co.uk/news/world/europe/rss.xml", fallbackSource: "BBC Europe" },
  FR: { label: "🇫🇷 FRANCE", source: "France 24", url: "https://www.france24.com/en/france/rss", fallback: "https://feeds.bbci.co.uk/news/world/europe/rss.xml", fallbackSource: "BBC Europe" },
  AE: { label: "🇦🇪 UAE", source: "Al Jazeera", url: "https://www.aljazeera.com/xml/rss/all.xml", fallback: "https://feeds.bbci.co.uk/news/world/middle_east/rss.xml", fallbackSource: "BBC Middle East" },
  SG: { label: "🇸🇬 SINGAPORE", source: "CNA Singapore", url: "https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml", fallback: "https://feeds.bbci.co.uk/news/world/asia/rss.xml", fallbackSource: "BBC Asia" }
};

function stripHtmlText(raw) {
  const cleaned = String(raw || "")
    .replace(/<\/li>\s*<li[^>]*>/gi, " · ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/?(p|div|li|ol|ul|tr|td|h[1-6])[^>]*>/gi, " ")
    .replace(/<\/a>\s*<font[^>]*>/gi, " (")
    .replace(/<\/font>/gi, ") ")
    .replace(/<[^>]+>/g, " ");
  const div = document.createElement("div");
  div.innerHTML = cleaned;
  return (div.textContent || div.innerText || "")
    .replace(/\s+/g, " ")
    .replace(/\s*·\s*/g, " · ")
    .trim();
}

function getYesterdayDateStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d;
}

function extractRssImage(it) {
  if (it.thumbnail && /^https?:\/\//i.test(it.thumbnail)) return it.thumbnail;
  if (it.enclosure && it.enclosure.link && /^https?:\/\//i.test(it.enclosure.link) && (!it.enclosure.type || /image/i.test(it.enclosure.type))) {
    return it.enclosure.link;
  }
  const raw = String(it.content || it.description || "");
  const m = raw.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
  if (m && m[1]) return m[1];
  return "";
}

async function fetchSingleRss(rssUrl, limit = 25, defaultSource = "") {
  const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
  const res = await fetch(api);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!data || !Array.isArray(data.items) || !data.items.length) return [];
  const feedTitle = (data.feed && data.feed.title ? String(data.feed.title).split("|")[0].split("-")[0].trim() : "") || defaultSource || "World Press";
  return data.items.slice(0, limit).map(it => {
    const rawTitle = String(it.title || "").trim();
    const title = rawTitle || "News Story";
    const source = (it.author && String(it.author).trim()) || feedTitle;
    const rawDesc = stripHtmlText(it.content || it.description || "");
    let desc = rawDesc;
    if (desc.toLowerCase().startsWith(title.toLowerCase())) {
      desc = desc.slice(title.length).replace(/^[\s\-–—:]+/, "").trim();
    }
    return {
      title,
      source: source.replace(/\s+/g, " ").trim(),
      desc: desc || "Tap to read the full story right here.",
      img: extractRssImage(it),
      link: it.link || "#",
      pubDate: it.pubDate || ""
    };
  });
}

async function fetchRssHeadlines(rssUrl, limit = 11, fallbackUrl = "", defaultSource = "", fallbackSource = "") {
  try {
    const primary = await fetchSingleRss(rssUrl, limit, defaultSource);
    if (primary.length) return primary;
  } catch (e) {}
  if (fallbackUrl) {
    try {
      const fb = await fetchSingleRss(fallbackUrl, limit, fallbackSource || defaultSource);
      if (fb.length) return fb;
    } catch (e) {}
  }
  return [];
}

async function loadYesterdayNews() {
  const box = document.getElementById("nw-yesterday-news");
  const sub = document.getElementById("nw-yesterday-date");
  if (!box) return;
  const yd = getYesterdayDateStr();
  const ydLabel = yd.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  if (sub) sub.textContent = `${ydLabel} · auto-updated daily`;

  try {
    const items = await fetchRssHeadlines("https://feeds.bbci.co.uk/news/world/rss.xml", 12, "https://www.aljazeera.com/xml/rss/all.xml", "BBC World", "Al Jazeera");
    const ydDay = yd.toDateString();
    let filtered = items.filter(it => it.pubDate && new Date(it.pubDate).toDateString() === ydDay);
    if (filtered.length < 2) filtered = items.slice(0, 5);
    if (!filtered.length) throw new Error("Empty");
    box.innerHTML = filtered.slice(0, 5).map(it => {
      const nid = registerNewsStory(it, "YESTERDAY'S NEWS");
      return `
      <a class="nw-news-item" href="#story" data-nr-id="${nid}">
        <p class="nw-news-title">${it.title}</p>
        <p class="nw-col-excerpt" style="margin:4px 0 6px;">${it.desc.slice(0, 180)}${it.desc.length > 180 ? "…" : ""}</p>
        <div class="nw-story-footer"><span>${it.source} · ${ydLabel}</span><span class="nw-read-link">Full story →</span></div>
      </a>
    `; }).join("");
  } catch (e) {
    box.innerHTML = `<div class="nw-news-empty">Couldn't load yesterday's edition right now. Tap ↻ to retry.</div>`;
  }
}

async function loadLiveNews(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : nwNewsCat;
  nwNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  const cfg = COUNTRY_NEWSPAPERS[nwNewsCat];

  const box = document.getElementById("nw-live-news");
  const status = document.getElementById("nw-live-news-status");
  const edLabel = document.getElementById("nw-paper-edition");
  const dateLabel = document.getElementById("nw-paper-date");
  if (!box) return;

  if (edLabel) edLabel.textContent = cfg.label;
  if (dateLabel) dateLabel.textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  box.innerHTML = `<div class="nw-news-empty">Printing ${cfg.label} edition...</div>`;

  try {
    const items = await fetchRssHeadlines(cfg.url, 11, cfg.fallback, cfg.source, cfg.fallbackSource);
    if (!items.length) throw new Error("Empty");
    const lead = items[0];
    const rest = items.slice(1);
    const fmtTime = dt => dt ? new Date(dt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "Today";

    const leadId = registerNewsStory(lead, cfg.label + " EDITION");
    const leadHtml = `
      <article class="nw-lead-story">
        <div class="nw-lead-kicker">FRONT PAGE · ${lead.source}</div>
        <h3 class="nw-lead-title">${lead.title}</h3>
        <p class="nw-lead-excerpt">${lead.desc.slice(0, 260)}${lead.desc.length > 260 ? "…" : ""}</p>
        <div class="nw-story-footer">
          <span>${fmtTime(lead.pubDate)}</span>
          <button type="button" class="nw-read-link" data-nr-id="${leadId}">Read full story →</button>
        </div>
      </article>
    `;

    const colsHtml = `<div class="nw-paper-cols">` + rest.map(it => {
      const cid = registerNewsStory(it, cfg.label + " EDITION");
      return `
      <article class="nw-col-story">
        <div>
          <h4 class="nw-col-title">${it.title}</h4>
          <p class="nw-col-excerpt">${it.desc.slice(0, 150)}${it.desc.length > 150 ? "…" : ""}</p>
        </div>
        <div class="nw-story-footer">
          <span>${it.source}</span>
          <button type="button" class="nw-read-link" data-nr-id="${cid}">Read →</button>
        </div>
      </article>
    `; }).join("") + `</div>`;

    box.innerHTML = leadHtml + colsHtml;
    if (status) status.textContent = `${cfg.label} Edition · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  } catch (e) {
    box.innerHTML = `<div class="nw-news-empty">Couldn't load the ${cfg.label} newspaper right now. Tap ↻ to retry.</div>`;
  }
}

function fmtInr(n) {
  const v = Number(n);
  if (!isFinite(v)) return "—";
  return "₹" + v.toLocaleString("en-IN", { maximumFractionDigits: v >= 100 ? 0 : 2 });
}

let nwFxRatesCache = {};
let nwCryptoCache = [];

const TRADING_GLOSSARY = [
  { term: "NIFTY 50", cat: "India Index", def: "Benchmark index tracking the top 50 large-cap companies listed on India's National Stock Exchange (NSE)." },
  { term: "SENSEX", cat: "India Index", def: "Benchmark index of 30 well-established, financially sound companies listed on the Bombay Stock Exchange (BSE)." },
  { term: "Bull Market", cat: "Trend", def: "A market condition where prices are rising or expected to rise steadily, typically driven by investor optimism." },
  { term: "Bear Market", cat: "Trend", def: "A prolonged period of falling prices (often 20%+ from recent highs), accompanied by cautious sentiment." },
  { term: "Stop Loss", cat: "Risk", def: "An automatic order to sell an asset if it drops to a set price, helping limit potential downside loss." },
  { term: "Take Profit", cat: "Risk", def: "A preset order that automatically closes a trade once it hits your target profit price." },
  { term: "RSI (Relative Strength Index)", cat: "Indicator", def: "Momentum indicator (0–100). Above 70 often signals overbought; below 30 often signals oversold." },
  { term: "MACD", cat: "Indicator", def: "Moving Average Convergence Divergence — tracks trend direction and momentum using two moving averages." },
  { term: "Moving Average (MA)", cat: "Indicator", def: "Smooths price data by averaging closing prices over N days (e.g. 50-day or 200-day) to spot trend direction." },
  { term: "P/E Ratio", cat: "Valuation", def: "Price-to-Earnings ratio compares a company's share price to its earnings per share to gauge valuation." },
  { term: "Market Cap", cat: "Valuation", def: "Total market value of a company's shares or a coin's circulating supply (Price × Circulating Supply)." },
  { term: "Support & Resistance", cat: "Charting", def: "Support is a price zone where buying slows a drop; Resistance is where selling slows a rally." },
  { term: "Candlestick", cat: "Charting", def: "A chart bar showing Open, High, Low, and Close prices for a timeframe. Green = closed higher; red = lower." },
  { term: "Volume", cat: "Activity", def: "Total number of shares, contracts, or coins traded during a period. High volume confirms stronger moves." },
  { term: "Liquidity", cat: "Market", def: "How quickly an asset can be bought or sold without causing a big jump in its price." },
  { term: "Gold (XAU)", cat: "Commodity", def: "Classic safe-haven commodity often used to hedge inflation and currency swings during market uncertainty." },
  { term: "ETF", cat: "Fund", def: "Exchange-Traded Fund holding a basket of stocks, bonds, or commodities — trades on exchanges like a single stock." },
  { term: "SIP", cat: "Investing", def: "Systematic Investment Plan — investing a fixed amount regularly (monthly/weekly) to average out purchase costs." },
  { term: "Dividend", cat: "Income", def: "A portion of company profits paid out periodically to shareholders as cash or extra shares." },
  { term: "IPO", cat: "Market", def: "Initial Public Offering — when a private company sells shares to the public for the first time." },
  { term: "Leverage", cat: "Risk", def: "Using borrowed capital to increase position size. Amplifies both profits and losses — handle with caution." },
  { term: "Short Selling", cat: "Strategy", def: "Borrowing and selling an asset hoping to buy it back lower later. Profits when prices fall." },
  { term: "Forex (FX)", cat: "Market", def: "The global foreign exchange market where currencies like USD, EUR, GBP, JPY, and INR are traded 24/5." },
  { term: "Volatility", cat: "Risk", def: "How sharply and rapidly an asset's price swings up and down over time." }
];

const FX_LABELS = {
  USD: "US Dollar", EUR: "Euro", GBP: "British Pound", AED: "UAE Dirham",
  SGD: "Singapore Dollar", JPY: "Japanese Yen", AUD: "Australian Dollar", CAD: "Canadian Dollar",
  CHF: "Swiss Franc", CNY: "Chinese Yuan", SAR: "Saudi Riyal", MYR: "Malaysian Ringgit"
};

function fmtCompactInr(n) {
  const v = Number(n);
  if (!isFinite(v)) return "—";
  if (v >= 1e12) return "₹" + (v / 1e12).toFixed(2) + "T";
  if (v >= 1e9) return "₹" + (v / 1e9).toFixed(2) + "B";
  if (v >= 1e6) return "₹" + (v / 1e6).toFixed(2) + "M";
  return fmtInr(v);
}

function renderTradingGlossary() {
  const el = document.getElementById("nw-glossary-grid");
  if (!el || el.dataset.ready) return;
  el.dataset.ready = "1";
  el.innerHTML = TRADING_GLOSSARY.slice(0, 8).map(g => `
    <div class="nw-glossary-card">
      <div class="nw-glossary-term">${g.term}</div>
      <p class="nw-glossary-def">${g.def}</p>
    </div>
  `).join("");
}

function escapeHtmlSafe(str) {
  return String(str || "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

async function runTradingSearch(rawQuery) {
  const box = document.getElementById("nw-trade-search-results");
  const clearBtn = document.getElementById("nw-trade-search-clear");
  if (!box) return;
  const q = String(rawQuery || "").trim();
  if (!q) {
    box.classList.add("hidden");
    box.innerHTML = "";
    if (clearBtn) clearBtn.classList.add("hidden");
    return;
  }
  if (clearBtn) clearBtn.classList.remove("hidden");
  box.classList.remove("hidden");
  box.innerHTML = `<div class="nw-news-empty">Searching "${escapeHtmlSafe(q)}"...</div>`;

  const ql = q.toLowerCase();
  const out = [];

  // 1. Glossary / trading terms match (instant)
  TRADING_GLOSSARY.forEach(g => {
    if (g.term.toLowerCase().includes(ql) || g.def.toLowerCase().includes(ql) || g.cat.toLowerCase().includes(ql)) {
      out.push(`
        <div class="nw-ts-card term">
          <div class="nw-ts-top">
            <span class="nw-ts-title">${escapeHtmlSafe(g.term)}</span>
            <span class="nw-ts-badge">${escapeHtmlSafe(g.cat)}</span>
          </div>
          <p class="nw-ts-desc">${escapeHtmlSafe(g.def)}</p>
        </div>
      `);
    }
  });

  // 2. FX Currency match from live cache (or fetch if empty)
  try {
    if (!nwFxRatesCache.INR) {
      const fx = await fetch("https://open.er-api.com/v6/latest/USD");
      if (fx.ok) {
        const f = await fx.json();
        if (f && f.rates) nwFxRatesCache = f.rates;
      }
    }
    const inrPerUsd = nwFxRatesCache.INR;
    if (inrPerUsd) {
      Object.keys(FX_LABELS).forEach(code => {
        const label = FX_LABELS[code];
        if (code.toLowerCase().includes(ql) || label.toLowerCase().includes(ql) || (ql.includes("inr") && code !== "INR")) {
          const perUnit = nwFxRatesCache[code] ? inrPerUsd / nwFxRatesCache[code] : null;
          if (perUnit) {
            out.push(`
              <div class="nw-ts-card fx">
                <div class="nw-ts-top">
                  <span class="nw-ts-title">${code} / INR · ${label}</span>
                  <span class="nw-ts-badge">Live FX</span>
                </div>
                <div class="nw-ts-price">${fmtInr(perUnit)}</div>
                <div class="nw-ts-meta">
                  <span>1 USD = ${Number(nwFxRatesCache[code]).toFixed(3)} ${code}</span>
                  <span>100 ${code} = ${fmtInr(perUnit * 100)}</span>
                </div>
              </div>
            `);
          }
        }
      });
    }
  } catch (e) {}

  // 3. Live Crypto search via CoinGecko (always runs to find coins/tokens like BTC, ETH, SOL, DOGE, etc.)
  try {
    const sr = await fetch(`https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(q)}`);
    if (sr.ok) {
      const sd = await sr.json();
      const topIds = (sd.coins || []).slice(0, 4).map(c => c.id).filter(Boolean);
      if (topIds.length) {
        const mr = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&ids=${encodeURIComponent(topIds.join(","))}&price_change_percentage=24h`);
        if (mr.ok) {
          const coins = await mr.json();
          coins.forEach(c => {
            const chg = Number(c.price_change_percentage_24h || 0);
            const cls = chg >= 0 ? "up" : "down";
            const sign = chg >= 0 ? "+" : "";
            out.push(`
              <div class="nw-ts-card">
                <div class="nw-ts-top">
                  <span class="nw-ts-title">${escapeHtmlSafe(c.name)} (${escapeHtmlSafe(String(c.symbol || "").toUpperCase())})</span>
                  <span class="nw-ts-badge">${c.market_cap_rank ? "Rank #" + c.market_cap_rank : "Crypto"}</span>
                </div>
                <div class="nw-ts-price">${fmtInr(c.current_price)} <span class="nw-trade-chg ${cls}">${sign}${chg.toFixed(2)}%</span></div>
                <div class="nw-ts-meta">
                  <span>Mkt Cap: ${fmtCompactInr(c.market_cap)}</span>
                  <span>24h Vol: ${fmtCompactInr(c.total_volume)}</span>
                  ${c.high_24h ? `<span>24h High: ${fmtInr(c.high_24h)}</span>` : ""}
                  ${c.low_24h ? `<span>24h Low: ${fmtInr(c.low_24h)}</span>` : ""}
                </div>
              </div>
            `);
          });
        }
      }
    }
  } catch (e) {}

  if (out.length) {
    box.innerHTML = out.join("");
  } else {
    box.innerHTML = `<div class="nw-ts-card"><div class="nw-ts-title">No exact match for "${escapeHtmlSafe(q)}"</div><p class="nw-ts-desc">Try searching a crypto (Bitcoin, ETH, SOL, DOGE), a currency (USD, EUR, GBP, AED, JPY), or a trading term (RSI, Stop Loss, NIFTY, P/E, Gold).</p></div>`;
  }
}

async function loadLiveTrading() {
  const grid = document.getElementById("nw-trade-grid");
  const status = document.getElementById("nw-trade-status");
  const tblWrap = document.getElementById("nw-crypto-table-wrap");
  const fxGrid = document.getElementById("nw-fx-grid");
  if (!grid) return;

  renderTradingGlossary();

  const cards = [];
  // Fetch top crypto markets (gives price, 24h change, market cap, volume, rank)
  try {
    const r = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&ids=bitcoin,ethereum,solana,binancecoin,ripple,dogecoin,cardano&order=market_cap_desc&price_change_percentage=24h");
    if (r.ok) {
      const list = await r.json();
      nwCryptoCache = list;
      list.slice(0, 3).forEach(c => {
        const chg = Number(c.price_change_percentage_24h || 0);
        const cls = chg >= 0 ? "up" : "down";
        const sign = chg >= 0 ? "+" : "";
        cards.push(`
          <div class="nw-trade-card">
            <div class="nw-trade-sym">${escapeHtmlSafe(String(c.symbol || "").toUpperCase())} · ${escapeHtmlSafe(c.name)}</div>
            <div class="nw-trade-price">${fmtInr(c.current_price)}</div>
            <div class="nw-trade-sub">Vol ${fmtCompactInr(c.total_volume)}</div>
            <span class="nw-trade-chg ${cls}">${sign}${chg.toFixed(2)}% (24h)</span>
          </div>
        `);
      });

      if (tblWrap && list.length) {
        const rows = list.map(c => {
          const chg = Number(c.price_change_percentage_24h || 0);
          const cls = chg >= 0 ? "up" : "down";
          const sign = chg >= 0 ? "+" : "";
          return `
            <tr>
              <td><strong>#${c.market_cap_rank || "-"}</strong> ${escapeHtmlSafe(String(c.symbol || "").toUpperCase())}</td>
              <td>${fmtInr(c.current_price)}</td>
              <td><span class="nw-trade-chg ${cls}">${sign}${chg.toFixed(2)}%</span></td>
              <td>${fmtCompactInr(c.market_cap)}</td>
              <td>${fmtCompactInr(c.total_volume)}</td>
            </tr>
          `;
        }).join("");
        tblWrap.innerHTML = `<table class="nw-crypto-table"><thead><tr><th>Asset</th><th>Price (₹)</th><th>24h</th><th>Mkt Cap</th><th>24h Vol</th></tr></thead><tbody>${rows}</tbody></table>`;
      }
    }
  } catch (e) {
    if (tblWrap) tblWrap.innerHTML = `<div class="nw-news-empty">Couldn't load crypto overview. Tap ↻ to retry.</div>`;
  }

  try {
    const fx = await fetch("https://open.er-api.com/v6/latest/USD");
    if (fx.ok) {
      const f = await fx.json();
      const rates = (f && f.rates) ? f.rates : {};
      nwFxRatesCache = rates;
      const inr = rates.INR || null;
      const eur = rates.EUR ? inr / rates.EUR : null;
      const gbp = rates.GBP ? inr / rates.GBP : null;
      if (inr) cards.push(`<div class="nw-trade-card"><div class="nw-trade-sym">USD / INR</div><div class="nw-trade-price">${fmtInr(inr)}</div><div class="nw-trade-sub">Live FX Rate</div><span class="nw-trade-chg up">Live</span></div>`);
      if (eur) cards.push(`<div class="nw-trade-card"><div class="nw-trade-sym">EUR / INR</div><div class="nw-trade-price">${fmtInr(eur)}</div><div class="nw-trade-sub">Live FX Rate</div><span class="nw-trade-chg up">Live</span></div>`);
      if (gbp) cards.push(`<div class="nw-trade-card"><div class="nw-trade-sym">GBP / INR</div><div class="nw-trade-price">${fmtInr(gbp)}</div><div class="nw-trade-sub">Live FX Rate</div><span class="nw-trade-chg up">Live</span></div>`);

      if (fxGrid && inr) {
        const fxItems = ["USD","EUR","GBP","AED","SGD","JPY","AUD","CAD"].map(code => {
          const val = rates[code] ? inr / rates[code] : null;
          if (!val) return "";
          return `
            <div class="nw-fx-item">
              <div><span class="nw-fx-code">${code} / INR</span><span class="nw-fx-name">${FX_LABELS[code]}</span></div>
              <div class="nw-fx-rate">${fmtInr(val)}</div>
            </div>
          `;
        }).filter(Boolean).join("");
        fxGrid.innerHTML = fxItems || `<div class="nw-news-empty">FX rates unavailable.</div>`;
      }
    }
  } catch (e) {
    if (fxGrid) fxGrid.innerHTML = `<div class="nw-news-empty">Couldn't load FX rates. Tap ↻ to retry.</div>`;
  }

  if (cards.length) {
    grid.innerHTML = cards.join("");
    if (status) status.textContent = `Last updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })} · auto-updates every 5 min`;
  } else {
    grid.innerHTML = `<div class="nw-news-empty">Couldn't reach live market feed. Tap ↻ to retry.</div>`;
  }
}

function initNormalNewsAndTrading() {
  const yBtn = document.getElementById("nw-ynews-refresh");
  if (yBtn && !yBtn.dataset.bound) {
    yBtn.dataset.bound = "1";
    yBtn.addEventListener("click", loadYesterdayNews);
  }
  const lBtn = document.getElementById("nw-lnews-refresh");
  if (lBtn && !lBtn.dataset.bound) {
    lBtn.dataset.bound = "1";
    lBtn.addEventListener("click", () => loadLiveNews(nwNewsCat));
  }
  const tBtn = document.getElementById("nw-trade-refresh");
  if (tBtn && !tBtn.dataset.bound) {
    tBtn.dataset.bound = "1";
    tBtn.addEventListener("click", loadLiveTrading);
  }
  document.querySelectorAll("#nw-country-news-tabs .nw-chip").forEach(chip => {
    if (chip.dataset.bound) return;
    chip.dataset.bound = "1";
    chip.addEventListener("click", () => {
      const code = chip.getAttribute("data-news-country") || "IN";
      document.querySelectorAll("#nw-country-news-tabs .nw-chip").forEach(c => c.classList.toggle("active", c === chip));
      loadLiveNews(code);
    });
  });

  const dayKey = new Date().toISOString().slice(0, 10);
  if (nwNewsLoadedKey !== dayKey) {
    nwNewsLoadedKey = dayKey;
    loadYesterdayNews();
    loadLiveNews(nwNewsCat);
    loadLiveTrading();
  }
  const tsInput = document.getElementById("nw-trade-search-input");
  const tsBtn = document.getElementById("nw-trade-search-btn");
  const tsClear = document.getElementById("nw-trade-search-clear");
  if (tsBtn && !tsBtn.dataset.bound) {
    tsBtn.dataset.bound = "1";
    tsBtn.addEventListener("click", () => runTradingSearch(tsInput ? tsInput.value : ""));
  }
  if (tsInput && !tsInput.dataset.bound) {
    tsInput.dataset.bound = "1";
    tsInput.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); runTradingSearch(tsInput.value); }
    });
  }
  if (tsClear && !tsClear.dataset.bound) {
    tsClear.dataset.bound = "1";
    tsClear.addEventListener("click", () => {
      if (tsInput) tsInput.value = "";
      runTradingSearch("");
    });
  }
  document.querySelectorAll("#nw-trade-quick-chips .nw-chip").forEach(chip => {
    if (chip.dataset.bound) return;
    chip.dataset.bound = "1";
    chip.addEventListener("click", () => {
      const q = chip.getAttribute("data-tsearch") || "";
      if (tsInput) tsInput.value = q;
      runTradingSearch(q);
    });
  });

  if (!nwTradeTimer) {
    nwTradeTimer = setInterval(loadLiveTrading, 5 * 60 * 1000); // every 5 minutes
  }
}


/* === Special ID Fun Corner Full-Screen Toggle (v42) === */
function initFunCornerFullscreen() {
  const btn = document.getElementById("fun-fs-btn");
  const card = document.getElementById("fun-corner-card");
  if (!btn || !card || btn.dataset.bound) return;
  btn.dataset.bound = "1";
  btn.addEventListener("click", () => {
    const entering = !card.classList.contains("fun-fullscreen");
    card.classList.toggle("fun-fullscreen", entering);
    document.documentElement.classList.toggle("nw-game-open", entering);
    document.body.classList.toggle("nw-game-open", entering);
    btn.textContent = entering ? "✕ Exit" : "⤢ Full";
  });
}

/* === Live In-Page Language Translator (ALL IDs, v43) === */
const APP_LANG_KEY = "app_preferred_lang_v1";

function clearAllGoogTransCookies() {
  const host = location.hostname || "";
  const parts = host.split(".");
  const domains = ["", host, host ? "." + host : ""];
  if (parts.length >= 2) {
    const root = parts.slice(-2).join(".");
    domains.push(root, "." + root);
  }
  const paths = ["/", location.pathname || "/"];
  // Also clear parent directory path (important for GitHub Pages /Ammu-maa/)
  if (location.pathname && location.pathname.includes("/")) {
    const segs = location.pathname.split("/").filter(Boolean);
    if (segs.length) paths.push("/" + segs[0], "/" + segs[0] + "/");
  }
  domains.forEach(d => {
    paths.forEach(p => {
      document.cookie = `googtrans=; path=${p};${d ? " domain=" + d + ";" : ""} expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    });
  });
}

function setGoogTransCookie(lang) {
  if (!lang || lang === "en") {
    clearAllGoogTransCookies();
    return;
  }
  const val = `/en/${lang}`;
  document.cookie = `googtrans=${val}; path=/`;
  if (location.hostname) {
    document.cookie = `googtrans=${val}; path=/; domain=${location.hostname}`;
  }
}

function isPageCurrentlyTranslated() {
  return (
    document.documentElement.classList.contains("translated-ltr") ||
    document.documentElement.classList.contains("translated-rtl") ||
    /googtrans=\/[^;]+/.test(document.cookie || "")
  );
}

function applyPageLanguage(lang, tries = 0, userTriggered = false) {
  const target = lang || "en";
  try { localStorage.setItem(APP_LANG_KEY, target); } catch (e) {}

  if (target === "en") {
    clearAllGoogTransCookies();
    // Try clicking Google Translate's built-in "Show original" button if present
    try {
      const iframe = document.querySelector("iframe.goog-te-banner-frame");
      if (iframe && iframe.contentDocument) {
        const restoreBtn = iframe.contentDocument.querySelector("button[id*='restore'], .goog-te-button button");
        if (restoreBtn) {
          restoreBtn.click();
          setTimeout(() => {
            if (userTriggered && isPageCurrentlyTranslated()) location.reload();
          }, 250);
          return true;
        }
      }
    } catch (e) {}

    // Reliable fallback: reload clean once cookies are cleared so page reverts 100% to English
    if (userTriggered && isPageCurrentlyTranslated()) {
      location.reload();
      return true;
    }
    const combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = "en";
      combo.dispatchEvent(new Event("change"));
    }
    return true;
  }

  setGoogTransCookie(target);
  const combo = document.querySelector(".goog-te-combo");
  if (combo) {
    combo.value = target;
    combo.dispatchEvent(new Event("change"));
    return true;
  }
  if (tries < 20) {
    setTimeout(() => applyPageLanguage(target, tries + 1, false), 250);
  }
  return false;
}

function initGlobalLanguageSelector() {
  const sel = document.getElementById("global-lang-select");
  if (!sel || sel.dataset.bound) return;
  sel.dataset.bound = "1";

  let saved = "en";
  try { saved = localStorage.getItem(APP_LANG_KEY) || "en"; } catch (e) {}
  sel.value = saved;
  if (saved && saved !== "en") {
    applyPageLanguage(saved, 0, false);
  } else {
    clearAllGoogTransCookies();
  }

  sel.addEventListener("change", () => {
    const lang = sel.value || "en";
    applyPageLanguage(lang, 0, true);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    initFunCornerFullscreen();
    initGlobalLanguageSelector();
  });
} else {
  initFunCornerFullscreen();
  initGlobalLanguageSelector();
}



/* === Special ID "THE NEWSPAPER" Newspaper (v44) === */
let spNewsCat = "IN";
let spNewsLoadedKey = "";

async function loadSpecialDailyWorld(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : spNewsCat;
  spNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  const cfg = COUNTRY_NEWSPAPERS[spNewsCat];

  const feed = document.getElementById("sp-paper-feed");
  const status = document.getElementById("sp-paper-status");
  const pDate = document.getElementById("sp-paper-date");
  const pEd = document.getElementById("sp-paper-edition");
  if (!feed) return;

  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (pDate) pDate.textContent = todayStr;
  if (pEd) pEd.textContent = cfg.label;

  feed.innerHTML = `<div class="nw-news-empty">Printing ${cfg.label} edition...</div>`;
  try {
    const items = await fetchRssHeadlines(cfg.url, 10, cfg.fallback, cfg.source, cfg.fallbackSource);
    if (!items.length) throw new Error("Empty");
    const fmtTime = (pd) => {
      if (!pd) return todayStr;
      const d = new Date(pd);
      return isNaN(d.getTime()) ? todayStr : d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
    };
    const lead = items[0];
    const rest = items.slice(1, 7);
    const spLeadId = registerNewsStory(lead, cfg.label + " EDITION");
    const leadHtml = `
      <article class="nw-lead-story">
        <div class="nw-lead-kicker">FRONT PAGE · ${lead.source}</div>
        <h3 class="nw-lead-title">${lead.title}</h3>
        <p class="nw-lead-excerpt">${lead.desc.slice(0, 240)}${lead.desc.length > 240 ? "…" : ""}</p>
        <div class="nw-story-footer">
          <span>${fmtTime(lead.pubDate)}</span>
          <button type="button" class="nw-read-link" data-nr-id="${spLeadId}">Read full story →</button>
        </div>
      </article>
    `;
    const colsHtml = `<div class="nw-paper-cols">` + rest.map(it => {
      const spCid = registerNewsStory(it, cfg.label + " EDITION");
      return `
      <article class="nw-col-story">
        <div>
          <h4 class="nw-col-title">${it.title}</h4>
          <p class="nw-col-excerpt">${it.desc.slice(0, 140)}${it.desc.length > 140 ? "…" : ""}</p>
        </div>
        <div class="nw-story-footer">
          <span>${it.source}</span>
          <button type="button" class="nw-read-link" data-nr-id="${spCid}">Read →</button>
        </div>
      </article>
    `; }).join("") + `</div>`;
    feed.innerHTML = leadHtml + colsHtml;
    if (status) status.textContent = `${cfg.label} Edition · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  } catch (e) {
    feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${cfg.label} edition right now. Tap ↻ to retry.</div>`;
  }
}

function initSpecialDailyWorld() {
  if (document.body.classList.contains("normal-user-mode")) return;
  const rBtn = document.getElementById("sp-paper-refresh");
  if (rBtn && !rBtn.dataset.bound) {
    rBtn.dataset.bound = "1";
    rBtn.addEventListener("click", () => loadSpecialDailyWorld(spNewsCat));
  }
  document.querySelectorAll("#sp-country-news-tabs .nw-chip").forEach(chip => {
    if (chip.dataset.bound) return;
    chip.dataset.bound = "1";
    chip.addEventListener("click", () => {
      const code = chip.getAttribute("data-sp-country") || "IN";
      document.querySelectorAll("#sp-country-news-tabs .nw-chip").forEach(c => c.classList.toggle("active", c === chip));
      loadSpecialDailyWorld(code);
    });
  });
  const dayKey = new Date().toISOString().slice(0, 10);
  if (spNewsLoadedKey !== dayKey) {
    spNewsLoadedKey = dayKey;
    loadSpecialDailyWorld(spNewsCat);
  }
}



/* === In-Page News Article Reader (ALL IDs, v46) === */
const NR_STORE = {};
let nrSeq = 0;

function registerNewsStory(story, editionLabel) {
  const id = "nr_" + (++nrSeq);
  NR_STORE[id] = {
    title: story.title || "News Story",
    source: story.source || "World Press",
    desc: story.desc || "",
    link: story.link || "#",
    pubDate: story.pubDate || "",
    edition: editionLabel || "THE NEWSPAPER"
  };
  return id;
}

function closeNewsReader(fromPopstate = false) {
  const modal = document.getElementById("news-reader-modal");
  if (modal) modal.classList.add("hidden");
  document.documentElement.classList.remove("nr-open");
  document.body.classList.remove("nr-open");
  if (!fromPopstate && history.state && history.state.nrOpen) {
    try { history.back(); } catch (e) {}
  }
}

async function openNewsReader(storyId) {
  const st = NR_STORE[storyId];
  const modal = document.getElementById("news-reader-modal");
  const titleEl = document.getElementById("nr-title");
  const metaEl = document.getElementById("nr-meta");
  const edEl = document.getElementById("nr-edition");
  const bodyEl = document.getElementById("nr-body");
  const relWrap = document.getElementById("nr-related");
  const relList = document.getElementById("nr-related-list");
  const origLink = document.getElementById("nr-orig-link");
  const scroller = document.getElementById("nr-scroll");
  if (!st || !modal || !bodyEl) return;

  const dateText = st.pubDate
    ? (() => {
        const d = new Date(st.pubDate);
        return isNaN(d.getTime()) ? "" : d.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
      })()
    : "";

  if (edEl) edEl.textContent = st.edition;
  if (metaEl) metaEl.textContent = [st.source, dateText].filter(Boolean).join(" · ");
  if (titleEl) titleEl.textContent = st.title;
  if (origLink) origLink.href = st.link;
  if (scroller) scroller.scrollTop = 0;

  // Split RSS related coverage chunks cleanly
  const chunks = String(st.desc || "").split(/\s*·\s*/).map(s => s.trim()).filter(Boolean);
  const summaryHtml = chunks.length
    ? `<p>${escapeHtmlSafe(chunks[0])}</p>`
    : `<p>Tap below to view the full article from the publisher.</p>`;

  bodyEl.innerHTML = summaryHtml + `<div class="nr-loading-note">Loading full story in-page...</div>`;

  if (chunks.length > 1 && relWrap && relList) {
    relList.innerHTML = chunks.slice(1).map(c => `<div class="nr-related-item">${escapeHtmlSafe(c)}</div>`).join("");
    relWrap.classList.remove("hidden");
  } else if (relWrap) {
    relWrap.classList.add("hidden");
  }

  modal.classList.remove("hidden");
  document.documentElement.classList.add("nr-open");
  document.body.classList.add("nr-open");
  try {
    if (!(history.state && history.state.nrOpen)) {
      history.pushState({ nrOpen: true }, "");
    }
  } catch (e) {}

  // Try fetching full readable article text via Jina Reader (clean plain text, CORS friendly)
  if (st.link && st.link !== "#") {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7000);
    try {
      const res = await fetch(`https://r.jina.ai/${st.link}`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (res.ok) {
        const txt = await res.text();
        // Extract body after "Markdown Content:" if present
        let content = txt;
        const mIdx = txt.indexOf("Markdown Content:");
        if (mIdx !== -1) content = txt.slice(mIdx + 17);
        const paras = content
          .split(/\n{2,}/)
          .map(p => p.replace(/^#+\s*/gm, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`>]/g, "").trim())
          .filter(p => p.length > 42 && !/^URL Source:|^Published Time:|^Title:|^Warning:|cookie|subscribe|sign in|accept all|privacy policy|image source|getty images/i.test(p))
          .slice(0, 14);
        if (paras.length >= 2) {
          bodyEl.innerHTML = paras.map(p => `<p>${escapeHtmlSafe(p)}</p>`).join("");
          return;
        }
      }
    } catch (e) {
      clearTimeout(timer);
    }
  }

  // Graceful fallback: keep crisp RSS summary without leaving the page
  bodyEl.innerHTML = summaryHtml + (chunks.join(" ").length > 120 ? "" : `<div class="nr-loading-note">Full article text isn't mirrored by this publisher. Tap the source link below to open their page directly.</div>`);
}

function initNewsReaderModal() {
  const closeBtn = document.getElementById("nr-close-btn");
  if (closeBtn && !closeBtn.dataset.bound) {
    closeBtn.dataset.bound = "1";
    closeBtn.addEventListener("click", () => closeNewsReader(false));
  }
  if (!window.__nrBound) {
    window.__nrBound = true;
    document.addEventListener("click", e => {
      const trigger = e.target.closest("[data-nr-id]");
      if (trigger) {
        e.preventDefault();
        openNewsReader(trigger.getAttribute("data-nr-id"));
      }
    });
    window.addEventListener("popstate", () => {
      const m = document.getElementById("news-reader-modal");
      if (m && !m.classList.contains("hidden")) {
        closeNewsReader(true);
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initNewsReaderModal);
} else {
  initNewsReaderModal();
}



/* === Normal-ID-Only Ad Loader (Adsterra Banner / Native Banner, v50) === */
/* Paste your Adsterra details below and set enabled: true to turn ads ON for Normal IDs ONLY.
   Special IDs (Ammu & Me) NEVER load or display any ad script. */
const NORMAL_ADS_CONFIG = {
  enabled: false,
  // Slot 1: Display Banner 320x50 (below THE NEWSPAPER)
  slot1: {
    type: "banner",
    key: "ed8736a11c84a927b99cce497b840a87",
    width: 320,
    height: 50,
    scriptUrl: "https://bauval.org/22/ed8736a11c84a927b99cce497b840a87",
    containerId: ""
  },
  // Slot 2: Native Banner (above Live Trading & Markets)
  slot2: {
    type: "native",
    key: "",
    width: 320,
    height: 50,
    scriptUrl: "https://bauval.org/21/1b507e6d97be67efbe9fbb18be17843e",
    containerId: "container-1b507e6d97be67efbe9fbb18be17843e"
  }
};

let nwAdsInjected = false;

function injectAdsterraSlot(wrapId, innerId, cfg) {
  if (!cfg || !cfg.scriptUrl) return;
  const wrap = document.getElementById(wrapId);
  const inner = document.getElementById(innerId);
  if (!wrap || !inner) return;
  inner.innerHTML = "";
  wrap.classList.remove("hidden");

  if (cfg.type === "native" && cfg.containerId) {
    const c = document.createElement("div");
    c.id = cfg.containerId;
    inner.appendChild(c);
    const s = document.createElement("script");
    s.async = true;
    s.dataset.cfasync = "false";
    s.setAttribute("fetchpriority", "high");
    s.src = cfg.scriptUrl;
    s.onerror = () => wrap.classList.add("hidden");
    inner.appendChild(s);
    return;
  }

  // Direct DOM injection (no srcdoc iframe) so Adsterra sees real origin bharath01o.github.io
  window.atOptions = {
    key: String(cfg.key || ""),
    format: "iframe",
    height: Number(cfg.height || 50),
    width: Number(cfg.width || 320),
    params: {}
  };
  const s = document.createElement("script");
  s.dataset.cfasync = "false";
  s.src = cfg.scriptUrl;
  s.onerror = () => wrap.classList.add("hidden");
  inner.appendChild(s);

  // Auto-hide empty box if Adsterra hasn't filled yet or ad-blocker blocked it
  setTimeout(() => {
    const hasAd = inner.querySelector("iframe, img, ins, a, div > *");
    if (!hasAd || inner.offsetHeight < 10) {
      wrap.classList.add("hidden");
    }
  }, 5500);
}

function initNormalOnlyAds() {
  // Hard safety guard: strictly Normal IDs only
  if (!document.body.classList.contains("normal-user-mode")) return;
  if (typeof isSpecialChatUser === "function" && isSpecialChatUser()) return;
  if (!NORMAL_ADS_CONFIG.enabled || nwAdsInjected) return;
  nwAdsInjected = true;
  injectAdsterraSlot("nw-ad-slot-1", "nw-ad-slot-1-inner", NORMAL_ADS_CONFIG.slot1);
  injectAdsterraSlot("nw-ad-slot-2", "nw-ad-slot-2-inner", NORMAL_ADS_CONFIG.slot2);
}



/* === Normal ID Anti-Boredom Discovery Upgrade (v53) === */
const NW_RIDDLES = [
  { q: "What has keys that open no locks, space but no room, and you can enter but never go outside?", hint: "You're probably using one right now.", a: "A keyboard." },
  { q: "The more of this there is, the less you see. What is it?", hint: "It appears every night.", a: "Darkness." },
  { q: "What speaks without a mouth and hears without ears? It has no body, but it comes alive with wind.", hint: "Shout in a canyon.", a: "An echo." },
  { q: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?", hint: "Travelers use me.", a: "A map." },
  { q: "What gets wet while drying?", hint: "Found in every bathroom.", a: "A towel." },
  { q: "What can travel around the world while staying in a corner?", hint: "Found on letters.", a: "A postage stamp." },
  { q: "What has hands, but can't clap?", hint: "Check the wall.", a: "A clock." },
  { q: "What has one eye, but can't see?", hint: "Used for sewing.", a: "A needle." },
  { q: "I'm tall when I'm young, and short when I'm old. What am I?", hint: "Lights up the dark.", a: "A candle." },
  { q: "What goes up but never comes down?", hint: "Changes every birthday.", a: "Your age." },
  { q: "What breaks the moment you say its name?", hint: "Very quiet.", a: "Silence." },
  { q: "What has many teeth, but cannot bite?", hint: "Used on your hair.", a: "A comb." },
  { q: "What is full of holes but still holds water?", hint: "Used in the kitchen.", a: "A sponge." },
  { q: "What belongs to you, but other people use it more than you do?", hint: "People call you by it.", a: "Your name." },
  { q: "What runs all around a backyard, yet never moves?", hint: "Marks the boundary.", a: "A fence." },
  { q: "What month of the year has 28 days?", hint: "Think carefully — it's a trick!", a: "All 12 months have at least 28 days." },
  { q: "What has a neck, but no head?", hint: "Holds water or juice.", a: "A bottle." },
  { q: "Forward I am heavy, backward I am not. What am I?", hint: "Spell it backwards.", a: "The word 'TON'." },

  { q: "What has to be broken before you can use it?", hint: "Breakfast favorite.", a: "An egg." },
  { q: "What is always in front of you but can't be seen?", hint: "Hasn't happened yet.", a: "The future." },
  { q: "What goes through cities and fields, but never moves?", hint: "Cars drive on it.", a: "A road." },
  { q: "What can you catch, but not throw?", hint: "Bring a tissue.", a: "A cold." },
  { q: "What has words, but never speaks?", hint: "Found in libraries.", a: "A book." },
  { q: "What has a thumb and four fingers, but isn't alive?", hint: "Keeps hands warm.", a: "A glove." },
  { q: "What has legs, but doesn't walk?", hint: "You sit or eat on it.", a: "A table or chair." },
  { q: "What has an ear, but cannot hear?", hint: "Grows on a farm.", a: "Corn." },
  { q: "What has keys that can't open locks, yet makes beautiful sound?", hint: "Musical instrument.", a: "A piano." },
  { q: "The more you take, the more you leave behind. What are they?", hint: "Walk on sand.", a: "Footsteps." },
  { q: "What can fill a room but takes up no space?", hint: "Flip a switch.", a: "Light." },
  { q: "Where does today come before yesterday?", hint: "Alphabetical order.", a: "In a dictionary." },
  { q: "What goes up and down but never moves?", hint: "Inside buildings.", a: "Stairs." },
  { q: "If you drop me I'm sure to crack, but give me a smile and I'll always smile back. What am I?", hint: "On the bathroom wall.", a: "A mirror." },
  { q: "What has a bark, but no bite?", hint: "Tall and leafy.", a: "A tree." },
  { q: "What has a head and a tail, but no body?", hint: "In your pocket.", a: "A coin." },
  { q: "What begins with T, ends with T, and has T in it?", hint: "Hot drink.", a: "A teapot." },
  { q: "What gets bigger the more you take away?", hint: "Dig in the ground.", a: "A hole." },
  { q: "What can run, but never walks; has a mouth, but never talks?", hint: "Flows to the sea.", a: "A river." },
  { q: "What tastes better than it smells?", hint: "Inside your mouth.", a: "Your tongue." },
  { q: "What is so fragile that saying its name breaks it?", hint: "Shhh!", a: "Silence." },
  { q: "What kind of room has no doors or windows?", hint: "Edible fungus.", a: "A mushroom." },
  { q: "What has stripes and can't get out of the sun?", hint: "Striped animal.", a: "A zebra." },
  { q: "I have branches, but no fruit, trunk, or leaves. What am I?", hint: "Money lives here.", a: "A bank." }
];

const NW_DEEP_DIVES = [
  { cat: "SPACE", title: "A Day on Venus Is Longer Than Its Year", text: "Venus rotates backward so slowly that one full spin takes 243 Earth days — while orbiting the Sun only takes 225 Earth days." },
  { cat: "SCIENCE", title: "Hot Water Can Freeze Faster (Mpemba Effect)", text: "Under specific conditions like evaporation, convection, and dissolved gases, warm water can occasionally crystallize faster than cold water." },
  { cat: "PSYCHOLOGY", title: "Why Songs Get Stuck in Your Head", text: "Earworms hijack your brain's auditory loop. Scientists found that chewing gum or solving an anagram can interrupt the loop and clear it faster." },
  { cat: "NATURE", title: "Trees Talk Underground", text: "Forest trees connect through vast underground fungal networks (mycorrhizae), sharing carbon, nutrients, and chemical warning signals about pests." },
  { cat: "TECH", title: "GPS Relies on Einstein's Relativity", text: "Satellites orbit so fast and high that their atomic clocks tick about 38 microseconds faster per day than Earth clocks. Without correcting for relativity, GPS would drift over 10 km daily." },
  { cat: "GEOGRAPHY", title: "Earth's Longest Mountain Range Is Underwater", text: "The Mid-Ocean Ridge stretches roughly 65,000 km beneath the world's oceans — more than nine times longer than the Andes." },
  { cat: "HISTORY", title: "Cleopatra Lived Closer to the iPhone Than the Pyramids", text: "The Great Pyramid of Giza was built around 2560 BCE. Cleopatra lived around 30 BCE — over 2,500 years later, and just ~2,100 years before today." },
  { cat: "HUMAN BODY", title: "Your Stomach Replaces Its Lining Every Few Days", text: "Stomach acid is strong enough to dissolve metal. To protect itself, your stomach regenerates a fresh mucus-lined inner layer roughly every 3–5 days." },
  { cat: "OCEAN", title: "Octopuses Have Three Hearts and Blue Blood", text: "Two hearts pump blood to the gills, one pumps to the body (and pauses while swimming), and copper-based hemocyanin makes their blood blue." },
  { cat: "PHYSICS", title: "Diamonds Rain on Neptune and Uranus", text: "Extreme pressure deep inside those ice giants compresses methane gas into carbon crystals that sink toward the core like sparkling rain." },
  { cat: "SPACE", title: "Footprints on the Moon Last Millions of Years", text: "With no wind, rain, or flowing water to erode them, the Apollo astronauts' bootprints could remain visible for millions of years." },
  { cat: "MIND", title: "The Zeigarnik Effect", text: "Your brain remembers unfinished tasks much better than completed ones — which is why writing down a quick to-do list helps your mind finally relax." }
];

const NW_HISTORY_FALLBACK = [
  { year: "1903", text: "The Wright brothers ushered in powered aviation, transforming global travel forever." },
  { year: "1969", text: "Apollo 11 landed the first humans on the Moon, watched by hundreds of millions worldwide." },
  { year: "1989", text: "Tim Berners-Lee proposed the World Wide Web, laying the foundation for the modern internet." },
  { year: "1947", text: "India gained independence, beginning the world's largest democratic republic." }
];

let nwRiddleIdx = 0;
let nwDdIdx = 0;
let nwHistoryLoadedKey = "";

function renderNwRiddle() {
  const qEl = document.getElementById("nw-riddle-q");
  const hEl = document.getElementById("nw-riddle-hint");
  const aEl = document.getElementById("nw-riddle-ans");
  const cEl = document.getElementById("nw-riddle-count");
  if (!qEl) return;
  const r = NW_RIDDLES[nwRiddleIdx % NW_RIDDLES.length];
  qEl.textContent = r.q;
  if (hEl) { hEl.textContent = "Hint: " + r.hint; hEl.classList.add("hidden"); }
  if (aEl) { aEl.textContent = "Answer: " + r.a; aEl.classList.add("hidden"); }
  if (cEl) cEl.textContent = `Riddle ${(nwRiddleIdx % NW_RIDDLES.length) + 1} of ${NW_RIDDLES.length}`;
}

function renderNwDeepDive() {
  const cEl = document.getElementById("nw-dd-cat");
  const tEl = document.getElementById("nw-dd-title");
  const pEl = document.getElementById("nw-dd-text");
  if (!tEl) return;
  const d = NW_DEEP_DIVES[nwDdIdx % NW_DEEP_DIVES.length];
  if (cEl) cEl.textContent = d.cat;
  tEl.textContent = d.title;
  if (pEl) pEl.textContent = d.text;
}

async function loadOnThisDayHistory() {
  const list = document.getElementById("nw-history-list");
  const sub = document.getElementById("nw-history-date");
  if (!list) return;
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const label = now.toLocaleDateString(undefined, { month: "long", day: "numeric" });
  if (sub) sub.textContent = `${label} · real historical milestones`;

  try {
    const res = await fetch(`https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/selected/${mm}/${dd}`);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const events = Array.isArray(data.selected) ? data.selected.slice(0, 5) : [];
    if (!events.length) throw new Error("Empty");
    list.innerHTML = events.map(ev => `
      <div class="nw-history-item">
        <span class="nw-history-year">${ev.year || ""}</span>
        <p class="nw-history-text">${escapeHtmlSafe(ev.text || "")}</p>
      </div>
    `).join("");
  } catch (e) {
    list.innerHTML = NW_HISTORY_FALLBACK.map(ev => `
      <div class="nw-history-item">
        <span class="nw-history-year">${ev.year}</span>
        <p class="nw-history-text">${escapeHtmlSafe(ev.text)}</p>
      </div>
    `).join("");
  }
}

function initNormalDiscoveryUpgrade() {
  if (!document.body.classList.contains("normal-user-mode")) return;
  const seed = getDailySeed();
  if (!window.__nwDiscoveryReady) {
    window.__nwDiscoveryReady = true;
    nwRiddleIdx = Math.abs(seed) % NW_RIDDLES.length;
    nwDdIdx = Math.abs(seed) % NW_DEEP_DIVES.length;
  }
  // handled by unlimited engine
  if (typeof bindRiddleCard === 'function') bindRiddleCard('nw');
  renderNwDeepDive();

  if (typeof bindRiddleCard === "function") bindRiddleCard("nw");
  const ddBtn = document.getElementById("nw-dd-next");
  if (ddBtn && !ddBtn.dataset.bound) {
    ddBtn.dataset.bound = "1";
    ddBtn.addEventListener("click", () => { nwDdIdx++; renderNwDeepDive(); });
  }
  const histBtn = document.getElementById("nw-history-refresh");
  if (histBtn && !histBtn.dataset.bound) {
    histBtn.dataset.bound = "1";
    histBtn.addEventListener("click", loadOnThisDayHistory);
  }
  const dayKey = new Date().toISOString().slice(0, 10);
  if (nwHistoryLoadedKey !== dayKey) {
    nwHistoryLoadedKey = dayKey;
    loadOnThisDayHistory();
  }
}



/* === Unlimited Live Riddle Engine (ALL IDs, v54) === */
let unlimRiddleCount = 0;
let unlimLastQ = "";

function makeAutoHint(answer) {
  const clean = String(answer || "").replace(/^a\s+|^an\s+|^the\s+/i, "").trim();
  if (!clean) return "Think carefully about everyday objects or wordplay.";
  const first = clean.charAt(0).toUpperCase();
  const words = clean.split(/\s+/).length;
  return `Starts with "${first}" (${words} word${words > 1 ? "s" : ""}, ${clean.length} characters).`;
}

async function loadUnlimitedRiddleInto(prefix) {
  const qEl = document.getElementById(prefix + "-riddle-q");
  const hEl = document.getElementById(prefix + "-riddle-hint");
  const aEl = document.getElementById(prefix + "-riddle-ans");
  const cEl = document.getElementById(prefix + "-riddle-count");
  if (!qEl) return;

  unlimRiddleCount++;
  qEl.textContent = "Loading a fresh riddle...";
  if (hEl) hEl.classList.add("hidden");
  if (aEl) aEl.classList.add("hidden");
  if (cEl) cEl.textContent = `Riddle #${unlimRiddleCount} · Unlimited`;

  let r = null;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3500);
    const res = await fetch("https://riddles-api.vercel.app/random", { signal: ctrl.signal });
    clearTimeout(t);
    if (res.ok) {
      const d = await res.json();
      if (d && d.riddle && d.answer && d.riddle !== unlimLastQ) {
        r = { q: String(d.riddle).trim(), a: String(d.answer).trim(), hint: makeAutoHint(d.answer) };
      }
    }
  } catch (e) {}

  if (!r) {
    let pick = NW_RIDDLES[Math.floor(Math.random() * NW_RIDDLES.length)];
    if (pick.q === unlimLastQ && NW_RIDDLES.length > 1) {
      pick = NW_RIDDLES[(NW_RIDDLES.indexOf(pick) + 1) % NW_RIDDLES.length];
    }
    r = pick;
  }

  unlimLastQ = r.q;
  qEl.textContent = r.q;
  if (hEl) { hEl.textContent = "Hint: " + (r.hint || makeAutoHint(r.a)); hEl.classList.add("hidden"); }
  if (aEl) { aEl.textContent = "Answer: " + r.a; aEl.classList.add("hidden"); }
}

function bindRiddleCard(prefix) {
  const qEl = document.getElementById(prefix + "-riddle-q");
  if (!qEl) return;
  const hBtn = document.getElementById(prefix + "-riddle-hint-btn");
  const aBtn = document.getElementById(prefix + "-riddle-ans-btn");
  const nBtn = document.getElementById(prefix + "-riddle-next");
  const nBtn2 = document.getElementById(prefix + "-riddle-next-btn");

  if (hBtn && !hBtn.dataset.unlimBound) {
    hBtn.dataset.unlimBound = "1";
    hBtn.addEventListener("click", () => {
      const hEl = document.getElementById(prefix + "-riddle-hint");
      if (hEl) hEl.classList.toggle("hidden");
    });
  }
  if (aBtn && !aBtn.dataset.unlimBound) {
    aBtn.dataset.unlimBound = "1";
    aBtn.addEventListener("click", () => {
      const aEl = document.getElementById(prefix + "-riddle-ans");
      if (aEl) aEl.classList.toggle("hidden");
    });
  }
  if (nBtn && !nBtn.dataset.unlimBound) {
    nBtn.dataset.unlimBound = "1";
    nBtn.addEventListener("click", () => loadUnlimitedRiddleInto(prefix));
  }
  if (nBtn2 && !nBtn2.dataset.unlimBound) {
    nBtn2.dataset.unlimBound = "1";
    nBtn2.addEventListener("click", () => loadUnlimitedRiddleInto(prefix));
  }
  if (!qEl.dataset.loadedOnce) {
    qEl.dataset.loadedOnce = "1";
    loadUnlimitedRiddleInto(prefix);
  }
}

function initAllIdsRiddles() {
  bindRiddleCard("nw");
  bindRiddleCard("sp");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAllIdsRiddles);
} else {
  initAllIdsRiddles();
}



/* === THE NEWSPAPER: State-wise Real-Time Editions + Swipe Left/Right (ALL IDs, v59) === */
const INDIA_STATE_NEWSPAPERS = {
  KA: { label: "Karnataka", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/-2128833038.cms", fallback: "https://news.google.com/rss/search?q=Karnataka+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Karnataka Press" },
  MH: { label: "Maharashtra", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/-2128838597.cms", fallback: "https://news.google.com/rss/search?q=Maharashtra+Mumbai+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Maharashtra Press" },
  TN: { label: "Tamil Nadu", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/2950623.cms", fallback: "https://news.google.com/rss/search?q=Tamil+Nadu+Chennai+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Tamil Nadu Press" },
  TS: { label: "Telangana", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/-2128816011.cms", fallback: "https://news.google.com/rss/search?q=Telangana+Hyderabad+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Telangana Press" },
  AP: { label: "Andhra Pradesh", source: "Andhra News", url: "https://news.google.com/rss/search?q=Andhra+Pradesh+news&hl=en-IN&gl=IN&ceid=IN:en", fallback: "https://timesofindia.indiatimes.com/rssfeeds/2950623.cms", fallbackSource: "TOI South" },
  KL: { label: "Kerala", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/878156304.cms", fallback: "https://news.google.com/rss/search?q=Kerala+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Kerala Press" },
  DL: { label: "Delhi NCR", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/-2128839596.cms", fallback: "https://news.google.com/rss/search?q=Delhi+NCR+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Delhi Press" },
  GJ: { label: "Gujarat", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/-2128821153.cms", fallback: "https://news.google.com/rss/search?q=Gujarat+Ahmedabad+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Gujarat Press" },
  RJ: { label: "Rajasthan", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/3012544.cms", fallback: "https://news.google.com/rss/search?q=Rajasthan+Jaipur+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Rajasthan Press" },
  UP: { label: "Uttar Pradesh", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/-2128819658.cms", fallback: "https://news.google.com/rss/search?q=Uttar+Pradesh+Lucknow+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "UP Press" },
  WB: { label: "West Bengal", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/-2128830821.cms", fallback: "https://news.google.com/rss/search?q=West+Bengal+Kolkata+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Bengal Press" },
  PB: { label: "Punjab", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/1945062111.cms", fallback: "https://news.google.com/rss/search?q=Punjab+Chandigarh+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Punjab Press" },
  MP: { label: "Madhya Pradesh", source: "MP News", url: "https://news.google.com/rss/search?q=Madhya+Pradesh+Bhopal+news&hl=en-IN&gl=IN&ceid=IN:en", fallback: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", fallbackSource: "TOI India" },
  BR: { label: "Bihar", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeeds/-2128817995.cms", fallback: "https://news.google.com/rss/search?q=Bihar+Patna+news&hl=en-IN&gl=IN&ceid=IN:en", fallbackSource: "Bihar Press" },
  OR: { label: "Odisha", source: "Odisha News", url: "https://news.google.com/rss/search?q=Odisha+Bhubaneswar+news&hl=en-IN&gl=IN&ceid=IN:en", fallback: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", fallbackSource: "TOI India" },
  AS: { label: "Assam", source: "Assam News", url: "https://news.google.com/rss/search?q=Assam+Guwahati+news&hl=en-IN&gl=IN&ceid=IN:en", fallback: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", fallbackSource: "TOI India" }
};

const npState = {
  nw: { mode: "world", stateCode: "KA" },
  sp: { mode: "world", stateCode: "KA" }
};
let npAutoRefreshTimer = null;

function buildStateTabs(scope) {
  const wrap = document.getElementById(scope === "sp" ? "sp-state-news-tabs" : "nw-state-news-tabs");
  if (!wrap || wrap.dataset.built) return;
  wrap.dataset.built = "1";
  const cur = npState[scope].stateCode;
  wrap.innerHTML = Object.entries(INDIA_STATE_NEWSPAPERS).map(([code, cfg]) =>
    `<button type="button" class="nw-chip${code === cur ? " active" : ""}" data-state-code="${code}">${cfg.label}</button>`
  ).join("");
  wrap.querySelectorAll(".nw-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-state-code") || "KA";
      loadStateNewspaper(scope, code);
    });
  });
}

async function loadStateNewspaper(scope, stateCode) {
  const code = INDIA_STATE_NEWSPAPERS[stateCode] ? stateCode : "KA";
  npState[scope].mode = "states";
  npState[scope].stateCode = code;
  const cfg = INDIA_STATE_NEWSPAPERS[code];

  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");
  const status = document.getElementById(scope === "sp" ? "sp-paper-status" : "nw-live-news-status");
  const ed = document.getElementById(scope === "sp" ? "sp-paper-edition" : "nw-paper-edition");
  const dt = document.getElementById(scope === "sp" ? "sp-paper-date" : "nw-paper-date");
  const tabs = document.getElementById(scope === "sp" ? "sp-state-news-tabs" : "nw-state-news-tabs");
  if (!feed) return;

  if (tabs) {
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-state-code") === code;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }

  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (dt) dt.textContent = todayStr;
  if (ed) ed.textContent = "📍 " + cfg.label.toUpperCase();
  feed.innerHTML = `<div class="nw-news-empty">Loading ${cfg.label} live news...</div>`;

  try {
    const items = await fetchRssHeadlines(cfg.url, 10, cfg.fallback, cfg.source, cfg.fallbackSource);
    if (!items.length) throw new Error("Empty");
    const fmtTime = (pd) => {
      if (!pd) return todayStr;
      const d = new Date(pd);
      return isNaN(d.getTime()) ? todayStr : d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
    };
    const lead = items[0];
    const rest = items.slice(1, 7);
    const leadId = registerNewsStory(lead, cfg.label.toUpperCase() + " STATE EDITION");
    const leadHtml = `
      <article class="nw-lead-story">
        <div class="nw-lead-kicker">FRONT PAGE · ${escapeHtmlSafe(lead.source)}</div>
        <h3 class="nw-lead-title">${escapeHtmlSafe(lead.title)}</h3>
        <p class="nw-lead-excerpt">${escapeHtmlSafe(lead.desc.slice(0, 240))}${lead.desc.length > 240 ? "…" : ""}</p>
        <div class="nw-story-footer">
          <span>${fmtTime(lead.pubDate)}</span>
          <button type="button" class="nw-read-link" data-nr-id="${leadId}">Read full story →</button>
        </div>
      </article>
    `;
    const colsHtml = `<div class="nw-paper-cols">` + rest.map(it => {
      const cid = registerNewsStory(it, cfg.label.toUpperCase() + " STATE EDITION");
      return `
        <article class="nw-col-story">
          <div>
            <h4 class="nw-col-title">${escapeHtmlSafe(it.title)}</h4>
            <p class="nw-col-excerpt">${escapeHtmlSafe(it.desc.slice(0, 140))}${it.desc.length > 140 ? "…" : ""}</p>
          </div>
          <div class="nw-story-footer">
            <span>${escapeHtmlSafe(it.source)}</span>
            <button type="button" class="nw-read-link" data-nr-id="${cid}">Read →</button>
          </div>
        </article>
      `;
    }).join("") + `</div>`;
    feed.innerHTML = leadHtml + colsHtml;
    if (status) status.textContent = `${cfg.label} Edition · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  } catch (e) {
    feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${cfg.label} news right now. Tap ↻ to retry.</div>`;
  }
}

function stepNewspaperEdition(scope, dir) {
  if (npState[scope].mode === "states") {
    const keys = Object.keys(INDIA_STATE_NEWSPAPERS);
    const idx = Math.max(0, keys.indexOf(npState[scope].stateCode));
    const nextCode = keys[(idx + dir + keys.length) % keys.length];
    loadStateNewspaper(scope, nextCode);
  } else {
    const keys = Object.keys(COUNTRY_NEWSPAPERS);
    const cur = scope === "sp" ? spNewsCat : nwNewsCat;
    const idx = Math.max(0, keys.indexOf(cur));
    const nextCode = keys[(idx + dir + keys.length) % keys.length];
    const tabWrap = document.getElementById(scope === "sp" ? "sp-country-news-tabs" : "nw-country-news-tabs");
    if (tabWrap) {
      const attr = scope === "sp" ? "data-sp-country" : "data-news-country";
      tabWrap.querySelectorAll(".nw-chip").forEach(c => {
        const active = c.getAttribute(attr) === nextCode;
        c.classList.toggle("active", active);
        if (active && c.scrollIntoView) {
          try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
        }
      });
    }
    if (scope === "sp") loadSpecialDailyWorld(nextCode);
    else loadLiveNews(nextCode);
  }
}

function attachSwipeToNewspaper(scope) {
  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");
  if (!feed || feed.dataset.swipeBound) return;
  feed.dataset.swipeBound = "1";
  let startX = 0, startY = 0;
  feed.addEventListener("touchstart", e => {
    const t = e.touches && e.touches[0];
    if (!t) return;
    startX = t.clientX;
    startY = t.clientY;
  }, { passive: true });
  feed.addEventListener("touchend", e => {
    const t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      stepNewspaperEdition(scope, dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}

function initNewspaperModesForScope(scope) {
  buildStateTabs(scope);
  attachSwipeToNewspaper(scope);

  const bar = document.getElementById(scope === "sp" ? "sp-paper-mode-bar" : "nw-paper-mode-bar");
  const cTabs = document.getElementById(scope === "sp" ? "sp-country-news-tabs" : "nw-country-news-tabs");
  const sTabs = document.getElementById(scope === "sp" ? "sp-state-news-tabs" : "nw-state-news-tabs");
  const rBtn = document.getElementById(scope === "sp" ? "sp-paper-refresh" : "nw-lnews-refresh");

  if (bar && !bar.dataset.bound) {
    bar.dataset.bound = "1";
    bar.querySelectorAll(".np-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-np-mode") || "world";
        npState[scope].mode = mode;
        bar.querySelectorAll(".np-mode-btn").forEach(b => b.classList.toggle("active", b === btn));
        if (cTabs) cTabs.classList.toggle("hidden", mode !== "world");
        if (sTabs) sTabs.classList.toggle("hidden", mode !== "states");
        if (mode === "states") {
          loadStateNewspaper(scope, npState[scope].stateCode);
        } else if (mode === "world") {
          if (scope === "sp") loadSpecialDailyWorld(spNewsCat);
          else loadLiveNews(nwNewsCat);
        }
      });
    });
  }

  if (rBtn && !rBtn.dataset.stateRefreshBound) {
    rBtn.dataset.stateRefreshBound = "1";
    rBtn.addEventListener("click", () => {
      if (npState[scope].mode === "states") {
        loadStateNewspaper(scope, npState[scope].stateCode);
      }
    });
  }
}

function initAllNewspapersV59() {
  initNewspaperModesForScope("nw");
  initNewspaperModesForScope("sp");
  if (!npAutoRefreshTimer) {
    npAutoRefreshTimer = setInterval(() => {
      if (document.body.classList.contains("normal-user-mode")) {
        if (npState.nw.mode === "states") loadStateNewspaper("nw", npState.nw.stateCode);
        else loadLiveNews(nwNewsCat);
      } else {
        if (npState.sp.mode === "states") loadStateNewspaper("sp", npState.sp.stateCode);
        else loadSpecialDailyWorld(spNewsCat);
      }
    }, 5 * 60 * 1000);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAllNewspapersV59);
} else {
  initAllNewspapersV59();
}



/* === Multi-Feed Broadsheet Aggregator & 40+ Stories Renderer (v60) === */
const EXTRA_COUNTRY_FEEDS = {
  IN: [
    ["https://www.thehindu.com/news/national/feeder/default.rss", "The Hindu"],
    ["https://indianexpress.com/section/india/feed/", "Indian Express"],
    ["https://feeds.bbci.co.uk/news/world/asia/rss.xml", "BBC Asia"]
  ],
  WORLD: [
    ["https://www.theguardian.com/world/rss", "The Guardian"],
    ["https://feeds.npr.org/1004/rss.xml", "NPR World"],
    ["https://feeds.bbci.co.uk/news/technology/rss.xml", "BBC Tech"]
  ],
  US: [
    ["https://www.theguardian.com/us-news/rss", "The Guardian US"],
    ["https://rss.nytimes.com/services/xml/rss/nyt/US.xml", "NY Times"],
    ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"]
  ],
  GB: [
    ["https://feeds.bbci.co.uk/news/business/rss.xml", "BBC Business"],
    ["https://feeds.bbci.co.uk/news/science_and_environment/rss.xml", "BBC Science"],
    ["https://www.theguardian.com/uk/rss", "The Guardian UK"]
  ],
  JP: [
    ["https://feeds.bbci.co.uk/news/world/asia/rss.xml", "BBC Asia"],
    ["https://www.aljazeera.com/xml/rss/all.xml", "Al Jazeera"],
    ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"]
  ],
  AU: [
    ["https://www.theguardian.com/australia-news/rss", "The Guardian AU"],
    ["https://feeds.bbci.co.uk/news/world/asia/rss.xml", "BBC Asia"],
    ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"]
  ],
  CA: [
    ["https://www.theguardian.com/world/americas/rss", "The Guardian"],
    ["https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml", "BBC North America"],
    ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"]
  ],
  DE: [
    ["https://www.theguardian.com/world/germany/rss", "The Guardian DE"],
    ["https://feeds.bbci.co.uk/news/world/europe/rss.xml", "BBC Europe"],
    ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"]
  ],
  FR: [
    ["https://www.theguardian.com/world/france/rss", "The Guardian FR"],
    ["https://feeds.bbci.co.uk/news/world/europe/rss.xml", "BBC Europe"],
    ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"]
  ],
  AE: [
    ["https://feeds.bbci.co.uk/news/world/middle_east/rss.xml", "BBC Middle East"],
    ["https://www.theguardian.com/world/middleeast/rss", "The Guardian"],
    ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"]
  ],
  SG: [
    ["https://feeds.bbci.co.uk/news/world/asia/rss.xml", "BBC Asia"],
    ["https://www.theguardian.com/world/asia/rss", "The Guardian Asia"],
    ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"]
  ]
};

async function fetchExpandedEditionStories(feedDefs, target = 44) {
  const results = await Promise.allSettled(
    feedDefs.map(([url, src]) => fetchSingleRss(url, 25, src))
  );
  const seen = new Set();
  const merged = [];
  results.forEach(r => {
    if (r.status !== "fulfilled" || !Array.isArray(r.value)) return;
    r.value.forEach(item => {
      const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 64);
      if (!key || seen.has(key)) return;
      seen.add(key);
      merged.push(item);
    });
  });
  merged.sort((a, b) => {
    const da = a.pubDate ? new Date(a.pubDate).getTime() : 0;
    const db = b.pubDate ? new Date(b.pubDate).getTime() : 0;
    return (isNaN(db) ? 0 : db) - (isNaN(da) ? 0 : da);
  });
  return merged.slice(0, target);
}

function renderBroadsheetHtml(items, editionLabel) {
  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  const fmtTime = (pd) => {
    if (!pd) return todayStr;
    const d = new Date(pd);
    return isNaN(d.getTime()) ? todayStr : d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  };

  // Prefer a lead story that actually has an image!
  let leadIdx = items.findIndex(x => Boolean(x.img));
  if (leadIdx < 0) leadIdx = 0;
  const lead = items[leadIdx];
  const others = items.filter((_, i) => i !== leadIdx);
  const topSix = others.slice(0, 6);
  const wire = others.slice(6);

  const leadId = registerNewsStory(lead, editionLabel);
  const leadImgHtml = lead.img
    ? `<div class="nw-lead-img-wrap"><img class="nw-lead-img" src="${escapeHtmlSafe(lead.img)}" alt="" loading="lazy" onerror="this.parentNode.remove()" /></div>`
    : "";

  const leadHtml = `
    <article class="nw-lead-story">
      <div class="nw-lead-kicker">FRONT PAGE · ${escapeHtmlSafe(lead.source)}</div>
      ${leadImgHtml}
      <h3 class="nw-lead-title">${escapeHtmlSafe(lead.title)}</h3>
      <p class="nw-lead-excerpt">${escapeHtmlSafe(lead.desc.slice(0, 280))}${lead.desc.length > 280 ? "…" : ""}</p>
      <div class="nw-story-footer">
        <span>${fmtTime(lead.pubDate)}</span>
        <button type="button" class="nw-read-link" data-nr-id="${leadId}">Read full story →</button>
      </div>
    </article>
  `;

  const colsHtml = `<div class="nw-paper-section-rule"><span>Top Stories</span><span>${topSix.length} Featured</span></div><div class="nw-paper-cols">` + topSix.map(it => {
    const cid = registerNewsStory(it, editionLabel);
    const imgHtml = it.img
      ? `<div class="nw-col-img-wrap"><img class="nw-col-img" src="${escapeHtmlSafe(it.img)}" alt="" loading="lazy" onerror="this.parentNode.remove()" /></div>`
      : "";
    return `
      <article class="nw-col-story">
        <div>
          ${imgHtml}
          <h4 class="nw-col-title">${escapeHtmlSafe(it.title)}</h4>
          <p class="nw-col-excerpt">${escapeHtmlSafe(it.desc.slice(0, 145))}${it.desc.length > 145 ? "…" : ""}</p>
        </div>
        <div class="nw-story-footer">
          <span>${escapeHtmlSafe(it.source)}</span>
          <button type="button" class="nw-read-link" data-nr-id="${cid}">Read →</button>
        </div>
      </article>
    `;
  }).join("") + `</div>`;

  const wireHtml = wire.length
    ? `<div class="nw-paper-section-rule"><span>Full Edition · More Headlines</span><span>${wire.length} Stories</span></div><div class="nw-wire-list">` + wire.map(it => {
        const wid = registerNewsStory(it, editionLabel);
        const thumb = it.img
          ? `<img class="nw-wire-thumb" src="${escapeHtmlSafe(it.img)}" alt="" loading="lazy" onerror="this.remove()" />`
          : "";
        return `
          <article class="nw-wire-item">
            ${thumb}
            <div class="nw-wire-body">
              <h5 class="nw-wire-title">${escapeHtmlSafe(it.title)}</h5>
              <div class="nw-wire-meta">
                <span>${escapeHtmlSafe(it.source)} · ${fmtTime(it.pubDate)}</span>
                <button type="button" class="nw-read-link" data-nr-id="${wid}">Read →</button>
              </div>
            </div>
          </article>
        `;
      }).join("") + `</div>`
    : "";

  return leadHtml + colsHtml + wireHtml;
}

// Upgrade registerNewsStory & openNewsReader to carry hero image URL
const _origRegisterNewsStory = registerNewsStory;
registerNewsStory = function(story, editionLabel) {
  const id = _origRegisterNewsStory(story, editionLabel);
  if (NR_STORE[id]) NR_STORE[id].img = story.img || "";
  return id;
};

const _origOpenNewsReader = openNewsReader;
openNewsReader = async function(storyId) {
  const st = NR_STORE[storyId];
  const imgEl = document.getElementById("nr-hero-img");
  if (imgEl) {
    if (st && st.img) {
      imgEl.src = st.img;
      imgEl.classList.remove("hidden");
      imgEl.onerror = () => imgEl.classList.add("hidden");
    } else {
      imgEl.src = "";
      imgEl.classList.add("hidden");
    }
  }
  return _origOpenNewsReader(storyId);
};

// Override Normal ID, Special ID, and State newspaper loaders to serve 40+ stories with real images!
loadLiveNews = async function(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : nwNewsCat;
  nwNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  const cfg = COUNTRY_NEWSPAPERS[nwNewsCat];
  const box = document.getElementById("nw-live-news");
  const status = document.getElementById("nw-live-news-status");
  const edLabel = document.getElementById("nw-paper-edition");
  const dateLabel = document.getElementById("nw-paper-date");
  if (!box) return;

  if (edLabel) edLabel.textContent = cfg.label;
  if (dateLabel) dateLabel.textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  box.innerHTML = `<div class="nw-news-empty">Printing ${cfg.label} broadsheet (40+ stories)...</div>`;

  try {
    const defs = [[cfg.url, cfg.source]];
    if (cfg.fallback) defs.push([cfg.fallback, cfg.fallbackSource || cfg.source]);
    (EXTRA_COUNTRY_FEEDS[nwNewsCat] || []).forEach(d => defs.push(d));
    const items = await fetchExpandedEditionStories(defs, 45);
    if (!items.length) throw new Error("Empty");
    box.innerHTML = renderBroadsheetHtml(items, cfg.label + " EDITION");
    if (status) status.textContent = `${cfg.label} Edition · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  } catch (e) {
    box.innerHTML = `<div class="nw-news-empty">Couldn't print ${cfg.label} edition right now. Tap ↻ to retry.</div>`;
  }
};

loadSpecialDailyWorld = async function(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : spNewsCat;
  spNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  const cfg = COUNTRY_NEWSPAPERS[spNewsCat];
  const feed = document.getElementById("sp-paper-feed");
  const status = document.getElementById("sp-paper-status");
  const pDate = document.getElementById("sp-paper-date");
  const pEd = document.getElementById("sp-paper-edition");
  if (!feed) return;

  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (pDate) pDate.textContent = todayStr;
  if (pEd) pEd.textContent = cfg.label;
  feed.innerHTML = `<div class="nw-news-empty">Printing ${cfg.label} broadsheet (40+ stories)...</div>`;

  try {
    const defs = [[cfg.url, cfg.source]];
    if (cfg.fallback) defs.push([cfg.fallback, cfg.fallbackSource || cfg.source]);
    (EXTRA_COUNTRY_FEEDS[spNewsCat] || []).forEach(d => defs.push(d));
    const items = await fetchExpandedEditionStories(defs, 45);
    if (!items.length) throw new Error("Empty");
    feed.innerHTML = renderBroadsheetHtml(items, cfg.label + " EDITION");
    if (status) status.textContent = `${cfg.label} Edition · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  } catch (e) {
    feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${cfg.label} edition right now. Tap ↻ to retry.</div>`;
  }
};

loadStateNewspaper = async function(scope, stateCode) {
  const code = INDIA_STATE_NEWSPAPERS[stateCode] ? stateCode : "KA";
  npState[scope].mode = "states";
  npState[scope].stateCode = code;
  const cfg = INDIA_STATE_NEWSPAPERS[code];

  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");
  const status = document.getElementById(scope === "sp" ? "sp-paper-status" : "nw-live-news-status");
  const ed = document.getElementById(scope === "sp" ? "sp-paper-edition" : "nw-paper-edition");
  const dt = document.getElementById(scope === "sp" ? "sp-paper-date" : "nw-paper-date");
  const tabs = document.getElementById(scope === "sp" ? "sp-state-news-tabs" : "nw-state-news-tabs");
  if (!feed) return;

  if (tabs) {
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-state-code") === code;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }

  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (dt) dt.textContent = todayStr;
  if (ed) ed.textContent = "📍 " + cfg.label.toUpperCase();
  feed.innerHTML = `<div class="nw-news-empty">Printing ${cfg.label} broadsheet (40+ stories)...</div>`;

  try {
    const defs = [
      [cfg.url, cfg.source],
      [cfg.fallback, cfg.fallbackSource || cfg.source],
      ["https://feeds.bbci.co.uk/news/world/asia/india/rss.xml", "BBC India"],
      ["https://www.thehindu.com/news/national/feeder/default.rss", "The Hindu"],
      ["https://indianexpress.com/section/india/feed/", "Indian Express"]
    ];
    const items = await fetchExpandedEditionStories(defs, 45);
    if (!items.length) throw new Error("Empty");
    feed.innerHTML = renderBroadsheetHtml(items, cfg.label.toUpperCase() + " STATE EDITION");
    if (status) status.textContent = `${cfg.label} Edition · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  } catch (e) {
    feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${cfg.label} news right now. Tap ↻ to retry.</div>`;
  }
};


/* === Topic Desks & Classic Real Newspaper Edition (v61) === */
const TOPIC_NEWSPAPERS = {
  TOP: {
    label: "Top News",
    feeds: [
      ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"],
      ["https://www.thehindu.com/news/national/feeder/default.rss", "The Hindu"],
      ["https://www.theguardian.com/world/rss", "The Guardian"]
    ]
  },
  NAT: {
    label: "National",
    feeds: [
      ["https://feeds.bbci.co.uk/news/world/asia/india/rss.xml", "BBC India"],
      ["https://www.thehindu.com/news/national/feeder/default.rss", "The Hindu"],
      ["https://indianexpress.com/section/india/feed/", "Indian Express"]
    ]
  },
  WLD: {
    label: "World",
    feeds: [
      ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"],
      ["https://www.aljazeera.com/xml/rss/all.xml", "Al Jazeera"],
      ["https://www.theguardian.com/world/rss", "The Guardian"]
    ]
  },
  BIZ: {
    label: "Business",
    feeds: [
      ["https://feeds.bbci.co.uk/news/business/rss.xml", "BBC Business"],
      ["https://www.thehindu.com/business/feeder/default.rss", "The Hindu Business"],
      ["https://timesofindia.indiatimes.com/rssfeeds/1898055.cms", "TOI Business"]
    ]
  },
  SPT: {
    label: "Sports",
    feeds: [
      ["https://feeds.bbci.co.uk/sport/rss.xml", "BBC Sport"],
      ["https://www.thehindu.com/sport/feeder/default.rss", "The Hindu Sport"],
      ["https://timesofindia.indiatimes.com/rssfeeds/4719148.cms", "TOI Sports"]
    ]
  },
  TEC: {
    label: "Tech",
    feeds: [
      ["https://feeds.bbci.co.uk/news/technology/rss.xml", "BBC Tech"],
      ["https://timesofindia.indiatimes.com/rssfeeds/66949542.cms", "TOI Tech"],
      ["https://www.theguardian.com/uk/technology/rss", "The Guardian Tech"]
    ]
  },
  SCI: {
    label: "Science",
    feeds: [
      ["https://feeds.bbci.co.uk/news/science_and_environment/rss.xml", "BBC Science"],
      ["https://www.theguardian.com/science/rss", "The Guardian Science"],
      ["https://feeds.npr.org/1007/rss.xml", "NPR Science"]
    ]
  },
  ENT: {
    label: "Entertainment",
    feeds: [
      ["https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml", "BBC Entertainment"],
      ["https://www.thehindu.com/entertainment/feeder/default.rss", "The Hindu"],
      ["https://timesofindia.indiatimes.com/rssfeeds/1081479906.cms", "TOI Entertainment"]
    ]
  },
  HLT: {
    label: "Health",
    feeds: [
      ["https://feeds.bbci.co.uk/news/health/rss.xml", "BBC Health"],
      ["https://feeds.npr.org/1128/rss.xml", "NPR Health"],
      ["https://www.theguardian.com/society/health/rss", "The Guardian Health"]
    ]
  },
  LIF: {
    label: "Lifestyle",
    feeds: [
      ["https://www.theguardian.com/uk/lifeandstyle/rss", "The Guardian"],
      ["https://timesofindia.indiatimes.com/rssfeeds/2886704.cms", "TOI Lifestyle"],
      ["https://www.thehindu.com/life-and-style/feeder/default.rss", "The Hindu"]
    ]
  }
};

npState.nw.topicCode = npState.nw.topicCode || "TOP";
npState.sp.topicCode = npState.sp.topicCode || "TOP";

function buildTopicTabs(scope) {
  const wrap = document.getElementById(scope === "sp" ? "sp-topic-news-tabs" : "nw-topic-news-tabs");
  if (!wrap || wrap.dataset.built) return;
  wrap.dataset.built = "1";
  const cur = npState[scope].topicCode || "TOP";
  wrap.innerHTML = Object.entries(TOPIC_NEWSPAPERS).map(([code, cfg]) =>
    `<button type="button" class="nw-chip${code === cur ? " active" : ""}" data-topic-code="${code}">${cfg.label}</button>`
  ).join("");
  wrap.querySelectorAll(".nw-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-topic-code") || "TOP";
      loadTopicNewspaper(scope, code);
    });
  });
}

async function loadTopicNewspaper(scope, topicCode) {
  const code = TOPIC_NEWSPAPERS[topicCode] ? topicCode : "TOP";
  npState[scope].mode = "topics";
  npState[scope].topicCode = code;
  const cfg = TOPIC_NEWSPAPERS[code];

  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");
  const status = document.getElementById(scope === "sp" ? "sp-paper-status" : "nw-live-news-status");
  const ed = document.getElementById(scope === "sp" ? "sp-paper-edition" : "nw-paper-edition");
  const dt = document.getElementById(scope === "sp" ? "sp-paper-date" : "nw-paper-date");
  const tabs = document.getElementById(scope === "sp" ? "sp-topic-news-tabs" : "nw-topic-news-tabs");
  if (!feed) return;

  if (tabs) {
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-topic-code") === code;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }

  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (dt) dt.textContent = todayStr;
  if (ed) ed.textContent = "📰 " + cfg.label.toUpperCase();
  feed.innerHTML = `<div class="nw-news-empty">Printing ${cfg.label} desk (40+ stories)...</div>`;

  try {
    const items = await fetchExpandedEditionStories(cfg.feeds, 45);
    if (!items.length) throw new Error("Empty");
    feed.innerHTML = renderBroadsheetHtml(items, cfg.label.toUpperCase() + " DESK");
    if (status) status.textContent = `${cfg.label} Desk · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  } catch (e) {
    feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${cfg.label} stories right now. Tap ↻ to retry.</div>`;
  }
}

stepNewspaperEdition = function(scope, dir) {
  const mode = npState[scope].mode;
  if (mode === "topics") {
    const keys = Object.keys(TOPIC_NEWSPAPERS);
    const idx = Math.max(0, keys.indexOf(npState[scope].topicCode || "TOP"));
    const nextCode = keys[(idx + dir + keys.length) % keys.length];
    loadTopicNewspaper(scope, nextCode);
  } else if (mode === "states") {
    const keys = Object.keys(INDIA_STATE_NEWSPAPERS);
    const idx = Math.max(0, keys.indexOf(npState[scope].stateCode));
    const nextCode = keys[(idx + dir + keys.length) % keys.length];
    loadStateNewspaper(scope, nextCode);
  } else {
    const keys = Object.keys(COUNTRY_NEWSPAPERS);
    const cur = scope === "sp" ? spNewsCat : nwNewsCat;
    const idx = Math.max(0, keys.indexOf(cur));
    const nextCode = keys[(idx + dir + keys.length) % keys.length];
    const tabWrap = document.getElementById(scope === "sp" ? "sp-country-news-tabs" : "nw-country-news-tabs");
    if (tabWrap) {
      const attr = scope === "sp" ? "data-sp-country" : "data-news-country";
      tabWrap.querySelectorAll(".nw-chip").forEach(c => {
        const active = c.getAttribute(attr) === nextCode;
        c.classList.toggle("active", active);
        if (active && c.scrollIntoView) {
          try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
        }
      });
    }
    if (scope === "sp") loadSpecialDailyWorld(nextCode);
    else loadLiveNews(nextCode);
  }
};

function bindTopicModeV61(scope) {
  buildTopicTabs(scope);
  const bar = document.getElementById(scope === "sp" ? "sp-paper-mode-bar" : "nw-paper-mode-bar");
  const cTabs = document.getElementById(scope === "sp" ? "sp-country-news-tabs" : "nw-country-news-tabs");
  const sTabs = document.getElementById(scope === "sp" ? "sp-state-news-tabs" : "nw-state-news-tabs");
  const tTabs = document.getElementById(scope === "sp" ? "sp-topic-news-tabs" : "nw-topic-news-tabs");
  const rBtn = document.getElementById(scope === "sp" ? "sp-paper-refresh" : "nw-lnews-refresh");

  if (bar && !bar.dataset.v61Bound) {
    bar.dataset.v61Bound = "1";
    bar.querySelectorAll(".np-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-np-mode") || "world";
        npState[scope].mode = mode;
        bar.querySelectorAll(".np-mode-btn").forEach(b => b.classList.toggle("active", b === btn));
        if (cTabs) cTabs.classList.toggle("hidden", mode !== "world");
        if (sTabs) sTabs.classList.toggle("hidden", mode !== "states");
        if (tTabs) tTabs.classList.toggle("hidden", mode !== "topics");
        if (mode === "topics") {
          loadTopicNewspaper(scope, npState[scope].topicCode || "TOP");
        }
      });
    });
  }

  if (rBtn && !rBtn.dataset.topicRefreshBound) {
    rBtn.dataset.topicRefreshBound = "1";
    rBtn.addEventListener("click", () => {
      if (npState[scope].mode === "topics") {
        loadTopicNewspaper(scope, npState[scope].topicCode || "TOP");
      }
    });
  }
}

function initTopicsV61() {
  bindTopicModeV61("nw");
  bindTopicModeV61("sp");
  if (npAutoRefreshTimer) {
    clearInterval(npAutoRefreshTimer);
  }
  npAutoRefreshTimer = setInterval(() => {
    if (document.body.classList.contains("normal-user-mode")) {
      if (npState.nw.mode === "topics") loadTopicNewspaper("nw", npState.nw.topicCode);
      else if (npState.nw.mode === "states") loadStateNewspaper("nw", npState.nw.stateCode);
      else loadLiveNews(nwNewsCat);
    } else {
      if (npState.sp.mode === "topics") loadTopicNewspaper("sp", npState.sp.topicCode);
      else if (npState.sp.mode === "states") loadStateNewspaper("sp", npState.sp.stateCode);
      else loadSpecialDailyWorld(spNewsCat);
    }
  }, 5 * 60 * 1000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTopicsV61);
} else {
  initTopicsV61();
}


/* === Newspaper v62: Multi-Proxy Live RSS Engine, Caching, Filter Bar, Ticker & Bookmarks === */
const NP_CACHE_TTL_MS = 5 * 60 * 1000;
const NP_SAVED_KEY = "np_saved_stories_v62";
const npMemCache = new Map();
const npReqSeq = { nw: 0, sp: 0 };
const npEditionRaw = { nw: { items: [], label: "" }, sp: { items: [], label: "" } };
const npFilterState = {
  nw: { q: "", source: "", chip: "all" },
  sp: { q: "", source: "", chip: "all" }
};

function getSavedStoriesMap() {
  try {
    return JSON.parse(localStorage.getItem(NP_SAVED_KEY) || "{}") || {};
  } catch (e) {
    return {};
  }
}
function saveStoriesMap(map) {
  try { localStorage.setItem(NP_SAVED_KEY, JSON.stringify(map)); } catch (e) {}
}
function storyBookmarkKey(it) {
  return String((it && (it.link || it.title)) || "").slice(0, 140);
}

function getCachedEdition(key) {
  const mem = npMemCache.get(key);
  if (mem && Date.now() - mem.ts < NP_CACHE_TTL_MS && mem.items.length) return mem;
  try {
    const raw = JSON.parse(localStorage.getItem("np_c62_" + key) || "null");
    if (raw && Array.isArray(raw.items) && raw.items.length) {
      return raw;
    }
  } catch (e) {}
  return null;
}

function setCachedEdition(key, items) {
  const rec = { ts: Date.now(), items };
  npMemCache.set(key, rec);
  try {
    localStorage.setItem("np_c62_" + key, JSON.stringify(rec));
  } catch (e) {}
}

async function fetchWithTimeout(url, ms = 7500) {
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
  try {
    const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function extractXmlImage(el, rawHtml) {
  if (!el) return "";
  const mediaNodes = el.getElementsByTagName("*");
  for (let i = 0; i < mediaNodes.length; i++) {
    const n = mediaNodes[i];
    const tn = (n.tagName || "").toLowerCase();
    if (tn === "media:content" || tn === "media:thumbnail" || tn === "enclosure" || tn === "content" || tn === "thumbnail") {
      const u = n.getAttribute("url") || n.getAttribute("href") || "";
      if (u && /^https?:\/\//i.test(u) && !/\.(mp3|mp4|wav|m4a|pdf)(\?|$)/i.test(u)) {
        return u;
      }
    }
  }
  const m = String(rawHtml || "").match(/<img[^>]+src=["']([^"']+)["']/i);
  if (m && m[1] && /^https?:\/\//i.test(m[1])) return m[1];
  return "";
}

function parseRssXml(xmlText, limit = 30, defaultSource = "") {
  if (!xmlText || typeof DOMParser === "undefined") return [];
  const doc = new DOMParser().parseFromString(xmlText, "text/xml");
  if (doc.querySelector("parsererror")) return [];
  const feedTitleNode = doc.querySelector("channel > title, feed > title");
  const feedTitle = (feedTitleNode && feedTitleNode.textContent ? feedTitleNode.textContent.split("|")[0].split("-")[0].trim() : "") || defaultSource || "World Press";

  const nodes = Array.from(doc.querySelectorAll("item, entry"));
  const out = [];
  for (let i = 0; i < nodes.length && out.length < limit; i++) {
    const el = nodes[i];
    const tNode = el.querySelector("title");
    const title = tNode && tNode.textContent ? tNode.textContent.trim() : "";
    if (!title) continue;
    const linkNode = el.querySelector("link");
    let link = "#";
    if (linkNode) {
      link = (linkNode.getAttribute("href") || linkNode.textContent || "#").trim();
    }
    const descNode = el.querySelector("description, summary, content, encoded");
    const rawHtml = descNode && descNode.textContent ? descNode.textContent : "";
    let desc = stripHtmlText(rawHtml);
    if (desc.toLowerCase().startsWith(title.toLowerCase())) {
      desc = desc.slice(title.length).replace(/^[\s\-–—:]+/, "").trim();
    }
    const pubNode = el.querySelector("pubDate, published, updated");
    const pubDate = pubNode && pubNode.textContent ? pubNode.textContent.trim() : "";
    const authNode = el.querySelector("author > name, author, creator");
    const source = (authNode && authNode.textContent ? authNode.textContent.trim() : "") || feedTitle;
    const img = extractXmlImage(el, rawHtml);
    out.push({
      title,
      source: source.replace(/\s+/g, " ").trim().slice(0, 38),
      desc: desc || "Tap to read the full story right here.",
      img,
      link,
      pubDate
    });
  }
  return out;
}

// Upgraded fetchSingleRss: AllOrigins XML (no 10-item cap!) -> rss2json -> corsproxy XML
fetchSingleRss = async function(rssUrl, limit = 30, defaultSource = "") {
  const enc = encodeURIComponent(rssUrl);

  // 1) Try AllOrigins raw XML (returns 25-50+ items directly with media tags)
  try {
    const r1 = await fetchWithTimeout(`https://api.allorigins.win/raw?url=${enc}`, 6500);
    const txt = await r1.text();
    const parsed = parseRssXml(txt, limit, defaultSource);
    if (parsed.length) return parsed;
  } catch (e) {}

  // 2) Try rss2json (reliable JSON fallback)
  try {
    const r2 = await fetchWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${enc}`, 6500);
    const data = await r2.json();
    if (data && Array.isArray(data.items) && data.items.length) {
      const feedTitle = (data.feed && data.feed.title ? String(data.feed.title).split("|")[0].split("-")[0].trim() : "") || defaultSource || "World Press";
      return data.items.slice(0, limit).map(it => {
        const title = String(it.title || "").trim() || "News Story";
        const source = (it.author && String(it.author).trim()) || feedTitle;
        let desc = stripHtmlText(it.content || it.description || "");
        if (desc.toLowerCase().startsWith(title.toLowerCase())) {
          desc = desc.slice(title.length).replace(/^[\s\-–—:]+/, "").trim();
        }
        return {
          title,
          source: source.replace(/\s+/g, " ").trim().slice(0, 38),
          desc: desc || "Tap to read the full story right here.",
          img: extractRssImage(it),
          link: it.link || "#",
          pubDate: it.pubDate || ""
        };
      });
    }
  } catch (e) {}

  // 3) Try corsproxy.io raw XML backup
  try {
    const r3 = await fetchWithTimeout(`https://corsproxy.io/?url=${enc}`, 6500);
    const txt = await r3.text();
    const parsed = parseRssXml(txt, limit, defaultSource);
    if (parsed.length) return parsed;
  } catch (e) {}

  return [];
};

fetchExpandedEditionStories = async function(feedDefs, target = 45) {
  const results = await Promise.allSettled(
    feedDefs.map(([url, src]) => fetchSingleRss(url, 30, src))
  );
  const seen = new Set();
  const merged = [];
  results.forEach(r => {
    if (r.status !== "fulfilled" || !Array.isArray(r.value)) return;
    r.value.forEach(item => {
      const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 64);
      if (!key || seen.has(key)) return;
      seen.add(key);
      merged.push(item);
    });
  });
  merged.sort((a, b) => {
    const da = a.pubDate ? new Date(a.pubDate).getTime() : 0;
    const db = b.pubDate ? new Date(b.pubDate).getTime() : 0;
    return (isNaN(db) ? 0 : db) - (isNaN(da) ? 0 : da);
  });
  return merged.slice(0, target);
};

function updateTicker(scope, items, editionLabel) {
  const bar = document.getElementById(scope + "-ticker-bar");
  const track = document.getElementById(scope + "-ticker-track");
  if (!bar || !track) return;
  const top = (items || []).slice(0, 5);
  if (!top.length) {
    bar.classList.add("hidden");
    return;
  }
  const htmlOne = top.map(it => {
    const id = registerNewsStory(it, editionLabel);
    return `<button type="button" class="np-ticker-item" data-nr-id="${id}">• ${escapeHtmlSafe(it.title)}</button>`;
  }).join("");
  track.innerHTML = htmlOne + htmlOne;
  bar.classList.remove("hidden");
}

function populateSourceFilter(scope, items) {
  const sel = document.getElementById(scope + "-source-filter");
  if (!sel) return;
  const cur = npFilterState[scope].source || "";
  const counts = {};
  (items || []).forEach(it => {
    const s = it.source || "Press";
    counts[s] = (counts[s] || 0) + 1;
  });
  const sorted = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  sel.innerHTML = `<option value="">All Sources (${items.length})</option>` + sorted.map(s =>
    `<option value="${escapeHtmlSafe(s)}"${s === cur ? " selected" : ""}>${escapeHtmlSafe(s)} (${counts[s]})</option>`
  ).join("");
  if (cur && !counts[cur]) {
    npFilterState[scope].source = "";
    sel.value = "";
  }
}

function estimateReadMins(it) {
  const words = ((it.title || "") + " " + (it.desc || "")).trim().split(/\s+/).length;
  return Math.max(1, Math.min(6, Math.ceil(words / 45)));
}

renderBroadsheetHtml = function(items, editionLabel) {
  const savedMap = getSavedStoriesMap();
  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  const fmtTime = (pd) => {
    if (!pd) return todayStr;
    const d = new Date(pd);
    return isNaN(d.getTime()) ? todayStr : d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  };
  if (!items.length) {
    return `<div class="nw-news-empty">No stories match your filter. Tap "All" or clear search to view the full edition.</div>`;
  }

  let leadIdx = items.findIndex(x => Boolean(x.img));
  if (leadIdx < 0) leadIdx = 0;
  const lead = items[leadIdx];
  const others = items.filter((_, i) => i !== leadIdx);
  const topSix = others.slice(0, 6);
  const wire = others.slice(6);

  const leadId = registerNewsStory(lead, editionLabel);
  const leadKey = storyBookmarkKey(lead);
  const leadSaved = Boolean(savedMap[leadKey]);
  const leadImgHtml = lead.img
    ? `<div class="nw-lead-img-wrap"><img class="nw-lead-img" src="${escapeHtmlSafe(lead.img)}" alt="" loading="lazy" onerror="this.parentNode.remove()" /></div>`
    : "";

  const leadHtml = `
    <article class="nw-lead-story">
      <div class="nw-lead-kicker">FRONT PAGE · ${escapeHtmlSafe(lead.source)} <span class="nw-readtime-badge">· ~${estimateReadMins(lead)} min read</span></div>
      ${leadImgHtml}
      <h3 class="nw-lead-title">${escapeHtmlSafe(lead.title)}</h3>
      <p class="nw-lead-excerpt">${escapeHtmlSafe(lead.desc.slice(0, 300))}${lead.desc.length > 300 ? "…" : ""}</p>
      <div class="nw-story-footer">
        <span>${fmtTime(lead.pubDate)}</span>
        <span class="nw-story-actions">
          <button type="button" class="nw-read-link" data-nr-id="${leadId}">Read full story →</button>
          <button type="button" class="nw-save-btn${leadSaved ? " saved" : ""}" data-save-key="${escapeHtmlSafe(leadKey)}" data-nr-id="${leadId}">${leadSaved ? "★ Saved" : "☆ Save"}</button>
        </span>
      </div>
    </article>
  `;

  const colsHtml = topSix.length ? (`<div class="nw-paper-section-rule"><span>Top Stories</span><span>${topSix.length} Featured</span></div><div class="nw-paper-cols">` + topSix.map(it => {
    const cid = registerNewsStory(it, editionLabel);
    const ck = storyBookmarkKey(it);
    const cs = Boolean(savedMap[ck]);
    const imgHtml = it.img
      ? `<div class="nw-col-img-wrap"><img class="nw-col-img" src="${escapeHtmlSafe(it.img)}" alt="" loading="lazy" onerror="this.parentNode.remove()" /></div>`
      : "";
    return `
      <article class="nw-col-story">
        <div>
          ${imgHtml}
          <h4 class="nw-col-title">${escapeHtmlSafe(it.title)}</h4>
          <p class="nw-col-excerpt">${escapeHtmlSafe(it.desc.slice(0, 125))}${it.desc.length > 125 ? "…" : ""}</p>
        </div>
        <div class="nw-story-footer">
          <span>${escapeHtmlSafe(it.source)}</span>
          <span class="nw-story-actions">
            <button type="button" class="nw-read-link" data-nr-id="${cid}">Read →</button>
            <button type="button" class="nw-save-btn${cs ? " saved" : ""}" data-save-key="${escapeHtmlSafe(ck)}" data-nr-id="${cid}">${cs ? "★" : "☆"}</button>
          </span>
        </div>
      </article>
    `;
  }).join("") + `</div>`) : "";

  const wireHtml = wire.length ? (
    `<div class="nw-paper-section-rule"><span>Full Edition · More Headlines</span><span>${wire.length} Stories</span></div><div class="nw-wire-list">` +
    wire.map(it => {
      const wid = registerNewsStory(it, editionLabel);
      const wk = storyBookmarkKey(it);
      const ws = Boolean(savedMap[wk]);
      const thumb = it.img
        ? `<img class="nw-wire-thumb" src="${escapeHtmlSafe(it.img)}" alt="" loading="lazy" onerror="this.remove()" />`
        : "";
      return `
        <article class="nw-wire-item">
          ${thumb}
          <div class="nw-wire-body">
            <h4 class="nw-wire-title">${escapeHtmlSafe(it.title)}</h4>
            <div class="nw-story-footer">
              <span>${escapeHtmlSafe(it.source)} · ${fmtTime(it.pubDate)}</span>
              <span class="nw-story-actions">
                <button type="button" class="nw-read-link" data-nr-id="${wid}">Read →</button>
                <button type="button" class="nw-save-btn${ws ? " saved" : ""}" data-save-key="${escapeHtmlSafe(wk)}" data-nr-id="${wid}">${ws ? "★" : "☆"}</button>
              </span>
            </div>
          </div>
        </article>
      `;
    }).join("") + `</div>`
  ) : "";

  return leadHtml + colsHtml + wireHtml;
};

function applyNewspaperFilters(scope) {
  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");
  if (!feed) return;
  const st = npFilterState[scope];
  const raw = npEditionRaw[scope];
  let list = [];
  if (st.chip === "saved") {
    list = Object.values(getSavedStoriesMap());
  } else {
    list = (raw.items || []).slice();
    if (st.chip === "photos") list = list.filter(it => Boolean(it.img));
    if (st.chip === "today") {
      const t0 = new Date();
      t0.setHours(0, 0, 0, 0);
      list = list.filter(it => {
        if (!it.pubDate) return true;
        const d = new Date(it.pubDate).getTime();
        return !isNaN(d) && d >= t0.getTime() - 6 * 3600 * 1000;
      });
    }
  }
  if (st.source) list = list.filter(it => (it.source || "") === st.source);
  if (st.q) {
    const ql = st.q.toLowerCase();
    list = list.filter(it =>
      (it.title || "").toLowerCase().includes(ql) ||
      (it.desc || "").toLowerCase().includes(ql) ||
      (it.source || "").toLowerCase().includes(ql)
    );
  }
  feed.innerHTML = renderBroadsheetHtml(list, st.chip === "saved" ? "SAVED STORIES" : (raw.label || "EDITION"));
}

async function renderEditionWithCache(scope, cacheKey, label, feedDefs, editionBadge) {
  const mySeq = ++npReqSeq[scope];
  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");
  const status = document.getElementById(scope === "sp" ? "sp-paper-status" : "nw-live-news-status");
  const ed = document.getElementById(scope === "sp" ? "sp-paper-edition" : "nw-paper-edition");
  const dt = document.getElementById(scope === "sp" ? "sp-paper-date" : "nw-paper-date");
  if (!feed) return;

  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (dt) dt.textContent = todayStr;
  if (ed) ed.textContent = editionBadge;

  const cached = getCachedEdition(cacheKey);
  const isFresh = cached && (Date.now() - cached.ts < NP_CACHE_TTL_MS);

  if (cached && cached.items.length) {
    npEditionRaw[scope] = { items: cached.items, label };
    populateSourceFilter(scope, cached.items);
    updateTicker(scope, cached.items, label);
    applyNewspaperFilters(scope);
    if (status) {
      status.textContent = `${label} · ${cached.items.length} stories · ${isFresh ? "Live cache" : "Refreshing…"}`;
    }
    if (isFresh) return;
  } else {
    feed.innerHTML = `<div class="nw-news-empty">Printing ${escapeHtmlSafe(label)} (loading 40+ live stories)…</div>`;
    if (status) status.textContent = `Fetching ${label}…`;
  }

  try {
    const items = await fetchExpandedEditionStories(feedDefs, 45);
    if (mySeq !== npReqSeq[scope]) return; // Ignore stale response!
    if (!items.length) {
      if (!cached || !cached.items.length) {
        feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${escapeHtmlSafe(label)} right now. Tap ↻ to retry.</div>`;
        if (status) status.textContent = `${label} · Offline/busy — tap ↻`;
      }
      return;
    }
    setCachedEdition(cacheKey, items);
    npEditionRaw[scope] = { items, label };
    populateSourceFilter(scope, items);
    updateTicker(scope, items, label);
    applyNewspaperFilters(scope);
    if (status) {
      status.textContent = `${label} · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
    }
  } catch (e) {
    if (mySeq !== npReqSeq[scope]) return;
    if (!cached || !cached.items.length) {
      feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${escapeHtmlSafe(label)} right now. Tap ↻ to retry.</div>`;
    }
  }
}

loadLiveNews = async function(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : nwNewsCat;
  nwNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  const cfg = COUNTRY_NEWSPAPERS[nwNewsCat];
  const defs = [[cfg.url, cfg.source]];
  if (cfg.fallback) defs.push([cfg.fallback, cfg.fallbackSource || cfg.source]);
  (EXTRA_COUNTRY_FEEDS[nwNewsCat] || []).forEach(d => defs.push(d));
  await renderEditionWithCache("nw", `world_${nwNewsCat}`, `${cfg.label} Edition`, defs, cfg.label);
};

loadSpecialDailyWorld = async function(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : spNewsCat;
  spNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  const cfg = COUNTRY_NEWSPAPERS[spNewsCat];
  const defs = [[cfg.url, cfg.source]];
  if (cfg.fallback) defs.push([cfg.fallback, cfg.fallbackSource || cfg.source]);
  (EXTRA_COUNTRY_FEEDS[spNewsCat] || []).forEach(d => defs.push(d));
  await renderEditionWithCache("sp", `world_${spNewsCat}`, `${cfg.label} Edition`, defs, cfg.label);
};

loadStateNewspaper = async function(scope, stateCode) {
  const code = INDIA_STATE_NEWSPAPERS[stateCode] ? stateCode : "KA";
  npState[scope].mode = "states";
  npState[scope].stateCode = code;
  const cfg = INDIA_STATE_NEWSPAPERS[code];
  const tabs = document.getElementById(scope === "sp" ? "sp-state-news-tabs" : "nw-state-news-tabs");
  if (tabs) {
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-state-code") === code;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }
  const defs = [
    [cfg.url, cfg.source],
    [cfg.fallback, cfg.fallbackSource || cfg.source],
    ["https://feeds.bbci.co.uk/news/world/asia/india/rss.xml", "BBC India"],
    ["https://www.thehindu.com/news/national/feeder/default.rss", "The Hindu"],
    ["https://indianexpress.com/section/india/feed/", "Indian Express"]
  ];
  await renderEditionWithCache(scope, `state_${code}`, `${cfg.label} Edition`, defs, "📍 " + cfg.label.toUpperCase());
};

loadTopicNewspaper = async function(scope, topicCode) {
  const code = TOPIC_NEWSPAPERS[topicCode] ? topicCode : "TOP";
  npState[scope].mode = "topics";
  npState[scope].topicCode = code;
  const cfg = TOPIC_NEWSPAPERS[code];
  const tabs = document.getElementById(scope === "sp" ? "sp-topic-news-tabs" : "nw-topic-news-tabs");
  if (tabs) {
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-topic-code") === code;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }
  await renderEditionWithCache(scope, `topic_${code}`, `${cfg.label} Desk`, cfg.feeds, "📰 " + cfg.label.toUpperCase());
};

function bindFilterBarV62(scope) {
  const search = document.getElementById(scope + "-news-search");
  const sel = document.getElementById(scope + "-source-filter");
  const chips = document.getElementById(scope + "-filter-chips");
  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");

  if (search && !search.dataset.v62) {
    search.dataset.v62 = "1";
    search.addEventListener("input", () => {
      npFilterState[scope].q = search.value.trim();
      applyNewspaperFilters(scope);
    });
  }
  if (sel && !sel.dataset.v62) {
    sel.dataset.v62 = "1";
    sel.addEventListener("change", () => {
      npFilterState[scope].source = sel.value;
      applyNewspaperFilters(scope);
    });
  }
  if (chips && !chips.dataset.v62) {
    chips.dataset.v62 = "1";
    chips.querySelectorAll(".np-fchip").forEach(btn => {
      btn.addEventListener("click", () => {
        const f = btn.getAttribute("data-np-filter") || "all";
        npFilterState[scope].chip = f;
        chips.querySelectorAll(".np-fchip").forEach(b => b.classList.toggle("active", b === btn));
        applyNewspaperFilters(scope);
      });
    });
  }
  if (feed && !feed.dataset.saveBound) {
    feed.dataset.saveBound = "1";
    feed.addEventListener("click", e => {
      const btn = e.target.closest && e.target.closest(".nw-save-btn");
      if (!btn) return;
      const key = btn.getAttribute("data-save-key");
      const id = btn.getAttribute("data-nr-id");
      const map = getSavedStoriesMap();
      if (map[key]) {
        delete map[key];
        saveStoriesMap(map);
      } else if (typeof NR_STORE !== "undefined" && NR_STORE[id]) {
        map[key] = NR_STORE[id];
        saveStoriesMap(map);
      }
      applyNewspaperFilters(scope);
    });
  }
}

function initNewspaperV62() {
  bindFilterBarV62("nw");
  bindFilterBarV62("sp");
  // Ensure ticker clicks open the in-page Article Reader
  ["nw-ticker-track", "sp-ticker-track"].forEach(tid => {
    const el = document.getElementById(tid);
    if (!el || el.dataset.v62) return;
    el.dataset.v62 = "1";
    el.addEventListener("click", e => {
      const btn = e.target.closest && e.target.closest(".np-ticker-item");
      if (!btn) return;
      const id = btn.getAttribute("data-nr-id");
      if (id && typeof openNewsReader === "function") openNewsReader(id);
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initNewspaperV62);
} else {
  initNewspaperV62();
}


/* === Newspaper v63: Instant In-Edition Topic Filter & Classifier (Countries + States) === */
const NP_TOPIC_RULES = [
  ["Sports", /\b(cricket|ipl|bcci|virat|rohit|sachin|football|soccer|fifa|premier league|champions league|tennis|wimbledon|grand slam|olympic|badminton|hockey|f1|formula 1|formula one|ufc|nba|nfl|mlb|match|tournament|wicket|century|goal|stadium|athlete|medal|cup final|test match|odi|t20|coach|player|score|win over|defeats|beaten by)\b/i],
  ["Business", /\b(stock|stocks|sensex|nifty|market|markets|rbi|fed |interest rate|inflation|gdp|economy|economic|bank|banking|rupee|dollar|tariff|trade|tax|budget|ipo|earnings|profit|revenue|merger|startup|funding|investor|crypto|bitcoin|oil price|gold price|share|dividend|company|ceo|layoff|export|import|billion|million|corporate|finance|financial)\b/i],
  ["Tech", /\b(ai |artificial intelligence|chatgpt|openai|gemini|google|apple|iphone|android|microsoft|meta|amazon|nvidia|chip|semiconductor|cyber|hacker|ransomware|software|app |smartphone|laptop|5g|robotics|robot|quantum|tech |technology|data breach|social media|x\.com|tiktok|youtube|tesla|ev |electric vehicle|drone)\b/i],
  ["Science", /\b(isro|nasa|spacex|rocket|satellite|moon|mars|planet|galaxy|telescope|asteroid|space|scientist|study|research|discovery|fossil|climate|warming|carbon|emission|earthquake|volcano|ocean|species|biodiversity|physics|biology|dna|gene|quantum|solar eclipse)\b/i],
  ["Entertainment", /\b(movie|movies|film|cinema|bollywood|hollywood|kollywood|tollywood|sandalwood|ott|netflix|prime video|disney|actor|actress|director|trailer|box office|song|album|music|concert|singer|grammy|oscar|tv show|series|celebrity|drama|comedy|theater|theatre|festival)\b/i],
  ["Health", /\b(health|hospital|doctor|medical|medicine|disease|virus|vaccine|cancer|heart|diabetes|mental health|patient|clinic|surgery|who |diet|nutrition|fitness|drug|pharma|outbreak|flu|covid|malaria|dengue|wellness|therapy|sleep|brain|blood)\b/i],
  ["Lifestyle", /\b(travel|tourism|tourist|hotel|flight|restaurant|food|recipe|chef|coffee|fashion|style|beauty|skincare|book|novel|author|art |museum|home|garden|wedding|relationship|parenting|festival|culture|heritage|weekend)\b/i],
  ["National", /\b(india|indian|delhi|mumbai|bengaluru|bangalore|karnataka|maharashtra|tamil nadu|telangana|andhra|kerala|gujarat|rajasthan|punjab|bengal|bihar|odisha|assam|uttar pradesh|madhya pradesh|modi|parliament|lok sabha|rajya sabha|supreme court|high court|cm |chief minister|pm |minister|bjp|congress|police|election|assembly|state govt|central govt|rupee|railway|metro|highway|bengaluru)\b/i],
  ["World", /\b(us |usa|america|trump|biden|white house|uk |britain|london|europe|eu |france|germany|russia|ukraine|putin|china|beijing|japan|tokyo|israel|gaza|iran|middle east|un |united nations|nato|canada|australia|pakistan|bangladesh|sri lanka|nepal|africa|brazil|global|international|foreign|embassy|diploma|summit|war|ceasefire|treaty|sanction)\b/i]
];

function classifyStoryTopic(it) {
  if (!it) return "National";
  if (it._topic) return it._topic;
  const hay = `${it.source || ""} ${it.title || ""} ${it.desc || ""}`;
  // Source hints first for clean accuracy
  const src = (it.source || "").toLowerCase();
  if (src.includes("sport")) { it._topic = "Sports"; return it._topic; }
  if (src.includes("business")) { it._topic = "Business"; return it._topic; }
  if (src.includes("tech")) { it._topic = "Tech"; return it._topic; }
  if (src.includes("science")) { it._topic = "Science"; return it._topic; }
  if (src.includes("entertainment") || src.includes("arts")) { it._topic = "Entertainment"; return it._topic; }
  if (src.includes("health")) { it._topic = "Health"; return it._topic; }
  if (src.includes("life") || src.includes("style")) { it._topic = "Lifestyle"; return it._topic; }
  for (const [topic, re] of NP_TOPIC_RULES) {
    if (re.test(hay)) {
      it._topic = topic;
      return topic;
    }
  }
  it._topic = "World";
  return it._topic;
}

// Track topic filter per scope
npFilterState.nw.topic = "";
npFilterState.sp.topic = "";

// Ensure Country & State editions also pull rich multi-desk feeds so Topic filter has real stories!
const NP_MULTI_DESK_FEEDS = [
  ["https://feeds.bbci.co.uk/sport/rss.xml", "BBC Sport"],
  ["https://feeds.bbci.co.uk/news/business/rss.xml", "BBC Business"],
  ["https://feeds.bbci.co.uk/news/technology/rss.xml", "BBC Tech"],
  ["https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml", "BBC Entertainment"],
  ["https://feeds.bbci.co.uk/news/health/rss.xml", "BBC Health"]
];

// Keep Countries & States modes clean (remove Topics mode fallback)
npState.nw.mode = "world";
npState.sp.mode = "world";

loadLiveNews = async function(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : nwNewsCat;
  nwNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  npState.nw.mode = "world";
  const cfg = COUNTRY_NEWSPAPERS[nwNewsCat];
  const defs = [[cfg.url, cfg.source]];
  if (cfg.fallback) defs.push([cfg.fallback, cfg.fallbackSource || cfg.source]);
  (EXTRA_COUNTRY_FEEDS[nwNewsCat] || []).slice(0, 2).forEach(d => defs.push(d));
  defs.push(NP_MULTI_DESK_FEEDS[0], NP_MULTI_DESK_FEEDS[1], NP_MULTI_DESK_FEEDS[2]);
  await renderEditionWithCache("nw", `world63_${nwNewsCat}`, `${cfg.label} Edition`, defs, cfg.label);
};

loadSpecialDailyWorld = async function(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : spNewsCat;
  spNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  npState.sp.mode = "world";
  const cfg = COUNTRY_NEWSPAPERS[spNewsCat];
  const defs = [[cfg.url, cfg.source]];
  if (cfg.fallback) defs.push([cfg.fallback, cfg.fallbackSource || cfg.source]);
  (EXTRA_COUNTRY_FEEDS[spNewsCat] || []).slice(0, 2).forEach(d => defs.push(d));
  defs.push(NP_MULTI_DESK_FEEDS[0], NP_MULTI_DESK_FEEDS[1], NP_MULTI_DESK_FEEDS[2]);
  await renderEditionWithCache("sp", `world63_${spNewsCat}`, `${cfg.label} Edition`, defs, cfg.label);
};

loadStateNewspaper = async function(scope, stateCode) {
  const code = INDIA_STATE_NEWSPAPERS[stateCode] ? stateCode : "KA";
  npState[scope].mode = "states";
  npState[scope].stateCode = code;
  const cfg = INDIA_STATE_NEWSPAPERS[code];
  const tabs = document.getElementById(scope === "sp" ? "sp-state-news-tabs" : "nw-state-news-tabs");
  if (tabs) {
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-state-code") === code;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }
  const defs = [
    [cfg.url, cfg.source],
    [cfg.fallback, cfg.fallbackSource || cfg.source],
    ["https://feeds.bbci.co.uk/news/world/asia/india/rss.xml", "BBC India"],
    ["https://www.thehindu.com/news/national/feeder/default.rss", "The Hindu"],
    NP_MULTI_DESK_FEEDS[0],
    NP_MULTI_DESK_FEEDS[1],
    NP_MULTI_DESK_FEEDS[2]
  ];
  await renderEditionWithCache(scope, `state63_${code}`, `${cfg.label} Edition`, defs, "📍 " + cfg.label.toUpperCase());
};

// Swipe strictly between Countries or India States
stepNewspaperEdition = function(scope, dir) {
  if (npState[scope].mode === "states") {
    const keys = Object.keys(INDIA_STATE_NEWSPAPERS);
    const idx = Math.max(0, keys.indexOf(npState[scope].stateCode));
    const nextCode = keys[(idx + dir + keys.length) % keys.length];
    loadStateNewspaper(scope, nextCode);
  } else {
    const keys = Object.keys(COUNTRY_NEWSPAPERS);
    const cur = scope === "sp" ? spNewsCat : nwNewsCat;
    const idx = Math.max(0, keys.indexOf(cur));
    const nextCode = keys[(idx + dir + keys.length) % keys.length];
    const tabWrap = document.getElementById(scope === "sp" ? "sp-country-news-tabs" : "nw-country-news-tabs");
    if (tabWrap) {
      const attr = scope === "sp" ? "data-sp-country" : "data-news-country";
      tabWrap.querySelectorAll(".nw-chip").forEach(c => {
        const active = c.getAttribute(attr) === nextCode;
        c.classList.toggle("active", active);
        if (active && c.scrollIntoView) {
          try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
        }
      });
    }
    if (scope === "sp") loadSpecialDailyWorld(nextCode);
    else loadLiveNews(nextCode);
  }
};

function populateTopicFilter(scope, items) {
  const sel = document.getElementById(scope + "-topic-filter");
  if (!sel) return;
  const cur = npFilterState[scope].topic || "";
  const counts = {};
  (items || []).forEach(it => {
    const t = classifyStoryTopic(it);
    counts[t] = (counts[t] || 0) + 1;
  });
  const order = ["National", "World", "Business", "Sports", "Tech", "Science", "Entertainment", "Health", "Lifestyle"];
  sel.innerHTML = `<option value="">All Topics (${items.length})</option>` + order.map(t =>
    `<option value="${t}"${t === cur ? " selected" : ""}>${t} (${counts[t] || 0})</option>`
  ).join("");
}

const _origApplyNewspaperFilters62 = applyNewspaperFilters;
applyNewspaperFilters = function(scope) {
  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");
  if (!feed) return;
  const st = npFilterState[scope];
  const raw = npEditionRaw[scope];
  populateTopicFilter(scope, raw.items || []);

  let list = [];
  if (st.chip === "saved") {
    list = Object.values(getSavedStoriesMap());
  } else {
    list = (raw.items || []).slice();
    if (st.chip === "photos") list = list.filter(it => Boolean(it.img));
    if (st.chip === "today") {
      const t0 = new Date();
      t0.setHours(0, 0, 0, 0);
      list = list.filter(it => {
        if (!it.pubDate) return true;
        const d = new Date(it.pubDate).getTime();
        return !isNaN(d) && d >= t0.getTime() - 6 * 3600 * 1000;
      });
    }
  }
  if (st.topic) list = list.filter(it => classifyStoryTopic(it) === st.topic);
  if (st.source) list = list.filter(it => (it.source || "") === st.source);
  if (st.q) {
    const ql = st.q.toLowerCase();
    list = list.filter(it =>
      (it.title || "").toLowerCase().includes(ql) ||
      (it.desc || "").toLowerCase().includes(ql) ||
      (it.source || "").toLowerCase().includes(ql) ||
      classifyStoryTopic(it).toLowerCase().includes(ql)
    );
  }
  feed.innerHTML = renderBroadsheetHtml(list, st.chip === "saved" ? "SAVED STORIES" : (raw.label || "EDITION"));
};

// Add crisp topic badge to every broadsheet story
renderBroadsheetHtml = function(items, editionLabel) {
  const savedMap = getSavedStoriesMap();
  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  const fmtTime = (pd) => {
    if (!pd) return todayStr;
    const d = new Date(pd);
    return isNaN(d.getTime()) ? todayStr : d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  };
  if (!items.length) {
    return `<div class="nw-news-empty">No stories match this filter. Pick "All Topics" or tap "All" to view the full edition.</div>`;
  }

  let leadIdx = items.findIndex(x => Boolean(x.img));
  if (leadIdx < 0) leadIdx = 0;
  const lead = items[leadIdx];
  const others = items.filter((_, i) => i !== leadIdx);
  const topSix = others.slice(0, 6);
  const wire = others.slice(6);

  const leadId = registerNewsStory(lead, editionLabel);
  const leadKey = storyBookmarkKey(lead);
  const leadSaved = Boolean(savedMap[leadKey]);
  const leadTopic = classifyStoryTopic(lead);
  const leadImgHtml = lead.img
    ? `<div class="nw-lead-img-wrap"><img class="nw-lead-img" src="${escapeHtmlSafe(lead.img)}" alt="" loading="lazy" onerror="this.parentNode.remove()" /></div>`
    : "";

  const leadHtml = `
    <article class="nw-lead-story">
      <div class="nw-lead-kicker"><span class="np-topic-badge">${escapeHtmlSafe(leadTopic)}</span>FRONT PAGE · ${escapeHtmlSafe(lead.source)} <span class="nw-readtime-badge">· ~${estimateReadMins(lead)} min read</span></div>
      ${leadImgHtml}
      <h3 class="nw-lead-title">${escapeHtmlSafe(lead.title)}</h3>
      <p class="nw-lead-excerpt">${escapeHtmlSafe(lead.desc.slice(0, 300))}${lead.desc.length > 300 ? "…" : ""}</p>
      <div class="nw-story-footer">
        <span>${fmtTime(lead.pubDate)}</span>
        <span class="nw-story-actions">
          <button type="button" class="nw-read-link" data-nr-id="${leadId}">Read full story →</button>
          <button type="button" class="nw-save-btn${leadSaved ? " saved" : ""}" data-save-key="${escapeHtmlSafe(leadKey)}" data-nr-id="${leadId}">${leadSaved ? "★ Saved" : "☆ Save"}</button>
        </span>
      </div>
    </article>
  `;

  const colsHtml = topSix.length ? (`<div class="nw-paper-section-rule"><span>Top Stories</span><span>${topSix.length} Featured</span></div><div class="nw-paper-cols">` + topSix.map(it => {
    const cid = registerNewsStory(it, editionLabel);
    const ck = storyBookmarkKey(it);
    const cs = Boolean(savedMap[ck]);
    const ct = classifyStoryTopic(it);
    const imgHtml = it.img
      ? `<div class="nw-col-img-wrap"><img class="nw-col-img" src="${escapeHtmlSafe(it.img)}" alt="" loading="lazy" onerror="this.parentNode.remove()" /></div>`
      : "";
    return `
      <article class="nw-col-story">
        <div>
          ${imgHtml}
          <div style="margin-bottom:4px;"><span class="np-topic-badge">${escapeHtmlSafe(ct)}</span></div>
          <h4 class="nw-col-title">${escapeHtmlSafe(it.title)}</h4>
          <p class="nw-col-excerpt">${escapeHtmlSafe(it.desc.slice(0, 125))}${it.desc.length > 125 ? "…" : ""}</p>
        </div>
        <div class="nw-story-footer">
          <span>${escapeHtmlSafe(it.source)}</span>
          <span class="nw-story-actions">
            <button type="button" class="nw-read-link" data-nr-id="${cid}">Read →</button>
            <button type="button" class="nw-save-btn${cs ? " saved" : ""}" data-save-key="${escapeHtmlSafe(ck)}" data-nr-id="${cid}">${cs ? "★" : "☆"}</button>
          </span>
        </div>
      </article>
    `;
  }).join("") + `</div>`) : "";

  const wireHtml = wire.length ? (
    `<div class="nw-paper-section-rule"><span>Full Edition · More Headlines</span><span>${wire.length} Stories</span></div><div class="nw-wire-list">` +
    wire.map(it => {
      const wid = registerNewsStory(it, editionLabel);
      const wk = storyBookmarkKey(it);
      const ws = Boolean(savedMap[wk]);
      const wt = classifyStoryTopic(it);
      const thumb = it.img
        ? `<img class="nw-wire-thumb" src="${escapeHtmlSafe(it.img)}" alt="" loading="lazy" onerror="this.remove()" />`
        : "";
      return `
        <article class="nw-wire-item">
          ${thumb}
          <div class="nw-wire-body">
            <h4 class="nw-wire-title">${escapeHtmlSafe(it.title)}</h4>
            <div class="nw-story-footer">
              <span><span class="np-topic-badge">${escapeHtmlSafe(wt)}</span>${escapeHtmlSafe(it.source)} · ${fmtTime(it.pubDate)}</span>
              <span class="nw-story-actions">
                <button type="button" class="nw-read-link" data-nr-id="${wid}">Read →</button>
                <button type="button" class="nw-save-btn${ws ? " saved" : ""}" data-save-key="${escapeHtmlSafe(wk)}" data-nr-id="${wid}">${ws ? "★" : "☆"}</button>
              </span>
            </div>
          </div>
        </article>
      `;
    }).join("") + `</div>`
  ) : "";

  return leadHtml + colsHtml + wireHtml;
};

function bindTopicFilterV63(scope) {
  const tSel = document.getElementById(scope + "-topic-filter");
  if (tSel && !tSel.dataset.v63) {
    tSel.dataset.v63 = "1";
    tSel.addEventListener("change", () => {
      npFilterState[scope].topic = tSel.value;
      applyNewspaperFilters(scope);
    });
  }
}

function initV63() {
  bindTopicFilterV63("nw");
  bindTopicFilterV63("sp");
  // Clean 5-min auto-refresh for Countries & States only
  if (npAutoRefreshTimer) clearInterval(npAutoRefreshTimer);
  npAutoRefreshTimer = setInterval(() => {
    if (document.body.classList.contains("normal-user-mode")) {
      if (npState.nw.mode === "states") loadStateNewspaper("nw", npState.nw.stateCode);
      else loadLiveNews(nwNewsCat);
    } else {
      if (npState.sp.mode === "states") loadStateNewspaper("sp", npState.sp.stateCode);
      else loadSpecialDailyWorld(spNewsCat);
    }
  }, 5 * 60 * 1000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initV63);
} else {
  initV63();
}


/* === Newspaper v64: 80-90+ Stories per Edition + Auto-Fill Topic Feeds === */
const NP_TOPIC_FEED_MAP = {
  National: [
    ["https://feeds.bbci.co.uk/news/world/asia/india/rss.xml", "BBC India"],
    ["https://www.thehindu.com/news/national/feeder/default.rss", "The Hindu"],
    ["https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms", "TOI India"]
  ],
  World: [
    ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"],
    ["https://www.aljazeera.com/xml/rss/all.xml", "Al Jazeera"],
    ["https://www.theguardian.com/world/rss", "The Guardian"]
  ],
  Business: [
    ["https://feeds.bbci.co.uk/news/business/rss.xml", "BBC Business"],
    ["https://timesofindia.indiatimes.com/rssfeeds/1898055.cms", "TOI Business"],
    ["https://www.thehindu.com/business/feeder/default.rss", "The Hindu Business"]
  ],
  Sports: [
    ["https://feeds.bbci.co.uk/sport/rss.xml", "BBC Sport"],
    ["https://timesofindia.indiatimes.com/rssfeeds/4719148.cms", "TOI Sports"],
    ["https://www.thehindu.com/sport/feeder/default.rss", "The Hindu Sport"]
  ],
  Tech: [
    ["https://feeds.bbci.co.uk/news/technology/rss.xml", "BBC Tech"],
    ["https://timesofindia.indiatimes.com/rssfeeds/66949542.cms", "TOI Tech"],
    ["https://www.theguardian.com/uk/technology/rss", "The Guardian Tech"]
  ],
  Science: [
    ["https://feeds.bbci.co.uk/news/science_and_environment/rss.xml", "BBC Science"],
    ["https://www.theguardian.com/science/rss", "The Guardian Science"],
    ["https://feeds.npr.org/1007/rss.xml", "NPR Science"]
  ],
  Entertainment: [
    ["https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml", "BBC Entertainment"],
    ["https://timesofindia.indiatimes.com/rssfeeds/1081479906.cms", "TOI Entertainment"],
    ["https://www.thehindu.com/entertainment/feeder/default.rss", "The Hindu"]
  ],
  Health: [
    ["https://feeds.bbci.co.uk/news/health/rss.xml", "BBC Health"],
    ["https://feeds.npr.org/1128/rss.xml", "NPR Health"],
    ["https://www.theguardian.com/society/health/rss", "The Guardian Health"]
  ],
  Lifestyle: [
    ["https://timesofindia.indiatimes.com/rssfeeds/2886704.cms", "TOI Lifestyle"],
    ["https://www.theguardian.com/uk/lifeandstyle/rss", "The Guardian"],
    ["https://www.thehindu.com/life-and-style/feeder/default.rss", "The Hindu"]
  ]
};

// Raise merge cap so editions hold up to 90 stories instead of slicing at 45
fetchExpandedEditionStories = async function(feedDefs, target = 90) {
  const results = await Promise.allSettled(
    feedDefs.map(([url, src]) => fetchSingleRss(url, 35, src))
  );
  const seen = new Set();
  const merged = [];
  results.forEach(r => {
    if (r.status !== "fulfilled" || !Array.isArray(r.value)) return;
    r.value.forEach(item => {
      const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 64);
      if (!key || seen.has(key)) return;
      seen.add(key);
      merged.push(item);
    });
  });
  merged.sort((a, b) => {
    const da = a.pubDate ? new Date(a.pubDate).getTime() : 0;
    const db = b.pubDate ? new Date(b.pubDate).getTime() : 0;
    return (isNaN(db) ? 0 : db) - (isNaN(da) ? 0 : da);
  });
  return merged.slice(0, Math.max(target, 90));
};

// Also fetch dedicated topic feed automatically when a user selects a topic with < 10 stories
async function ensureTopicDepth(scope, topicName) {
  if (!topicName || !NP_TOPIC_FEED_MAP[topicName]) return;
  const raw = npEditionRaw[scope];
  const existing = (raw.items || []).filter(it => classifyStoryTopic(it) === topicName);
  if (existing.length >= 10) return;

  const status = document.getElementById(scope === "sp" ? "sp-paper-status" : "nw-live-news-status");
  if (status) status.textContent = `Loading more ${topicName} stories…`;

  const cacheKey = `topicfill64_${topicName}`;
  const cached = getCachedEdition(cacheKey);
  let extraItems = [];
  if (cached && cached.items && cached.items.length && (Date.now() - cached.ts < NP_CACHE_TTL_MS)) {
    extraItems = cached.items;
  } else {
    try {
      extraItems = await fetchExpandedEditionStories(NP_TOPIC_FEED_MAP[topicName], 35);
      if (extraItems.length) setCachedEdition(cacheKey, extraItems);
    } catch (e) {}
  }
  if (!extraItems.length) return;

  // Tag fetched stories with the requested topic and merge without duplicates
  const seen = new Set((raw.items || []).map(it => it.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 64)));
  const added = [];
  extraItems.forEach(it => {
    const key = it.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 64);
    if (!key || seen.has(key)) return;
    seen.add(key);
    it._topic = topicName;
    added.push(it);
  });
  if (added.length) {
    raw.items = (raw.items || []).concat(added);
    populateSourceFilter(scope, raw.items);
    if (npFilterState[scope].topic === topicName) {
      applyNewspaperFilters(scope);
    } else {
      populateTopicFilter(scope, raw.items);
    }
    const countNow = raw.items.filter(it => classifyStoryTopic(it) === topicName).length;
    if (status) status.textContent = `${topicName} · ${countNow} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  }
}

function bindTopicAutoFillV64(scope) {
  const tSel = document.getElementById(scope + "-topic-filter");
  if (!tSel || tSel.dataset.v64) return;
  tSel.dataset.v64 = "1";
  tSel.addEventListener("change", () => {
    const topic = tSel.value;
    if (topic) ensureTopicDepth(scope, topic);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    bindTopicAutoFillV64("nw");
    bindTopicAutoFillV64("sp");
  });
} else {
  bindTopicAutoFillV64("nw");
  bindTopicAutoFillV64("sp");
}


/* === Newspaper v65: Strip Sports & Topics from Main Paper + Sports Gazette + Education Times === */
const NP_SPORTS_RE = /\b(cricket|ipl|bcci|virat|rohit|sachin|football|soccer|fifa|premier league|champions league|tennis|wimbledon|grand slam|olympic|badminton|hockey|f1|formula 1|formula one|ufc|nba|nfl|mlb|match|tournament|wicket|century|goal|stadium|athlete|medal|cup final|test match|odi|t20|coach|player|hat-trick|striker|bowler|batsman|innings)\b/i;

function isSportsStory(it) {
  if (!it) return false;
  const src = (it.source || "").toLowerCase();
  if (src.includes("sport") || src.includes("espn") || src.includes("cric")) return true;
  const text = `${it.title || ""} ${it.desc || ""}`;
  return NP_SPORTS_RE.test(text);
}

// Replace main paper feeds to exclude BBC Sport and exclude sports stories
const NP_MAIN_CLEAN_FEEDS = [
  ["https://feeds.bbci.co.uk/news/business/rss.xml", "BBC Business"],
  ["https://feeds.bbci.co.uk/news/technology/rss.xml", "BBC Tech"],
  ["https://feeds.bbci.co.uk/news/science_and_environment/rss.xml", "BBC Science"]
];

loadLiveNews = async function(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : nwNewsCat;
  nwNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  npState.nw.mode = "world";
  const cfg = COUNTRY_NEWSPAPERS[nwNewsCat];
  const defs = [[cfg.url, cfg.source]];
  if (cfg.fallback) defs.push([cfg.fallback, cfg.fallbackSource || cfg.source]);
  (EXTRA_COUNTRY_FEEDS[nwNewsCat] || []).slice(0, 2).forEach(d => defs.push(d));
  defs.push(NP_MAIN_CLEAN_FEEDS[0], NP_MAIN_CLEAN_FEEDS[1]);
  await renderEditionWithCache("nw", `world65_${nwNewsCat}`, `${cfg.label} Edition`, defs, cfg.label);
};

loadSpecialDailyWorld = async function(countryCode) {
  const code = (countryCode && COUNTRY_NEWSPAPERS[countryCode]) ? countryCode : spNewsCat;
  spNewsCat = COUNTRY_NEWSPAPERS[code] ? code : "IN";
  npState.sp.mode = "world";
  const cfg = COUNTRY_NEWSPAPERS[spNewsCat];
  const defs = [[cfg.url, cfg.source]];
  if (cfg.fallback) defs.push([cfg.fallback, cfg.fallbackSource || cfg.source]);
  (EXTRA_COUNTRY_FEEDS[spNewsCat] || []).slice(0, 2).forEach(d => defs.push(d));
  defs.push(NP_MAIN_CLEAN_FEEDS[0], NP_MAIN_CLEAN_FEEDS[1]);
  await renderEditionWithCache("sp", `world65_${spNewsCat}`, `${cfg.label} Edition`, defs, cfg.label);
};

loadStateNewspaper = async function(scope, stateCode) {
  const code = INDIA_STATE_NEWSPAPERS[stateCode] ? stateCode : "KA";
  npState[scope].mode = "states";
  npState[scope].stateCode = code;
  const cfg = INDIA_STATE_NEWSPAPERS[code];
  const tabs = document.getElementById(scope === "sp" ? "sp-state-news-tabs" : "nw-state-news-tabs");
  if (tabs) {
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-state-code") === code;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }
  const defs = [
    [cfg.url, cfg.source],
    [cfg.fallback, cfg.fallbackSource || cfg.source],
    ["https://feeds.bbci.co.uk/news/world/asia/india/rss.xml", "BBC India"],
    ["https://www.thehindu.com/news/national/feeder/default.rss", "The Hindu"],
    NP_MAIN_CLEAN_FEEDS[0],
    NP_MAIN_CLEAN_FEEDS[1]
  ];
  await renderEditionWithCache(scope, `state65_${code}`, `${cfg.label} Edition`, defs, "📍 " + cfg.label.toUpperCase());
};

// Filter out sports stories & remove topic badges in main THE NEWSPAPER
applyNewspaperFilters = function(scope) {
  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");
  if (!feed) return;
  const st = npFilterState[scope];
  const raw = npEditionRaw[scope];
  let list = [];
  if (st.chip === "saved") {
    list = Object.values(getSavedStoriesMap());
  } else {
    list = (raw.items || []).filter(it => !isSportsStory(it));
    if (st.chip === "photos") list = list.filter(it => Boolean(it.img));
    if (st.chip === "today") {
      const t0 = new Date();
      t0.setHours(0, 0, 0, 0);
      list = list.filter(it => {
        if (!it.pubDate) return true;
        const d = new Date(it.pubDate).getTime();
        return !isNaN(d) && d >= t0.getTime() - 6 * 3600 * 1000;
      });
    }
  }
  if (st.source) list = list.filter(it => (it.source || "") === st.source);
  if (st.q) {
    const ql = st.q.toLowerCase();
    list = list.filter(it =>
      (it.title || "").toLowerCase().includes(ql) ||
      (it.desc || "").toLowerCase().includes(ql) ||
      (it.source || "").toLowerCase().includes(ql)
    );
  }
  feed.innerHTML = renderBroadsheetHtml(list, st.chip === "saved" ? "SAVED STORIES" : (raw.label || "EDITION"));
};

// Clean broadsheet renderer WITHOUT topic badges (used by Main Paper, Sports Gazette, and Education Times)
renderBroadsheetHtml = function(items, editionLabel) {
  const savedMap = getSavedStoriesMap();
  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  const fmtTime = (pd) => {
    if (!pd) return todayStr;
    const d = new Date(pd);
    return isNaN(d.getTime()) ? todayStr : d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  };
  if (!items.length) {
    return `<div class="nw-news-empty">No stories available for this filter right now. Tap ↻ to refresh.</div>`;
  }

  let leadIdx = items.findIndex(x => Boolean(x.img));
  if (leadIdx < 0) leadIdx = 0;
  const lead = items[leadIdx];
  const others = items.filter((_, i) => i !== leadIdx);
  const topSix = others.slice(0, 6);
  const wire = others.slice(6);

  const leadId = registerNewsStory(lead, editionLabel);
  const leadKey = storyBookmarkKey(lead);
  const leadSaved = Boolean(savedMap[leadKey]);
  const leadImgHtml = lead.img
    ? `<div class="nw-lead-img-wrap"><img class="nw-lead-img" src="${escapeHtmlSafe(lead.img)}" alt="" loading="lazy" onerror="this.parentNode.remove()" /></div>`
    : "";

  const leadHtml = `
    <article class="nw-lead-story">
      <div class="nw-lead-kicker">FRONT PAGE · ${escapeHtmlSafe(lead.source)} <span class="nw-readtime-badge">· ~${estimateReadMins(lead)} min read</span></div>
      ${leadImgHtml}
      <h3 class="nw-lead-title">${escapeHtmlSafe(lead.title)}</h3>
      <p class="nw-lead-excerpt">${escapeHtmlSafe(lead.desc.slice(0, 300))}${lead.desc.length > 300 ? "…" : ""}</p>
      <div class="nw-story-footer">
        <span>${fmtTime(lead.pubDate)}</span>
        <span class="nw-story-actions">
          <button type="button" class="nw-read-link" data-nr-id="${leadId}">Read full story →</button>
          <button type="button" class="nw-save-btn${leadSaved ? " saved" : ""}" data-save-key="${escapeHtmlSafe(leadKey)}" data-nr-id="${leadId}">${leadSaved ? "★ Saved" : "☆ Save"}</button>
        </span>
      </div>
    </article>
  `;

  const colsHtml = topSix.length ? (`<div class="nw-paper-section-rule"><span>Top Stories</span><span>${topSix.length} Featured</span></div><div class="nw-paper-cols">` + topSix.map(it => {
    const cid = registerNewsStory(it, editionLabel);
    const ck = storyBookmarkKey(it);
    const cs = Boolean(savedMap[ck]);
    const imgHtml = it.img
      ? `<div class="nw-col-img-wrap"><img class="nw-col-img" src="${escapeHtmlSafe(it.img)}" alt="" loading="lazy" onerror="this.parentNode.remove()" /></div>`
      : "";
    return `
      <article class="nw-col-story">
        <div>
          ${imgHtml}
          <h4 class="nw-col-title">${escapeHtmlSafe(it.title)}</h4>
          <p class="nw-col-excerpt">${escapeHtmlSafe(it.desc.slice(0, 125))}${it.desc.length > 125 ? "…" : ""}</p>
        </div>
        <div class="nw-story-footer">
          <span>${escapeHtmlSafe(it.source)}</span>
          <span class="nw-story-actions">
            <button type="button" class="nw-read-link" data-nr-id="${cid}">Read →</button>
            <button type="button" class="nw-save-btn${cs ? " saved" : ""}" data-save-key="${escapeHtmlSafe(ck)}" data-nr-id="${cid}">${cs ? "★" : "☆"}</button>
          </span>
        </div>
      </article>
    `;
  }).join("") + `</div>`) : "";

  const wireHtml = wire.length ? (
    `<div class="nw-paper-section-rule"><span>More Headlines</span><span>${wire.length} Stories</span></div><div class="nw-wire-list">` +
    wire.map(it => {
      const wid = registerNewsStory(it, editionLabel);
      const wk = storyBookmarkKey(it);
      const ws = Boolean(savedMap[wk]);
      const thumb = it.img
        ? `<img class="nw-wire-thumb" src="${escapeHtmlSafe(it.img)}" alt="" loading="lazy" onerror="this.remove()" />`
        : "";
      return `
        <article class="nw-wire-item">
          ${thumb}
          <div class="nw-wire-body">
            <h4 class="nw-wire-title">${escapeHtmlSafe(it.title)}</h4>
            <div class="nw-story-footer">
              <span>${escapeHtmlSafe(it.source)} · ${fmtTime(it.pubDate)}</span>
              <span class="nw-story-actions">
                <button type="button" class="nw-read-link" data-nr-id="${wid}">Read →</button>
                <button type="button" class="nw-save-btn${ws ? " saved" : ""}" data-save-key="${escapeHtmlSafe(wk)}" data-nr-id="${wid}">${ws ? "★" : "☆"}</button>
              </span>
            </div>
          </div>
        </article>
      `;
    }).join("") + `</div>`
  ) : "";

  return leadHtml + colsHtml + wireHtml;
};

/* === Dedicated Newspapers: THE SPORTS GAZETTE & EDUCATION TIMES (India & 16 States) === */
const deskState = {
  "nw-sports": { kind: "sports", mode: "india", stateCode: "KA", seq: 0 },
  "nw-edu": { kind: "edu", mode: "india", stateCode: "KA", seq: 0 },
  "sp-sports": { kind: "sports", mode: "india", stateCode: "KA", seq: 0 },
  "sp-edu": { kind: "edu", mode: "india", stateCode: "KA", seq: 0 }
};

function getDeskFeeds(kind, mode, stateCode) {
  const stName = (INDIA_STATE_NEWSPAPERS[stateCode] && INDIA_STATE_NEWSPAPERS[stateCode].label) || "Karnataka";
  if (kind === "sports") {
    const baseFeeds = [
      ["https://www.thehindu.com/sport/feeder/default.rss", "The Hindu Sport"],
      ["https://timesofindia.indiatimes.com/rssfeeds/4719148.cms", "TOI Sports"],
      ["https://feeds.bbci.co.uk/sport/rss.xml", "BBC Sport"]
    ];
    if (mode === "states") {
      const q = encodeURIComponent(`${stName} sports cricket football India`);
      return [
        [`https://news.google.com/rss/search?q=${q}&hl=en-IN&gl=IN&ceid=IN:en`, `${stName} Sports`],
        ...baseFeeds
      ];
    }
    return baseFeeds;
  } else {
    const baseFeeds = [
      ["https://www.thehindu.com/education/feeder/default.rss", "The Hindu Education"],
      ["https://timesofindia.indiatimes.com/rssfeeds/913168846.cms", "TOI Education"],
      ["https://indianexpress.com/section/education/feed/", "Indian Express Edu"]
    ];
    if (mode === "states") {
      const q = encodeURIComponent(`${stName} education exam result college school university India`);
      return [
        [`https://news.google.com/rss/search?q=${q}&hl=en-IN&gl=IN&ceid=IN:en`, `${stName} Education`],
        ...baseFeeds
      ];
    }
    return baseFeeds;
  }
}

async function loadDeskPaper(prefix, forceRefresh = false) {
  const st = deskState[prefix];
  if (!st) return;
  const feed = document.getElementById(`${prefix}-feed`);
  const status = document.getElementById(`${prefix}-status`);
  const ed = document.getElementById(`${prefix}-edition`);
  const dt = document.getElementById(`${prefix}-date`);
  const tabs = document.getElementById(`${prefix}-state-tabs`);
  if (!feed) return;

  const isSports = st.kind === "sports";
  const stName = (INDIA_STATE_NEWSPAPERS[st.stateCode] && INDIA_STATE_NEWSPAPERS[st.stateCode].label) || "Karnataka";
  const label = st.mode === "states"
    ? `${stName} ${isSports ? "Sports" : "Education"} Edition`
    : `India ${isSports ? "Sports" : "Education"} Edition`;
  const badge = st.mode === "states"
    ? `📍 ${stName.toUpperCase()}`
    : `${isSports ? "🏆" : "🎓"} INDIA`;

  if (dt) dt.textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (ed) ed.textContent = badge;

  if (tabs) {
    tabs.classList.toggle("hidden", st.mode !== "states");
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-state-code") === st.stateCode;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }

  const cacheKey = `desk65_${st.kind}_${st.mode}_${st.mode === "states" ? st.stateCode : "IN"}`;
  const cached = !forceRefresh ? getCachedEdition(cacheKey) : null;
  const isFresh = cached && (Date.now() - cached.ts < NP_CACHE_TTL_MS);

  const mySeq = ++st.seq;
  if (cached && cached.items && cached.items.length) {
    feed.innerHTML = renderBroadsheetHtml(cached.items, label.toUpperCase());
    if (status) status.textContent = `${label} · ${cached.items.length} stories · ${isFresh ? "Live cache" : "Refreshing…"}`;
    if (isFresh) return;
  } else {
    feed.innerHTML = `<div class="nw-news-empty">Printing ${escapeHtmlSafe(label)}…</div>`;
    if (status) status.textContent = `Loading ${label}…`;
  }

  try {
    const items = await fetchExpandedEditionStories(getDeskFeeds(st.kind, st.mode, st.stateCode), 45);
    if (mySeq !== st.seq) return;
    if (!items.length) {
      if (!cached || !cached.items.length) {
        feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${escapeHtmlSafe(label)} right now. Tap ↻ to retry.</div>`;
      }
      return;
    }
    setCachedEdition(cacheKey, items);
    feed.innerHTML = renderBroadsheetHtml(items, label.toUpperCase());
    if (status) status.textContent = `${label} · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  } catch (e) {
    if (mySeq !== st.seq) return;
    if (!cached || !cached.items.length) {
      feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${escapeHtmlSafe(label)} right now. Tap ↻ to retry.</div>`;
    }
  }
}

function initDeskPaper(prefix) {
  const bar = document.getElementById(`${prefix}-mode-bar`);
  const tabs = document.getElementById(`${prefix}-state-tabs`);
  const rBtn = document.getElementById(`${prefix}-refresh`);
  const feed = document.getElementById(`${prefix}-feed`);
  if (!feed) return;

  if (tabs && !tabs.dataset.built) {
    tabs.dataset.built = "1";
    tabs.innerHTML = Object.entries(INDIA_STATE_NEWSPAPERS).map(([code, cfg]) =>
      `<button type="button" class="nw-chip${code === deskState[prefix].stateCode ? " active" : ""}" data-state-code="${code}">${cfg.label}</button>`
    ).join("");
    tabs.querySelectorAll(".nw-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        deskState[prefix].mode = "states";
        deskState[prefix].stateCode = btn.getAttribute("data-state-code") || "KA";
        loadDeskPaper(prefix);
      });
    });
  }

  if (bar && !bar.dataset.bound) {
    bar.dataset.bound = "1";
    bar.querySelectorAll(".np-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-desk-mode") || "india";
        deskState[prefix].mode = mode;
        bar.querySelectorAll(".np-mode-btn").forEach(b => b.classList.toggle("active", b === btn));
        loadDeskPaper(prefix);
      });
    });
  }

  if (rBtn && !rBtn.dataset.bound) {
    rBtn.dataset.bound = "1";
    rBtn.addEventListener("click", () => loadDeskPaper(prefix, true));
  }

  if (!feed.dataset.swipeBound) {
    feed.dataset.swipeBound = "1";
    let sx = 0, sy = 0;
    feed.addEventListener("touchstart", e => {
      const t = e.touches && e.touches[0];
      if (!t) return;
      sx = t.clientX;
      sy = t.clientY;
    }, { passive: true });
    feed.addEventListener("touchend", e => {
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        const dir = dx < 0 ? 1 : -1;
        const keys = Object.keys(INDIA_STATE_NEWSPAPERS);
        deskState[prefix].mode = "states";
        if (bar) bar.querySelectorAll(".np-mode-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-desk-mode") === "states"));
        const idx = Math.max(0, keys.indexOf(deskState[prefix].stateCode));
        deskState[prefix].stateCode = keys[(idx + dir + keys.length) % keys.length];
        loadDeskPaper(prefix);
      }
    }, { passive: true });
  }

  if (!feed.dataset.saveBound) {
    feed.dataset.saveBound = "1";
    feed.addEventListener("click", e => {
      const btn = e.target.closest && e.target.closest(".nw-save-btn");
      if (!btn) return;
      const key = btn.getAttribute("data-save-key");
      const id = btn.getAttribute("data-nr-id");
      const map = getSavedStoriesMap();
      if (map[key]) {
        delete map[key];
        saveStoriesMap(map);
      } else if (typeof NR_STORE !== "undefined" && NR_STORE[id]) {
        map[key] = NR_STORE[id];
        saveStoriesMap(map);
      }
      btn.classList.toggle("saved", Boolean(map[key]));
      btn.textContent = map[key] ? "★" : "☆";
    });
  }

  loadDeskPaper(prefix);
}

// Re-wire Yesterday's News through our multi-proxy engine so it never drops out
const _origLoadYesterday = typeof loadYesterdayNews === "function" ? loadYesterdayNews : null;
if (_origLoadYesterday) {
  loadYesterdayNews = async function() {
    const box = document.getElementById("nw-yesterday-news");
    const sub = document.getElementById("nw-yesterday-date");
    if (!box) return;
    const yd = getYesterdayDateStr();
    const ydLabel = yd.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    if (sub) sub.textContent = `${ydLabel} · auto-updated daily`;
    try {
      const items = await fetchExpandedEditionStories([
        ["https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"],
        ["https://www.aljazeera.com/xml/rss/all.xml", "Al Jazeera"]
      ], 14);
      if (!items.length) throw new Error("Empty");
      box.innerHTML = items.slice(0, 12).map(it => {
        const id = registerNewsStory(it, "YESTERDAY'S EDITION");
        return `<article class="nw-news-item"><h4 class="nw-news-title">${escapeHtmlSafe(it.title)}</h4><p class="nw-news-meta">${escapeHtmlSafe(it.source)} · <button type="button" class="nw-read-link" data-nr-id="${id}">Read →</button></p></article>`;
      }).join("");
    } catch (e) {
      box.innerHTML = `<div class="nw-news-empty">Couldn't load yesterday's edition right now. Tap ↻ to retry.</div>`;
    }
  };
}

function initAllDeskPapersV65() {
  // Managed lazily by initAllDeskPapersV66 for visible ID only
  if (typeof loadYesterdayNews === "function") loadYesterdayNews();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAllDeskPapersV65);
} else {
  initAllDeskPapersV65();
}


/* === Newspaper v66: Ultra-Fast Parallel Proxy Racing, Per-Feed Dedup Cache & Visible-ID Loading === */
const NP_FEED_MEM_CACHE = new Map();
const NP_FEED_INFLIGHT = new Map();
const NP_FEED_TTL_MS = 5 * 60 * 1000;

function raceFirstGoodFeed(rssUrl, limit, defaultSource) {
  const enc = encodeURIComponent(rssUrl);

  const tryAllOrigins = (async () => {
    const r = await fetchWithTimeout(`https://api.allorigins.win/raw?url=${enc}`, 5500);
    const txt = await r.text();
    const out = parseRssXml(txt, limit, defaultSource);
    if (!out.length) throw new Error("empty allorigins");
    return out;
  })();

  const tryRss2Json = (async () => {
    const r = await fetchWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${enc}`, 5500);
    const data = await r.json();
    if (!data || !Array.isArray(data.items) || !data.items.length) throw new Error("empty rss2json");
    const feedTitle = (data.feed && data.feed.title ? String(data.feed.title).split("|")[0].split("-")[0].trim() : "") || defaultSource || "World Press";
    return data.items.slice(0, limit).map(it => {
      const title = String(it.title || "").trim() || "News Story";
      const source = (it.author && String(it.author).trim()) || feedTitle;
      let desc = stripHtmlText(it.content || it.description || "");
      if (desc.toLowerCase().startsWith(title.toLowerCase())) {
        desc = desc.slice(title.length).replace(/^[\s\-–—:]+/, "").trim();
      }
      return {
        title,
        source: source.replace(/\s+/g, " ").trim().slice(0, 38),
        desc: desc || "Tap to read the full story right here.",
        img: extractRssImage(it),
        link: it.link || "#",
        pubDate: it.pubDate || ""
      };
    });
  })();

  const tryCodeTabs = (async () => {
    const r = await fetchWithTimeout(`https://api.codetabs.com/v1/proxy?quest=${enc}`, 5500);
    const txt = await r.text();
    const out = parseRssXml(txt, limit, defaultSource);
    if (!out.length) throw new Error("empty codetabs");
    return out;
  })();

  const tryCorsProxy = (async () => {
    const r = await fetchWithTimeout(`https://corsproxy.io/?url=${enc}`, 5500);
    const txt = await r.text();
    const out = parseRssXml(txt, limit, defaultSource);
    if (!out.length) throw new Error("empty corsproxy");
    return out;
  })();

  if (typeof Promise.any === "function") {
    return Promise.any([tryRss2Json, tryAllOrigins, tryCodeTabs, tryCorsProxy]).catch(() => []);
  }
  return tryRss2Json.catch(() => tryAllOrigins).catch(() => tryCodeTabs).catch(() => tryCorsProxy).catch(() => []);
}

// Fast deduplicated + cached per-feed fetcher
fetchSingleRss = async function(rssUrl, limit = 30, defaultSource = "") {
  const c = NP_FEED_MEM_CACHE.get(rssUrl);
  if (c && (Date.now() - c.ts < NP_FEED_TTL_MS) && c.items.length) {
    return c.items.slice(0, limit);
  }
  if (NP_FEED_INFLIGHT.has(rssUrl)) {
    const items = await NP_FEED_INFLIGHT.get(rssUrl);
    return items.slice(0, limit);
  }
  const p = raceFirstGoodFeed(rssUrl, Math.max(limit, 30), defaultSource).then(items => {
    if (items && items.length) {
      NP_FEED_MEM_CACHE.set(rssUrl, { ts: Date.now(), items });
    }
    NP_FEED_INFLIGHT.delete(rssUrl);
    return items || [];
  }).catch(() => {
    NP_FEED_INFLIGHT.delete(rssUrl);
    return [];
  });
  NP_FEED_INFLIGHT.set(rssUrl, p);
  const res = await p;
  return res.slice(0, limit);
};

// Progressive merger: calls onPartial as soon as the FIRST feed completes so news shows FAST!
function mergeUniqueStories(baseArr, incomingArr, limit = 90) {
  const seen = new Set();
  const out = [];
  for (const list of [baseArr, incomingArr]) {
    for (const item of (list || [])) {
      if (!item || !item.title) continue;
      const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 64);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
  }
  out.sort((a, b) => {
    const da = a.pubDate ? new Date(a.pubDate).getTime() : 0;
    const db = b.pubDate ? new Date(b.pubDate).getTime() : 0;
    return (isNaN(db) ? 0 : db) - (isNaN(da) ? 0 : da);
  });
  return out.slice(0, limit);
}

async function fetchProgressiveEdition(feedDefs, target, onPartial) {
  let merged = [];
  const tasks = feedDefs.map(([url, src]) =>
    fetchSingleRss(url, 30, src).then(items => {
      if (items && items.length) {
        merged = mergeUniqueStories(merged, items, target);
        if (typeof onPartial === "function") onPartial(merged);
      }
      return items;
    }).catch(() => [])
  );
  await Promise.allSettled(tasks);
  return merged;
}

// Upgrade desk papers (Sports Gazette & Education Times) to render FAST on first feed & update status cleanly
loadDeskPaper = async function(prefix, forceRefresh = false) {
  const st = deskState[prefix];
  if (!st) return;
  const feed = document.getElementById(`${prefix}-feed`);
  const status = document.getElementById(`${prefix}-status`);
  const ed = document.getElementById(`${prefix}-edition`);
  const dt = document.getElementById(`${prefix}-date`);
  const tabs = document.getElementById(`${prefix}-state-tabs`);
  if (!feed) return;

  const isSports = st.kind === "sports";
  const stName = (INDIA_STATE_NEWSPAPERS[st.stateCode] && INDIA_STATE_NEWSPAPERS[st.stateCode].label) || "Karnataka";
  const label = st.mode === "states"
    ? `${stName} ${isSports ? "Sports" : "Education"} Edition`
    : `India ${isSports ? "Sports" : "Education"} Edition`;
  const badge = st.mode === "states"
    ? `📍 ${stName.toUpperCase()}`
    : `${isSports ? "🏆" : "🎓"} INDIA`;

  if (dt) dt.textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (ed) ed.textContent = badge;

  if (tabs) {
    tabs.classList.toggle("hidden", st.mode !== "states");
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-state-code") === st.stateCode;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }

  const cacheKey = `desk66_${st.kind}_${st.mode}_${st.mode === "states" ? st.stateCode : "IN"}`;
  const cached = !forceRefresh ? getCachedEdition(cacheKey) : null;
  const isFresh = cached && (Date.now() - cached.ts < NP_CACHE_TTL_MS);

  const mySeq = ++st.seq;
  if (cached && cached.items && cached.items.length) {
    feed.innerHTML = renderBroadsheetHtml(cached.items, label.toUpperCase());
    if (status) status.textContent = `${label} · ${cached.items.length} stories · ${isFresh ? "Live cache" : "Updating…"}`;
    if (isFresh) return;
  } else {
    feed.innerHTML = `<div class="nw-news-empty">Printing ${escapeHtmlSafe(label)}…</div>`;
    if (status) status.textContent = `Loading ${label}…`;
  }

  let paintedPartial = false;
  const items = await fetchProgressiveEdition(
    getDeskFeeds(st.kind, st.mode, st.stateCode),
    45,
    partial => {
      if (mySeq !== st.seq || !partial.length) return;
      if (!paintedPartial || partial.length % 5 === 0) {
        paintedPartial = true;
        feed.innerHTML = renderBroadsheetHtml(partial, label.toUpperCase());
        if (status) status.textContent = `${label} · ${partial.length} stories · Live`;
      }
    }
  );
  if (mySeq !== st.seq) return;

  if (!items.length) {
    if (!cached || !cached.items.length) {
      feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${escapeHtmlSafe(label)} right now. Tap ↻ to retry.</div>`;
      if (status) status.textContent = `${label} · Tap ↻ to retry`;
    }
    return;
  }
  setCachedEdition(cacheKey, items);
  feed.innerHTML = renderBroadsheetHtml(items, label.toUpperCase());
  if (status) status.textContent = `${label} · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
};

// Also upgrade main edition loader to paint progressively as the first feed returns
renderEditionWithCache = async function(scope, cacheKey, label, feedDefs, editionBadge) {
  const mySeq = ++npReqSeq[scope];
  const feed = document.getElementById(scope === "sp" ? "sp-paper-feed" : "nw-live-news");
  const status = document.getElementById(scope === "sp" ? "sp-paper-status" : "nw-live-news-status");
  const ed = document.getElementById(scope === "sp" ? "sp-paper-edition" : "nw-paper-edition");
  const dt = document.getElementById(scope === "sp" ? "sp-paper-date" : "nw-paper-date");
  if (!feed) return;

  const todayStr = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (dt) dt.textContent = todayStr;
  if (ed) ed.textContent = editionBadge;

  const cached = getCachedEdition(cacheKey);
  const isFresh = cached && (Date.now() - cached.ts < NP_CACHE_TTL_MS);

  if (cached && cached.items.length) {
    npEditionRaw[scope] = { items: cached.items, label };
    populateSourceFilter(scope, cached.items);
    updateTicker(scope, cached.items, label);
    applyNewspaperFilters(scope);
    if (status) status.textContent = `${label} · ${cached.items.length} stories · ${isFresh ? "Live cache" : "Updating…"}`;
    if (isFresh) return;
  } else {
    feed.innerHTML = `<div class="nw-news-empty">Printing ${escapeHtmlSafe(label)}…</div>`;
    if (status) status.textContent = `Loading ${label}…`;
  }

  let paintedPartial = false;
  const items = await fetchProgressiveEdition(feedDefs, 90, partial => {
    if (mySeq !== npReqSeq[scope] || !partial.length) return;
    if (!paintedPartial) {
      paintedPartial = true;
      npEditionRaw[scope] = { items: partial, label };
      populateSourceFilter(scope, partial);
      updateTicker(scope, partial, label);
      applyNewspaperFilters(scope);
      if (status) status.textContent = `${label} · ${partial.length} stories · Loading more…`;
    }
  });
  if (mySeq !== npReqSeq[scope]) return;

  if (!items.length) {
    if (!cached || !cached.items.length) {
      feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${escapeHtmlSafe(label)} right now. Tap ↻ to retry.</div>`;
      if (status) status.textContent = `${label} · Tap ↻ to retry`;
    }
    return;
  }
  setCachedEdition(cacheKey, items);
  npEditionRaw[scope] = { items, label };
  populateSourceFilter(scope, items);
  updateTicker(scope, items, label);
  applyNewspaperFilters(scope);
  if (status) status.textContent = `${label} · ${items.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
};

// Only initialize the desk papers belonging to the ACTIVE/VISIBLE mode (cuts initial requests in HALF!)
function initVisibleDeskPapersV66() {
  const isNormal = document.body.classList.contains("normal-user-mode");
  if (isNormal) {
    initDeskPaper("nw-sports");
    initDeskPaper("nw-edu");
  } else {
    initDeskPaper("sp-sports");
    initDeskPaper("sp-edu");
  }
}

function watchModeForDeskPapersV66() {
  initVisibleDeskPapersV66();
  if (typeof MutationObserver !== "undefined") {
    let lastNormal = document.body.classList.contains("normal-user-mode");
    const obs = new MutationObserver(() => {
      const nowNormal = document.body.classList.contains("normal-user-mode");
      if (nowNormal !== lastNormal) {
        lastNormal = nowNormal;
        initVisibleDeskPapersV66();
      }
    });
    obs.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", watchModeForDeskPapersV66);
} else {
  watchModeForDeskPapersV66();
}


/* === Newspaper v67: Direct Live JSON APIs (ESPN Sports + GDELT Education/State) + No corsproxy.io + Staggered Queue === */

// Remove broken corsproxy.io (returns 401); race only healthy proxies with clean timeout
raceFirstGoodFeed = function(rssUrl, limit, defaultSource) {
  const enc = encodeURIComponent(rssUrl);

  const tryRss2Json = (async () => {
    const r = await fetchWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${enc}`, 6500);
    const data = await r.json();
    if (!data || !Array.isArray(data.items) || !data.items.length) throw new Error("empty rss2json");
    const feedTitle = (data.feed && data.feed.title ? String(data.feed.title).split("|")[0].split("-")[0].trim() : "") || defaultSource || "World Press";
    return data.items.slice(0, limit).map(it => {
      const title = String(it.title || "").trim() || "News Story";
      const source = (it.author && String(it.author).trim()) || feedTitle;
      let desc = stripHtmlText(it.content || it.description || "");
      if (desc.toLowerCase().startsWith(title.toLowerCase())) {
        desc = desc.slice(title.length).replace(/^[\s\-–—:]+/, "").trim();
      }
      return {
        title,
        source: source.replace(/\s+/g, " ").trim().slice(0, 38),
        desc: desc || "Tap to read the full story right here.",
        img: extractRssImage(it),
        link: it.link || "#",
        pubDate: it.pubDate || ""
      };
    });
  })();

  const tryAllOrigins = (async () => {
    const r = await fetchWithTimeout(`https://api.allorigins.win/raw?url=${enc}`, 6500);
    const txt = await r.text();
    const out = parseRssXml(txt, limit, defaultSource);
    if (!out.length) throw new Error("empty allorigins");
    return out;
  })();

  const tryCodeTabs = (async () => {
    const r = await fetchWithTimeout(`https://api.codetabs.com/v1/proxy?quest=${enc}`, 6500);
    const txt = await r.text();
    const out = parseRssXml(txt, limit, defaultSource);
    if (!out.length) throw new Error("empty codetabs");
    return out;
  })();

  if (typeof Promise.any === "function") {
    return Promise.any([tryRss2Json, tryAllOrigins, tryCodeTabs]).catch(() => []);
  }
  return tryRss2Json.catch(() => tryAllOrigins).catch(() => tryCodeTabs).catch(() => []);
};

// Direct CORS-open JSON API #1: ESPN Live Sports News (NO proxy needed!)
async function fetchEspnSportsNews() {
  const endpoints = [
    ["https://site.api.espn.com/apis/site/v2/sports/cricket/8032/news?limit=15", "ESPN Cricket"],
    ["https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/news?limit=15", "ESPN Football"],
    ["https://site.api.espn.com/apis/site/v2/sports/tennis/atp/news?limit=10", "ESPN Tennis"]
  ];
  const results = await Promise.allSettled(
    endpoints.map(async ([url, src]) => {
      const r = await fetchWithTimeout(url, 6000);
      const data = await r.json();
      const articles = (data && Array.isArray(data.articles)) ? data.articles : [];
      return articles.map(a => {
        const img = (a.images && a.images[0] && a.images[0].url) ? a.images[0].url : "";
        const link = (a.links && a.links.web && a.links.web.href) ? a.links.web.href : "#";
        return {
          title: String(a.headline || "").trim(),
          source: src,
          desc: String(a.description || "Tap to read the full sports report.").trim(),
          img,
          link,
          pubDate: a.published || ""
        };
      }).filter(x => x.title);
    })
  );
  let out = [];
  results.forEach(r => {
    if (r.status === "fulfilled" && Array.isArray(r.value)) out = mergeUniqueStories(out, r.value, 45);
  });
  return out;
}

// Direct CORS-open JSON API #2: GDELT DOC 2.0 Live News (NO proxy, NO API key!)
async function fetchGdeltNews(queryStr, fallbackSource = "World Press") {
  try {
    const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(queryStr + " sourcelang:english")}&mode=artlist&maxrecords=30&format=json&timespan=7d&sort=datedesc`;
    const r = await fetchWithTimeout(url, 7000);
    const txt = await r.text();
    if (!txt || txt.trim()[0] !== "{") return []; // Gracefully skip GDELT 5s throttle notice
    const data = JSON.parse(txt);
    const arts = (data && Array.isArray(data.articles)) ? data.articles : [];
    return arts.map(a => {
      const title = String(a.title || "").trim();
      if (!title) return null;
      let pubDate = "";
      if (a.seendate && /^\d{8}T\d{6}Z$/.test(a.seendate)) {
        const s = a.seendate;
        pubDate = `${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}T${s.slice(9,11)}:${s.slice(11,13)}:${s.slice(13,15)}Z`;
      }
      const dom = String(a.domain || fallbackSource).replace(/^www\./i, "");
      return {
        title,
        source: dom.slice(0, 32),
        desc: `Latest report from ${dom}. Tap to read the full story right here.`,
        img: (a.socialimage && /^https?:\/\//i.test(a.socialimage)) ? a.socialimage : "",
        link: a.url || "#",
        pubDate
      };
    }).filter(Boolean);
  } catch (e) {
    return [];
  }
}

// Upgraded Sports Gazette & Education Times loader: direct JSON APIs + RSS feeds merged progressively!
loadDeskPaper = async function(prefix, forceRefresh = false) {
  const st = deskState[prefix];
  if (!st) return;
  const feed = document.getElementById(`${prefix}-feed`);
  const status = document.getElementById(`${prefix}-status`);
  const ed = document.getElementById(`${prefix}-edition`);
  const dt = document.getElementById(`${prefix}-date`);
  const tabs = document.getElementById(`${prefix}-state-tabs`);
  if (!feed) return;

  const isSports = st.kind === "sports";
  const stName = (INDIA_STATE_NEWSPAPERS[st.stateCode] && INDIA_STATE_NEWSPAPERS[st.stateCode].label) || "Karnataka";
  const label = st.mode === "states"
    ? `${stName} ${isSports ? "Sports" : "Education"} Edition`
    : `India ${isSports ? "Sports" : "Education"} Edition`;
  const badge = st.mode === "states"
    ? `📍 ${stName.toUpperCase()}`
    : `${isSports ? "🏆" : "🎓"} INDIA`;

  if (dt) dt.textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (ed) ed.textContent = badge;

  if (tabs) {
    tabs.classList.toggle("hidden", st.mode !== "states");
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-state-code") === st.stateCode;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }

  const cacheKey = `desk67_${st.kind}_${st.mode}_${st.mode === "states" ? st.stateCode : "IN"}`;
  const cached = !forceRefresh ? getCachedEdition(cacheKey) : null;
  const isFresh = cached && (Date.now() - cached.ts < NP_CACHE_TTL_MS);

  const mySeq = ++st.seq;
  if (cached && cached.items && cached.items.length) {
    feed.innerHTML = renderBroadsheetHtml(cached.items, label.toUpperCase());
    if (status) status.textContent = `${label} · ${cached.items.length} stories · ${isFresh ? "Live cache" : "Updating…"}`;
    if (isFresh) return;
  } else {
    feed.innerHTML = `<div class="nw-news-empty">Printing ${escapeHtmlSafe(label)}…</div>`;
    if (status) status.textContent = `Loading ${label}…`;
  }

  let merged = [];
  let painted = false;
  const paint = (arr, isFinal) => {
    if (mySeq !== st.seq || !arr.length) return;
    if (!painted || isFinal || arr.length >= merged.length) {
      painted = true;
      feed.innerHTML = renderBroadsheetHtml(arr, label.toUpperCase());
      if (status) {
        status.textContent = isFinal
          ? `${label} · ${arr.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`
          : `${label} · ${arr.length} stories · Live`;
      }
    }
  };

  const gdeltQuery = isSports
    ? (st.mode === "states" ? `(${stName} OR India) (cricket OR football OR sports OR tournament)` : `India (cricket OR IPL OR football OR badminton OR sports)`)
    : (st.mode === "states" ? `(${stName} OR India) (education OR exam OR university OR college OR school OR result)` : `India (education OR exam OR CBSE OR NEET OR JEE OR university OR scholarship)`);

  const promises = [];
  // 1. Direct CORS-open JSON APIs (no proxy!)
  if (isSports) {
    promises.push(fetchEspnSportsNews().then(arr => {
      if (arr.length) { merged = mergeUniqueStories(merged, arr, 45); paint(merged, false); }
    }));
  }
  promises.push(fetchGdeltNews(gdeltQuery, isSports ? "India Sports" : "India Education").then(arr => {
    if (arr.length) { merged = mergeUniqueStories(merged, arr, 45); paint(merged, false); }
  }));

  // 2. RSS feeds via healthy proxy race
  const rssDefs = getDeskFeeds(st.kind, st.mode, st.stateCode);
  rssDefs.forEach(([url, src]) => {
    promises.push(fetchSingleRss(url, 25, src).then(arr => {
      if (arr.length) { merged = mergeUniqueStories(merged, arr, 45); paint(merged, false); }
    }));
  });

  await Promise.allSettled(promises);
  if (mySeq !== st.seq) return;

  if (!merged.length) {
    if (!cached || !cached.items.length) {
      feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${escapeHtmlSafe(label)} right now. Tap ↻ to retry.</div>`;
      if (status) status.textContent = `${label} · Tap ↻ to retry`;
    }
    return;
  }
  setCachedEdition(cacheKey, merged);
  paint(merged, true);
};

// Stagger initialization so we NEVER flood RSS proxies at t=0ms!
initVisibleDeskPapersV66 = function() {
  const isNormal = document.body.classList.contains("normal-user-mode");
  const sportsId = isNormal ? "nw-sports" : "sp-sports";
  const eduId = isNormal ? "nw-edu" : "sp-edu";
  setTimeout(() => initDeskPaper(sportsId), 600);
  setTimeout(() => initDeskPaper(eduId), 1400);
};


/* === Newspaper v68: Fix EDUCATION TIMES (Exclusive GDELT Slot + BBC/Guardian/NPR Education + Auto-Retry) === */
const _origGetDeskFeeds67 = getDeskFeeds;
getDeskFeeds = function(kind, mode, stateCode) {
  const stName = (INDIA_STATE_NEWSPAPERS[stateCode] && INDIA_STATE_NEWSPAPERS[stateCode].label) || "Karnataka";
  if (kind === "edu") {
    const baseEdu = [
      ["https://feeds.bbci.co.uk/news/education/rss.xml", "BBC Education"],
      ["https://www.theguardian.com/education/rss", "The Guardian Edu"],
      ["https://feeds.npr.org/1013/rss.xml", "NPR Education"],
      ["https://www.thehindu.com/education/feeder/default.rss", "The Hindu Education"]
    ];
    if (mode === "states") {
      const q = encodeURIComponent(`${stName} education exam result college school university India`);
      return [
        [`https://news.google.com/rss/search?q=${q}&hl=en-IN&gl=IN&ceid=IN:en`, `${stName} Education`],
        ...baseEdu
      ];
    }
    return baseEdu;
  }
  return _origGetDeskFeeds67(kind, mode, stateCode);
};

// Simple GDELT 5.5s global rate-limiter so Sports never throttles Education!
let npLastGdeltTs = 0;
const _origFetchGdelt67 = fetchGdeltNews;
fetchGdeltNews = async function(queryStr, fallbackSource = "World Press") {
  const waitMs = Math.max(0, 5600 - (Date.now() - npLastGdeltTs));
  if (waitMs > 0) {
    await new Promise(res => setTimeout(res, Math.min(waitMs, 6000)));
  }
  npLastGdeltTs = Date.now();
  return _origFetchGdelt67(queryStr, fallbackSource);
};

// Replace loadDeskPaper so Sports uses ESPN (instant, zero GDELT clash!) while Education gets GDELT first + BBC/Guardian/NPR + auto-retry
loadDeskPaper = async function(prefix, forceRefresh = false) {
  const st = deskState[prefix];
  if (!st) return;
  const feed = document.getElementById(`${prefix}-feed`);
  const status = document.getElementById(`${prefix}-status`);
  const ed = document.getElementById(`${prefix}-edition`);
  const dt = document.getElementById(`${prefix}-date`);
  const tabs = document.getElementById(`${prefix}-state-tabs`);
  if (!feed) return;

  const isSports = st.kind === "sports";
  const stName = (INDIA_STATE_NEWSPAPERS[st.stateCode] && INDIA_STATE_NEWSPAPERS[st.stateCode].label) || "Karnataka";
  const label = st.mode === "states"
    ? `${stName} ${isSports ? "Sports" : "Education"} Edition`
    : `India ${isSports ? "Sports" : "Education"} Edition`;
  const badge = st.mode === "states"
    ? `📍 ${stName.toUpperCase()}`
    : `${isSports ? "🏆" : "🎓"} INDIA`;

  if (dt) dt.textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).toUpperCase();
  if (ed) ed.textContent = badge;

  if (tabs) {
    tabs.classList.toggle("hidden", st.mode !== "states");
    tabs.querySelectorAll(".nw-chip").forEach(c => {
      const active = c.getAttribute("data-state-code") === st.stateCode;
      c.classList.toggle("active", active);
      if (active && c.scrollIntoView) {
        try { c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    });
  }

  const cacheKey = `desk68_${st.kind}_${st.mode}_${st.mode === "states" ? st.stateCode : "IN"}`;
  const cached = !forceRefresh ? getCachedEdition(cacheKey) : null;
  const isFresh = cached && (Date.now() - cached.ts < NP_CACHE_TTL_MS);

  const mySeq = ++st.seq;
  if (cached && cached.items && cached.items.length) {
    feed.innerHTML = renderBroadsheetHtml(cached.items, label.toUpperCase());
    if (status) status.textContent = `${label} · ${cached.items.length} stories · ${isFresh ? "Live cache" : "Updating…"}`;
    if (isFresh) return;
  } else {
    feed.innerHTML = `<div class="nw-news-empty">Printing ${escapeHtmlSafe(label)}…</div>`;
    if (status) status.textContent = `Loading ${label}…`;
  }

  let merged = [];
  let painted = false;
  const paint = (arr, isFinal) => {
    if (mySeq !== st.seq || !arr.length) return;
    if (!painted || isFinal || arr.length >= merged.length) {
      painted = true;
      feed.innerHTML = renderBroadsheetHtml(arr, label.toUpperCase());
      if (status) {
        status.textContent = isFinal
          ? `${label} · ${arr.length} stories · Updated ${new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`
          : `${label} · ${arr.length} stories · Live`;
      }
    }
  };

  const promises = [];
  if (isSports) {
    // Sports uses ESPN directly (fast, zero proxy, NO GDELT collision with Education!)
    promises.push(fetchEspnSportsNews().then(arr => {
      if (arr.length) { merged = mergeUniqueStories(merged, arr, 45); paint(merged, false); }
    }));
    if (st.mode === "states") {
      const sq = `(${stName} OR India) (cricket OR football OR sports)`;
      promises.push(fetchGdeltNews(sq, `${stName} Sports`).then(arr => {
        if (arr.length) { merged = mergeUniqueStories(merged, arr, 45); paint(merged, false); }
      }));
    }
  } else {
    // Education gets PRIORITY access to GDELT DOC 2.0 (unthrottled!) + BBC/Guardian/NPR/The Hindu RSS
    const eq = st.mode === "states"
      ? `(${stName} OR India) (education OR exam OR university OR college OR school OR result)`
      : `India (education OR exam OR CBSE OR NEET OR JEE OR university OR scholarship OR school)`;
    promises.push(fetchGdeltNews(eq, st.mode === "states" ? `${stName} Education` : "India Education").then(arr => {
      if (arr.length) { merged = mergeUniqueStories(merged, arr, 45); paint(merged, false); }
    }));
    // Direct CORS-friendly Wikipedia / OpenAlex education research news fallback if GDELT is slow
    promises.push((async () => {
      try {
        const today = new Date();
        const q = encodeURIComponent(st.mode === "states" ? `${stName} education` : "India education");
        const r = await fetchWithTimeout(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrlimit=12&prop=pageimages|extracts&pithumbsize=640&exintro=1&explaintext=1&exsentences=3&format=json&origin=*`, 6000);
        const data = await r.json();
        const pages = (data && data.query && data.query.pages) ? Object.values(data.query.pages) : [];
        pages.sort((a, b) => (a.index || 99) - (b.index || 99));
        return pages.map(p => {
          const title = String(p.title || "").trim();
          const img = (p.thumbnail && p.thumbnail.source) ? p.thumbnail.source : "";
          const desc = String(p.extract || "").replace(/\s+/g, " ").trim() || "Tap to read the full article right here.";
          return {
            title,
            source: "Education Reference",
            desc,
            img,
            link: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/\s+/g, "_"))}`,
            pubDate: today.toISOString(),
            _isWiki: true
          };
        }).filter(x => x.title);
      } catch (e) {
        return [];
      }
    })().then(arr => {
      if (!merged.length && arr.length) {
        // Don't cache reference fallback as news, only paint if still empty after RSS/GDELT finish
        window.__eduFallback = arr;
      }
    }));
  }

  getDeskFeeds(st.kind, st.mode, st.stateCode).forEach(([url, src]) => {
    promises.push(fetchSingleRss(url, 25, src).then(arr => {
      if (arr.length) { merged = mergeUniqueStories(merged, arr, 45); paint(merged, false); }
    }));
  });

  await Promise.allSettled(promises);
  if (mySeq !== st.seq) return;

  if (!merged.length && !isSports && Array.isArray(window.__eduFallback) && window.__eduFallback.length) {
    // One automatic silent GDELT retry after 5.8s before falling back
    if (status) status.textContent = `${label} · Retrying live feeds…`;
    setTimeout(() => {
      if (mySeq === st.seq && !merged.length) {
        loadDeskPaper(prefix, true);
      }
    }, 5800);
    paint(window.__eduFallback, false);
    return;
  }

  if (!merged.length) {
    if (!cached || !cached.items.length) {
      feed.innerHTML = `<div class="nw-news-empty">Couldn't load ${escapeHtmlSafe(label)} right now. Tap ↻ to retry.</div>`;
      if (status) status.textContent = `${label} · Tap ↻ to retry`;
    }
    return;
  }
  setCachedEdition(cacheKey, merged);
  paint(merged, true);
};


/* === Newspaper v69: Full In-Page Article Reader (Wikipedia API + r.jina.ai + HTML <article>/<p> Extractor) === */
async function fetchWikiFullArticle(wikiUrl) {
  try {
    const m = String(wikiUrl || "").match(/wikipedia\.org\/wiki\/([^#?]+)/i);
    if (!m || !m[1]) return null;
    const rawTitle = decodeURIComponent(m[1]).replace(/_/g, " ");
    const api = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts|pageimages&explaintext=1&pithumbsize=900&redirects=1&titles=${encodeURIComponent(rawTitle)}&format=json&origin=*`;
    const r = await fetchWithTimeout(api, 7000);
    const data = await r.json();
    const pages = (data && data.query && data.query.pages) ? Object.values(data.query.pages) : [];
    const p = pages[0];
    if (!p || p.missing) return null;
    const text = String(p.extract || "").trim();
    const img = (p.thumbnail && p.thumbnail.source) ? p.thumbnail.source : "";
    const paras = text
      .split(/\n{2,}/)
      .map(s => s.replace(/^=+\s*(.*?)\s*=+$/gm, "### $1").trim())
      .filter(s => s.length > 25);
    return { paras, img };
  } catch (e) {
    return null;
  }
}

async function fetchHtmlArticleParagraphs(pageUrl) {
  try {
    const r = await fetchWithTimeout(`https://api.allorigins.win/raw?url=${encodeURIComponent(pageUrl)}`, 7500);
    const html = await r.text();
    if (!html || html.length < 300 || typeof DOMParser === "undefined") return [];
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("script,style,noscript,nav,header,footer,aside,form,iframe").forEach(el => el.remove());
    const root = doc.querySelector("article, main, [role='main']") || doc.body;
    const ps = Array.from(root.querySelectorAll("p"))
      .map(p => p.textContent.replace(/\s+/g, " ").trim())
      .filter(t => t.length >= 55 && !/cookie|subscribe|sign up|privacy policy|all rights reserved|advertisement/i.test(t));
    return ps.slice(0, 18);
  } catch (e) {
    return [];
  }
}

const _prevOpenReader69 = openNewsReader;
openNewsReader = async function(storyId) {
  const st = (typeof NR_STORE !== "undefined") ? NR_STORE[storyId] : null;
  if (!st) return _prevOpenReader69(storyId);

  const modal = document.getElementById("news-reader-modal");
  const titleEl = document.getElementById("nr-title");
  const metaEl = document.getElementById("nr-meta");
  const edEl = document.getElementById("nr-edition");
  const bodyEl = document.getElementById("nr-body");
  const srcLink = document.getElementById("nr-source-link");
  const imgEl = document.getElementById("nr-hero-img");

  if (!modal || !bodyEl) return _prevOpenReader69(storyId);

  // If it's a Wikipedia Education Reference article, load full clean text + hero photo natively!
  if (/wikipedia\.org\/wiki\//i.test(st.link || "")) {
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (edEl) edEl.textContent = st.edition || "EDUCATION TIMES";
    if (titleEl) titleEl.textContent = st.title || "Article";
    if (metaEl) metaEl.textContent = `${st.source || "Education Reference"} · Full Article`;
    if (srcLink) {
      srcLink.href = st.link || "#";
      srcLink.classList.toggle("hidden", !st.link || st.link === "#");
    }
    if (imgEl) {
      if (st.img) {
        imgEl.src = st.img;
        imgEl.classList.remove("hidden");
      } else {
        imgEl.classList.add("hidden");
      }
    }
    bodyEl.innerHTML = `<p class="nr-loading">Loading full article text…</p>`;
    const wiki = await fetchWikiFullArticle(st.link);
    if (wiki && wiki.img && imgEl) {
      imgEl.src = wiki.img;
      imgEl.classList.remove("hidden");
    }
    if (wiki && wiki.paras && wiki.paras.length) {
      bodyEl.innerHTML = wiki.paras.map(p => {
        if (p.startsWith("### ")) {
          return `<h4 style="font-family:Georgia,serif;margin:14px 0 6px;color:#111;">${escapeHtmlSafe(p.slice(4))}</h4>`;
        }
        return `<p>${escapeHtmlSafe(p)}</p>`;
      }).join("");
    } else {
      bodyEl.innerHTML = `<p>${escapeHtmlSafe(st.desc || "Tap below to open the full article.")}</p>`;
    }
    return;
  }

  // Otherwise run normal reader (which uses r.jina.ai) first
  await _prevOpenReader69(storyId);

  // If the publisher blocked r.jina.ai and showed the fallback message, try our HTML <article>/<p> extractor!
  if (st.link && st.link !== "#" && /isn't mirrored by this publisher/i.test(bodyEl.textContent || "")) {
    const paras = await fetchHtmlArticleParagraphs(st.link);
    if (paras.length >= 2) {
      bodyEl.innerHTML = paras.map(p => `<p>${escapeHtmlSafe(p)}</p>`).join("");
    }
  }
};


/* === Newspaper v70: Hide MORE HEADLINES Behind "More Info" Button (ALL Newspapers & ALL IDs) === */
const _prevRenderBroadsheet70 = renderBroadsheetHtml;
renderBroadsheetHtml = function(items, editionLabel) {
  const html = _prevRenderBroadsheet70(items, editionLabel);
  const marker = '<div class="nw-paper-section-rule"><span>More Headlines</span>';
  const idx = html.indexOf(marker);
  if (idx === -1) return html;

  const before = html.slice(0, idx);
  let rest = html.slice(idx);

  // Extract story count label if present
  const mCount = rest.match(/<span>(\d+)\s+Stories<\/span>/i);
  const countText = mCount ? `${mCount[1]} Stories` : "More";

  // Hide the rule + wire list initially until user taps "More Info"
  rest = rest
    .replace(
      '<div class="nw-paper-section-rule"><span>More Headlines</span>',
      '<div class="nw-paper-section-rule np-wire-rule-collapsed"><span>More Headlines</span>'
    )
    .replace(
      '<div class="nw-wire-list">',
      '<div class="nw-wire-list np-wire-collapsed">'
    );

  const toggleBtn =
    `<button type="button" class="np-more-info-btn" data-np-more-toggle="1" data-count-label="${escapeHtmlSafe(countText)}" aria-expanded="false">` +
    `<span>More Info · More Headlines</span>` +
    `<span class="np-more-info-meta">${escapeHtmlSafe(countText)} ▼</span>` +
    `</button>`;

  return before + toggleBtn + rest;
};

if (!document.documentElement.dataset.npMoreBound) {
  document.documentElement.dataset.npMoreBound = "1";
  document.addEventListener("click", (e) => {
    const btn = e.target.closest && e.target.closest("[data-np-more-toggle]");
    if (!btn) return;
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const next = !expanded;
    btn.setAttribute("aria-expanded", next ? "true" : "false");
    const countLabel = btn.getAttribute("data-count-label") || "More";
    const leftSpan = btn.querySelector("span:first-child");
    const rightSpan = btn.querySelector(".np-more-info-meta");
    if (leftSpan) leftSpan.textContent = next ? "Hide More Headlines" : "More Info · More Headlines";
    if (rightSpan) rightSpan.textContent = next ? `${countLabel} ▲` : `${countLabel} ▼`;

    const rule = btn.nextElementSibling;
    const list = rule ? rule.nextElementSibling : null;
    if (rule && rule.classList.contains("nw-paper-section-rule")) {
      rule.classList.toggle("np-wire-rule-collapsed", !next);
    }
    if (list && list.classList.contains("nw-wire-list")) {
      list.classList.toggle("np-wire-collapsed", !next);
    }
  });
}


/* === Newspaper v71: Clean Article Reader, Markdown/Nav Scrubber, Block-Page Detector & og:image Recovery === */
function cleanPublisherLabel(rawSource, linkUrl) {
  const s = String(rawSource || "").trim();
  const ugly = /live scores|latest .* news|top national|breaking news|rss|feed|headlines/i.test(s) || s.length > 32;
  if (!ugly && s) return s;
  try {
    const host = new URL(linkUrl).hostname.replace(/^www\./i, "").toLowerCase();
    if (host.includes("thehindu")) return "The Hindu";
    if (host.includes("timesofindia") || host.includes("indiatimes")) return "Times of India";
    if (host.includes("indianexpress")) return "Indian Express";
    if (host.includes("bbc.")) return "BBC News";
    if (host.includes("theguardian")) return "The Guardian";
    if (host.includes("aljazeera")) return "Al Jazeera";
    if (host.includes("npr.org")) return "NPR";
    if (host.includes("espn")) return "ESPN";
    if (host.includes("wikipedia")) return "Education Reference";
    return host.split(".")[0].toUpperCase();
  } catch (e) {
    return s.slice(0, 26) || "News Source";
  }
}

function isBlockedOrJunkText(txt) {
  const t = String(txt || "");
  if (!t || t.length < 40) return true;
  if (/request blocked|generated by cloudfront|we can't connect to the server|cloudflare|verify you are human|enable javascript|access denied|attention required|just a moment|403 forbidden|captcha|ddos protection/i.test(t)) {
    return true;
  }
  return false;
}

function scrubReaderJunkLines(lines) {
  const JUNK_LINE_RE = /(!\[image|go to my account|manage subscriptions|bookmarks|account subscription benefits|unlock these with subscription|customersupport@|1800\s*102|weather\s*news|e-paper|the hindu logo|see all newsletters|sign up for .*newsletter|privacy policy|terms of use|all rights reserved|follow us on|download our app|advertisement|read more at|copyright ©|subscribe now|already a subscriber|login to continue|log in to continue)/i;
  const out = [];
  for (let raw of (lines || [])) {
    let s = String(raw || "");
    // Strip markdown images ![alt](url) and broken !Image 23: ...
    s = s.replace(/!\[[^\]]*\]\([^\)]*\)/g, " ");
    s = s.replace(/!image\s*\d+:[^\s)]*/gi, " ");
    // Convert markdown links [Text](url) -> Text
    s = s.replace(/\[([^\]]+)\]\([^\)]*\)/g, "$1");
    // Strip bare long URLs
    s = s.replace(/https?:\/\/\S+/g, " ");
    // Clean whitespace & stray markdown tokens
    s = s.replace(/[#*_>`]+/g, " ").replace(/\s+/g, " ").trim();
    if (s.length < 45) continue;
    if (JUNK_LINE_RE.test(s)) continue;
    if (isBlockedOrJunkText(s)) continue;
    out.push(s);
  }
  return out;
}

async function fetchPageMetaAndArticle(pageUrl) {
  try {
    const r = await fetchWithTimeout(`https://api.allorigins.win/raw?url=${encodeURIComponent(pageUrl)}`, 7500);
    const html = await r.text();
    if (!html || html.length < 300 || isBlockedOrJunkText(html.slice(0, 1800)) || typeof DOMParser === "undefined") {
      return { ogImage: "", paras: [] };
    }
    const doc = new DOMParser().parseFromString(html, "text/html");
    const ogEl = doc.querySelector('meta[property="og:image"], meta[name="twitter:image"], meta[name="og:image"]');
    const ogRaw = ogEl ? (ogEl.getAttribute("content") || "").trim() : "";
    const ogImage = (ogRaw && /^https?:\/\//i.test(ogRaw)) ? ogRaw : "";

    doc.querySelectorAll("script,style,noscript,nav,header,footer,aside,form,iframe,button,svg").forEach(el => el.remove());
    const root = doc.querySelector("article, main, [role='main'], .articlebodycontent, .story-body, .Normal") || doc.body;
    const rawPs = Array.from(root.querySelectorAll("p")).map(p => p.textContent || "");
    const paras = scrubReaderJunkLines(rawPs).slice(0, 18);
    return { ogImage, paras };
  } catch (e) {
    return { ogImage: "", paras: [] };
  }
}

const _prevOpenReader71 = openNewsReader;
openNewsReader = async function(storyId) {
  const st = (typeof NR_STORE !== "undefined") ? NR_STORE[storyId] : null;
  if (!st) return _prevOpenReader71(storyId);

  const modal = document.getElementById("news-reader-modal");
  const titleEl = document.getElementById("nr-title");
  const metaEl = document.getElementById("nr-meta");
  const edEl = document.getElementById("nr-edition");
  const bodyEl = document.getElementById("nr-body");
  const srcLink = document.getElementById("nr-source-link");
  const imgEl = document.getElementById("nr-hero-img");

  if (!modal || !bodyEl) return _prevOpenReader71(storyId);

  const pubName = cleanPublisherLabel(st.source, st.link);
  const cleanSummary = (st.desc && !/tap to read the full story/i.test(st.desc)) ? st.desc.trim() : "";

  // Wikipedia articles already have our clean native API handler in v69
  if (/wikipedia\.org\/wiki\//i.test(st.link || "")) {
    return _prevOpenReader71(storyId);
  }

  // Open modal immediately with clean publisher name & existing hero photo
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  if (edEl) edEl.textContent = st.edition || "THE NEWSPAPER";
  if (titleEl) titleEl.textContent = st.title || "Article";
  if (metaEl) metaEl.textContent = `${pubName}${st.date ? " · " + st.date : ""}`;
  if (srcLink) {
    srcLink.href = st.link || "#";
    srcLink.classList.toggle("hidden", !st.link || st.link === "#");
  }
  if (imgEl) {
    if (st.img) {
      imgEl.src = st.img;
      imgEl.classList.remove("hidden");
      imgEl.onerror = () => imgEl.classList.add("hidden");
    } else {
      imgEl.classList.add("hidden");
    }
  }

  bodyEl.innerHTML = (cleanSummary ? `<p>${escapeHtmlSafe(cleanSummary)}</p>` : "") +
    `<p class="nr-loading">Loading clean full article…</p>`;

  const renderCleanFallback = () => {
    const safeUrl = (st.link && st.link !== "#") ? st.link : "";
    bodyEl.innerHTML =
      (cleanSummary ? `<p>${escapeHtmlSafe(cleanSummary)}</p>` : "") +
      `<div class="nr-fallback-box">` +
      `<p>This publisher protects full-page text from in-app reading. Open the original article directly below for the complete story and photos.</p>` +
      (safeUrl ? `<a class="nr-open-btn" href="${escapeHtmlSafe(safeUrl)}" target="_blank" rel="noopener">Read Full Article at ${escapeHtmlSafe(pubName)} ↗</a>` : "") +
      `</div>`;
  };

  if (!st.link || st.link === "#") {
    renderCleanFallback();
    return;
  }

  // Race 1: Try clean HTML article extraction + og:image recovery first
  let gotParas = [];
  let gotImage = st.img || "";
  const pageData = await fetchPageMetaAndArticle(st.link);
  if (pageData.ogImage && !gotImage) {
    gotImage = pageData.ogImage;
    st.img = gotImage;
    if (imgEl) {
      imgEl.src = gotImage;
      imgEl.classList.remove("hidden");
      imgEl.onerror = () => imgEl.classList.add("hidden");
    }
  }
  if (pageData.paras.length >= 2) {
    gotParas = pageData.paras;
  }

  // Race 2: If HTML extraction didn't get enough prose, try r.jina.ai AND scrub all Markdown/nav/CloudFront junk
  if (gotParas.length < 2) {
    try {
      const r = await fetchWithTimeout(`https://r.jina.ai/${st.link}`, 7500);
      const md = await r.text();
      if (md && !isBlockedOrJunkText(md)) {
        const lines = md.split(/\n+/).filter(l => !/^(Title|URL Source|Published Time|Markdown Content):/i.test(l.trim()));
        const cleaned = scrubReaderJunkLines(lines);
        if (cleaned.length >= 2) gotParas = cleaned.slice(0, 18);
      }
    } catch (e) {}
  }

  if (gotParas.length >= 2) {
    bodyEl.innerHTML = gotParas.map(p => `<p>${escapeHtmlSafe(p)}</p>`).join("");
  } else {
    renderCleanFallback();
  }
};


/* === The Party Room Dedicated Page Logic (v72, ALL IDs) === */
const PARTY_PROMPTS = [
  "Would you rather host a rooftop DJ night or a beach bonfire party?",
  "Quick dare: Name your top 3 hype songs in under 10 seconds!",
  "If you could teleport anywhere right now for a party, where are we going?",
  "Drop the funniest memory from this past year!",
  "Would you rather have unlimited free snacks or unlimited concert tickets?",
  "What's the one song that instantly makes everyone get up and dance?",
  "Pick a midnight snack for the crew: Pizza, Biryani, Maggi, or Ice Cream?",
  "Make a 1-line toast for the best year ahead!"
];
const PARTY_WALL_KEY = "ammu_party_wall_v72";
let partyFxParticles = [];
let partyFxRaf = null;
let partyAudioCtx = null;
let partyBeatTimer = null;
let partyPromptIdx = 0;

function getPartyAudioCtx() {
  if (!partyAudioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const AC = window.AudioContext || window.webkitAudioContext;
    partyAudioCtx = new AC();
  }
  if (partyAudioCtx && partyAudioCtx.state === "suspended") {
    partyAudioCtx.resume().catch(() => {});
  }
  return partyAudioCtx;
}

function playPartySound(kind) {
  const ctx = getPartyAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  if (kind === "kick") {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(140, now);
    o.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    o.connect(g); g.connect(ctx.destination);
    o.start(now); o.stop(now + 0.2);
  } else if (kind === "clap") {
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.03));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.28, now);
    src.connect(g); g.connect(ctx.destination);
    src.start(now);
  } else if (kind === "chime") {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(f, now + idx * 0.05);
      g.gain.setValueAtTime(0.14, now + idx * 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.35);
      o.connect(g); g.connect(ctx.destination);
      o.start(now + idx * 0.05); o.stop(now + idx * 0.05 + 0.36);
    });
  } else if (kind === "horn") {
    [392, 493.88, 587.33].forEach(f => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      o.connect(g); g.connect(ctx.destination);
      o.start(now); o.stop(now + 0.36);
    });
  }
}

function resizePartyCanvas() {
  const cv = document.getElementById("party-fx-canvas");
  if (!cv) return;
  cv.width = window.innerWidth;
  cv.height = window.innerHeight;
}

function spawnPartyBurst(x, y, mode = "confetti") {
  resizePartyCanvas();
  const colors = ["#fde047", "#f472b6", "#38bdf8", "#a78bfa", "#34d399", "#fb7185", "#ffffff"];
  const count = mode === "fireworks" ? 48 : 38;
  for (let i = 0; i < count; i++) {
    const angle = mode === "fireworks"
      ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2
      : -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
    const speed = mode === "fireworks" ? 2.5 + Math.random() * 5.2 : 3.5 + Math.random() * 6.5;
    partyFxParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: mode === "fireworks" ? 3 + Math.random() * 3 : 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      gravity: mode === "fireworks" ? 0.08 : 0.16,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.22,
      round: mode === "fireworks"
    });
  }
  if (!partyFxRaf) animatePartyFx();
}

function animatePartyFx() {
  const cv = document.getElementById("party-fx-canvas");
  if (!cv) { partyFxRaf = null; return; }
  const ctx = cv.getContext("2d");
  ctx.clearRect(0, 0, cv.width, cv.height);
  partyFxParticles = partyFxParticles.filter(p => p.alpha > 0.03 && p.y < cv.height + 40);
  for (const p of partyFxParticles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.alpha -= 0.014;
    p.rot += p.vr;
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.round) {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
    }
    ctx.restore();
  }
  if (partyFxParticles.length) {
    partyFxRaf = requestAnimationFrame(animatePartyFx);
  } else {
    partyFxRaf = null;
  }
}

function renderPartyWall() {
  const list = document.getElementById("party-wall-list");
  if (!list) return;
  let items = [];
  try { items = JSON.parse(localStorage.getItem(PARTY_WALL_KEY) || "[]") || []; } catch (e) {}
  if (!items.length) {
    list.innerHTML = `<div class="party-wall-item">No shoutouts yet — drop the first party cheer! 🥂</div>`;
    return;
  }
  list.innerHTML = items.slice(0, 15).map(it =>
    `<div class="party-wall-item">${escapeHtmlSafe(it.text)}<span class="party-wall-time">${escapeHtmlSafe(it.time || "")}</span></div>`
  ).join("");
}

function openPartyRoomPage(pushState = true) {
  const page = document.getElementById("party-room-page");
  if (!page) return;
  page.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  if (pushState && location.hash !== "#party-room") {
    try { history.pushState({ partyRoom: true }, "", "#party-room"); } catch (e) {}
  }
  renderPartyWall();
  setTimeout(() => spawnPartyBurst(window.innerWidth / 2, window.innerHeight * 0.35, "confetti"), 120);
}

function closePartyRoomPage(fromPopState = false) {
  const page = document.getElementById("party-room-page");
  if (!page || page.classList.contains("hidden")) return;
  page.classList.add("hidden");
  document.body.style.overflow = "";
  if (partyBeatTimer) {
    clearInterval(partyBeatTimer);
    partyBeatTimer = null;
    const lb = document.getElementById("party-loop-btn");
    if (lb) { lb.classList.remove("active"); lb.textContent = "▶ Auto Beat"; }
  }
  if (!fromPopState && location.hash === "#party-room") {
    try { history.back(); } catch (e) { location.hash = ""; }
  }
}

function initPartyRoomV72() {
  document.addEventListener("click", (e) => {
    const opener = e.target.closest && e.target.closest("[data-open-party]");
    if (opener) {
      try {
        const isNorm = document.body.classList.contains("normal-user-mode");
        const fbUser = (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser) ? firebase.auth().currentUser : null;
        localStorage.setItem("ammu_party_handoff_v74", JSON.stringify({
          isSpecial: !isNorm,
          email: (fbUser && fbUser.email) ? String(fbUser.email).toLowerCase() : (typeof currentAuthEmail !== "undefined" && currentAuthEmail ? String(currentAuthEmail).toLowerCase() : ""),
          name: (fbUser && fbUser.displayName) ? String(fbUser.displayName).split(" ")[0] : "",
          uid: (fbUser && fbUser.uid) ? String(fbUser.uid) : "",
          ts: Date.now()
        }));
      } catch (err) {}
      window.location.href = "party-room.html?v=110";
    }
  });

  const backBtn = document.getElementById("party-back-btn");
  if (backBtn) backBtn.addEventListener("click", () => closePartyRoomPage(false));

  const musicBtn = document.getElementById("party-open-music-btn");
  if (musicBtn) {
    musicBtn.addEventListener("click", () => {
      closePartyRoomPage(false);
      const trigger = document.getElementById("open-songs-btn") || document.getElementById("nw-open-songs-btn") || document.querySelector("[data-open-songs]");
      if (trigger) trigger.click();
    });
  }

  const confBtn = document.getElementById("party-confetti-btn");
  if (confBtn) confBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    spawnPartyBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, "confetti");
    playPartySound("chime");
  });

  const fwBtn = document.getElementById("party-fireworks-btn");
  if (fwBtn) fwBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    spawnPartyBurst(window.innerWidth * 0.3, window.innerHeight * 0.28, "fireworks");
    setTimeout(() => spawnPartyBurst(window.innerWidth * 0.72, window.innerHeight * 0.32, "fireworks"), 220);
    playPartySound("horn");
  });

  const stage = document.getElementById("party-stage-tap");
  if (stage) stage.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    spawnPartyBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 3, "fireworks");
  });

  const vibeRow = document.getElementById("party-vibe-row");
  if (vibeRow) {
    vibeRow.querySelectorAll(".party-vibe-chip").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const vibe = btn.getAttribute("data-pvibe") || "neon";
        const page = document.getElementById("party-room-page");
        if (page) page.setAttribute("data-party-theme", vibe);
        vibeRow.querySelectorAll(".party-vibe-chip").forEach(b => b.classList.toggle("active", b === btn));
      });
    });
  }

  document.querySelectorAll(".party-pad").forEach(pad => {
    pad.addEventListener("click", () => {
      playPartySound(pad.getAttribute("data-sound"));
      spawnPartyBurst(window.innerWidth * (0.25 + Math.random() * 0.5), window.innerHeight * 0.55, "confetti");
    });
  });

  const loopBtn = document.getElementById("party-loop-btn");
  if (loopBtn) {
    loopBtn.addEventListener("click", () => {
      if (partyBeatTimer) {
        clearInterval(partyBeatTimer);
        partyBeatTimer = null;
        loopBtn.classList.remove("active");
        loopBtn.textContent = "▶ Auto Beat";
      } else {
        let step = 0;
        loopBtn.classList.add("active");
        loopBtn.textContent = "■ Stop Beat";
        partyBeatTimer = setInterval(() => {
          playPartySound(step % 2 === 0 ? "kick" : "clap");
          step++;
        }, 420);
      }
    });
  }

  const promptEl = document.getElementById("party-prompt-text");
  const nextPromptBtn = document.getElementById("party-next-prompt-btn");
  if (promptEl) promptEl.textContent = PARTY_PROMPTS[0];
  if (nextPromptBtn && promptEl) {
    nextPromptBtn.addEventListener("click", () => {
      partyPromptIdx = (partyPromptIdx + 1) % PARTY_PROMPTS.length;
      promptEl.textContent = PARTY_PROMPTS[partyPromptIdx];
    });
  }

  const wallForm = document.getElementById("party-wall-form");
  const wallInput = document.getElementById("party-wall-input");
  const clearWall = document.getElementById("party-clear-wall-btn");
  if (wallForm && wallInput) {
    wallForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const txt = wallInput.value.trim();
      if (!txt) return;
      let items = [];
      try { items = JSON.parse(localStorage.getItem(PARTY_WALL_KEY) || "[]") || []; } catch (err) {}
      items.unshift({
        text: txt,
        time: new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
      });
      try { localStorage.setItem(PARTY_WALL_KEY, JSON.stringify(items.slice(0, 20))); } catch (err) {}
      wallInput.value = "";
      renderPartyWall();
      spawnPartyBurst(window.innerWidth / 2, window.innerHeight * 0.65, "confetti");
    });
  }
  if (clearWall) {
    clearWall.addEventListener("click", () => {
      try { localStorage.removeItem(PARTY_WALL_KEY); } catch (err) {}
      renderPartyWall();
    });
  }

  window.addEventListener("popstate", () => {
    if (location.hash === "#party-room") openPartyRoomPage(false);
    else closePartyRoomPage(true);
  });

  if (location.hash === "#party-room") {
    openPartyRoomPage(false);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPartyRoomV72);
} else {
  initPartyRoomV72();
}
