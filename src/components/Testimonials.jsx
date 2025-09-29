const reviews = [
  {
    name: 'Ananya',
    band: '8.0 Overall',
    text: 'The AI band score gave me instant feedback. Improved speaking in 2 weeks!'
  },
  {
    name: 'Rohit',
    band: '7.5 Overall',
    text: 'Mock tests felt exactly like the real exam. Analytics showed me where to focus.'
  },
  {
    name: 'Sara',
    band: '7.0 Overall',
    text: 'Live speaking rooms built my confidence. Trainers were super supportive.'
  },
]

function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-slate-50">
      <div className="container-responsive">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Loved by students</h2>
          <p className="mt-3 text-slate-600">Hear from learners who achieved their target bands with us.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-brand-600 text-white grid place-items-center font-semibold">{r.name[0]}</span>
                <div>
                  <figcaption className="font-medium text-slate-900">{r.name}</figcaption>
                  <div className="text-sm text-slate-600">{r.band}</div>
                </div>
              </div>
              <blockquote className="mt-4 text-slate-700 text-sm leading-6">“{r.text}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
