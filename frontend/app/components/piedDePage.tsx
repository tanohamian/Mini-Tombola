'use client'
import { useEffect, useState } from "react";
import { Icon } from "./icon";

export function PiedDePage({ demo = true }: { demo?: boolean }) {
  const [annee, setAnnee] = useState<number | null>(null);

  useEffect
  (() => {
  setAnnee(new Date().getFullYear());
  }, []);
  return (
    <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e7e1e9] pt-6 text-sm text-[#756c7f]">
      <p>© {annee ?? ""} Mini-Tombola. À vous de jouer.</p>
      {demo && (
        <span className="flex items-center gap-2">
          <Icon name="shield" className="h-4 w-4 text-[#32724f]" />
          Démonstration locale · Aucun lot réel
        </span>
      )}
    </footer>
  );
}
