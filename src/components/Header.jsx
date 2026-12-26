function Header() {
  return (
    <header className="bg-[#F7F8F5] px-6 py-5">
      <div className="max-w-280 mx-auto flex items-center justify-between">

    
        <div>
          <h3 className="text-[#233D2D] font-bold text-lg">
            NAJM / Sprint Hub
          </h3>
        </div>

        
        <nav className="flex items-center gap-8">
          <a href="#programme" className="text-[#5D695F] hover:text-[#65A30D]">
            Programme
          </a>

          <a href="#projet" className="text-[#5D695F] hover:text-[#65A30D]">
            Projet
          </a>

          <a href="#contact" className="text-[#5D695F] hover:text-[#65A30D]">
            Contact
          </a>
        </nav>

        
        <a
          href="mailto:contact@najm-digital.ma"
          className="bg-[#233D2D] text-white px-5 py-2 rounded-lg hover:bg-[#65A30D]"
        >
          Rejoindre
        </a>

      </div>
    </header>
  );
}

export default Header;