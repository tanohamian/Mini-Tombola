"use client";

import { useEffect, useState } from "react";
import { CampagneListes } from "./actions/campagne";
import { EtapeDuJeu } from "./components/etape";
import { AccueilElement } from "./components/pageAccueilElement";
import { PiedDePage } from "./components/piedDePage";
import type { Campagne } from "./types/interface";

export default function PageAccueil() {
  const [campagnes, setCampagnes] = useState<Campagne[]>([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    async function chargerCampagnes() {
      try {
        setLoading(true);
        const listeCampagne = await CampagneListes();
        setCampagnes(listeCampagne);
      } catch (error) {
        console.error(error);
        setErreur("Impossible de récupérer les campagnes.");
      } finally {
        setLoading(false);
      }
    }

    chargerCampagnes();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#faf9f6] font-sans text-[#242033] selection:bg-[#e8dcfa]">
      <main className="mx-auto max-w-[1240px] px-6 pb-8 md:px-10">
        {loading ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#e8dcfa] border-t-[#5426a8]" />
            <p className="text-sm text-[#756c7f]">
              Chargement des campagnes...
            </p>
          </div>
        ) : erreur ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
            <p className="text-red-600">{erreur}</p>
            <button
              onClick={() => window.location.reload()}
              className="rounded-lg bg-[#5426a8] px-5 py-2 text-white"
            >
              Réessayer
            </button>
          </div>
        ) : (
          <>
            <AccueilElement campagnes={campagnes} />
            <EtapeDuJeu />
            <PiedDePage />
          </>
        )}
      </main>
    </div>
  );
}