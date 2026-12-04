
"use client";

import { useEffect, useState } from "react";
import { Campagne } from "../types/interface";
import { Icon } from "./icon";
import { CampagneCard } from "./campagneCard";

type Filter = "Toutes" | "Disponibles" | "Terminées";

export function CampagneList({
  campagnes,
  onPlay,
}: {
  campagnes: Campagne[];
  onPlay: (campaignId: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>("Toutes");
  const [limit, setLimit] = useState(6);

 const [now, setNow] = useState<Date | null>(null);

useEffect(() => {
  setNow(new Date());
}, []);

  const isAvailable = (campagne: Campagne) => {
    const dateDebut = new Date(campagne.date_debut);
    const dateFin = new Date(campagne.date_fin);

    return now! >= dateDebut && now! <= dateFin;
  };

  const availableCount = campagnes.filter(isAvailable).length;

  const filtered = campagnes.filter((campagne) => {
    if (filter === "Disponibles") return isAvailable(campagne);
    if (filter === "Terminées") return !isAvailable(campagne);
    return true;
  });

  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5426a8] focus-visible:ring-offset-4";

  return (
    <>
      <section className="relative py-12 text-center md:pb-11 md:pt-14">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#eadff7] bg-[#f1ebf9] px-3 py-2 text-xs font-semibold tracking-wide text-[#68419a]">
          <Icon name="spark" className="h-3.5 w-3.5" />
          DE PETITS CLICS, DE GRANDES SURPRISES
        </span>

        <h1 className="mt-5 text-[39px] leading-tight font-extrabold tracking-[-1.7px] md:text-[52px]">
          Tentez votre <span className="text-[#5426a8]">chance !</span>
        </h1>

        <p className="mt-6 text-base leading-7 text-[#756c7f]">
          Découvrez nos campagnes et tentez de remporter plusieurs lots.
          <br className="hidden md:block" />
          Choisissez celle qui vous inspire, la chance fait le reste.
        </p>
      </section>

      <section aria-label="Campagnes de tombola">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#e7e1eb] pb-5">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold tracking-tight">
              Nos campagnes
            </h2>

            <span className="rounded-full bg-[#ede6f6] px-2.5 py-1 text-xs font-semibold text-[#5426a8]">
              {availableCount} disponibles
            </span>
          </div>

          <div
            className="flex rounded-xl border border-[#e9e3ed] bg-[#f0edf2] p-1"
            aria-label="Filtrer les campagnes"
          >
            {(["Toutes", "Disponibles", "Terminées"] as Filter[]).map(
              (tab) => (
                <button
                  key={tab}
                  aria-pressed={filter === tab}
                  onClick={() => {
                    setFilter(tab);
                    setLimit(6);
                  }}
                  className={`min-h-11 rounded-lg px-3 text-sm font-medium transition md:px-4 ${focus} ${
                    filter === tab
                      ? "bg-white text-[#5426a8] shadow-sm"
                      : "text-[#726b7d] hover:bg-white/60"
                  }`}
                >
                  {tab}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, limit).map((campagne) => (
            <CampagneCard
              key={campagne.id}
              campagne={campagne}
              index={campagnes.findIndex(
                (item) => item.id === campagne.id,
              )}
              onPlay={() => onPlay(campagne.id)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-[#756c7f]">
            Aucune campagne dans cette catégorie.
          </p>
        )}

        <div className="mt-8 flex flex-col items-center gap-3">
          <p className="text-sm text-[#756c7f]">
            {Math.min(limit, filtered.length)} campagnes sur {filtered.length}
          </p>

          {limit < filtered.length && (
            <button
              onClick={() => setLimit((current) => current + 6)}
              className={`flex min-h-12 items-center gap-3 rounded-xl border border-[#dcd2e8] bg-white px-7 text-sm font-semibold text-[#5426a8] transition hover:bg-[#f2edf9] ${focus}`}
            >
              Voir plus de campagnes
              <Icon name="arrow" className="h-4 w-4 rotate-90" />
            </button>
          )}
        </div>
      </section>
    </>
  );
}
