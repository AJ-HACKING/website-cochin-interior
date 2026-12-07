import { useState } from "react";
import type { BeforeAfterItem } from "@/content/site";

export function BeforeAfterSlider({ item }: { item: BeforeAfterItem }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="ba">
      <div className="ba-stage" style={{ ["--pos" as string]: `${pos}%` }}>
        <img className="ba-after" src={item.afterImage} alt={item.afterAlt} width="1400" height="933" loading="lazy" draggable={false} />
        <img className="ba-before" src={item.beforeImage} alt={item.beforeAlt} width="1400" height="933" loading="lazy" draggable={false} />
        <span className="ba-label ba-label-before" aria-hidden="true">Before</span>
        <span className="ba-label ba-label-after" aria-hidden="true">After</span>
        <span className="ba-divider" aria-hidden="true"><span className="ba-handle">‹ ›</span></span>
        <input
          className="ba-range"
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Drag to compare before and after: ${item.title}`}
          aria-valuetext={`${pos}% before shown`}
        />
      </div>
      <figcaption className="ba-caption">
        <div><strong>{item.title}</strong><p>{item.description}</p></div>
        {item.isReference && <span className="ba-flag">Illustrative reference — not a COCHIN INTERIOR project</span>}
      </figcaption>
    </figure>
  );
}
