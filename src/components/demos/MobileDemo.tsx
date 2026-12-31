"use client";

import type { DemoLabels } from "@/data/demos";
import { useDemoTimeline, type DemoBuilder } from "./useDemoTimeline";

const ROWS = [48, 70, 92];
const EVENT_Y = [28, 72, 116];

/** Un paiement validé sur le téléphone déclenche toute la chaîne. */
const build: DemoBuilder = (tl) => {
  tl.set("[data-row]", { autoAlpha: 0, x: 14 }, 0)
    .set("[data-tap]", { autoAlpha: 0, scale: 0.3, transformOrigin: "50% 50%" }, 0)
    .set("[data-sheet]", { y: 70 }, 0)
    .set("[data-check]", { strokeDashoffset: 100 }, 0)
    .set("[data-event]", { autoAlpha: 0, x: -26 }, 0)
    .to("[data-row]", { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.12, ease: "power3.out" }, 0.2)
    .to("[data-tap]", { autoAlpha: 0.55, scale: 1, duration: 0.25, ease: "power2.out" }, 1.3)
    .to("[data-tap]", { autoAlpha: 0, scale: 1.7, duration: 0.35, ease: "power2.out" }, 1.55)
    .to("[data-pay]", { scale: 0.94, transformOrigin: "50% 50%", duration: 0.12, yoyo: true, repeat: 1 }, 1.45)
    .to("[data-event='0']", { autoAlpha: 1, x: 0, duration: 0.5, ease: "power3.out" }, 1.75)
    .to("[data-sheet]", { y: 0, duration: 0.6, ease: "power3.out" }, 2)
    .to("[data-check]", { strokeDashoffset: 0, duration: 0.45, ease: "power2.inOut" }, 2.55)
    .to("[data-event='1']", { autoAlpha: 1, x: 0, duration: 0.5, ease: "power3.out" }, 2.9)
    .to("[data-event='2']", { autoAlpha: 1, x: 0, duration: 0.5, ease: "power3.out" }, 3.5)
    .to({}, { duration: 2.6 });
};

export function MobileDemo({ labels }: { labels: DemoLabels["mobile"] }) {
  const ref = useDemoTimeline(build);
  return (
    <div className="demo" role="img" aria-label={labels.description}>
      <svg ref={ref} viewBox="0 0 320 176" aria-hidden>
        <defs>
          <clipPath id="demo-phone-screen">
            <rect x="33" y="17" width="96" height="190" rx="11" />
          </clipPath>
        </defs>

        {/* Le téléphone dépasse du cadre : on ne voit que ce qui compte */}
        <rect className="d-box" x="28" y="12" width="106" height="200" rx="16" />
        <g clipPath="url(#demo-phone-screen)">
          <rect className="d-soft" x="33" y="17" width="96" height="190" opacity="0.45" />
          <rect className="d-mid" x="70" y="20" width="22" height="4" rx="2" />
          <text x="42" y="40">
            {labels.title}
          </text>
          {ROWS.map((y) => (
            <g key={y} data-row>
              <rect className="d-box" x="40" y={y} width="82" height="18" rx="5" />
              <rect className="d-soft" x="44" y={y + 4} width="10" height="10" rx="3" />
              <rect className="d-mid" x="59" y={y + 5} width="34" height="3.5" rx="1.75" />
              <rect className="d-soft" x="59" y={y + 10.5} width="22" height="3" rx="1.5" />
            </g>
          ))}
          <g data-pay>
            <rect className="d-cta" x="40" y="118" width="82" height="21" rx="6" />
            <text className="d-on-cta" x="81" y="132" textAnchor="middle">
              {labels.pay}
            </text>
          </g>
          <circle data-tap className="d-accent" cx="81" cy="128" r="13" opacity="0" />

          {/* Confirmation qui monte du bas */}
          <g data-sheet>
            <rect className="d-box" x="33" y="110" width="96" height="100" rx="11" />
            <circle className="d-ok" cx="81" cy="133" r="13" />
            <path
              data-check
              pathLength={100}
              strokeDasharray="100"
              d="M75 133.5l4.2 4.2 8-8.4"
              fill="none"
              stroke="#04131a"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="81" y="162" textAnchor="middle">
              {labels.paid}
            </text>
          </g>
        </g>

        {/* Ce que l'application déclenche */}
        {labels.events.map((label, i) => (
          <g key={label} data-event={i}>
            <rect className="d-box" x="156" y={EVENT_Y[i]} width="150" height="32" rx="9" />
            <circle className="d-ok" cx="172" cy={EVENT_Y[i] + 16} r="4" />
            <text x="184" y={EVENT_Y[i] + 19.5}>
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
