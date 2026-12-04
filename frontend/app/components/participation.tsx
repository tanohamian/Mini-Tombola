
"use client";

import { useState, type FormEvent } from "react";
import { Campagne, Participant } from "../types/interface";
import { ParticiperCampagne } from "../actions/participation";
import { Icon } from "./icon";

type ParticipationResult = {
  id: string;
  nom_participant: string;
  lot: {
    nom: string;
  } | null;
};

type Props = {
  campagne: Campagne;
  onBack: () => void;
};

export function Participation({ campagne, onBack }: Props) {
  const [nom, setnom] = useState("");
  const [numero, setnumero] = useState("");
  const [resultat, setResultat] = useState<ParticipationResult | null>(null);
  const [erreur, setErreur] = useState("");
  const [jouer, setJouer] = useState(false);

  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5426a8] focus-visible:ring-offset-4";

  async function play(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErreur("");
    setResultat(null);


    const dto: Participant = {
      nom_participant: nom.trim(),
      numero_participant: numero.replace(/\D/g, ""),
    };

    try {
      setJouer(true);

      const resultat = await ParticiperCampagne(dto, campagne.id);
      console.log("resultat : ", resultat)

      setResultat(resultat);
    } catch (err) {
      setErreur(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue pendant votre participation.",
      );
    } finally {
      setJouer(false);
    }
  }

  const focusStyle = focus;

  return (
    <section className="mx-auto max-w-[920px] py-5">
      <button
        disabled={jouer}
        onClick={onBack}
        className={`mb-7 flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-[#655c72] disabled:cursor-wait ${focusStyle}`}
      >
        <Icon name="back" className="h-4 w-4" />
        Toutes les campagnes
      </button>

      <div className="grid overflow-hidden rounded-3xl border border-[#e8e2ed] bg-white shadow-[0_16px_60px_-30px_#5426a830] md:grid-cols-2">

        <div className="flex flex-col justify-between gap-12 bg-[#f1eafa] p-8 text-[#5426a8] md:p-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Campagne
            </span>

            <h1 className="mt-9 text-4xl leading-tight font-bold tracking-tight">
              {campagne.titre}
            </h1>

            <p className="mt-4 text-base leading-7">
              Un nom, un numéro et un peu de chance. Votre prochaine surprise commence ici.
            </p>
          </div>

          <div className="border-t border-current/15 pt-6">
            <p className="text-2xl font-bold">
              {campagne.nombre_participations ?? 0}
            </p>
            <p className="mt-1 text-sm">participants</p>
          </div>
        </div>

        <div className="relative p-8 md:p-10">
          {resultat ? (
            <div
              role="status"
              aria-live="polite"
              className="relative flex min-h-[410px] flex-col items-center justify-center text-center"
            >
              <span className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#fff2cd] text-[#94670d]">
                <Icon
                  name={resultat.lot ? "gift" : "spark"}
                  className="h-10 w-10"
                />
              </span>

              <h2 className="text-2xl font-extrabold text-[#5426a8]">
                {resultat.lot ? "FÉLICITATIONS !" : "DOMMAGE !"}
              </h2>

              <p className="mt-4 text-base leading-7 text-[#6c6478]">
                {resultat.lot
                  ? "Vous avez remporté ce magnifique cadeau !"
                  : "Cette fois-ci, vous n'avez pas gagné. Revenez demain ou tentez une autre campagne !"}
              </p>

              {resultat.lot && (
                <p className="mt-5 rounded-xl bg-[#fff7e3] p-4 text-lg font-bold text-[#805b10]">
                  {resultat.lot.nom}
                </p>
              )}

              <button
                onClick={onBack}
                className={`mt-7 min-h-12 w-full rounded-xl bg-[#5426a8] px-4 text-sm font-semibold text-white ${focusStyle}`}
              >
                Découvrir les autres campagnes
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold tracking-tight">
                Prêt à jouer ?
              </h2>

              <p className="mb-7 mt-2 text-sm leading-6 text-[#726b7d]">
                La chance n'attend plus que vous.
              </p>

              <form onSubmit={play} className="space-y-5">
                <div>
                  <label htmlFor="player-name" className="mb-2 block text-sm font-medium">
                    Votre nom complet
                  </label>

                  <input
                    id="player-name"
                    autoComplete="name"
                    required
                    placeholder="Alex Dupont"
                    value={nom}
                    onChange={(event) => setnom(event.target.value)}
                    className={`min-h-[52px] w-full rounded-xl border border-[#e3dce9] px-4 text-sm ${focusStyle}`}
                  />
                </div>

                <div>
                  <label htmlFor="player-phone" className="mb-2 block text-sm font-medium">
                    Votre numéro de téléphone
                  </label>

                  <input
                    id="player-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="07 12 34 56 78"
                    value={numero}
                    onChange={(event) => setnumero(event.target.value)}
                    className={`min-h-[52px] w-full rounded-xl border border-[#e3dce9] px-4 text-sm ${focusStyle}`}
                  />
                </div>


                {erreur && (
                  <p role="alert" className="text-sm text-red-700">
                    {erreur}
                  </p>
                )}

                <button
                  disabled={jouer}
                  className={`flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#5426a8] px-4 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-70 ${focusStyle}`}
                >
                  {jouer ? "Participation en cours…" : "JOUER MAINTENANT"}
                  <Icon name={jouer ? "spark" : "arrow"} />
                </button>

                <p className="text-center text-xs text-[#726b7d]">
                  Une participation par jour et par campagne.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
