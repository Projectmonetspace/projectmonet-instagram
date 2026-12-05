import Image from "next/image";
import { reelProof, type ReelProof } from "@/app/lib/reel-proof";

export type ReelCardData = Omit<ReelProof, "account" | "handle" | "label"> & { handle: string; label: string };

export function ReelCard({ reel, duplicate = false }: { reel: ReelCardData; duplicate?: boolean }) {
  const metrics = `${reel.views} views${reel.likes ? ` · ${reel.likes} likes` : ""}`;
  const accessibleLabel = `Open ${reel.handle} Instagram Reel with ${reel.views} views${reel.likes ? ` and ${reel.likes} likes` : ""} in a new tab`;

  const content = <>
    <Image
      src={reel.thumbnail}
      alt={duplicate ? "" : `Instagram Reel cover from ${reel.handle} with ${reel.views} views`}
      fill
      sizes="(max-width: 767px) 220px, (max-width: 1688px) 18vw, 304px"
      loading="lazy"
      draggable={false}
    />
    <span className="reel-proof-type">{reel.label}</span>
    <span className="reel-card-copy"><strong>{reel.handle}</strong><span>{metrics}</span></span>
  </>;

  if (duplicate) return <span className="reel-card" aria-hidden="true">{content}</span>;

  return (
    <a
      className="reel-card"
      href={reel.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={accessibleLabel}
    >
      {content}
    </a>
  );
}

export default function ReelRail() {
  return (
    <div className="creator-reel-rail">
      <div className="creator-reel-controls page-shell">
        <details className="creator-motion-control"><summary aria-controls="creator-reel-track"><span className="creator-motion-pause">Pause creator Reel motion</span><span className="creator-motion-resume">Resume creator Reel motion</span></summary></details>
      </div>
      <div className="reel-viewport" role="region" aria-label="Verified founder and team Instagram Reel results">
        <div id="creator-reel-track" className="reel-track">
          {reelProof.map((reel) => <ReelCard key={reel.shortcode} reel={reel} />)}
          {reelProof.map((reel) => <ReelCard key={`${reel.shortcode}-duplicate`} reel={reel} duplicate />)}
        </div>
      </div>
    </div>
  );
}
