const links = [
  { href: '#programme', label: 'Programme' },
  { href: '#projet', label: 'Projet' },
  { href: '#contact', label: 'Contact' },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 bg-[#F7F8F5] font-['Segoe_UI',sans-serif]">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center gap-4 px-5 py-8 text-center md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#233D2D] text-sm font-bold text-[#F7F8F5]" aria-hidden="true">
            N.
          </span>
          <span className="text-sm font-bold text-[#202820]">NAJM / Sprint Hub</span>
        </div>

        <p className="text-xs text-[#5D695F]">© {year} NAJM — Formation web G1 &amp; G2</p>

        <nav aria-label="Liens du pied de page" className="flex gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs text-[#5D695F] hover:text-[#233D2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65A30D]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}

export default Footer