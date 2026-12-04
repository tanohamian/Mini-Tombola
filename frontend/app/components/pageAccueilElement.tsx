
"use client";

import { useRef, useState } from "react";
import type{ Campagne } from "../types/interface";
import { EnTete } from "./enTete";
import { Participation } from "./participation";
import { CampagneList } from "./campagneList";
import { CampagneListes } from "../actions/campagne";


type Props = {
  campagnes: Campagne[];
};

export function AccueilElement({ campagnes }: Props) {
  const [selectionneCampagneId, setSelectionneCampagneId] = useState<string | null>(null);

  const enteteRef = useRef<HTMLDivElement>(null);

  const selectedCampaign = campagnes.find(
    (campagne) => campagne.id === selectionneCampagneId,
  );

  async function retourAccueil() {
    setSelectionneCampagneId(null);
    enteteRef.current?.focus();
  }

  return (
    <>
      <EnTete retourAccueil={retourAccueil} />

      <div ref={enteteRef} tabIndex={-1} className="outline-none">
        {selectedCampaign ? (
          <Participation
            key={selectedCampaign.id}
            campagne={selectedCampaign}
            onBack={retourAccueil}
          />
        ) : (
          <CampagneList
            campagnes={campagnes}
            onPlay={(campaignId) => {
              setSelectionneCampagneId(campaignId);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
      </div>
    </>
  );
}
