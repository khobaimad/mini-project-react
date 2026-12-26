function CTA({ title, text, email }) {
  return (
    <div className="bg-[#F7F8F5] font-['Segoe_UI',sans-serif]">
      <section id="contact" className="mx-auto w-full max-w-[1160px] px-5 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-[#B9E8FA] px-6 py-[72px] text-center text-[#202820]">
          <div className="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-white/40" aria-hidden="true" />
          <div className="absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-white/40" aria-hidden="true" />

          <div className="relative">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1E4A5C]">
              Prêt pour le prochain sprint ?
            </p>
            <h2 className="mx-auto mt-3 max-w-xl text-3xl text-balance font-extrabold leading-tight tracking-tight sm:text-[2.6rem]">
              {title}
            </h2>
            <p className="mt-4 text-[#233D2D]">{text}</p>
            <a
              href={`mailto:${email}`}
              className="mt-7 inline-block rounded-xl bg-[#233D2D] px-6 py-3 text-sm font-bold text-[#F7F8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233D2D]"
            >
              Rejoindre la formation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CTA