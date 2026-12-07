import reelAsset from "@/assets/cochin-interior-reel.mp4.asset.json";
import posterAsset from "@/assets/cochin-interior-reel-poster.jpg.asset.json";
import { SectionHeading } from "@/components/section-heading";

export function VideoSection() {
  return (
    <section className="section video-section">
      <SectionHeading eyebrow="Film" title="COCHIN INTERIOR, IN MOTION." copy="A closer look at the spaces, details and execution that shape our work." />
      <div className="video-stage">
        <video controls muted loop playsInline preload="metadata" poster={posterAsset.url} aria-label="COCHIN INTERIOR promotional film">
          <source src={reelAsset.url} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        <p><span>Vertical film</span> / 00:40</p>
      </div>
    </section>
  );
}
