import { useEffect, useRef, useState } from "react";
import { inspirationCategories, inspirationItems, type InspirationItem } from "@/content/site";

export function InspirationGallery() {
  const [filter, setFilter] = useState<(typeof inspirationCategories)[number]>("All");
  const [active, setActive] = useState<InspirationItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const available = inspirationCategories.filter((c) => c === "All" || inspirationItems.some((i) => i.category === c));
  const items = filter === "All" ? inspirationItems : inspirationItems.filter((i) => i.category === filter);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  const step = (dir: number) => {
    if (!active) return;
    const i = items.indexOf(active);
    setActive(items[(i + dir + items.length) % items.length] ?? null);
  };

  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Filter inspiration by category">
        {available.map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      <div className="gallery-grid">
        {items.map((item) => (
          <figure key={item.number}>
            <button type="button" className="gallery-open" onClick={() => setActive(item)} aria-label={`Enlarge: ${item.title} (inspiration reference)`}>
              <img src={item.image} alt={`${item.alt} — inspiration reference, not a COCHIN INTERIOR project`} width="1400" height="933" loading="lazy" decoding="async" />
            </button>
            <figcaption><span>{item.number}</span>{item.title}<em>{item.category}</em></figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialogRef} className="lightbox" onClose={() => setActive(null)} onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }} onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }} aria-label="Inspiration image viewer">
        {active && (
          <div className="lightbox-inner">
            <img src={active.image} alt={`${active.alt} — inspiration reference`} />
            <div className="lightbox-bar">
              <p><span>{active.number}</span> {active.title} · Inspiration reference, not company work</p>
              <div>
                <button type="button" onClick={() => step(-1)} aria-label="Previous image">←</button>
                <button type="button" onClick={() => step(1)} aria-label="Next image">→</button>
                <button type="button" onClick={() => setActive(null)} aria-label="Close viewer">✕</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
