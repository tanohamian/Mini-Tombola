export function EtapeDuJeu() {
  const etapes = [
    ["01", "Choisissez votre campagne", "Celle qui vous donne le sourire."],
    ["02", "Participez en un instant", "Un nom, un numéro et c'est parti."],
    ["03", "Découvrez votre résultat", "Une surprise vous attend peut-être."],
  ];

  return (
    <section className="mt-12 grid gap-6 rounded-2xl border border-[#eae5df] bg-[#f3f1ed] px-7 py-7 md:grid-cols-3" aria-label="Comment ça marche">
      {etapes.map(([nombre, titre, description]) => (
        <div key={nombre} className="flex items-center gap-3">
          <span className="text-[28px] font-light text-[#8b71ad]">{nombre}</span>
          <div>
            <h3 className="text-sm font-semibold">{titre}</h3>
            <p className="mt-1 text-sm text-[#756c7f]">{description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
