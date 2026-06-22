import { useState } from 'react'

const projects = [
  {
    title: 'Dynamic Weather Forecast',
    label: 'Vanilla JavaScript',
    description: 'Real-time weather dashboard providing 5-day forecasts using OpenWeather API integration.',
    tags: ['Vanilla JS', 'Fetch API'],
    live: 'https://weather-ten-gules-19.vercel.app/',
    github: 'https://github.com/nithishgoud1912/Weather.git'
  },
  {
    title: 'Todo List Application',
    label: 'Vanilla JavaScript',
    description: 'Task management application allowing users to add, edit and delete tasks using local storage persistence.',
    tags: ['Vanilla JS', 'Local Storage'],
    live: 'https://todo-list-sepia-nu-20.vercel.app/',
    github: 'https://github.com/nithishgoud1912/Todo-list.git'
  },
  {
    title: 'Currency Exchanger',
    label: 'React',
    description: 'Real-time currency conversion tool with live exchange rates and custom React hooks for API integration.',
    tags: ['React', 'Hooks'],
    live: 'https://currency-exchanger-swart.vercel.app/',
    github: 'https://github.com/nithishgoud1912/Currency-Exchanger.git'
  },
  {
    title: 'Secure Password Generator',
    label: 'React',
    description: 'Customizable password generation tool focused on UI responsiveness and clipboard functionality.',
    tags: ['React', 'State Management'],
    live: 'https://password-generator-two-sand-64.vercel.app/',
    github: 'https://github.com/nithishgoud1912/Password-Generator.git'
  },
  {
    title: 'Team Task Manager',
    label: 'Full Stack • Major Project',
    description: 'RBAC-powered project management system with admin-led project creation, task assignment, JWT authentication, and automated email notifications. Built using React, Node.js, Express and MongoDB.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/nithishgoud1912/Task-Manager.git',
    highlight: true
  },
  {
    title: 'NexIDE',
    label: 'Developer Tool',
    description: 'Personal web-based IDE optimized for rapid development and browser-based code execution.',
    tags: ['Next.js', 'Monaco Editor', 'OAuth'],
    github: 'https://github.com/nithishgoud1912/NexIDE.git',
    isIde: true
  },
  {
    title: 'SwiftStock',
    label: 'SaaS Project',
    description: 'Inventory management SaaS platform designed to streamline stock tracking for small to medium enterprises using Next.js, Prisma and PostgreSQL.',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Clerk'],
    live: 'https://swift-stock-seven.vercel.app/',
    github: 'https://github.com/nithishgoud1912/SwiftStock.git',
    highlight: true
  }
]

const Projects = () => {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <section id="projects" className="py-20 px-6 md:px-12 bg-[#010409]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold text-[#f8fafc] mb-12">Featured Work</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => {
            const isHighlight = p.highlight
            
            return (
              <div 
                key={i} 
                className={`project-card p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 ${
                  isHighlight 
                    ? 'border-[#38bdf8]/30 bg-gradient-to-br from-[#0f172a] to-[#1e293b] hover:border-[#38bdf8]' 
                    : 'border-white/5 bg-[#0f172a] hover:border-[#38bdf8]'
                }`}
              >
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <span className="text-[#38bdf8] text-[10px] uppercase font-bold tracking-wider font-mono">
                      {p.label}
                    </span>
                    <h3 className="text-xl font-bold text-[#f8fafc] mt-2 mb-3 flex items-center gap-2">
                      {p.title}
                      {p.wip && <span className="text-xs text-[#38bdf8] font-normal italic">(In Progress)</span>}
                    </h3>
                    <p className="text-[#94a3b8] text-sm leading-relaxed mb-6">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.tags.map((tag, ti) => (
                        <span 
                          key={ti} 
                          className="px-2.5 py-1 bg-[#38bdf8]/5 text-[#38bdf8] text-[11px] font-medium rounded font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="proj-links flex gap-4 items-center">
                    {p.isIde && (
                      <div 
                        className="relative"
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                      >
                        <button className="proj-link live-link text-xs font-semibold px-4 py-2 rounded-md bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20 hover:bg-[#38bdf8]/25 hover:border-[#38bdf8] transition-colors cursor-pointer">
                          Start NexIDE
                        </button>
                        
                        {/* Custom Tooltip */}
                        <div 
                          className={`absolute bottom-[130%] left-1/2 -translate-x-1/2 w-72 bg-[#0f172a] border border-[#38bdf8]/30 rounded-lg p-3 text-xs text-[#f8fafc] text-center shadow-2xl transition-all duration-300 z-10 ${
                            showTooltip ? 'opacity-100 visible' : 'opacity-0 invisible'
                          }`}
                        >
                          Run <br />
                          <code className="bg-black text-[#38bdf8] px-1.5 py-0.5 rounded font-mono my-1 inline-block">
                            npx @nanigoud1912/nexide
                          </code>
                          <br /> in your terminal to automatically launch the app. (Windows/Linux only)
                          <div className="absolute top-[100%] left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-[#38bdf8]/30" />
                        </div>
                      </div>
                    )}
                    
                    {p.live && !p.isIde && (
                      <a 
                        href={p.live} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="proj-link live-link text-xs font-semibold px-4 py-2 rounded-md bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20 hover:bg-[#38bdf8]/25 hover:border-[#38bdf8] transition-colors"
                      >
                        Live Demo ↗
                      </a>
                    )}
                    {p.github && (
                      <a 
                        href={p.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="proj-link github-link text-xs font-semibold px-4 py-2 rounded-md border border-white/10 text-[#94a3b8] hover:border-white/30 hover:text-[#f8fafc] hover:bg-white/5 transition-all"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
