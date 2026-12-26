const icons = {
  '01': <path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM4 19a2 2 0 0 1 2-2h13" />,
  '02': <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />,
  '03': <path d="M21 11v1a9 9 0 1 1-5-8M8 11l4 4 9-10" />,
}

function FeatureCard({ number, title, description }) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="flex items-center justify-between">
        <span className="rounded-lg bg-[#65A30D]/15 px-2 py-1.5 font-[Consolas,monospace] text-xs font-bold text-[#3F6212]">
          {number}
        </span>
        <span className="rounded-xl border border-gray-200 bg-[#F7F8F5] p-2 text-[#233D2D]">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {icons[number]}
          </svg>
        </span>
      </div>
      <h3 className="mt-8 text-lg font-bold text-[#202820]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#5D695F]">{description}</p>
    </article>
  )
}

export default FeatureCard