function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white">
      <div className="container-responsive py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-9 w-9 grid place-items-center rounded-full bg-brand-600 text-white font-bold">I</span>
              <span className="text-lg font-semibold">IELTS Edge</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">Professional IELTS training with modern tools and caring mentors.</p>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Links</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#features" className="hover:text-brand-700">Features</a></li>
              <li><a href="#testimonials" className="hover:text-brand-700">Testimonials</a></li>
              <li><a href="#enroll" className="hover:text-brand-700">Enroll</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Contact</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>Email: hello@ieltsedge.example</li>
              <li>Phone: +91 98765 43210</li>
              <li>Address: Chandigarh, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-xs text-slate-500">© {new Date().getFullYear()} IELTS Edge. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default Footer
