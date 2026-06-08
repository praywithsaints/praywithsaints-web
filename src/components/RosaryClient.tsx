"use client";

import { useMemo, useState } from "react";
import PrayerCard from "@/components/PrayerCard";
import { PRAYERS } from "@/content/prayers";
import {
  MYSTERY_SETS,
  MYSTERY_SET_ORDER,
  defaultMysterySetForDay,
} from "@/content/mysteries";
import { MysterySetId } from "@/content/types";
import { useSettings } from "@/settings/SettingsContext";

type Tab = "start" | "mysteries" | "conclusion";

const START = [
  PRAYERS.signOfTheCross,
  PRAYERS.apostlesCreed,
  PRAYERS.ourFather,
  PRAYERS.hailMary,
  PRAYERS.gloryBe,
];

const CONCLUSION = [
  PRAYERS.hailHolyQueen,
  PRAYERS.letUsPrayRosary,
  PRAYERS.fatimaPrayer,
  PRAYERS.litanyOfLoreto,
  PRAYERS.letUsPrayLitany,
  PRAYERS.memorare,
  PRAYERS.intentionsOfHolyFather,
];

export default function RosaryPage() {
  const [tab, setTab] = useState<Tab>("start");

  return (
    <div>
      {/* Tab bar */}
      <div className="mb-5 flex rounded-xl border border-line bg-card p-1">
        {(["start", "mysteries", "conclusion"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-2 text-sm font-bold capitalize transition-colors ${
              tab === t ? "bg-brand text-white" : "text-ink-muted hover:text-brand-dark"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "start" && (
        <>
          <Intro
            title="How to begin"
            text="Begin with the Sign of the Cross, then pray these opening prayers on the crucifix and the first beads of the Rosary."
          />
          {START.map((p, i) => (
            <PrayerCard key={p.id} title={p.title} text={p.text} note={p.note} step={i + 1} />
          ))}
        </>
      )}

      {tab === "mysteries" && <MysteriesTab />}

      {tab === "conclusion" && (
        <>
          <Intro
            title="Concluding the Rosary"
            text="After the five decades, pray these closing prayers and end with the Sign of the Cross."
          />
          {CONCLUSION.map((p, i) => (
            <PrayerCard key={p.id} title={p.title} text={p.text} note={p.note} step={i + 1} />
          ))}
        </>
      )}
    </div>
  );
}

function Intro({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-bold text-brand-dark">{title}</h2>
      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{text}</p>
    </div>
  );
}

function MysteriesTab() {
  const { fontScale } = useSettings();
  const todaysSet = useMemo<MysterySetId>(() => defaultMysterySetForDay(new Date().getDay()), []);
  const [selected, setSelected] = useState<MysterySetId>(todaysSet);
  const set = MYSTERY_SETS[selected];

  return (
    <div>
      {/* Set selector */}
      <div className="flex flex-wrap gap-2">
        {MYSTERY_SET_ORDER.map((id) => {
          const active = id === selected;
          const isToday = id === todaysSet;
          return (
            <button
              key={id}
              onClick={() => setSelected(id)}
              className={`flex items-center gap-1.5 rounded-2xl border px-3.5 py-2 text-sm font-semibold transition-colors ${
                active ? "border-brand bg-brand text-white" : "border-line bg-card text-ink hover:border-brand"
              }`}
            >
              {MYSTERY_SETS[id].name.replace(" Mysteries", "")}
              {isToday && <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-white" : "bg-accent"}`} />}
            </button>
          );
        })}
      </div>
      <p className="mb-4 mt-2 text-[13px] italic text-ink-muted">
        Today’s mysteries: {MYSTERY_SETS[todaysSet].name}
      </p>

      <div className="mb-4">
        <h2 className="font-serif text-2xl font-extrabold text-brand-dark">{set.name}</h2>
        <p className="text-[13px] text-ink-muted">Traditionally prayed on {set.traditionalDays}</p>
      </div>

      {set.mysteries.map((m) => (
        <div key={m.index} className="mb-4 rounded-xl border border-line bg-card p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
              {m.index}
            </span>
            <h3 className="flex-1 font-serif font-bold text-brand-dark" style={{ fontSize: 20 * fontScale }}>
              {m.title}
            </h3>
          </div>
          <p className="font-serif text-ink" style={{ fontSize: 17 * fontScale, lineHeight: 1.45 }}>
            {m.meditation}
          </p>
          <div className="mt-2 border-t border-line pt-2">
            <p className="text-xs font-bold text-ink-muted">Pray for each decade:</p>
            <p className="text-[13px] text-ink">
              1 Our Father · 10 Hail Marys · 1 Glory Be · Fatima Prayer
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
