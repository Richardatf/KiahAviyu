import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
const root = new URL("../", import.meta.url);
const read = (p) => readFile(new URL(p, root), "utf8");
test("identity and routes are centralized", async () => {
  const [content, site] = await Promise.all([
    read("lib/content.ts"),
    read("components/site.tsx"),
  ]);
  const source = content + site;
  assert.match(content, /קיה אביעו/);
  assert.doesNotMatch(content, /קיה אביו/);
  for (const route of [
    "/books",
    "/series",
    "/231-gates",
    "/projects",
    "/about",
    "/news",
    "/press",
    "/contact",
    "/privacy",
    "/terms",
    "/search",
  ])
    assert.match(source, new RegExp(route.replace("/", "\\/")));
  assert.match(site, /lang="he" dir="rtl"/);
});
test("forbidden placeholders and artifacts are absent", async () => {
  const files = [
    "app/page.tsx",
    "app/[...path]/page.tsx",
    "components/site.tsx",
    "lib/content.ts",
  ];
  for (const f of files) {
    const text = await read(f);
    assert.doesNotMatch(
      text,
      /contentReference|Lorem ipsum|Paste announcements|Phase 2|Optional later|TODO/i,
    );
  }
});
test("owner-verified Amazon products use direct links", async () => {
  const content = await read("lib/content.ts");
  for (const product of [
    "www.amazon.com/dp/1969659106",
    "www.amazon.com/dp/B0HPS4PHK5",
    "ADVERSARYS-PRAYER-Thanking-HaShem-Tries/dp/1969659459",
    "QUANTUM-ETZ-CHAIM-KIAH-AVIYU/dp/1969659254",
    "God-That-Ate-Grass/dp/B0H6VW4QS4",
    "You-Hear-Voices-Kiah-Aviyu/dp/B0H7LB9KGP",
    "ADAM-KADMON-KIAH-AVIYU/dp/196965953X",
    "www.amazon.com/dp/B0HW8SLNLL",
    "TIFERET-Kiah-Aviyu/dp/1969659394",
  ]) {
    assert.match(content, new RegExp(product));
  }
});

test("verified products use local official cover files", async () => {
  const content = await read("lib/content.ts");
  for (const slug of [
    "merkavat-hael",
    "tower-of-daat",
    "the-adversarys-prayer",
    "quantum-etz-chaim",
    "the-god-that-ate-grass",
    "do-you-hear-voices",
    "adam-kadmon",
    "infinite-wave",
    "tiferet",
  ]) {
    assert.match(content, new RegExp(`coverImage: "/covers/${slug}\\.jpg"`));
    await access(new URL(`../public/covers/${slug}.jpg`, import.meta.url));
  }
});

test("approved and generated brand artwork is project-local", async () => {
  for (const file of [
    "kiah-aviyu-logo.jpg",
    "title-page.jpg",
    "living-gate-hero.jpg",
    "celestial-library.jpg",
    "gates-lattice.jpg",
  ]) {
    await access(new URL(`../public/brand/${file}`, import.meta.url));
  }
});

test("unpublished catalog and publisher inquiry content are absent", async () => {
  const [content, page, shell, sitemap] = await Promise.all([
    read("lib/content.ts"),
    read("app/[...path]/page.tsx"),
    read("components/site.tsx"),
    read("app/sitemap.ts"),
  ]);
  const source = content + page + shell + sitemap;
  assert.doesNotMatch(
    source,
    /In Development|Coming Soon|publisher-inquiries/i,
  );
  for (const slug of [
    "eheyeh",
    "kabbalist-of-the-code",
    "beneath-eden",
    "forgotten-star-saga",
    "cube-of-the-scribe",
  ]) {
    assert.doesNotMatch(content, new RegExp(`slug: "${slug}"`));
  }
});

test("book facts have one verified source of truth", async () => {
  const [content, shell] = await Promise.all([
    read("lib/content.ts"),
    read("components/site.tsx"),
  ]);
  assert.match(content, /export const books: Book\[\]/);
  assert.match(content, /Thanking HaShem for the One Who Tries Us/);
  assert.doesNotMatch(content + shell, /Through the Tries|When He Tries You/);
  assert.match(content, /isbn: "1969659106"/);
  assert.doesNotMatch(content, /978-1-969659-10-2/);
  assert.match(content, /publicationStatus: "published"/);
  assert.match(content, /verification: verified/);
  assert.match(shell, /width=\{book\.coverWidth\}/);
});

test("the catalog uses the author's mystical fiction taxonomy", async () => {
  const [content, home] = await Promise.all([
    read("lib/content.ts"),
    read("app/page.tsx"),
  ]);
  assert.doesNotMatch(content + home, /Mystical Nonfiction|Fiction & Myth/);
  assert.equal(
    [...content.matchAll(/category: "Mystical Fiction"/g)].length,
    10,
  );
  assert.match(content, /title: "The Forgotten Star Saga"/);
  assert.match(content, /slug: "forgotten-star"/);
});

test("the Celestial Library keeps Adam Kadmon separate and names 23 volumes", async () => {
  const [content, page] = await Promise.all([
    read("lib/content.ts"),
    read("app/[...path]/page.tsx"),
  ]);
  const adamKadmon = content.match(
    /title: "ADAM KADMON",[\s\S]*?verification: verified\(true\),\n  },/,
  )?.[0];
  assert.ok(adamKadmon);
  assert.doesNotMatch(adamKadmon, /series:/);
  assert.equal(
    [...content.matchAll(/\{ letter: ".+?", title: ".+?" \}/g)].length,
    23,
  );
  assert.match(content, /Aleph Olam.*The Hidden Register/);
  assert.match(page, /The Gates are empty—for now\./);
});

