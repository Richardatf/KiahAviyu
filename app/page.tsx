import Link from "next/link";
import Image from "next/image";
import { BookCover, HebrewName, Newsletter, Shell, StructuredData } from "../components/site";
import { CategoryLinks, ReadingPaths, ShelfTeaser } from "../components/reading-paths";
import { authorIdentity, books, flagshipBook, news, projects, site } from "../lib/content";

export default function Home() {
  const featured = flagshipBook;
  const saga = books.filter((b) => b.series === "The Forgotten Star Saga" && b.sequence && b.sequence <= 5).sort((a, b) => a.sequence! - b.sequence!);
  const heroBooks = ["tower-of-daat", "a-princess-of-the-scarlet-world", "beneath-eden"].map((slug) => books.find((book) => book.slug === slug)!);
  return (
    <Shell>
      <StructuredData data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "Person", "@id": `${site.domain}/#author`, name: site.authorName, alternateName: [site.name, site.hebrew], url: site.domain },
        { "@type": "WebSite", "@id": `${site.domain}/#website`, name: site.name, url: site.domain, publisher: { "@id": `${site.domain}/#author` }, potentialAction: { "@type": "SearchAction", target: `${site.domain}/search?q={search_term_string}`, "query-input": "required name=search_term_string" } },
      ] }} />

      <section className="editorial-hero" aria-labelledby="home-title">
        <div className="editorial-hero-copy">
          <p className="kicker hero-imprint"><span aria-hidden="true" /> Welcome to the Living Library</p>
          <h1 id="home-title">Richard<br />Allen Lee<span className="hero-period">.</span></h1>
          <p className="hero-pen-name">Also writing as <strong>Kiah Aviyu</strong> <HebrewName /></p>
          <p className="hero-lead">From the ancient worlds of Mars to the mysteries of Hebrew, faith, and science.</p>
          <p className="hero-intro">Explore the books, discover a new series, and follow the questions that connect them.</p>
          <div className="button-row">
            <Link className="button dark" href="/books">Browse all books <svg className="button-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg></Link>
            <Link className="hero-secondary" href="/series">Explore the literary worlds <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="editorial-hero-exhibit">
          <div className="hero-art" aria-hidden="true" />
          <div className="exhibit-masthead"><span>SELECTED READING</span><span aria-hidden="true">✧</span></div>
          <div className="exhibit-books">
            {heroBooks.map((book, i) => (
              <Link href={`/books/${book.slug}`} className={`exhibit-book exhibit-book-${i+1}`} key={book.slug} aria-label={`Discover ${book.title}`}>
                <BookCover book={book} />
              </Link>
            ))}
          </div>
          <div className="exhibit-caption"><span>Three books. Three worlds.</span><Link href="/books">The bookstore →</Link></div>
        </div>
      </section>

      <section className="editorial-section paths-section" aria-labelledby="worlds-title">
        <div className="editorial-heading">
          <div><p className="kicker">A place to begin</p><h2 id="worlds-title">Choose your world.</h2></div>
          <p>Enter through an adventure, a question, or the letters themselves.</p>
        </div>
        <ReadingPaths />
      </section>

      <section className="editorial-section home-saga" aria-labelledby="saga-title">
        <div className="editorial-heading">
          <div><p className="kicker">A seven-book planetary adventure</p><h2 id="saga-title">The Forgotten Star Saga</h2></div>
          <div><p>Follow Daniel Vale across the scarlet world and beyond. Books I–V have Amazon listings; Books VI and VII are coming soon.</p><Link className="arrow-link" href="/series/forgotten-star">The complete reading order →</Link></div>
        </div>
        <div className="shelf-teaser-grid">
          {saga.map((book) => <ShelfTeaser key={book.slug} book={book} number={book.sequence!} />)}
        </div>
      </section>

      <section className="editorial-section single-book-feature" aria-labelledby="featured-title">
        <div className="featured-gallery"><Link href={`/books/${featured.slug}`}><BookCover book={featured} /></Link><p>From the mystical fiction shelf</p></div>
        <div className="featured-description">
          <p className="kicker">Featured work · Kiah Aviyu</p>
          <h2 id="featured-title">{featured.title}</h2>
          {featured.subtitle && <p className="featured-subtitle">{featured.subtitle}</p>}
          <p>{featured.long}</p>
          <div className="button-row">
            <Link href={`/books/${featured.slug}`} className="button dark">About the book</Link>
            {featured.retailer && <a href={featured.retailer} target="_blank" rel="noopener noreferrer" className="button outline">Find on Amazon ↗</a>}
          </div>
        </div>
      </section>

      <section className="editorial-section browse-categories" aria-labelledby="category-title">
        <div><p className="kicker">The bookstore</p><h2 id="category-title">Find your next read.</h2><p>Browse by subject or explore the full library under both author names.</p></div>
        <CategoryLinks />
        <Link href="/books" className="button dark">See the complete catalog →</Link>
      </section>

      <section className="editorial-section living-library-feature" aria-labelledby="library-title">
        <Image src="/brand/celestial-library.jpg" alt="An abstract open book branching into luminous geometric paths" width={1536} height={1024} sizes="(max-width: 760px) 100vw, 45vw" />
        <div>
          <p className="kicker">The Celestial Library</p><h2 id="library-title">Twenty-two letters.<br />One hidden register.</h2>
          <p>Explore the Living Library of the 231 Gates. Its twenty-three-volume architecture honours the letters, their relationships and the veiled threshold of Aleph Olam.</p>
          <Link href="/231-gates" className="button gold">Approach the gates →</Link>
        </div>
      </section>

      <section className="editorial-section author-intro" aria-labelledby="author-title">
        <div><p className="kicker">About the author</p><h2 id="author-title">One author.<br />Many worlds.</h2></div>
        <div><p className="author-declaration">{authorIdentity}</p><p>His work spans speculative fiction, planetary adventure, Hebrew language, sacred imagination and the exploration of science and meaning. The books are distinct journeys, with connected projects beyond the page.</p><div className="button-row"><Link className="button dark" href="/about">Meet the author</Link><Link className="arrow-link" href="/projects">Explore the connected projects →</Link></div></div>
      </section>

      <section className="editorial-section related-worlds" aria-labelledby="projects-title">
        <div className="editorial-heading"><div><p className="kicker">Beyond the books</p><h2 id="projects-title">Connected projects.</h2></div><p>Separate homes for education, research, code and adventure.</p></div>
        <div className="connected-project-grid">
          {projects.map((project) => <a key={project.title} href={project.url} target="_blank" rel="noopener noreferrer"><h3>{project.title}</h3><p>{project.short}</p><span>Visit project ↗</span></a>)}
        </div>
        <p className="project-note">LuminaNexus is the connected educational, curriculum, research, outreach and public-benefit mission.</p>
      </section>

      <section className="editorial-section latest-note" aria-label="From the library">
        <p className="kicker">From the library</p>
        <article><time dateTime={news[0].date}>{new Date(`${news[0].date}T12:00:00`).toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric"})}</time><h2>{news[0].title}</h2><p>{news[0].excerpt}</p><Link className="arrow-link" href={`/news/${news[0].slug}`}>Read the update →</Link></article>
      </section>
      <Newsletter />
    </Shell>
  );
}
