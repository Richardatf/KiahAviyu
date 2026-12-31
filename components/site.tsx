import Link from "next/link";
import Image from "next/image";
import { bookAuthor, nav, site, type Book } from "../lib/content";

export function HebrewName({ className = "" }: { className?: string }) {
  return (
    <span className={`hebrew ${className}`} lang="he" dir="rtl">
      {site.hebrew}
    </span>
  );
}
const navLabel = (label: string) => label === "Books" ? "Bookstore" : label === "Series" ? "Literary worlds" : label;
const primaryNav = nav.filter(([label]) => ["Home", "Books", "Series", "231 Gates", "Projects", "About"].includes(label));
const secondaryNav = nav.filter(([label]) => ["News", "Press", "Contact"].includes(label));
export function Header() {
  return (
    <header className="site-header">
      <a className="skip" href="#main">Skip to content</a>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Kiah Aviyu home">
          <span>Kiah Aviyu<span className="brand-mark" aria-hidden="true">✧</span></span>
          <span className="brand-subline"><HebrewName /><span aria-hidden="true">·</span> Living Library</span>
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          {primaryNav.filter(([label]) => label !== "Home").map(([label,url]) => <Link key={url} href={url}>{navLabel(label)}</Link>)}
          <details className="header-more">
            <summary>More <span aria-hidden="true">⌄</span></summary>
            <div className="more-panel">
              {secondaryNav.map(([label,url]) => <a key={url} href={url}>{label}</a>)}
            </div>
          </details>
        </nav>
        <div className="header-actions">
          <Link className="search-link" href="/search" aria-label="Search"><span aria-hidden="true">⌕</span><span>Search</span></Link>
        </div>
        <details className="mobile-menu">
          <summary>Menu <span aria-hidden="true">☰</span></summary>
          <nav aria-label="Mobile navigation">
            {nav.map(([label,url]) => <a key={url} href={url}>{navLabel(label)} <span aria-hidden="true">→</span></a>)}
          </nav>
        </details>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-identity">
          <Link className="footer-brand" href="/">Kiah Aviyu <span aria-hidden="true">✧</span></Link>
          <HebrewName />
          <p>The Living Library of Richard Allen Lee.<br />Books • Gates • Trees • Light.</p>
          <Link className="footer-author-link" href="/about">About the author →</Link>
        </div>
        <div>
          <h2>The bookstore</h2>
          <Link href="/books">All books</Link>
          <Link href="/series/forgotten-star">Forgotten Star Saga</Link>
          <Link href="/series/elijah-blaze">Elijah Blaze</Link>
          <Link href="/series">Literary worlds</Link>
          <Link href="/search">Search the library</Link>
        </div>
        <div>
          <h2>The Living Library</h2>
          <Link href="/231-gates">231 Gates</Link>
          <Link href="/projects">Connected projects</Link>
          <a href="https://luminanexus.org" target="_blank" rel="noopener noreferrer">LuminaNexus ↗</a>
          <Link href="/news">News</Link>
        </div>
        <div>
          <h2>Information</h2>
          <Link href="/press">Press</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} Kiah Aviyu. All rights reserved. <span>Kiah Aviyu is the pen name of Richard Allen Lee.</span></div>
    </footer>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
export function PageHero({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="page-hero">
      <div className="line-motif" aria-hidden="true" />
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <p>{intro}</p>
    </section>
  );
}
export function Breadcrumbs({
  items,
  currentPath,
}: {
  items: Array<[string, string?]>;
  currentPath: string;
}) {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {items.map(([label, url], i) => (
          <span key={label}>
            {i > 0 && <b aria-hidden="true">/</b>}
            {url ? <Link href={url}>{label}</Link> : label}
          </span>
        ))}
      </nav>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map(([name, url], index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: `${site.domain}${url ?? currentPath}`,
          })),
        }}
      />
    </>
  );
}
export function BookCover({ book }: { book: Book }) {
  if (book.coverImage) {
    return (
      <div className="book-cover official-cover">
        <Image
          src={book.coverImage}
          alt={`${book.title}${book.subtitle ? `: ${book.subtitle}` : ""} ${book.verification.cover === "previous-approved-cover" ? "previously approved cover" : "book cover"}`}
          width={book.coverWidth}
          height={book.coverHeight}
          unoptimized
        />
      </div>
    );
  }
  return (
    <div
      className="book-cover missing-cover"
      aria-label={`Title panel for ${book.title}`}
    >
      <small>Cover not shown</small>
      <strong>{book.title}</strong>
      {book.subtitle && <em>{book.subtitle}</em>}
      <b>{bookAuthor(book)}</b>
    </div>
  );
}
export function BookCard({ book }: { book: Book }) {
  return (
    <article className="book-card" data-book-status={book.status}>
      <Link href={`/books/${book.slug}`}>
        <BookCover book={book} />
      </Link>
      <div className="book-card-copy">
        <div className="book-card-topline">
          <p className="meta">{book.sequence ? `Book ${book.sequence} · ${book.category}` : book.category}</p>
          <p className="book-status-pill">{book.status}</p>
        </div>
        <h2>
          <Link href={`/books/${book.slug}`}>{book.title}</Link>
        </h2>
        {book.subtitle && <p className="subtitle">{book.subtitle}</p>}
        <p className="meta">By {bookAuthor(book)}</p>
        <p>{book.short}</p>
        {!book.retailer && <p className="meta retail-pending">Retail link not yet verified.</p>}
        <div className="book-card-actions">
          {book.editions && book.editions.length > 1 ? (
            <Link
              className="button gold"
              href={`/books/${book.slug}#editions`}
              aria-label={`Choose an edition of ${book.title}`}
            >
              Choose an edition
            </Link>
          ) : book.retailer ? (
            <a
              className="button gold"
              href={book.retailer}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Find ${book.title} on Amazon`}
            >
              Find on Amazon
            </a>
          ) : null}
          <Link className="arrow-link" href={`/books/${book.slug}`}>
            Book details
          </Link>
        </div>
      </div>
    </article>
  );
}
export function Status({ children }: { children: string }) {
  return <span className="status">{children}</span>;
}
export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty">
      <div aria-hidden="true">◇</div>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function FormBlock({ kind, title }: { kind: string; title: string }) {
  return (
    <section className="form-panel">
      <h2>{title}</h2>
      <p className="form-notice" id={`${kind}-status`}>
        This form is ready for a delivery provider. Until one is connected, use
        the project links for public information; no submission will be falsely
        reported as sent.
      </p>
      <form data-form-kind={kind} aria-describedby={`${kind}-status`}>
        <div className="field-row">
          <label>
            First name
            <input name="firstName" autoComplete="given-name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
        </div>
        <label>
          Topic
          <select name="topic" required>
            <option value="">Choose a topic</option>
            <option>General inquiry</option>
            <option>Press or interview</option>
            <option>Reader message</option>
          </select>
        </label>
        <label>
          Message
          <textarea name="message" rows={6} required minLength={20} />
        </label>
        <label className="consent">
          <input type="checkbox" required /> I consent to the use of this
          information to respond to my inquiry.
        </label>
        <label className="honeypot" aria-hidden="true">
          Leave blank
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
        <button type="submit" disabled aria-describedby={`${kind}-status`}>
          Send inquiry
        </button>
      </form>
    </section>
  );
}
export function Newsletter() {
  return (
    <section className="newsletter">
      <div>
        <p className="kicker">Letters from the library</p>
        <h2>News at the threshold.</h2>
        <p>
          Occasional notes on books, gates, and connected projects. Delivery
          will open when a newsletter provider is connected.
        </p>
      </div>
      <form>
        <label>
          First name
          <input name="firstName" disabled />
        </label>
        <label>
          Email address
          <input type="email" name="email" disabled />
        </label>
        <button disabled>Join the list</button>
      </form>
    </section>
  );
}