test("the reserved Gate map generates 231 unique non-reversed pairs", async () => {
  const { gates, hebrewLetters } = await import("../lib/gates.ts");
  assert.equal(hebrewLetters.length, 22);
  assert.equal(gates.length, 231);
  assert.equal(new Set(gates.map((gate) => gate.slug)).size, 231);
  assert.ok(
    gates.every((gate) => gate.firstLetter.slug !== gate.secondLetter.slug),
  );
  const normalized = gates.map((gate) =>
    [gate.firstLetter.slug, gate.secondLetter.slug].sort().join("-"),
  );
  assert.equal(new Set(normalized).size, 231);
  assert.deepEqual(
    hebrewLetters.map(
      (letter) =>
        gates.filter((gate) => gate.firstLetter.slug === letter.slug).length,
    ),
    Array.from({ length: 22 }, (_, index) => 21 - index),
  );
});

test("the Celestial Library uses the author's approved framing", async () => {
  const content = await read("lib/content.ts");
  assert.match(
    content,
    /twenty-three-volume journey through the Hebrew alphabet/,
  );
  assert.match(
    content,
    /does not claim that its literary interpretations are established doctrine/,
  );
  assert.match(content, /Aleph Olam stands beyond the ordinary count/);
  assert.match(content, /one letter and one threshold at a time/);
});

test("corrected retailer destinations drive every storefront purchase path", async () => {
  const [content, home, cards, route] = await Promise.all([
    read("lib/content.ts"),
    read("app/page.tsx"),
    read("components/site.tsx"),
    read("app/[...path]/page.tsx"),
  ]);
  const { books } = await import("../lib/content.ts");
  const merkevet = books.find((b) => b.slug === "merkavat-hael");
  assert.equal(merkevet.title, "MERKEVET HA’EL");
  assert.equal(merkevet.productId, "B0HPS4PHK5");
  assert.equal(merkevet.retailer, "https://www.amazon.com/dp/B0HPS4PHK5");
  const tower = books.find((b) => b.slug === "tower-of-daat");
  assert.equal(tower.isbn, "1969659106");
  assert.equal(tower.productId, "1969659106");
  assert.equal(tower.retailer, "https://www.amazon.com/dp/1969659106");
  assert.doesNotMatch(content + home + cards + route, /B0HPTJLSVF|B0GPW2KX2T|B0HW1S9X1K|033692142X/);
  assert.match(home, /href=\{featured\.retailer\}/);
  assert.match(home, /const featured = flagshipBook/);
  assert.doesNotMatch(home, /\{books\.map/);
  assert.match(cards, /href=\{book\.retailer\}/);
  assert.match(route, /href=\{b\.retailer\}/);
  assert.match(route, /book\?\.coverImage/);
});

test("independently corroborated paperback listings remain marked paperback", async () => {
  const { books } = await import("../lib/content.ts");
  for (const id of ["1969659459", "B0H6VW4QS4", "1969659254", "1969659394"]) {
    const book = books.find((book) => book.productId === id);
    assert.ok(book, id);
    assert.ok(book.formats.includes("Paperback"), id);
  }
});

test("The Infinite Wave uses the owner's paperback listing", async () => {
  const { books } = await import("../lib/content.ts");
  const book = books.find((book) => book.slug === "infinite-wave");
  assert.equal(book.title, "THE INFINITE WAVE");
  assert.equal(book.retailer, "https://www.amazon.com/dp/B0HW8SLNLL");
  assert.equal(book.productId, "B0HW8SLNLL");
  assert.ok(book.formats.includes("Paperback"));
});

test("Merkevet Ha’El is the single promotional flagship", async () => {
  const { books, flagshipBook } = await import("../lib/content.ts");
  assert.equal(books.filter((b) => b.featured).length, 1);
  assert.equal(flagshipBook.productId, "B0HPS4PHK5");
  assert.equal(flagshipBook.retailer, "https://www.amazon.com/dp/B0HPS4PHK5");
  assert.equal(books.length, 13);
  const home = await read("app/page.tsx");
  assert.match(home, /Buy Merkevet Ha’El on Amazon/);
  assert.doesNotMatch(home, /<BookCard/);
});

test("the author identity and independently corroborated titles are centralized", async () => {
  const { books, authorIdentity, bookAuthor } = await import("../lib/content.ts");
  assert.equal(authorIdentity, "Kiah Aviyu is the pen name of Richard Allen Lee.");
  const titles = books.filter((b) => bookAuthor(b).includes("Richard Allen Lee"));
  assert.equal(titles.length, 4);
  for (const b of titles) {
    assert.equal(b.publicationStatus, "published");
    assert.equal(b.verification.retailer, "bookseller-corroborated-id");
    assert.ok(b.sourceUrl.startsWith("https://www.thriftbooks.com/"));
    assert.equal(b.retailer, "https://www.amazon.com/dp/" + b.productId);
    assert.equal(b.coverImage, "");
  }
  const route = await read("app/[...path]/page.tsx");
  assert.match(route, /name="author"/);
  assert.match(route, /bookAuthor\(b\)/);
});
