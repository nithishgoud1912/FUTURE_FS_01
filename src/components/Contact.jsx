import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'All fields are required.' })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    // Simulate sending email notification
    setTimeout(() => {
      setIsSubmitting(false)
      setStatus({ 
        type: 'success', 
        message: 'Message sent successfully! L. Nithish Kumar Goud will get back to you shortly.' 
      })
      setFormData({ name: '', email: '', message: '' })
    }, 1200)
  }

  return (
    <section id="contact" className="py-20 px-6 md:px-12 bg-[#020617] border-t border-white/5 flex flex-col items-center justify-center">
      <div className="max-w-xl w-full mx-auto relative z-10">
        <div className="text-center mb-10">
          <span className="text-[#38bdf8] text-xs md:text-sm tracking-[0.2em] uppercase font-semibold font-mono">
            Get In Touch
          </span>
          <h2 className="text-3xl font-extrabold text-[#f8fafc] mt-2 mb-4">
            Contact Me
          </h2>
          <p className="text-[#94a3b8] text-sm md:text-base leading-relaxed">
            Have an opportunity, a project to discuss, or just want to say hi? Send a message below!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 bg-[#0f172a] p-8 rounded-2xl border border-white/5">
          {status.message && (
            <div 
              className={`p-4 rounded-md text-sm font-medium ${
                status.type === 'success' 
                  ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                  : 'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}
            >
              {status.message}
            </div>
          )}

          <div>
            <label htmlFor="name" className="block text-xs font-semibold text-[#f8fafc] uppercase tracking-wider mb-2 font-mono">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full bg-[#020617] border border-white/10 rounded-md px-4 py-3 text-sm text-[#f8fafc] placeholder-[#94a3b8]/50 focus:border-[#38bdf8] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-[#f8fafc] uppercase tracking-wider mb-2 font-mono">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full bg-[#020617] border border-white/10 rounded-md px-4 py-3 text-sm text-[#f8fafc] placeholder-[#94a3b8]/50 focus:border-[#38bdf8] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-[#f8fafc] uppercase tracking-wider mb-2 font-mono">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message..."
              className="w-full bg-[#020617] border border-white/10 rounded-md px-4 py-3 text-sm text-[#f8fafc] placeholder-[#94a3b8]/50 focus:border-[#38bdf8] focus:outline-none transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-[#38bdf8] text-[#020617] font-semibold text-sm rounded-md hover:bg-[#38bdf8]/90 transition-colors focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/40 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? 'Sending Message...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact