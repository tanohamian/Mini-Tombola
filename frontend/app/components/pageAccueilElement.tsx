
"use client";

import { useRef, useState } from "react";
import type{ Campagne } from "../types/interface";
import { EnTete } from "./enTete";
import { Participation } from "./participation";
import { CampagneList } from "./campagneList";


type Props = {
  campaigns: Campagne[];
};

export function AccueilElement({ campaigns }: Props) {
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null);

  const headingRef = useRef<HTMLDivElement>(null);

  // Retrouver la campagne sélectionnée
  const selectedCampaign = campaigns.find(
    (campaign) => campaign.id === selectedCampaignId,
  );

  function goHome() {
    setSelectedCampaignId(null);
    headingRef.current?.focus();
  }

  return (
    <>
      <EnTete onHome={goHome} />

      <div ref={headingRef} tabIndex={-1} className="outline-none">
        {selectedCampaign ? (
          <Participation
            key={selectedCampaign.id}
            campaign={selectedCampaign}
            onBack={goHome}
          />
        ) : (
          <CampagneList
            campaigns={campaigns}
            onPlay={(campaignId) => {
              setSelectedCampaignId(campaignId);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
      </div>
    </>
  );
}
