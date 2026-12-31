import type { Metadata } from "next";
import { CategoryLinks } from "../../components/reading-paths";
import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import {
  BookCard,
  BookCover,
  Breadcrumbs,
  EmptyState,
  FormBlock,
  Newsletter,
  PageHero,
  Shell,
  Status,
  StructuredData,
} from "../../components/site";
import {
  archivedBooks,
  authorIdentity,
  authorName,
  bookAuthor,
  penName,
  books,
  celestialLibraryOverview,
  celestialLibraryVolumes,
  findBook,
  flagshipBook,
  findSeries,
  news,
  projects,
  series,
  site,
} from "../../lib/content";
import { gates, hebrewLetters } from "../../lib/gates";

type Props = {
  params: Promise<{ path: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
const legacyRedirects: Record<string, string> = {
  published: "/books",
  unpublished: "/books",
  pathways: "/projects",
};
const titleFor = (path: string[]) =>
  path[0] === "books" && path[1]
    ? findBook(path[1])?.title
    : path[0] === "series" && path[1]
      ? findSeries(path[1])?.title
      : (
          {
            books: "Books",
            series: "Series",
            "231-gates": "231 Gates",
            projects: "Projects",
            about: "About",
            news: "News",
            press: "Press",
            contact: "Contact",
            privacy: "Privacy",
            terms: "Terms",
            search: "Search",
          } as Record<string, string>
        )[path[0]];
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const title = titleFor(path);
  if (path[0] === "books" && archivedBooks.some((b) => b.slug === path[1]))
    return { title, robots: { index: false, follow: true } };
  if (!title) return {};
  const book = path[0] === "books" && path[1] ? findBook(path[1]) : undefined;
  return {
    title,
    ...(book?.publicationStatus === "unpublished"
      ? { robots: { index: false, follow: true } }
      : {}),
    description: book?.seo ?? `${title} — Kiah Aviyu’s Living Library.`,
    alternates: { canonical: `/${path.join("/")}` },
    openGraph: {
      title: `${title} | Kiah Aviyu`,
      description: book?.seo ?? `${title} — Kiah Aviyu’s Living Library.`,
      images: [
        {
          url: book?.coverImage || "/brand/living-gate-hero.jpg",
          width: book?.coverWidth || 1672,
          height: book?.coverHeight || 941,
          alt: book
            ? `${book.title} book cover`
            : "A luminous navy-and-gold gateway opening from a book",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Kiah Aviyu`,
      description: book?.seo ?? `${title} — Kiah Aviyu’s Living Library.`,
      images: [book?.coverImage || "/brand/living-gate-hero.jpg"],
    },
  };
}

export default async function RoutePage({ params, searchParams }: Props) {
  const { path } = await params;
  const query = await searchParams;
  const [root, slug] = path;
  if (legacyRedirects[root] && !slug) permanentRedirect(legacyRedirects[root]);
  if (root === "books" && slug === "merkavat-hael" && path.length === 2) permanentRedirect("/books/merkevet-hael");
  if (root === "books" && slug) {
    const b = findBook(slug);
    if (!b) notFound();
    if (archivedBooks.some((book) => book.slug === slug))
      return (
        <Shell>
          <PageHero
            kicker="Library"
            title={b.title}
            intro="This title is not included in the current bookstore."
          />
          <section className="section-pad">
            <Link className="button gold" href="/books">
              Browse the current library
            </Link>
          </section>
        </Shell>
      );
    const related = books
      .filter(
        (x) =>
          x.slug !== b.slug &&
          (b.series === "The Forgotten Star Saga"
            ? x.series === b.series
            : x.series !== "The Forgotten Star Saga" && ((b.series && x.series === b.series) || x.category === b.category)),
      )
      .slice(0, 3);
    return (
      <Shell>
        <Breadcrumbs
          items={[["Home", "/"], ["Books", "/books"], [b.title]]}
          currentPath={`/books/${b.slug}`}
        />
        <article className="book-detail section-pad">
          <BookCover book={b} />
          <div>
            <p className="kicker">{b.category}</p>
            <Status>{b.status}</Status>
            <p className="meta">By {bookAuthor(b)}</p>
            <h1>{b.title}</h1>
            {b.subtitle && <h2>{b.subtitle}</h2>}
            <p className="lead">{b.long}</p>
            {b.series && (
              <p>
                <strong>Series:</strong>{" "}
                <Link
                  href={`/series/${series.find((s) => b.series === s.title)?.slug ?? "celestial-library"}`}
                >
                  {b.series}
                </Link>
              </p>
            )}
            {b.formats && (
              <p>
                <strong>Formats:</strong> {b.formats.join(", ")}
              </p>
            )}
            {b.isbn && (
              <p>
                <strong>ISBN:</strong> {b.isbn}
              </p>
            )}
            <div className="button-row" id="editions">
              {b.editions?.length ? (
                b.editions.map((edition) => (
                  <a
                    key={edition.productId}
                    className="button gold"
                    href={edition.retailer}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {edition.label.includes("Amazon")
                      ? edition.label
                      : `${edition.label} on Amazon`}
                  </a>
                ))
              ) : b.retailer ? (
                <a
                  className="button gold"
                  href={b.retailer}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Find on Amazon
                </a>
              ) : (
                <p className="availability">Retail link not yet verified.</p>
              )}
            </div>
            {b.retailer && (
              <p className="meta">
                Prices, formats and stock are confirmed by the retailer.
              </p>
            )}
            {b.sourceUrl && (
              <p>
                <a href={b.sourceUrl} target="_blank" rel="noopener noreferrer">
                  Paperback bookseller listing and bibliographic details
                </a>
              </p>
            )}
          </div>
          <StructuredData
            data={{
              "@context": "https://schema.org",
              "@type": "Book",
              "@id": `${site.domain}/books/${b.slug}#book`,
              name: b.title,
              alternateName: b.subtitle,
              author: b.author?.includes(" and ")
                ? [
                    { "@type": "Person", name: authorName },
                    { "@type": "Person", name: "Havari Silverstorm" },
                  ]
                : {
                    "@type": "Person",
                    name: bookAuthor(b),
                    "@id": `${site.domain}/#author`,
                  },
              isbn: b.isbn,
              bookFormat: b.formats?.join(", "),
              image: b.coverImage ? `${site.domain}${b.coverImage}` : undefined,
              inLanguage: "en",
              sameAs:
                b.editions?.map((edition) => edition.retailer) ??
                (b.retailer || undefined),
              url: `${site.domain}/books/${b.slug}`,
            }}
          />
        </article>
        {b.slug === flagshipBook.slug ? (
          <section className="related section-pad">
            <Link className="arrow-link" href="/books">
              Browse the complete library
            </Link>
          </section>
        ) : (
          <section className="related section-pad">
            <h2>Related books</h2>
            <div className="book-grid">
              {related.map((x) => (
                <BookCard book={x} key={x.slug} />
              ))}
            </div>
          </section>
        )}
      </Shell>
    );
  }
  if (root === "books" && !slug) {
    const term = String(query.q ?? "").toLowerCase();
    const cat = String(query.category ?? "");
    const by = String(query.author ?? "");
    const matches = (b: (typeof books)[number]) =>
      (!term ||
        `${b.title} ${b.subtitle ?? ""} ${b.short} ${bookAuthor(b)}`
          .toLowerCase().includes(term)) &&
      (!cat || b.category === cat) &&
      (!by || (by === authorName ? bookAuthor(b).includes(authorName) : bookAuthor(b) === by));
    const saga = books
      .filter((b) => b.series === "The Forgotten Star Saga" && matches(b))
      .sort((a, b) => (a.sequence ?? 99) - (b.sequence ?? 99));
    const filtered = books.filter(
      (b) => b.series !== "The Forgotten Star Saga" &&
        b.publicationStatus === "published" && matches(b)
    );
    return (
      <Shell>
        <PageHero
          kicker="The catalog"
          title="The Living Library."
          intro={`${authorIdentity} Explore published books and manuscripts under both names. Retailer pages provide current formats, prices and stock.`}
        />
        <section className="bookstore-intro editorial-section" aria-label="Browse the bookstore">
          <div><p className="kicker">Find a book by its subject</p><h2>Choose a shelf.</h2><p>Published editions link to their retailer. Read about forthcoming works separately.</p></div>
          <CategoryLinks active={cat} />
          {term || cat || by ? <Link className="arrow-link" href="/books">Clear all filters →</Link> : null}
        </section>
        <form className="filters" action="/books">
          <label>
            Search the bookstore
            <input
              name="q"
              defaultValue={String(query.q ?? "")}
              placeholder="Title, author or subject"
            />
          </label>
          <label>
            Category
            <select name="category" defaultValue={cat}>
              <option value="">All categories</option>
              {[...new Set(books.filter((b) => b.publicationStatus === "published").map((b) => b.category))].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Author
            <select name="author" defaultValue={by}>
              <option value="">Both names</option>
              <option value={penName}>{penName}</option>
              <option value={authorName}>{authorName}</option>
            </select>
          </label>
          <button>Filter</button>
        </form>
        {saga.length > 0 && (
          <section className="section-pad saga-shelf" aria-labelledby="saga-shelf-title">
            <div className="section-heading">
              <div>
                <p className="kicker">Science fiction · Planetary adventure</p>
                <h2 id="saga-shelf-title">The Forgotten Star Saga</h2>
                <p>Seven novels in reading order. Books VI and VII are coming soon.</p>
              </div>
              <Link className="button gold" href="/series/forgotten-star">Explore the seven-book saga</Link>
            </div>
            <div className="book-grid catalog">
              {saga.map((b) => <BookCard key={b.slug} book={b} />)}
            </div>
          </section>
        )}
        <div className="section-heading section-pad other-books-title">
          <div><p className="kicker">Explore the rest of the library</p><h2>Other published books</h2></div>
        </div>
        <p role="status" className="section-pad meta">
          {filtered.length} published{" "}
          {filtered.length === 1 ? "title" : "titles"} found outside the Forgotten Star Saga.
          {!(term || cat || by) && " Manuscripts are listed separately below."}
        </p>
        <section className="book-grid catalog section-pad other-book-grid">
          {filtered.length ? (
            filtered.map((b) => <BookCard book={b} key={b.slug} />)
          ) : (
            <EmptyState
              title="No books found"
              text="Try removing a filter or searching with a broader phrase."
            />
          )}
        </section>
        {!(term || cat || by) && (
          <section
            className="section-pad"
            aria-labelledby="manuscript-shelf-title"
          >
            <div className="section-heading">
              <div>
                <h2 id="manuscript-shelf-title">
                  Manuscripts &amp; companion projects
                </h2>
                <p>
                  Completed, prepared, or in-progress works with retail publication not yet
                  verified. No purchase links are provided.
                </p>
              </div>
            </div>
            <div className="book-grid catalog">
              {books
                .filter((book) => book.publicationStatus === "unpublished" && book.series !== "The Forgotten Star Saga")
                .map((book) => (
                  <BookCard key={book.slug} book={book} />
                ))}
            </div>
          </section>
        )}
      </Shell>
    );
  }
  if (root === "series" && slug) {
    const s = findSeries(slug);
    if (!s) notFound();
    const entries = books
      .filter((b) => b.series === s.title)
      .sort((a, b) => (a.sequence ?? 99) - (b.sequence ?? 99));
    return (
      <Shell>
        <Breadcrumbs
          items={[["Home", "/"], ["Series", "/series"], [s.title]]}
          currentPath={`/series/${s.slug}`}
        />
        <PageHero kicker="Series & worlds" title={s.title} intro={s.short} />
        <section className="book-grid catalog section-pad">
          {entries.length ? (
            entries.map((b) => <BookCard book={b} key={b.slug} />)
          ) : (
            <EmptyState
              title="The shelf is forming"
              text="Entries will appear here as their placement is confirmed."
            />
          )}
        </section>
      </Shell>
    );
  }
  if (root === "series")
    return (
      <Shell>
        <PageHero
          kicker="Connected bodies of work"
          title="Series & worlds."
          intro="Some books stand alone. Others open onto architectures that continue across volumes, gates, and related projects."
        />
        <section className="editorial-section visual-series-grid">
          {[...series].sort((a,b) => (a.slug === "forgotten-star" ? -1 : b.slug === "forgotten-star" ? 1 : 0)).map((s) => {
            const covers: Record<string,string> = { "forgotten-star":"a-princess-of-the-scarlet-world", "elijah-blaze":"beneath-eden", "celestial-library":"aleph-the-silence-before-light", "quantum-etz-chaim":"quantum-etz-chaim" };
            const book = books.find(b => b.slug === covers[s.slug]);
            return <Link className="visual-series-card" href={`/series/${s.slug}`} key={s.slug}>
              {book && <div className="visual-series-cover"><BookCover book={book} /></div>}
              <div><p className="kicker">Literary world</p><h2>{s.title}</h2><p>{s.short}</p><span className="arrow-link">Explore series →</span></div>
            </Link>;
          })}
        </section>
      </Shell>
    );
  if (root === "231-gates")
    return (
      <Shell>
        <PageHero
          kicker="The Living Library"
          title="The Celestial Library of the 231 Lights"
          intro="Twenty-three volumes form the literary architecture around the Gates. The Gates themselves have not yet been opened with public text."
        />
        <section className="library-manifesto section-pad">
          <div className="library-manifesto-heading">
            <p className="kicker">A journey through letter and relationship</p>
            <h2>The Celestial Library of the 231 Lights</h2>
          </div>
          <div className="library-manifesto-copy">
            <p className="lead">{celestialLibraryOverview.opening}</p>
            <p>{celestialLibraryOverview.primaryVolumes}</p>
            <p>{celestialLibraryOverview.relationships}</p>
            <blockquote>{celestialLibraryOverview.doctrine}</blockquote>
            <p>{celestialLibraryOverview.veiledIntroduction}</p>
            <h3>Aleph Olam — The Hidden Register</h3>
            <p>{celestialLibraryOverview.alephOlam}</p>
            <p className="closing">{celestialLibraryOverview.closing}</p>
          </div>
        </section>
        <section className="gates section-pad">
          <Image
            className="gates-artwork"
            src="/brand/gates-lattice.jpg"
            alt="Abstract lattice of luminous architectural gates with one veiled position"
            width={1536}
            height={1536}
            sizes="(max-width: 700px) 100vw, 55vw"
          />
          <div>
            <h2>The Gates are empty—for now.</h2>
            <p>
              No individual Gate currently contains public text. Their places
              remain deliberately open within the architecture until Kiah Aviyu
              opens them.
            </p>
            <h3>Twenty-two letters. One hidden register.</h3>
            <p>
              The twenty-two lettered volumes lead to Aleph Olam, the
              twenty-third volume and hidden register. These are volume titles,
              not completed Gate entries.
            </p>
            <a className="button dark" href="#gate-map">
              View the reserved Gates
            </a>
          </div>
        </section>
        <section className="gate-map section-pad" id="gate-map">
          <div className="section-heading">
            <div>
              <p className="kicker">The Twenty-Three Volumes</p>
              <h2>The Gates, gathered by letter.</h2>
            </div>
            <p>
              Each unique pairing appears once, within the volume of its first
              letter in canonical order. Tav completes the visible sequence;
              Aleph Olam remains beyond the count.
            </p>
          </div>
          <div className="gate-compartments">
            {hebrewLetters.map((letter, volumeIndex) => {
              const volume = celestialLibraryVolumes[volumeIndex];
              const volumeGates = gates.filter(
                (gate) => gate.firstLetter.slug === letter.slug,
              );
              return (
                <details
                  className="gate-compartment"
                  key={letter.slug}
                  open={volumeIndex === 0}
                >
                  <summary>
                    <span className="volume-number">
                      {String(volumeIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="hebrew" lang="he" dir="rtl">
                      {letter.character}
                    </span>
                    <span>
                      <b>{volume.letter}</b>
                      <small>{volume.title}</small>
                    </span>
                    <em>
                      {volumeGates.length
                        ? `${volumeGates.length} Gates`
                        : "Completing Volume"}
                    </em>
                  </summary>
                  {volumeGates.length ? (
                    <div className="reserved-gate-grid">
                      {volumeGates.map((gate) => (
                        <article className="reserved-gate-card" key={gate.slug}>
                          <div>
                            <span>
                              Gate {String(gate.number).padStart(3, "0")}
                            </span>
                            <b>{gate.status}</b>
                          </div>
                          <p className="hebrew" lang="he" dir="rtl">
                            {gate.hebrew}
                          </p>
                          <h3>{gate.title}</h3>
                          <small>
                            This position is mapped. Its text has not yet been
                            opened.
                          </small>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="compartment-note">
                      Tav closes the ordered alphabet. Its relationships are
                      already housed in the twenty-one preceding volumes, so no
                      pairing is repeated here.
                    </p>
                  )}
                </details>
              );
            })}
            <details className="gate-compartment hidden-register">
              <summary>
                <span className="volume-number">23</span>
                <span className="hebrew" lang="he" dir="rtl">
                  א
                </span>
                <span>
                  <b>{celestialLibraryVolumes[22].letter}</b>
                  <small>{celestialLibraryVolumes[22].title}</small>
                </span>
                <em>Beyond the 231</em>
              </summary>
              <p className="compartment-note">
                Aleph Olam is the hidden register, not another Hebrew letter and
                not a category within the 231 pairings.
              </p>
            </details>
          </div>
        </section>
      </Shell>
    );
  if (root === "projects")
    return (
      <Shell>
        <PageHero
          kicker="Connected worlds"
          title="Separate doors. Shared light."
          intro="Related projects have their own purposes and audiences. KiahAviyu.com remains the author gate."
        />
        <section className="project-grid page-projects section-pad">
          {projects.map((p) => (
            <a href={p.url} target="_blank" rel="noreferrer" key={p.title}>
              <span>◇</span>
              <h2>{p.title}</h2>
              <p>{p.short}</p>
              <b>Visit project ↗</b>
            </a>
          ))}
        </section>
      </Shell>
    );
  if (root === "about")
    return (
      <Shell>
        <PageHero
          kicker="The author"
          title="Kiah Aviyu"
          intro={`${authorIdentity} His writing spans Hebrew symbolism, mystical fiction, science fiction, and literary stories.`}
        />
        <section className="about-story section-pad">
          <Image
            className="title-page-art"
            src="/brand/title-page.jpg"
            alt="Kiah Aviyu title-page mark with the Hebrew name קיה אביעו"
            width={1086}
            height={1450}
            sizes="(max-width: 700px) 90vw, 35vw"
          />
          <div className="prose">
            <h2>One author, two names.</h2>
            <p>
              Explore the books published under both names in the{" "}
              <Link href="/books">complete bookstore</Link>, or browse{" "}
              <Link href={`/books?author=${encodeURIComponent(authorName)}`}>
                Richard Allen Lee’s books
              </Link>
              .
            </p>
            <p>
              Kiah Aviyu’s work attends to Hebrew letters as architecture and
              language, and to story as a disciplined space for questions about
              physics, symbolism, meaning, and return.
            </p>
            <p>
              The mystical fiction belongs to connected literary worlds without
              collapsing those worlds into doctrine. Torah-first respect,
              careful language, and aniconic visual thought guide the public
              presentation of the work.
            </p>
            <p>
              No public claim is made here to rabbinic, academic, institutional,
              or religious authority.
            </p>
          </div>
        </section>
      </Shell>
    );
  if (root === "news" && slug) {
    const n = news.find((x) => x.slug === slug);
    if (!n) notFound();
    return (
      <Shell>
        <Breadcrumbs
          items={[["Home", "/"], ["News", "/news"], [n.title]]}
          currentPath={`/news/${n.slug}`}
        />
        <article className="news-detail section-pad">
          <p className="kicker">
            News · <time dateTime={n.date}>{n.date}</time>
          </p>
          <h1>{n.title}</h1>
          <p className="lead">{n.excerpt}</p>
          <p>
            The new structure brings the catalog, series, 231 Gates, connected
            projects, and public-benefit mission into one calm, maintainable
            home. Confirmed details will continue to replace conservative status
            notes as the library grows.
          </p>
        </article>
      </Shell>
    );
  }
  if (root === "news")
    return (
      <Shell>
        <PageHero
          kicker="Notes from the library"
          title="News"
          intro="Release notes, publication updates, and changes across the connected worlds."
        />
        <section className="news-list section-pad">
          {news.map((n) => (
            <article key={n.slug}>
              <time dateTime={n.date}>{n.date}</time>
              <h2>
                <Link href={`/news/${n.slug}`}>{n.title}</Link>
              </h2>
              <p>{n.excerpt}</p>
              <Link className="arrow-link" href={`/news/${n.slug}`}>
                Read update →
              </Link>
            </article>
          ))}
        </section>
        <Newsletter />
      </Shell>
    );
  if (root === "press")
    return (
      <Shell>
        <PageHero
          kicker="Press room"
          title="Press & interviews"
          intro="Approved background, interview themes, selected book covers, and a clear path for media inquiries."
        />
        <section className="press-grid section-pad">
          <div>
            <h2>Short biography</h2>
            <p>
              Kiah Aviyu is an author of mystical fiction shaped by Hebrew
              language, sacred symbolism, and questions of meaning.
            </p>
            <h2>Long biography</h2>
            <p>
              Kiah Aviyu writes across connected literary and conceptual worlds.
              The work considers Hebrew letters as architecture, story as a
              vessel for inquiry, and books as gates into recurring questions of
              knowledge, trial, return, and reality. KiahAviyu.com is the author
              home; LuminaNexus.org carries the related educational and
              public-benefit mission.
            </p>
          </div>
          <div>
            <h2>Interview topics</h2>
            <ul>
              <li>Building a connected living library</li>
              <li>Hebrew letters as literary architecture</li>
              <li>Mystical inquiry and speculative fiction</li>
              <li>Torah-first respect in imaginative work</li>
              <li>Aniconic design and sacred symbolism</li>
            </ul>
            <h2>Rights & permissions</h2>
            <p>
              Book-cover use, excerpts, interviews, and permissions require
              written approval. No rights status should be inferred from this
              page.
            </p>
            <Link className="button dark" href="/contact">
              Request press materials
            </Link>
          </div>
        </section>
        <section className="author-mark section-pad">
          <Image
            src="/brand/kiah-aviyu-logo.jpg"
            alt="Kiah Aviyu logo: an open book, ascending flame forms, and a gold star"
            width={1254}
            height={1254}
            sizes="(max-width: 700px) 90vw, 420px"
          />
          <div>
            <p className="kicker">Approved author mark</p>
            <h2>Kiah Aviyu identity artwork</h2>
            <p>
              This supplied mark may be used with permission in approved press
              coverage. Do not alter, redraw, recolor, or extract its elements.
            </p>
            <a
              className="button dark"
              href="/brand/kiah-aviyu-logo.jpg"
              download
            >
              Download author mark
            </a>
          </div>
        </section>
        <section className="selected-covers section-pad">
          {books.slice(0, 2).map((b) => (
            <BookCover book={b} key={b.slug} />
          ))}
        </section>
      </Shell>
    );
  if (root === "contact")
    return (
      <Shell>
        <PageHero
          kicker="Contact"
          title="Begin a conversation."
          intro="General, press, and reader messages can begin here."
        />
        <FormBlock kind="contact" title="Contact Kiah Aviyu" />
      </Shell>
    );
  if (root === "privacy")
    return (
      <Shell>
        <PageHero
          kicker="Policy"
          title="Privacy"
          intro="A privacy-first site with no unnecessary tracking or cookies."
        />
        <section className="prose section-pad">
          <h2>Information you provide</h2>
          <p>
            Forms are not currently connected to a delivery provider and
            therefore do not submit or store personal information. This notice
            will be updated before form delivery is enabled.
          </p>
          <h2>Analytics and cookies</h2>
          <p>
            No optional analytics or advertising cookies are intentionally
            configured in this site.
          </p>
          <h2>External links</h2>
          <p>
            External sites apply their own privacy practices. Review those
            policies before providing information.
          </p>
        </section>
      </Shell>
    );
  if (root === "terms")
    return (
      <Shell>
        <PageHero
          kicker="Policy"
          title="Terms"
          intro="Terms for use of the Kiah Aviyu author site."
        />
        <section className="prose section-pad">
          <h2>Copyright</h2>
          <p>
            Site text, book titles, cover treatments, and original materials are
            protected by applicable rights. No license is granted except
            ordinary personal viewing of the site.
          </p>
          <h2>Accuracy</h2>
          <p>
            Publication and project information may change. Unconfirmed details
            are intentionally marked or omitted.
          </p>
          <h2>External services</h2>
          <p>
            Links to retailers and related projects are provided for
            convenience; their terms govern your use of those services.
          </p>
        </section>
      </Shell>
    );
  if (root === "search") {
    const q = String(query.q ?? "").trim();
    const hay = [
      ...books
        .filter((b) => b.publicationStatus === "published")
        .map((b) => ({
          type: "Book",
          title: b.title,
          text: `${b.subtitle ?? ""} ${b.short} ${bookAuthor(b)}`,
          url: `/books/${b.slug}`,
        })),
      ...series.map((s) => ({
        type: "Series",
        title: s.title,
        text: s.short,
        url: `/series/${s.slug}`,
      })),
      ...news.map((n) => ({
        type: "News",
        title: n.title,
        text: n.excerpt,
        url: `/news/${n.slug}`,
      })),
      ...projects.map((p) => ({
        type: "Project",
        title: p.title,
        text: p.short,
        url: p.url,
      })),
    ];
    const results = q
      ? hay.filter((x) =>
          `${x.title} ${x.text}`.toLowerCase().includes(q.toLowerCase()),
        )
      : [];
    return (
      <Shell>
        <PageHero
          kicker="Across the library"
          title="Search"
          intro="Search books, series, news, and connected projects."
        />
        <form className="search-form" action="/search">
          <label>
            Search the library
            <input
              name="q"
              defaultValue={q}
              autoFocus
              placeholder="Try ‘Alef’ or ‘Gates’"
            />
          </label>
          <button>Search</button>
        </form>
        <section className="search-results section-pad">
          {q ? (
            results.length ? (
              results.map((r) => (
                <article key={`${r.type}-${r.title}`}>
                  <span>{r.type}</span>
                  <h2>
                    {r.url.startsWith("http") ? (
                      <a href={r.url} target="_blank" rel="noreferrer">
                        {r.title} ↗
                      </a>
                    ) : (
                      <Link href={r.url}>{r.title}</Link>
                    )}
                  </h2>
                  <p>{r.text}</p>
                </article>
              ))
            ) : (
              <EmptyState
                title="No results"
                text={`Nothing matched “${q}”. Try a title, series, or broader subject.`}
              />
            )
          ) : (
            <EmptyState
              title="The library is ready"
              text="Enter a word or phrase to begin searching."
            />
          )}
        </section>
      </Shell>
    );
  }
  notFound();
}
