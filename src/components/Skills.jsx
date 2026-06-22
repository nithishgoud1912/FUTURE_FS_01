import { 
  FaReact, FaNodeJs, FaPython, FaJava, FaDocker, FaGitAlt, 
  FaDatabase, FaLinux, FaServer, FaShieldAlt, FaNetworkWired 
} from 'react-icons/fa'
import { 
  SiNextdotjs, SiTailwindcss, SiPostgresql, SiMongodb, SiTypescript, 
  SiJavascript, SiCplusplus, SiPrisma, SiExpress, SiClerk, SiRedis, SiJsonwebtokens
} from 'react-icons/si'

const skillCategories = [
  {
    category: 'Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Python', icon: FaPython, color: '#3776AB' },
      { name: 'Java', icon: FaJava, color: '#ED8B00' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'SQL', icon: FaDatabase, color: '#4479A1' }
    ]
  },
  {
    category: 'Frameworks & Runtimes',
    skills: [
      { name: 'React', icon: FaReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
      { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
      { name: 'Express', icon: SiExpress, color: '#FFFFFF' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Prisma', icon: SiPrisma, color: '#5A67D8' },
      { name: 'Clerk', icon: SiClerk, color: '#6C47FF' }
    ]
  },
  {
    category: 'Databases & DevOps',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Redis', icon: SiRedis, color: '#DC382D' },
      { name: 'Docker', icon: FaDocker, color: '#2496ED' },
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'Linux', icon: FaLinux, color: '#FCC624' }
    ]
  },
  {
    category: 'Security & Concepts',
    skills: [
      { name: 'JWT', icon: SiJsonwebtokens, color: '#D63AFF' },
      { name: 'OAuth', icon: FaShieldAlt, color: '#EB5424' },
      { name: 'REST APIs', icon: FaNetworkWired, color: '#38bdf8' },
      { name: 'MVC Architecture', icon: FaServer, color: '#38bdf8' },
      { name: 'RBAC', icon: FaShieldAlt, color: '#38bdf8' },
      { name: 'SaaS Design', icon: FaReact, color: '#38bdf8' }
    ]
  }
]

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 md:px-12 border-t border-white/5 bg-[#020617]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-[#38bdf8] text-xs md:text-sm tracking-[0.2em] uppercase font-semibold font-mono">
            Technical Stack
          </span>
          <h2 className="text-3xl font-extrabold text-[#f8fafc] mt-2">Skills</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, i) => (
            <div 
              key={i} 
              className="skill-category bg-[#0f172a] p-8 rounded-2xl border border-white/5 hover:border-[#38bdf8] hover:-translate-y-1.5 transition-all duration-300"
            >
              <h3 className="text-[#38bdf8] text-sm font-semibold uppercase tracking-wider font-mono mb-6">
                {cat.category}
              </h3>
              <div className="tags flex flex-wrap gap-3">
                {cat.skills.map((skill, si) => {
                  const Icon = skill.icon
                  return (
                    <div 
                      key={si}
                      className="flex items-center gap-2.5 px-4 py-2 bg-white/[0.03] hover:bg-white/[0.08] text-[#f8fafc] border border-white/10 rounded-xl text-sm transition-all duration-200 hover:border-[#38bdf8] cursor-pointer"
                    >
                      <Icon className="text-base" style={{ color: skill.color }} />
                      <span className="text-sm font-medium">{skill.name}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills