import { useState } from 'react'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="container-responsive">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="h-9 w-9 grid place-items-center rounded-full bg-brand-600 text-white font-bold">I</span>
            <span className="text-xl font-semibold">IELTS Edge</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-slate-700">
            <a href="#features" className="hover:text-brand-700">Features</a>
            <a href="#testimonials" className="hover:text-brand-700">Testimonials</a>
            <a href="#contact" className="hover:text-brand-700">Contact</a>
            <a href="#enroll" className="btn-primary">Enroll Now</a>
          </nav>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-slate-100"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden py-3 space-y-2">
            <a href="#features" className="block px-2 py-2 rounded hover:bg-slate-100">Features</a>
            <a href="#testimonials" className="block px-2 py-2 rounded hover:bg-slate-100">Testimonials</a>
            <a href="#contact" className="block px-2 py-2 rounded hover:bg-slate-100">Contact</a>
            <a href="#enroll" className="btn-primary w-full">Enroll Now</a>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
