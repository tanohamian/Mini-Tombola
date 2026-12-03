import { CampagneListes } from "./actions/campagne";
import { EnTete } from "./components/enTete";
import { EtapeDuJeu } from "./components/etape";
import { AccueilElement } from "./components/pageAccueilElement";
import { PiedDePage } from "./components/piedDePage";


export const instant = false;

export default async function HomePage() {
  const campaigns = await CampagneListes();

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#faf9f6] font-sans text-[#242033] selection:bg-[#e8dcfa]">

      <main className="mx-auto max-w-[1240px] px-6 pb-8 md:px-10">
        <AccueilElement campaigns={campaigns} />

        <EtapeDuJeu />
        <PiedDePage />
      </main>
    </div>
  );
}
