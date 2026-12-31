"use client";

import type { DemoLabels } from "@/data/demos";
import { comet, useDemoTimeline, type DemoBuilder } from "./useDemoTimeline";

const CARDS = [
  { x: 24, bars: [10, 16, 13] },
  { x: 82, bars: [15, 9, 18] },
  { x: 140, bars: [8, 14, 20] },
];

/** La page se construit, un clic part vers l'API, les données reviennent. */
const build: DemoBuilder = (tl) => {
  tl.set("[data-part]", { scaleX: 0, transformOrigin: "0% 50%" }, 0)
    .set("[data-bar]", { scaleY: 0, transformOrigin: "50% 100%" }, 0)
    .set("[data-status]", { autoAlpha: 0, y: 6 }, 0)
    .set("[data-cursor]", { autoAlpha: 0, x: 60, y: 46 }, 0)
    .to("[data-part]", { scaleX: 1, duration: 0.5, stagger: 0.09, ease: "power3.out" }, 0.2)
    .to("[data-cursor]", { autoAlpha: 1, x: 0, y: 0, duration: 0.7, ease: "power2.inOut" }, 1.5)
    .to("[data-button]", { scale: 0.9, transformOrigin: "50% 50%", duration: 0.12, yoyo: true, repeat: 1 }, 2.25);
  comet(tl, "[data-wire='request']", 2.45);
  comet(tl, "[data-wire='query']", 2.9);
  comet(tl, "[data-wire='query']", 3.45, true);
  comet(tl, "[data-wire='request']", 3.9, true);
  tl.to("[data-status]", { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out" }, 4.3)
    .to("[data-bar]", { scaleY: 1, duration: 0.6, stagger: 0.05, ease: "power3.out" }, 4.4)
    .to("[data-cursor]", { autoAlpha: 0, duration: 0.3 }, 4.4)
    .to({}, { duration: 2 });
};

export function WebDemo({ labels }: { labels: DemoLabels["web"] }) {
  const ref = useDemoTimeline(build);
  return (
    <div className="demo" role="img" aria-label={labels.description}>
      <svg ref={ref} viewBox="0 0 320 176" aria-hidden>
        <path className="d-wire" d="M204 62H246" />
        <path className="d-wire" d="M276 78V108" />
        <path data-wire="request" className="d-comet" pathLength={100} d="M204 62H246" />
        <path data-wire="query" className="d-comet" pathLength={100} d="M276 78V108" />

        {/* Fenêtre du navigateur */}
        <rect className="d-box" x="14" y="16" width="190" height="146" rx="9" />
        <path className="d-wire" d="M14 32H204" />
        <circle className="d-mid" cx="24" cy="24" r="2" />
        <circle className="d-mid" cx="31" cy="24" r="2" />
        <circle className="d-mid" cx="38" cy="24" r="2" />
        <rect className="d-soft" x="50" y="20.5" width="94" height="7" rx="3.5" />

        {/* La page */}
        <rect data-part className="d-mid" x="24" y="41" width="24" height="5" rx="2.5" />
        <rect data-part className="d-soft" x="150" y="41" width="44" height="5" rx="2.5" />
        <rect data-part className="d-mid" x="24" y="57" width="86" height="9" rx="3" />
        <rect data-part className="d-mid" x="24" y="71" width="60" height="9" rx="3" />
        <rect data-part className="d-soft" x="128" y="56" width="66" height="46" rx="5" />
        <g data-button>
          <rect data-part className="d-cta" x="24" y="88" width="42" height="14" rx="4" />
        </g>
        {CARDS.map((card) => (
          <g key={card.x}>
            <rect data-part className="d-soft" x={card.x} y="114" width="54" height="38" rx="5" />
            {card.bars.map((height, i) => (
              <rect
                key={height}
                data-bar
                className="d-accent"
                x={card.x + 11 + i * 12}
                y={146 - height}
                width="8"
                height={height}
                rx="2"
              />
            ))}
          </g>
        ))}

        {/* Le serveur */}
        <rect className="d-box" x="246" y="46" width="60" height="32" rx="8" />
        <text x="276" y="65.5" textAnchor="middle">
          {labels.api}
        </text>
        <rect className="d-box" x="246" y="108" width="60" height="32" rx="8" />
        <text x="276" y="127.5" textAnchor="middle">
          {labels.database}
        </text>
        <g data-status>
          <rect className="d-ok" x="250" y="20" width="52" height="17" rx="8.5" />
          <text className="d-on-cta" x="276" y="32" textAnchor="middle">
            {labels.status}
          </text>
        </g>

        <path data-cursor className="d-box" d="M52 96l0 15 4-3.6 2.8 6 2.6-1.2-2.8-5.8 5.2-.4z" />
      </svg>
    </div>
  );
}
