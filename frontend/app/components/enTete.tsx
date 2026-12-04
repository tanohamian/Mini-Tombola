import { Icon } from "./icon";

export function EnTete({ retourAccueil }: { retourAccueil: () => void }) {
  return (
    <header className="border-b border-[#eae6e0] bg-white/60">
      <div className="mx-auto flex min-h-[88px] max-w-[1240px] items-center justify-between gap-5 px-6 md:px-10">
        <button
          onClick={retourAccueil}
          aria-label="Mini-Tombola, accueil"
          className="flex min-h-11 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5426a8] focus-visible:ring-offset-4"
        >
          <span className="flex h-10 w-10 -rotate-6 items-center justify-center rounded-xl bg-[#5426a8] text-white">
            <Icon name="ticket" className="h-6 w-6" />
          </span>
          <span className="text-[23px] font-extrabold tracking-[-1px]">
            mini<span className="text-[#5426a8]">tombola</span><span className="text-[#bd8610]">.</span>
          </span>
        </button>

        <p className="hidden items-center gap-2 text-sm text-[#716a7d] md:flex">
          <Icon name="spark" className="h-4 w-4 text-[#94670d]" />
          Tentez votre chance, repartez gagnant !
        </p>
      </div>
    </header>
  );
}
