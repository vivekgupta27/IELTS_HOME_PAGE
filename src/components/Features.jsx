const features = [
  {
    title: 'Speaking Practice Rooms',
    description: 'Live 1:1 and group sessions with certified trainers and peer feedback.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6 text-brand-600"><path fill="currentColor" d="M12 3a4 4 0 0 1 4 4v3a4 4 0 1 1-8 0V7a4 4 0 0 1 4-4Zm7 9a7 7 0 0 1-14 0H3a9 9 0 0 0 18 0h-2Z"/></svg>
    ),
  },
  {
    title: 'AI Band Score',
    description: 'Instant scoring for speaking and writing with actionable suggestions.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6 text-brand-600"><path fill="currentColor" d="M11 2a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V2Zm1 0v8h8a8 8 0 0 0-8-8Z"/></svg>
    ),
  },
  {
    title: 'Mock Tests',
    description: 'Exam-like timed tests with detailed analytics and progress tracking.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6 text-brand-600"><path fill="currentColor" d="M6 3h12a2 2 0 0 1 2 2v2H4V5a2 2 0 0 1 2-2Zm14 6v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9h16ZM8 12h8v2H8v-2Z"/></svg>
    ),
  },
  {
    title: 'Personal Study Plans',
    description: 'Daily bite-sized tasks tailored to your target band and schedule.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6 text-brand-600"><path fill="currentColor" d="M7 2h10a2 2 0 0 1 2 2v18l-7-3-7 3V4a2 2 0 0 1 2-2Z"/></svg>
    ),
  },
]

function Features() {
  return (
    <section id="features" className="py-16 lg:py-24">
      <div className="container-responsive">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Everything you need to score higher</h2>
          <p className="mt-3 text-slate-600">Modern tools and expert guidance to help you practice smarter, not longer.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="h-12 w-12 rounded-lg bg-brand-50 grid place-items-center mb-4">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-slate-600 text-sm leading-6">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
