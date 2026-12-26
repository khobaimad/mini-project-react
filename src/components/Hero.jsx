const stats = [
  { value: 7, label: 'sprints' },
  { value: 5, label: 'jours / sprint' },
  { value: 2, label: 'groupes' },
]

const button =
  'rounded-xl border border-[#233D2D] px-5 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65A30D]'

function Hero() {
  return (
    <div className="bg-[#F7F8F5] font-['Segoe_UI',sans-serif]">
      <section className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 py-16 lg:grid-cols-[1fr_396px] lg:py-28">
        {/* Colonne gauche : texte */}
        <div>
          <p className="text-[13px] font-extrabold uppercase tracking-[0.15em] text-[#233D2D]">
            Formation web · 2026–2027
          </p>
  
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#202820] sm:text-5xl lg:text-[3.25rem] xl:text-[4.25rem]">
            Une semaine.
            <br />
            Un sprint. Un projet.
          </h1>
  
          <p className="mt-5 max-w-[540px] text-lg leading-relaxed text-[#5D695F]">
            Apprenez en construisant. Chaque semaine, un nouveau défi pour passer
            du JavaScript à une application React complète.
          </p>
  
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#programme" className={`${button} bg-[#233D2D] text-[#F7F8F5]`}>
              Découvrir le programme
            </a>
            <a href="#projet" className={`${button} !border-gray-300 bg-white text-[#233D2D]`}>
              Voir le projet React
            </a>
          </div>
  
          <p className="mt-6 flex items-center gap-2 text-sm text-[#5D695F]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#65A30D] ring-4 ring-[#65A30D]/20" aria-hidden="true" />
            Prochain sprint : React Fundamentals · 21 décembre 2026
          </p>
        </div>
  
        {/* Colonne droite : carte des statistiques */}
        <div className="relative overflow-hidden rounded-3xl bg-[#233D2D] p-6 text-[#F7F8F5] shadow-2xl shadow-[#233D2D]/20 sm:p-[30px]">
          <div className="absolute -right-8 -top-14 h-44 w-44 rounded-full bg-white/10" aria-hidden="true" />
  
          <div className="relative flex items-center justify-between gap-3">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.12em]">
              Le programme en chiffres
            </h2>
            <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold">
              G1 &amp; G2
            </span>
          </div>
  
          <ul className="relative mt-8 grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <li key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <span className="block text-[2.1rem] font-bold leading-tight">{stat.value}</span>
                <span className="text-xs text-[#F7F8F5]/80">{stat.label}</span>
              </li>
            ))}
          </ul>
  
          <div className="mt-5 flex justify-between gap-3 border-t border-white/15 pt-5 text-xs">
            <span className="text-[#F7F8F5]/80">Projet du sprint 02</span>
            <strong>Landing page React</strong>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Hero