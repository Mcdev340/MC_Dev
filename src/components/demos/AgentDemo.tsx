"use client";

import type { DemoLabels } from "@/data/demos";
import { comet, useDemoTimeline, type DemoBuilder } from "./useDemoTimeline";

const TOOL_Y = [22, 73, 124];
const toolWire = (i: number) => `M184 88C208 88 206 ${TOOL_Y[i] + 15} 232 ${TOOL_Y[i] + 15}`;

/** Question, réflexion, outils, réponse. */
const build: DemoBuilder = (tl) => {
  tl.set("[data-question]", { autoAlpha: 0, y: 10 }, 0)
    .set("[data-answer], [data-typing]", { autoAlpha: 0 }, 0)
    .set("[data-answer]", { y: 8 }, 0)
    .set("[data-tool]", { opacity: 0.45 }, 0)
    .fromTo("[data-ring]", { rotation: 0, svgOrigin: "160 88" }, { rotation: 360, duration: 7.4, ease: "none" }, 0)
    .to("[data-question]", { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" }, 0.3);
  comet(tl, "[data-wire='in']", 0.9);
  tl.to("[data-core]", { scale: 1.14, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 1 }, 1.35);
  TOOL_Y.forEach((_, i) => {
    const at = 1.7 + i * 0.5;
    comet(tl, `[data-wire='tool-${i}']`, at);
    tl.to(`[data-tool='${i}']`, { opacity: 1, duration: 0.25 }, at + 0.4);
    comet(tl, `[data-wire='tool-${i}']`, at + 0.65, true);
  });
  tl.to("[data-typing]", { autoAlpha: 1, duration: 0.2 }, 2.9)
    .fromTo("[data-dot]", { y: 0 }, { y: -3, duration: 0.22, stagger: { each: 0.1, repeat: 3, yoyo: true } }, 3)
    .to("[data-typing]", { autoAlpha: 0, duration: 0.15 }, 4.2);
  comet(tl, "[data-wire='out']", 3.9);
  tl.to("[data-answer]", { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" }, 4.3).to({}, { duration: 2.6 });
};

export function AgentDemo({ labels }: { labels: DemoLabels["ai"] }) {
  const ref = useDemoTimeline(build);
  return (
    <div className="demo" role="img" aria-label={labels.description}>
      <svg ref={ref} viewBox="0 0 320 176" aria-hidden>
        <path className="d-wire" d="M74 48C74 88 100 88 136 88" />
        <path className="d-wire" d="M136 88C100 88 74 88 74 126" />
        <path data-wire="in" className="d-comet" pathLength={100} d="M74 48C74 88 100 88 136 88" />
        <path data-wire="out" className="d-comet" pathLength={100} d="M136 88C100 88 74 88 74 126" />
        {TOOL_Y.map((y, i) => (
          <g key={y}>
            <path className="d-wire" d={toolWire(i)} />
            <path data-wire={`tool-${i}`} className="d-comet" pathLength={100} d={toolWire(i)} />
          </g>
        ))}

        {/* Le client */}
        <g data-question>
          <rect className="d-box" x="12" y="18" width="126" height="30" rx="10" />
          <text x="75" y="36.5" textAnchor="middle">
            {labels.question}
          </text>
        </g>

        {/* L'agent */}
        <circle className="d-box" cx="160" cy="88" r="24" />
        <circle data-ring className="d-stroke" cx="160" cy="88" r="24" strokeDasharray="22 16.6" />
        <g data-core>
          <path className="d-accent" d="M160 75.5l3.2 8.3 8.3 3.2-8.3 3.2-3.2 8.3-3.2-8.3-8.3-3.2 8.3-3.2z" />
        </g>
        <text className="d-muted" x="160" y="126" textAnchor="middle">
          {labels.agent}
        </text>

        {/* Ses outils */}
        {labels.tools.map((tool, i) => (
          <g key={tool} data-tool={i}>
            <rect className="d-box" x="232" y={TOOL_Y[i]} width="76" height="30" rx="8" />
            <circle className="d-accent" cx="244" cy={TOOL_Y[i] + 15} r="3" />
            <text x="253" y={TOOL_Y[i] + 18.5}>
              {tool}
            </text>
          </g>
        ))}

        {/* La réponse */}
        <g data-typing opacity="0">
          <rect className="d-box" x="12" y="128" width="44" height="30" rx="10" />
          {[26, 34, 42].map((x) => (
            <circle key={x} data-dot className="d-mid" cx={x} cy="143" r="2.4" />
          ))}
        </g>
        <g data-answer>
          <rect className="d-cta" x="12" y="128" width="136" height="30" rx="10" />
          <text className="d-on-cta" x="80" y="146.5" textAnchor="middle">
            {labels.answer}
          </text>
        </g>
      </svg>
    </div>
  );
}
