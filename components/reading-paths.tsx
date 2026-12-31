import Link from "next/link";
import { BookCover } from "./site";
import { books, type Book } from "../lib/content";

export const readingPaths = [
  { name: "The Forgotten Star Saga", label: "I · Planetary adventure", description: "Travel with Daniel Vale across ancient Mars and worlds beyond.", href: "/series/forgotten-star", bookSlug: "a-princess-of-the-scarlet-world", tone: "scarlet" },
  { name: "The Elijah Blaze Saga", label: "II · Young adult adventure", description: "Discover the extraordinary world beneath the familiar.", href: "/series/elijah-blaze", bookSlug: "beneath-eden", tone: "eden" },
  { name: "Mystical fiction", label: "III · Sacred imagination", description: "Explore Hebrew symbolism, faith, knowledge and the thresholds between worlds.", href: "/books?category=Mystical+Fiction", bookSlug: "merkavat-hael", tone: "mystical" },
  { name: "The Celestial Library", label: "IV · Hebrew and the gates", description: "Enter the literary journey through the letters and their 231 relationships.", href: "/231-gates", bookSlug: "aleph-the-silence-before-light", tone: "celestial" },
] as const;

export function ReadingPaths() {
  return (
    <div className="reading-path-grid">
      {readingPaths.map((path) => {
        const book = books.find((entry) => entry.slug === path.bookSlug)!;
        return (
          <Link key={path.href} className={`reading-path reading-path-${path.tone}`} href={path.href}>
            <div className="reading-path-cover"><BookCover book={book} /></div>
            <div className="reading-path-copy">
              <p className="kicker">{path.label}</p>
              <h3>{path.name}</h3>
              <p>{path.description}</p>
              <span className="reading-path-action">Explore <span aria-hidden="true">↗</span></span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function ShelfTeaser({ book, number }: { book: Book; number: number }) {
  return (
    <Link className="shelf-teaser" href={`/books/${book.slug}`}>
      <span className="shelf-teaser-number">Book {String(number).padStart(2, "0")}</span>
      <BookCover book={book} />
      <h3>{book.title}</h3>
      <span className="shelf-teaser-state">{book.status}</span>
    </Link>
  );
}

export function CategoryLinks({ active = "" }: { active?: string }) {
  const categories = ["Mystical Fiction", "Science Fiction", "Speculative Fiction", "Literary Fiction", "Children & Coloring"];
  return (
    <nav className="category-links" aria-label="Browse book categories">
      <Link href="/books" aria-current={!active ? "page" : undefined}>All books</Link>
      {categories.map((category) => (
        <Link key={category} href={`/books?category=${encodeURIComponent(category)}`} aria-current={active === category ? "page" : undefined}>
          {category}
        </Link>
      ))}
    </nav>
  );
}
