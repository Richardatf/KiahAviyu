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
test("published retailer links are unique, exact and excluded editions are absent", async () => {
  const { books, archivedBooks } = await import("../lib/content.ts");
  const ids = [];
  for (const b of books) {
    if (!b.retailer) {
      assert.ok(
        ["Edition verification pending", "Manuscript", "Coming soon", "Published — Amazon link pending"].includes(b.status),
        b.slug,
      );
      assert.equal(b.productId, "");
      continue;
    }
    assert.match(
      b.retailer,
      /^https:\/\/www\.amazon\.com\/(?:[^/]+\/)?dp\/[A-Z0-9]{10}$/,
    );
    assert.equal(b.retailer.split("/").at(-1), b.productId);
    for (const edition of b.editions ?? [
      { productId: b.productId, retailer: b.retailer },
    ]) {
      assert.equal(edition.retailer.split("/").at(-1), edition.productId);
      ids.push(edition.productId);
    }
  }
  assert.equal(new Set(ids).size, ids.length);
  for (const bad of [
    "B0HPTJLSVF",
    "B0GPW2KX2T",
    "B0HW1S9X1K",
    "033692142X",
    "B0H6VW4QS4",
    "B0HW8SLNLL",
  ])
    assert.ok(!ids.includes(bad), bad);
  assert.equal(archivedBooks.length, 1);
  assert.equal(archivedBooks[0].slug, "the-god-that-ate-grass");
  assert.equal(archivedBooks[0].retailer, "");
  assert.ok(!books.some((b) => b.slug === archivedBooks[0].slug));
});
test("every shown cover is a project-local existing image with measured dimensions", async () => {
  const { books } = await import("../lib/content.ts");
  for (const b of books)
    if (b.coverImage) {
      assert.match(b.coverImage, /^\/covers\/.+\.jpg$/);
      assert.ok(b.coverWidth > 0 && b.coverHeight > 0);
      await access(new URL("../public" + b.coverImage, import.meta.url));
    } else {
      assert.equal(b.coverWidth, 0);
      assert.equal(b.coverHeight, 0);
      assert.equal(b.verification.cover, "not-yet-supplied");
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

test("manuscripts are clearly separated from retailer-linked books", async () => {
  const { books } = await import("../lib/content.ts");
  const drafts = books.filter((b) => b.publicationStatus === "unpublished");
  assert.equal(drafts.length, 11);
  for (const b of drafts) {
    assert.ok(["Manuscript", "Coming soon"].includes(b.status));
    assert.equal(b.retailer, "");
    assert.equal(b.productId, "");
    assert.equal(b.editions, undefined);
  }
  const content = await read("lib/content.ts");
  assert.doesNotMatch(content, /publisher-inquiries/i);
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
  assert.ok(
    (await import("../lib/content.ts")).books.some(
      (b) => b.category === "Mystical Fiction",
    ),
  );
  assert.match(content, /title: "The Forgotten Star Saga"/);
  assert.match(content, /slug: "forgotten-star"/);
});

test("the Celestial Library keeps Adam Kadmon separate and names 23 volumes", async () => {
  const [content, page] = await Promise.all([
    read("lib/content.ts"),
    read("app/[...path]/page.tsx"),
  ]);
  const { books } = await import("../lib/content.ts");
  const adamKadmon = books.find((b) => b.slug === "adam-kadmon");
  assert.ok(adamKadmon);
  assert.equal(adamKadmon.series, undefined);
  assert.equal(adamKadmon.productId, "196965953X");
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

test("corrected and disputed retailer destinations are handled safely", async () => {
  const { books, flagshipBook, authorIdentity, bookAuthor } =
    await import("../lib/content.ts");
  const by = (slug) => books.find((b) => b.slug === slug);
  assert.equal(flagshipBook.productId, "B0HPS4PHK5");
  assert.equal(by("tower-of-daat").productId, "1969659106");
  assert.equal(by("adam-kadmon").productId, "196965953X");
  for (const slug of ["infinite-wave", "aleph-the-silence-before-light"]) {
    assert.equal(by(slug).retailer, "");
    assert.equal(by(slug).status, "Edition verification pending");
  }
  assert.equal(books.length, 39);
  assert.equal(books.filter((b) => b.retailer).length, 26);
  assert.equal(books.filter((b) => b.featured).length, 1);
  assert.equal(
    authorIdentity,
    "Kiah Aviyu is the pen name of Richard Allen Lee.",
  );
  assert.equal(bookAuthor(by("beneath-eden")), "Richard Allen Lee");
  assert.deepEqual(
    by("the-kabbalist-of-the-code").editions.map((e) => [e.label, e.productId]),
    [
      ["Paperback", "B0HXZ884PL"],
      ["Kindle", "B0HY363SJY"],
    ],
  );
  assert.deepEqual(
    by("beneath-eden").editions.map((e) => e.productId),
    ["B0HX7ZS7TH", "B0HXC2J83K"],
  );
  for (const slug of [
    "the-first-shardling",
    "the-last-prime-before-dawn",
    "the-last-minyan-on-mars",
    "it-is-not-ai",
  ]) {
    const b = by(slug);
    assert.equal(b.publicationStatus, "published");
    assert.equal(b.verification.retailer, "bookseller-corroborated-id");
    assert.match(b.sourceUrl, /^https:\/\/www\.thriftbooks\.com\//);
  }
});
test("known reading order matches series exactly", async () => {
  const { books } = await import("../lib/content.ts");
  assert.deepEqual(
    books
      .filter((b) => b.series === "The Forgotten Star Saga" && b.sequence)
      .map((b) => b.sequence),
    [1, 2, 3, 4, 5, 6, 7],
  );
  assert.deepEqual(
    books
      .filter((b) => b.series === "Elijah Blaze" && b.sequence)
      .map((b) => b.sequence),
    [1, 2, 3],
  );
});

test("the seven-volume saga and collection retain only authorized catalog assets", async () => {
  const { books } = await import("../lib/content.ts");
  const saga = books.filter(b => b.series === "The Forgotten Star Saga");
  assert.equal(saga.length, 8);
  assert.equal(saga.filter(b => b.retailer).length, 5);
  const collection = saga.find(b => b.slug === "forgotten-star-complete-collection");
  assert.equal(collection.status, "Manuscript");
  assert.equal(collection.retailer, "");
  assert.deepEqual(saga.filter(b => b.retailer).map(b => b.productId), [
    "B0HW6J8VBJ", "B0HWL3F48T", "B0HX2KL9YJ", "B0HXZCRSF2", "B0HY19FYR6"
  ]);
  for (const file of ["forgotten-star-series-trailer.mp4", "forgotten-star-series-poster.jpg", "forgotten-star-series-trailer.vtt"]) {
    await assert.rejects(access(new URL("../public/media/" + file, import.meta.url)), { code: "ENOENT" });
  }
  await assert.rejects(access(new URL("../components/forgotten-star-trailer.tsx", import.meta.url)), { code: "ENOENT" });
  for (const file of ["app/page.tsx", "app/[...path]/page.tsx", "lib/content.ts", "app/globals.css", "netlify.toml"]) {
    const source = await read(file);
    assert.doesNotMatch(source, /ForgottenStarTrailer|forgotten-star-series-(?:trailer|poster)|forgotten-trailer|series trailer/i);
  }
  assert.match(await read("app/[...path]/page.tsx"), /Explore the seven-book saga/);
});

test("the catalog separates the saga and identifies two forthcoming volumes", async () => {
  const { books } = await import("../lib/content.ts");
  const saga = books.filter(b => b.series === "The Forgotten Star Saga");
  assert.deepEqual(saga.filter(b => b.status === "Coming soon").map(b => b.sequence), [6,7]);
  assert.equal(saga.find(b => b.sequence === 5).status, "Published");
  assert.equal(saga.find(b => b.sequence === 5).retailer, "https://www.amazon.com/dp/B0HY19FYR6");
  assert.equal(saga.find(b => b.sequence === 5).verification.retailer, "owner-provided");
  const page = await read("app/[...path]/page.tsx");
  assert.match(page, /aria-labelledby="saga-shelf-title"/);
  assert.match(page, /Other published books/);
});

test("the editorial home and bookstore preserve cover-led navigational paths", async () => {
  const [home, paths, shell, page] = await Promise.all([
    read("app/page.tsx"), read("components/reading-paths.tsx"),
    read("components/site.tsx"), read("app/[...path]/page.tsx")
  ]);
  assert.match(home, /className="editorial-hero"/);
  assert.match(home, /Richard<br \/>Allen Lee/);
  assert.match(home, /Browse all books/);
  assert.match(home, /<ReadingPaths/);
  for (const route of ["/series/forgotten-star", "/series/elijah-blaze", "/231-gates", "/books?category=Mystical+Fiction"]) {
    assert.ok(paths.includes(route));
  }
  assert.match(page, /className="editorial-section visual-series-grid"/);
  assert.match(page, /<CategoryLinks active=\{cat\}/);
  assert.match(shell, /aria-label="Main navigation"/);
  assert.match(shell, /aria-label="Mobile navigation"/);
  assert.match(shell, /data-book-status=\{book.status\}/);
  assert.doesNotMatch(home + paths + shell + page, /forgotten-star-series-trailer|<video/i);
});

test("only the corrected Merkevet edition is exposed", async () => {
  const { books, archivedBooks } = await import("../lib/content.ts");
  const matches = [...books, ...archivedBooks].filter(b => /merk[ae]v[ae]t/i.test(b.title));
  assert.equal(matches.length, 1);
  assert.equal(matches[0].slug, "merkevet-hael");
  assert.equal(matches[0].title, "MERKEVET HA’EL");
  assert.equal(matches[0].retailer, "https://www.amazon.com/dp/B0HPS4PHK5");
  assert.equal(matches[0].coverImage, "/covers/merkevet-hael.jpg");
  assert.equal(matches[0].coverWidth, 720);
  assert.equal(matches[0].coverHeight, 1080);
  await access(new URL("../public/covers/merkevet-hael.jpg", import.meta.url));
  await assert.rejects(access(new URL("../public/covers/merkavat-hael.jpg", import.meta.url)));
});
