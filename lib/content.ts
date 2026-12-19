// Central source of truth for books, series, projects, news, navigation, and verified links.

export type BookStatus = "Available";
export type PublicationStatus = "published" | "unpublished";
export type Book = {
  title: string;
  subtitle?: string;
  slug: string;
  series?: string;
  sequence?: number;
  category: "Mystical Fiction";
  publicationStatus: PublicationStatus;
  status: BookStatus;
  short: string;
  long: string;
  approvedExcerpt?: string;
  isbn?: string;
  formats?: string[];
  retailer: string;
  productId: string;
  coverImage: string;
  coverWidth: number;
  coverHeight: number;
  featured?: boolean;
  coverStyle: string;
  seo: string;
  verification: {
    title: "approved-cover" | "owner-confirmed";
    subtitle?: "approved-cover";
    publicationStatus: "owner-confirmed";
    retailer: "owner-provided";
    cover: "amazon-product-image" | "previous-approved-cover";
  };
};

const verified = (hasSubtitle = false): Book["verification"] => ({
  title: "approved-cover",
  ...(hasSubtitle ? { subtitle: "approved-cover" as const } : {}),
  publicationStatus: "owner-confirmed",
  retailer: "owner-provided",
  cover: "amazon-product-image",
});

// This is the single source of truth for the public catalog. The former live
// site is reference material only; owner-provided links and approved covers
// take precedence when sources disagree.
export const books: Book[] = [
  {
    title: "MERKEVET HA’EL",
    slug: "merkavat-hael",
    category: "Mystical Fiction",
    publicationStatus: "published",
    status: "Available",
    short:
      "A poetic journey with Elijah through the Hebrew alphabet, trial, and revelation.",
    long: "Travel with Elijah through the wilderness of faith and the mysteries of the Hebrew letters. Blending biblical imagination with mystical reflection, Merkevet Ha’El explores perseverance, the meaning of trial, and the journey toward revelation.",
    retailer:
      "https://www.amazon.com/dp/B0HPS4PHK5",
    productId: "B0HPS4PHK5",
    coverImage: "/covers/merkavat-hael.jpg",
    coverWidth: 334,
    coverHeight: 500,
    featured: true,
    coverStyle: "merkavat",
    seo: "Merkevet Ha’El by Kiah Aviyu — a journey through Elijah’s prophetic story, Hebrew symbolism, and the mysteries of faith.",
    verification: { ...verified(), title: "owner-confirmed", cover: "previous-approved-cover" },
  },
  {
    title: "TOWER OF DA’AT",
    slug: "tower-of-daat",
    category: "Mystical Fiction",
    publicationStatus: "published",
    status: "Available",
    short:
      "A meditation on knowledge, wisdom, and the climb toward understanding.",
    long: "TOWER OF DA’AT considers knowledge as ascent: a disciplined movement through language, symbol, and the questions that shape understanding.",
    isbn: "1969659106",
    formats: ["Paperback"],
    retailer: "https://www.amazon.com/dp/1969659106",
    productId: "1969659106",
    coverImage: "/covers/tower-of-daat.jpg",
    coverWidth: 333,
    coverHeight: 500,
    coverStyle: "tower",
    seo: "TOWER OF DA’AT by Kiah Aviyu.",
    verification: { ...verified(), cover: "previous-approved-cover" },
  },
  {
    title: "ADAM KADMON",
    subtitle: "A Story in Ten Lights",
    slug: "adam-kadmon",
    category: "Mystical Fiction",
    publicationStatus: "published",
    status: "Available",
    short:
      "A literary work within the wider architecture of the Living Library.",
    long: "A work of mystical speculative fiction arranged within the connected world of the Living Library.",
    isbn: "196965953X",
    retailer: "https://www.amazon.com/ADAM-KADMON-KIAH-AVIYU/dp/196965953X",
    productId: "196965953X",
    coverImage: "/covers/adam-kadmon.jpg",
    coverWidth: 334,
    coverHeight: 500,
    coverStyle: "ten-lights",
    seo: "ADAM KADMON — A Story in Ten Lights by Kiah Aviyu.",
    verification: verified(true),
  },
  {
    title: "THE ADVERSARY’S PRAYER",
    subtitle: "Thanking HaShem for the One Who Tries Us",
    slug: "the-adversarys-prayer",
    category: "Mystical Fiction",
    publicationStatus: "published",
    status: "Available",
    short:
      "A reflection on trial, gratitude, and the difficult work of prayer.",
    long: "A contemplative work about meeting adversity without flattening its difficulty, and about the place of gratitude within trial.",
    isbn: "1969659459",
    retailer:
      "https://www.amazon.com/ADVERSARYS-PRAYER-Thanking-HaShem-Tries/dp/1969659459",
    formats: ["Paperback"],
    productId: "1969659459",
    coverImage: "/covers/the-adversarys-prayer.jpg",
    coverWidth: 313,
    coverHeight: 500,
    coverStyle: "prayer",
    seo: "THE ADVERSARY’S PRAYER — Thanking HaShem for the One Who Tries Us by Kiah Aviyu.",
    verification: verified(true),
  },
  {
    title: "DO YOU HEAR VOICES?",
    slug: "do-you-hear-voices",
    category: "Mystical Fiction",
    publicationStatus: "published",
    status: "Available",
    short: "An inquiry into voice, interpretation, and discernment.",
    long: "A published exploration of voice, interpretation, and discernment. Additional descriptive details will be added when confirmed.",
    retailer: "https://www.amazon.com/You-Hear-Voices-Kiah-Aviyu/dp/B0H7LB9KGP",
    productId: "B0H7LB9KGP",
    coverImage: "/covers/do-you-hear-voices.jpg",
    coverWidth: 334,
    coverHeight: 500,
    coverStyle: "voices",
    seo: "DO YOU HEAR VOICES? by Kiah Aviyu.",
    verification: verified(),
  },
  {
    title: "THE GOD THAT ATE GRASS",
    subtitle: "The True Story of Passover",
    slug: "the-god-that-ate-grass",
    category: "Mystical Fiction",
    publicationStatus: "published",
    status: "Available",
    short: "A Passover-related literary work.",
    long: "A published Passover-related work. Further descriptive details will be added when confirmed.",
    retailer: "https://www.amazon.com/God-That-Ate-Grass/dp/B0H6VW4QS4",
    formats: ["Paperback"],
    productId: "B0H6VW4QS4",
    coverImage: "/covers/the-god-that-ate-grass.jpg",
    coverWidth: 334,
    coverHeight: 500,
    coverStyle: "grass",
    seo: "THE GOD THAT ATE GRASS — The True Story of Passover by Kiah Aviyu.",
    verification: verified(true),
  },
  {
    title: "QUANTUM ETZ CHAIM",
    slug: "quantum-etz-chaim",
    series: "Quantum Etz Chaim",
    category: "Mystical Fiction",
    publicationStatus: "published",
    status: "Available",
    short: "The Tree of Life considered as quantum architecture.",
    long: "A work connecting the architecture of the Tree of Life with questions of physics, computation, consciousness, and information.",
    isbn: "1969659254",
    retailer:
      "https://www.amazon.com/QUANTUM-ETZ-CHAIM-KIAH-AVIYU/dp/1969659254",
    formats: ["Paperback"],
    productId: "1969659254",
    coverImage: "/covers/quantum-etz-chaim.jpg",
    coverWidth: 334,
    coverHeight: 500,
    coverStyle: "quantum",
    seo: "QUANTUM ETZ CHAIM by Kiah Aviyu.",
    verification: verified(),
  },
  {
    title: "THE INFINITE WAVE",
    slug: "infinite-wave",
    category: "Mystical Fiction",
    publicationStatus: "published",
    status: "Available",
    short: "A published work in Kiah Aviyu’s expanding literary library.",
    long: "THE INFINITE WAVE is part of Kiah Aviyu’s growing body of published work. Additional descriptive details will be added when confirmed.",
    formats: ["Paperback"],
    retailer: "https://www.amazon.com/dp/B0HW8SLNLL",
    productId: "B0HW8SLNLL",
    coverImage: "/covers/infinite-wave.jpg",
    coverWidth: 334,
    coverHeight: 500,
    coverStyle: "wave",
    seo: "THE INFINITE WAVE by Kiah Aviyu.",
    verification: { ...verified(), title: "owner-confirmed", cover: "previous-approved-cover" },
  },
  {
    title: "TIFERET",
    slug: "tiferet",
    category: "Mystical Fiction",
    publicationStatus: "published",
    status: "Available",
    short: "A published work in Kiah Aviyu’s expanding literary library.",
    long: "TIFERET is part of Kiah Aviyu’s growing body of published work. Additional descriptive details will be added when confirmed.",
    isbn: "1969659394",
    retailer: "https://www.amazon.com/TIFERET-Kiah-Aviyu/dp/1969659394",
    formats: ["Paperback"],
    productId: "1969659394",
    coverImage: "/covers/tiferet.jpg",
    coverWidth: 334,
    coverHeight: 500,
    coverStyle: "tiferet",
    seo: "TIFERET by Kiah Aviyu.",
    verification: verified(),
  },
];

