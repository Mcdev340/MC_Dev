"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useLang } from "@/components/i18n/LangProvider";

const TIME_ZONE = "Africa/Dakar";
const REFRESH_MS = 30_000;
/** Heures de travail à Dakar (du lundi au samedi). */
const WORK_START_HOUR = 8;
const WORK_END_HOUR = 20;
const SUNDAY = "Sun";

type DakarNow = { time: string; working: boolean };

function readDakarNow(lang: string): DakarNow {
  const now = new Date();
  const time = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "fr-FR", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
  }).format(now);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const weekday = parts.find((p) => p.type === "weekday")?.value;
  const working = weekday !== SUNDAY && hour >= WORK_START_HOUR && hour < WORK_END_HOUR;
  return { time, working };
}

/**
 * Heure qu'il est à Dakar, en direct, et si c'est une heure de travail :
 * le visiteur sait tout de suite quand il aura sa réponse.
 * Le rendu serveur affiche « --:-- » ; l'heure réelle arrive dans le navigateur.
 */
export function DakarTime() {
  const { lang, t } = useLang();
  const [now, setNow] = useState<DakarNow | null>(null);

  useEffect(() => {
    const update = () => setNow(readDakarNow(lang));
    update();
    const id = window.setInterval(update, REFRESH_MS);
    return () => window.clearInterval(id);
  }, [lang]);

  const working = now?.working ?? true;

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-left backdrop-blur">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-neon">
        <Icon name="clock" className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-blue-100">
          {t("À Dakar, il est", "In Dakar, it's")}{" "}
          <time className="font-display text-base font-bold tabular-nums text-white">{now?.time ?? "--:--"}</time>
        </p>
        <p className="flex items-center gap-1.5 text-xs text-blue-100/90" aria-live="polite">
          <span className={`h-1.5 w-1.5 rounded-full ${working ? "bg-emerald-400" : "bg-amber-400"}`} aria-hidden />
          {working
            ? t("Heures de travail : réponse rapide", "Working hours: quick reply")
            : t("Hors des heures de travail : réponse dès demain matin", "Outside working hours: reply tomorrow morning")}
        </p>
      </div>
    </div>
  );
}
