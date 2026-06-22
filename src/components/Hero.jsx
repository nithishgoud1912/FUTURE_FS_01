const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 md:px-12">
      {/* Background Blurs */}
      <div className="absolute top-1/4 left-1/4 w-[35vw] h-[35vh] bg-[#38bdf8]/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vh] bg-[#818cf8]/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="max-w-6xl w-full mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative z-10">
        
        {/* Left Column: Image */}
        <div className="flex-1 flex justify-center lg:justify-start">
          <div className="image-frame">
            <img src="profile.png" alt="L. Nithish Kumar Goud Profile Photo" />
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="flex-1.8 text-center lg:text-left flex flex-col items-center lg:items-start">
          <span className="status-badge px-3 py-1 bg-[#38bdf8]/10 text-[#38bdf8] text-xs font-semibold rounded-full tracking-wide">
            Available for Internships
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mt-4 mb-2 leading-none">
            <span className="gradient-text">L. Nithish Kumar Goud</span>
          </h1>
          
          <p className="text-lg md:text-xl text-[#38bdf8] font-semibold tracking-wide mb-3">
            2nd Year CSE Undergraduate • Backend Focused
          </p>
          
          <p className="text-[#94a3b8] text-sm md:text-base max-w-xl leading-relaxed mb-8">
            Backend developer building secure and scalable systems using JavaScript, Node.js and modern databases. Focused on REST APIs, MVC architecture and SaaS application design.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
            <button 
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3 bg-[#38bdf8] text-[#020617] font-semibold text-sm rounded-md hover:bg-[#38bdf8]/90 transition-colors shadow-lg shadow-[#38bdf8]/15 cursor-pointer font-semibold"
            >
              View Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3 border border-white/10 text-[#f8fafc] font-semibold text-sm rounded-md bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer font-semibold"
            >
              Let's Connect
            </button>
          </div>

          <div className="flex gap-6 items-center">
            <a 
              href="https://www.linkedin.com/in/lenkapothula-nithish-kumar-goud-2ab7a0313/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#94a3b8] hover:text-[#38bdf8] transition-colors font-medium text-sm hover:-translate-y-0.5 transform duration-300"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/nithishgoud1912" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#94a3b8] hover:text-[#38bdf8] transition-colors font-medium text-sm hover:-translate-y-0.5 transform duration-300"
            >
              GitHub
            </a>
            <a 
              href="https://www.hackerrank.com/profile/nanigoud191206" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#94a3b8] hover:text-[#38bdf8] transition-colors font-medium text-sm hover:-translate-y-0.5 transform duration-300"
            >
              HackerRank
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
