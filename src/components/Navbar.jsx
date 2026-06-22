import { useState } from 'react'

const navLinks = ['About', 'Resume', 'Skills', 'Projects', 'Contact']

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const scrollTo = (id) => {
    const element = document.getElementById(id.toLowerCase())
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#020617]/90 backdrop-blur-md border-b border-white/5 py-4">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xl font-extrabold tracking-tight text-[#f8fafc] cursor-pointer"
        >
          NITHISH
        </button>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button 
              key={link} 
              onClick={() => scrollTo(link)} 
              className="text-sm text-[#94a3b8] hover:text-[#38bdf8] transition-colors duration-300 font-medium tracking-wide uppercase cursor-pointer"
            >
              {link}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 z-50 focus:outline-none"
        >
          <span className={`w-6 h-[2px] bg-[#f8fafc] transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
          <span className={`w-6 h-[2px] bg-[#f8fafc] transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-[2px] bg-[#f8fafc] transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 bg-[#020617]/98 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {navLinks.map((link) => (
          <button 
            key={link} 
            onClick={() => scrollTo(link)} 
            className="text-2xl font-bold text-[#f8fafc] hover:text-[#38bdf8] transition-colors"
          >
            {link}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default Navbar