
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
  campaign: Campagne;
  onBack: () => void;
};

export function Participation({ campaign, onBack }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState<ParticipationResult | null>(null);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(false);
  const [rules, setRules] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5426a8] focus-visible:ring-offset-4";

  async function play(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setResult(null);

    if (!accepted) {
      setError("Veuillez accepter les règles de participation.");
      return;
    }

    const dto: Participant = {
      nom_participant: name.trim(),
      numero_participant: phone.replace(/\D/g, ""),
    };

    try {
      setPlaying(true);

      const resultat = await ParticiperCampagne(dto, campaign.id);

      setResult(resultat);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue pendant votre participation.",
      );
    } finally {
      setPlaying(false);
    }
  }

  const focusStyle = focus;

  return (
    <section className="mx-auto max-w-[920px] py-5">
      <button
        disabled={playing}
        onClick={onBack}
        className={`mb-7 flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-[#655c72] disabled:cursor-wait ${focusStyle}`}
      >
        <Icon name="back" className="h-4 w-4" />
        Toutes les campagnes
      </button>

      <div className="grid overflow-hidden rounded-3xl border border-[#e8e2ed] bg-white shadow-[0_16px_60px_-30px_#5426a830] md:grid-cols-2">

        {/* Informations sur la campagne */}
        <div className="flex flex-col justify-between gap-12 bg-[#f1eafa] p-8 text-[#5426a8] md:p-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Campagne
            </span>

            <h1 className="mt-9 text-4xl leading-tight font-bold tracking-tight">
              {campaign.titre}
            </h1>

            <p className="mt-4 text-base leading-7">
              Un nom, un numéro et un peu de chance. Votre prochaine surprise commence ici.
            </p>
          </div>

          <div className="border-t border-current/15 pt-6">
            <p className="text-2xl font-bold">
              {campaign.nombre_participations ?? 0}
            </p>
            <p className="mt-1 text-sm">participants</p>
          </div>
        </div>

        {/* Formulaire et résultat */}
        <div className="relative p-8 md:p-10">
          {result ? (
            <div
              role="status"
              aria-live="polite"
              className="relative flex min-h-[410px] flex-col items-center justify-center text-center"
            >
              <span className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#fff2cd] text-[#94670d]">
                <Icon
                  name={result.lot ? "gift" : "spark"}
                  className="h-10 w-10"
                />
              </span>

              <h2 className="text-2xl font-extrabold text-[#5426a8]">
                {result.lot ? "FÉLICITATIONS !" : "DOMMAGE !"}
              </h2>

              <p className="mt-4 text-base leading-7 text-[#6c6478]">
                {result.lot
                  ? "Vous avez remporté ce magnifique cadeau !"
                  : "Cette fois-ci, vous n'avez pas gagné. Revenez demain ou tentez une autre campagne !"}
              </p>

              {result.lot && (
                <p className="mt-5 rounded-xl bg-[#fff7e3] p-4 text-lg font-bold text-[#805b10]">
                  {result.lot.nom}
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
                    value={name}
                    onChange={(event) => setName(event.target.value)}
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
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className={`min-h-[52px] w-full rounded-xl border border-[#e3dce9] px-4 text-sm ${focusStyle}`}
                  />
                </div>

                <label className="flex min-h-11 items-start gap-3 text-sm leading-6 text-[#726b7d]">
                  <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#5426a8] focus-visible:ring-2"
                  />
                  J'accepte les règles de participation.
                </label>

                {error && (
                  <p role="alert" className="text-sm text-red-700">
                    {error}
                  </p>
                )}

                <button
                  disabled={playing}
                  className={`flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#5426a8] px-4 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-70 ${focusStyle}`}
                >
                  {playing ? "Participation en cours…" : "JOUER MAINTENANT"}
                  <Icon name={playing ? "spark" : "arrow"} />
                </button>

                <p className="text-center text-xs text-[#726b7d]">
                  Une participation par jour et par campagne.
                </p>
              </form>
            </>
          )}

          <button
            onClick={() => setRules((current) => !current)}
            aria-expanded={rules}
            className={`mt-6 min-h-11 rounded text-sm text-[#65507d] underline underline-offset-4 ${focusStyle}`}
          >
            Règles et confidentialité
          </button>

          {rules && (
            <p className="mt-2 text-sm leading-6 text-[#726b7d]">
              Une participation est autorisée par numéro de téléphone, par jour et par campagne. Le tirage est effectué par le serveur. Le résultat affiché correspond à celui retourné par le backend.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
