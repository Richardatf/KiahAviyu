import Link from "next/link";

export function ForgottenStarTrailer({ seriesPage = false }: { seriesPage?: boolean }) {
  return (
    <section className="forgotten-trailer section-pad" aria-labelledby="forgotten-trailer-heading">
      <div className="forgotten-trailer-inner">
        <div className="forgotten-trailer-copy">
          <p className="kicker">A journey across worlds · 52 seconds</p>
          <h2 id="forgotten-trailer-heading">The Forgotten Star Saga</h2>
          <p>Seven novels. One destiny. Follow Daniel Vale from the Arizona desert into the mysteries of the scarlet world and beyond.</p>
          <p className="forgotten-trailer-note">Series trailer by Richard Allen Lee, with AI-assisted imagery and original instrumental music.</p>
          {!seriesPage && <Link className="button gold" href="/series/forgotten-star">Explore the seven-book saga</Link>}
        </div>
        <div className="forgotten-trailer-media">
          <video aria-label="The Forgotten Star Saga series trailer" controls playsInline preload="metadata" poster="/media/forgotten-star-series-poster.jpg" width={1280} height={720}>
            <source src="/media/forgotten-star-series-trailer.mp4" type="video/mp4" />
            <track kind="captions" src="/media/forgotten-star-series-trailer.vtt" srcLang="en" label="English" />
            Your browser does not support video playback. <a href="/media/forgotten-star-series-trailer.mp4">Open the trailer MP4.</a>
          </video>
          <details className="forgotten-transcript">
            <summary>Read the trailer transcript (including visual descriptions)</summary>
            <ol>
              <li><b>0:00–0:07 — Arizona, 1913.</b> A lone explorer stands in a rugged desert canyon. “He went looking for a mineral deposit. Daniel Vale vanished from Earth.”</li>
              <li><b>0:07–0:14 — The Scarlet World.</b> Two travelers overlook a red canyon, with riders and flying craft in the distance. “He found a world beneath another sun. A princess. Pursuers. A fight to survive.”</li>
              <li><b>0:14–0:21 — The Glass City.</b> Figures overlook an immense crystalline city, its bridges and canals. “Even the roads could fall from the sky. An extraordinary city. A fragile future.”</li>
              <li><b>0:21–0:29 — The Outward Path.</b> A sailing vessel approaches a monumental doorway in a canyon. “Beyond every horizon lay another mystery. Ancient routes that should not exist.”</li>
              <li><b>0:29–0:37 — Beyond the Suns.</b> Two travelers approach a monumental arch beneath two celestial lights. “How far would you go to find your way home? Worlds divided by distance, time, and power.”</li>
              <li><b>0:37–0:44 — The Complete Seven-Book Journey.</b> The seven titles appear in order: A Princess of the Scarlet World; The Siege of the Glass City; The Raiders of the Outward Path; The Warlords of Ancient Mars; The Shattered Ladder; Beyond the Suns; The Lord of the Two Stars. Credited to Richard Allen Lee.</li>
              <li><b>0:44–0:52 — The Forgotten Star Saga.</b> The collection cover appears beside the title card: “Seven novels. One destiny. Richard Allen Lee. Explore the worlds beyond our own. KiahAviyu.com.”</li>
            </ol>
            <p>Original instrumental music accompanies the entire trailer. No spoken dialogue.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
