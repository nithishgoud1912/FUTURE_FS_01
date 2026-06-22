import { useState } from 'react'

const Resume = () => {
  const [activeTab, setActiveTab] = useState('education')

  const education = {
    school: 'Chaitanya Bharati Institute of Technology (CBIT)',
    location: 'Hyderabad, India',
    degree: 'Bachelor of Engineering in Computer Science',
    duration: '2024 – 2028',
    gpa: 'CGPA: 9.35',
    coursework: ['Data Structures & Algorithms', 'Database Management Systems (DBMS)', 'Object-Oriented Programming (Java)', 'Software Engineering', 'Distributed Systems']
  }

  const projects = [
    {
      title: 'NexIDE | AI-Powered Web IDE',
      role: 'Full Stack Developer',
      year: '2026',
      points: [
        'Developed a cloud-based IDE supporting real-time code execution using Docker-isolated environments to ensure secure process sandboxing.',
        'Optimized execution engine for concurrent users, achieving a 40% reduction in setup latency and improving resource throughput.',
        'Implemented secure API communication protocols to handle high-performance workloads across distributed systems.'
      ]
    },
    {
      title: 'SwiftStock | SaaS Inventory Management Platform',
      role: 'Full Stack Developer',
      year: '2026',
      points: [
        'Engineered a multi-tenant platform with secure data isolation, utilizing Agile sprints for iterative feature deployment.',
        'Implemented Role-Based Access Control (RBAC) via Prisma/PostgreSQL, managing 1,000+ records with focus on data integrity.',
        'Built microservices-based RESTful APIs that adhere to industry security standards, ensuring 99.9% application resiliency.'
      ]
    },
    {
      title: 'Team Task Manager with RBAC',
      role: 'Full Stack Developer',
      year: '2025',
      points: [
        'Built a collaborative orchestration platform with JWT authentication, enabling seamless task delegation across cross-functional teams.',
        'Optimized relational schemas for task prioritization, resulting in a 25% increase in data retrieval efficiency for complex workflows.',
        'Integrated automated testing and CI/CD pipelines to ensure rapid, reliable software improvements and maintenance.'
      ]
    }
  ]

  const achievements = [
    {
      title: 'Full-Stack Delivery',
      desc: 'Built and deployed 5+ full-stack production-ready applications within a six-month period.'
    },
    {
      title: 'GitHub Recognition',
      desc: 'Selected for the GitHub Student Developer Pack based on technical portfolio strength.'
    },
    {
      title: 'Competitive Programming',
      desc: 'Actively solving Data Structures & Algorithms (DSA) problems on LeetCode and Codeforces.'
    },
    {
      title: 'Innovation Sprint',
      desc: 'Participated in Innovation Sprint 2026, developing solutions for real-world technical challenges.'
    }
  ]

  return (
    <section id="resume" className="py-20 px-6 md:px-12 bg-[#020617] border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[#38bdf8] text-xs md:text-sm tracking-[0.2em] uppercase font-semibold font-mono">
              Professional Profile
            </span>
            <h2 className="text-3xl font-extrabold text-[#f8fafc] mt-2">
              Interactive Resume
            </h2>
          </div>
          
          <a 
            href="Resume.pdf" 
            download="Lenkapothula_Nithish_Kumar_Goud_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#38bdf8] text-[#020617] font-semibold text-sm rounded-md hover:bg-[#38bdf8]/90 transition-colors shadow-lg shadow-[#38bdf8]/10 cursor-pointer text-center font-semibold"
          >
            Download Resume (PDF)
          </a>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-white/5 mb-8 overflow-x-auto gap-2">
          {[
            { id: 'education', label: 'Education' },
            { id: 'projects', label: 'Projects Detail' },
            { id: 'achievements', label: 'Achievements' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-4 text-sm font-semibold tracking-wide border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'border-[#38bdf8] text-[#38bdf8]' 
                  : 'border-transparent text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-[#0f172a] p-8 rounded-2xl border border-white/5 min-h-[300px]">
          {activeTab === 'education' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-[#f8fafc]">{education.school}</h3>
                  <p className="text-[#38bdf8] font-medium text-sm mt-1">{education.degree}</p>
                </div>
                <div className="md:text-right">
                  <span className="text-xs text-[#94a3b8] font-mono block">{education.duration}</span>
                  <span className="text-sm text-[#38bdf8] font-semibold block mt-1">{education.gpa}</span>
                </div>
              </div>
              
              <div className="pt-6 border-t border-white/5">
                <h4 className="text-sm font-bold text-[#f8fafc] uppercase tracking-wider mb-4 font-mono">
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1.5 bg-[#020617] text-[#94a3b8] border border-white/5 rounded-md text-xs font-mono"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-8 divide-y divide-white/5">
              {projects.map((proj, i) => (
                <div key={i} className={`${i > 0 ? 'pt-8 border-t border-white/5' : ''}`}>
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#f8fafc]">{proj.title}</h3>
                      <p className="text-[#38bdf8] text-xs font-semibold uppercase tracking-wider font-mono mt-1">
                        {proj.role}
                      </p>
                    </div>
                    <span className="text-xs text-[#94a3b8] font-mono">{proj.year}</span>
                  </div>
                  
                  <ul className="list-disc pl-5 space-y-2 text-[#94a3b8] text-sm leading-relaxed">
                    {proj.points.map((pt, pi) => (
                      <li key={pi}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((ach, i) => (
                <div 
                  key={i}
                  className="bg-[#020617] p-6 rounded-xl border border-white/5 hover:border-[#38bdf8]/30 transition-colors"
                >
                  <h4 className="text-[#38bdf8] font-bold text-sm uppercase tracking-wider font-mono mb-2">
                    {ach.title}
                  </h4>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {ach.desc}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Resume
