function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 to-white" />
      <div className="container-responsive py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block rounded-full bg-brand-100 text-brand-700 px-3 py-1 text-sm font-medium">IELTS Institute</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">Achieve your target IELTS band, faster</h1>
          <p className="mt-4 text-lg text-slate-600">Personalized speaking practice, AI band scoring, and expert-led mock tests designed to boost your confidence and performance.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#enroll" className="btn-primary">Start Free Trial</a>
            <a href="#features" className="btn-ghost">Explore Features</a>
          </div>
          <div className="mt-6 flex items-center gap-3 text-sm text-slate-600">
            <div className="flex -space-x-2">
              <span className="inline-flex h-8 w-8 rounded-full ring-2 ring-white bg-slate-200" />
              <span className="inline-flex h-8 w-8 rounded-full ring-2 ring-white bg-slate-300" />
              <span className="inline-flex h-8 w-8 rounded-full ring-2 ring-white bg-slate-400" />
            </div>
            <span>Trusted by 2,500+ students</span>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[16/10] w-full rounded-2xl bg-white shadow-xl ring-1 ring-slate-200 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1600&auto=format&fit=crop" alt="IELTS study banner" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden sm:block rounded-xl bg-white shadow-lg ring-1 ring-slate-200 p-4">
            <p className="text-sm font-medium text-slate-900">Average band +1.0 in 4 weeks</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
