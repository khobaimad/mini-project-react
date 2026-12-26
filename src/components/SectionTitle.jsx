function SectionTitle({ kicker, title, text, light = false }) {
  return (
    <div>
      <p className={`text-[13px] font-extrabold uppercase tracking-[0.2em] ${light ? 'text-[#B9E8FA]' : 'text-[#3F6212]'}`}>
        {kicker}
      </p>
      <h2 className={`mt-2 text-3xl font-extrabold tracking-tight sm:text-[2.6rem] sm:leading-tight ${light ? 'text-[#F7F8F5]' : 'text-[#202820]'}`}>
        {title}
      </h2>
      {text && (
        <p className={`mt-3 ${light ? 'text-[#F7F8F5]/80' : 'text-[#5D695F]'}`}>
          {text}
        </p>
      )}
    </div>
  )
}

export default SectionTitle