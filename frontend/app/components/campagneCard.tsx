'use client'
import { useEffect, useState } from "react";
import { Campagne } from "../types/interface";
import { Icon } from "./icon";



type Props = {
  campagne: Campagne;
  index: number;
  onPlay: () => void;
};

export function CampagneCard({ campagne, index, onPlay }: Props) {
  const [now, setNow] = useState<Date | null>(null);
  
  useEffect(() => {
    setNow(new Date());
  }, []);
  
  const dateDebut = new Date(campagne.date_debut);
  const dateFin = new Date(campagne.date_fin);

  const disponible = now! >= dateDebut && now! <= dateFin;

  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5426a8] focus-visible:ring-offset-4";

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-[0_5px_20px_-12px_#33234d25] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-15px_#33234d35]">

      <div className="flex flex-1 flex-col bg-[#f1eafa] p-6 pb-7 text-[#5426a8]">
        <div className="mb-8 flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold">
            Campagne #{String(index + 1).padStart(2, "0")}
          </span>

          <span className="flex items-center gap-1.5 text-xs font-semibold">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                disponible ? "bg-green-500" : "bg-red-500"
              }`}
            />
            {disponible ? "Disponible" : "Terminée"}
          </span>
        </div>

        <h3 className="max-w-[280px] text-[28px] leading-[1.18] font-bold tracking-[-.9px]">
          {campagne.titre}
        </h3>

        <p className="mt-3 text-sm">
          Tentez de gagner plusieurs lots !
        </p>
      </div>

      <div className="p-5">
        <div className="mb-5">
          <p className="flex items-center gap-1.5 text-sm text-[#726b7d]">
            <Icon name="users" className="h-4 w-4" />
            Participants
          </p>

          <p className="mt-1.5 text-2xl font-bold tracking-tight">
            {Number(campagne.nombre_participations ?? 0)}
          </p>
        </div>

        <button
          onClick={onPlay}
          disabled={!disponible}
          aria-label={
            disponible
              ? `Jouer à ${campagne.titre}`
              : `${campagne.titre}, campagne terminée`
          }
          className={`flex min-h-12 w-full items-center justify-center gap-3 rounded-xl text-sm font-semibold transition hover:brightness-110 disabled:cursor-not-allowed ${focus}`}
          style={{
            background: disponible ? "#5426a8" : "#f1eff3",
            color: disponible ? "#fff" : "#6d6777",
          }}
        >
          {disponible ? "Jouer maintenant" : "Campagne terminée"}

          {disponible && (
            <Icon name="arrow" className="h-4 w-4" />
          )}
        </button>
      </div>
    </article>
  );
}
