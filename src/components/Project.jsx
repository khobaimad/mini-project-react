import SectionTitle from './SectionTitle'

const points = ['Vite + React', 'JSX & props', 'CSS responsive', 'Livraison GitHub']

const code = `<!-- Une page, des composants -->
<Header />
<main>
  <Hero />
  <Program />
  <Project />
  <CTA />
</main>
<Footer />`

function Project() {
  const [comment, ...lines] = code.split('\n')

  return (
    <div className="bg-[#233D2D] font-['Segoe_UI',sans-serif]">
      <section id="projet" className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionTitle
            light
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            text="Composez une page responsive à partir de composants réutilisables : Header, Hero, FeatureCard, CTA et Footer."
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm text-[#F7F8F5]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs text-[#B9E8FA]" aria-hidden="true">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 rounded-2xl border border-white/10 bg-black/20 p-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-xs font-bold text-[#F7F8F5]/70">APP.JSX</span>
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#65A30D]" />
              <span className="h-2 w-2 rounded-full bg-[#B9E8FA]" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
          </div>
          <pre className="mt-4 overflow-x-auto font-[Consolas,monospace] text-sm leading-7">
            <code>
              <span className="block text-[#F7F8F5]/40">{comment}</span>
              <span className="text-[#B9E8FA]">{lines.join('\n')}</span>
            </code>
          </pre>
        </div>
      </section>
    </div>
  )
}

export default Project