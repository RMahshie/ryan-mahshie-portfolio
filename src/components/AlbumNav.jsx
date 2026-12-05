import { useEffect, useState } from 'react';

// The album in view is the last one whose top has passed 35% of the way down the screen,
// or the last album once the page is scrolled to the bottom.
const useAlbumInView = (sections) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const tops = sections.current.filter(Boolean).map((el) => el.getBoundingClientRect().top);
      if (!tops.length) return;
      const line = window.innerHeight * 0.35;
      let i = 0;
      tops.forEach((top, n) => { if (top <= line) i = n; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) i = tops.length - 1;
      setIndex(i);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    // Galleries lay out after first render, so also re-check when the page changes height
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sections]);

  return index;
};

// Album names fixed on the left of the Photography page: the one in view is lit, and
// clicking a name scrolls to that album.
export const AlbumNav = ({ albums, sections }) => {
  const current = useAlbumInView(sections);

  const go = (i) => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sections.current[i]?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  };

  return (
    <nav className="album-nav" aria-label="Albums">
      <ol>
        {albums.map((album, i) => (
          <li key={album.place + album.date}>
            <button type="button" onClick={() => go(i)} aria-current={i === current ? 'location' : undefined}>
              {album.place}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
};
