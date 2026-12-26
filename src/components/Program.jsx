import program from '../data/program'
import FeatureCard from './FeatureCard'
import SectionTitle from './SectionTitle'

function Program() {
  return (
    <div className="bg-[#F7F8F5] font-['Segoe_UI',sans-serif]">
      <section id="programme" className="mx-auto w-full max-w-[1160px] px-5 py-16">
        <SectionTitle
          kicker="Le programme"
          title="Apprendre, pratiquer, livrer."
          text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {program.map((item) => (
            <FeatureCard
              key={item.id}
              number={item.number}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Program