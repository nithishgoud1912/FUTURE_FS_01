const Footer = () => {
  return (
    <footer className="py-20 px-6 bg-[#020617] text-center border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#f8fafc] mb-4">
          Start a Conversation
        </h2>
        <p className="text-[#94a3b8] text-sm md:text-base max-w-md mx-auto leading-relaxed mb-6">
          Open to backend engineering discussions and internship opportunities.
        </p>
        <a 
          href="mailto:nanigoud191206@gmail.com" 
          className="contact-email text-2xl md:text-3xl font-extrabold text-[#38bdf8] hover:text-[#38bdf8]/90 transition-colors inline-block mb-12 hover:scale-105 duration-300 transform"
        >
          nanigoud191206@gmail.com
        </a>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#94a3b8]/60 font-mono">
            &copy; 2026 L. Nithish Kumar Goud • CBIT Hyderabad
          </p>
          <div className="flex gap-6 items-center">
            <a 
              href="https://github.com/nithishgoud1912" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#94a3b8]/60 hover:text-[#38bdf8] transition-colors text-xs font-mono"
            >
              GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/lenkapothula-nithish-kumar-goud-2ab7a0313/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#94a3b8]/60 hover:text-[#38bdf8] transition-colors text-xs font-mono"
            >
              LinkedIn
            </a>
            <a 
              href="https://www.hackerrank.com/profile/nanigoud191206" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#94a3b8]/60 hover:text-[#38bdf8] transition-colors text-xs font-mono"
            >
              HackerRank
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer