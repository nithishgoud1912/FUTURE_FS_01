import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Resume from './components/Resume'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="noise-overlay min-h-screen bg-[#020617] text-[#f8fafc]">
      <Navbar />
      <main>
        <Hero />
        <Resume />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App