export const flagshipBook = books.find((book) => book.featured) ?? books[0];

export const findBook = (slug: string) =>
  books.find((book) => book.slug === slug);

export const site = {
  name: "Kiah Aviyu",
  hebrew: "קיה אביעו",
  domain: "https://kiahaviyu.com",
  amazon: "https://www.amazon.com/s?k=kiah+aviyu",
  contactDestinations: {
    siteForm: "/contact",
    publicProject: "https://luminaNexus.org",
  },
  brandAssets: {
    logo: "/brand/kiah-aviyu-logo.jpg",
    titlePageSigil: "/brand/title-page.jpg",
  },
};

export const series = [
  {
    slug: "celestial-library",
    title: "The Celestial Library of the 231 Gates",
    short:
      "Books, gates, trees, reflections, and veiled connections arranged as a living literary architecture.",
  },
  {
    slug: "elijah-blaze",
    title: "Elijah Blaze",
    short:
      "A separate story world connected to the wider body of Kiah Aviyu’s work.",
  },
  {
    slug: "quantum-etz-chaim",
    title: "Quantum Etz Chaim",
    short:
      "A related world exploring tree, pattern, code, and interpretive structure.",
  },
  {
    slug: "forgotten-star",
    title: "The Forgotten Star Saga",
    short:
      "A mystical fiction series whose reading order and volume details will be added only when confirmed.",
  },
];

export const celestialLibraryVolumes = [
  { letter: "Aleph", title: "The Silence Before Light" },
  { letter: "Bet", title: "The House at the Beginning" },
  { letter: "Gimel", title: "The Road Between Worlds" },
  { letter: "Dalet", title: "The Door of Dust and Fire" },
  { letter: "He", title: "The Breath Within the Window" },
  { letter: "Vav", title: "The Golden Thread" },
  { letter: "Zayin", title: "The Edge of the Crown" },
  { letter: "Chet", title: "The Chamber of Living Walls" },
  { letter: "Tet", title: "The Hidden Good" },
  { letter: "Yod", title: "The Seed of the Infinite" },
  { letter: "Kaf", title: "The Open Hand" },
  { letter: "Lamed", title: "The Tower of Learning" },
  { letter: "Mem", title: "The Waters Beneath the Word" },
  { letter: "Nun", title: "The Descent and the Rising" },
  { letter: "Samekh", title: "The Circle That Holds" },
  { letter: "Ayin", title: "The Eye Within the Gate" },
  { letter: "Pe", title: "The Mouth of the Living Word" },
  { letter: "Tsadi", title: "The Path of the Righteous" },
  { letter: "Qof", title: "The Horizon Beyond Night" },
  { letter: "Resh", title: "The Head of the Turning" },
  { letter: "Shin", title: "The Fire That Speaks" },
  { letter: "Tav", title: "The Final Mark" },
  { letter: "Aleph Olam", title: "The Hidden Register" },
] as const;

export const celestialLibraryOverview = {
  opening:
    "The Celestial Library of the 231 Gates is a twenty-three-volume journey through the Hebrew alphabet, the relationships between its letters, and the hidden architecture formed when each letter is joined with every other.",
  primaryVolumes:
    "Across twenty-two primary volumes—from Aleph: The Silence Before Light to Tav: The Final Mark—each Hebrew letter becomes the root of a distinct literary and contemplative world. The series follows the full pattern of the 231 unique letter pairings, approaching each gate as a threshold of language, symbolism, story, memory, creation, and return.",
  relationships:
    "Drawing upon the imagery of Torah, Hebrew tradition, mystical reflection, speculative philosophy, and the evolving architecture of the Quantum Etz Chaim, these books explore the letters not as isolated signs, but as living relationships. Each volume opens a new chamber of the greater library: houses and roads, doors and windows, waters and fires, descent and ascent, silence and speech.",
  doctrine:
    "The series does not claim that its literary interpretations are established doctrine. Rather, it offers a reverent imaginative framework in which ancient letters may be encountered anew—without severing them from their sacred origins.",
  veiledIntroduction:
    "After the twenty-two visible volumes comes a final, veiled book:",
  alephOlam:
    "Aleph Olam stands beyond the ordinary count, not as another Hebrew letter, but as the concealed principle through which the completed pattern may be contemplated.",
  closing:
    "Together, the twenty-three volumes form one connected work: a celestial library of books, gates, trees, paths, and light—designed to be entered slowly, one letter and one threshold at a time.",
} as const;

export const projects = [
  {
    title: "LuminaNexus",
    url: "https://luminaNexus.org",
    short:
      "The primary public-benefit, curriculum, educational, research, and outreach mission connected to this body of work.",
  },
  {
    title: "Quantum Etz Chaim",
    url: "https://quantumetzchaim.com",
    short:
      "A related exploration of trees, patterns, and conceptual architecture.",
  },
  {
    title: "Ivrit Code",
    url: "https://ivritcode.org",
    short: "A separate project world focused on Hebrew, structure, and code.",
  },
  {
    title: "Elijah Blaze",
    url: "https://elijahblaze.com",
    short:
      "A distinct story world connected to the larger literary constellation.",
  },
];

export const news = [
  {
    slug: "living-library-rebuild",
    date: "2026-07-15",
    title: "The Living Library opens a new gate",
    excerpt:
      "KiahAviyu.com is being rebuilt as a clearer home for the books, series, gates, and connected projects.",
  },
];

export const nav = [
  ["Home", "/"],
  ["Books", "/books"],
  ["Series", "/series"],
  ["231 Gates", "/231-gates"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["News", "/news"],
  ["Press", "/press"],
  ["Contact", site.contactDestinations.siteForm],
] as const;

export const findSeries = (slug: string) => series.find((s) => s.slug === slug);
