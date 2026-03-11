export default function SkilleWebsite() {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    {
      title: "Computer Skills Training",
      description:
        "Hands-on instruction for essential workplace technology, including Microsoft Word, Office 365 tools, email, file management, and daily digital workflows.",
      icon: "💻",
    },
    {
      title: "Windows and macOS Support",
      description:
        "Practical training on both Windows OS and Mac iOS/macOS environments so participants can build comfort, confidence, and independence using modern computers.",
      icon: "🖥️",
    },
    {
      title: "Resume Writing",
      description:
        "Personalized resume development designed to highlight experience, strengthen presentation, and prepare individuals to compete for meaningful opportunities.",
      icon: "📝",
    },
    {
      title: "Job Search Assistance",
      description:
        "Support with job applications, interview preparation, online job platforms, and workforce re-entry guidance for those entering or re-entering employment.",
      icon: "🎯",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-slate-900 scroll-smooth">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#F8F6F1]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-lime-400 to-cyan-400 shadow-md shadow-emerald-200">
              <div className="h-5 w-5 rounded-full border-4 border-white" />
            </div>
            <div>
              <div className="text-3xl font-black tracking-tight">Skille</div>
              <div className="-mt-1 text-xs uppercase tracking-[0.28em] text-slate-500">
                Workforce Training Nonprofit
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-base font-semibold text-slate-800 transition hover:text-emerald-600"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(52,211,153,0.18),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.14),_transparent_28%),radial-gradient(circle_at_center,_rgba(250,204,21,0.10),_transparent_30%)]" />
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-24">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white shadow-[0_25px_80px_rgba(15,23,42,0.08)]">
                <img
                  src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80"
                  alt="A welcoming workforce training environment"
                  className="h-[360px] w-full object-cover md:h-[520px]"
                />
              </div>
            </div>

            <div className="flex items-center lg:-ml-16">
              <div className="w-full rounded-[2rem] bg-white/95 p-8 shadow-[0_30px_90px_rgba(15,23,42,0.12)] ring-1 ring-black/5 md:p-10">
                <div className="mb-5 inline-flex items-center rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
                  Based in Chula Vista, California
                </div>
                <h1 className="max-w-xl text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
                  Building skills, confidence, and new opportunities.
                </h1>
                <div className="mt-6 h-2 w-28 rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-cyan-400" />
                <p className="mt-8 max-w-xl text-lg leading-8 text-slate-700 md:text-xl">
                  Skille is a nonprofit helping individuals enter or re-enter the workforce through practical training, digital literacy, resume support, and job readiness guidance.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-full bg-slate-950 px-7 py-3.5 text-sm font-bold text-white transition hover:scale-[1.01] hover:bg-slate-800"
                  >
                    Explore Services
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-slate-900 transition hover:border-emerald-300 hover:text-emerald-700"
                  >
                    Contact Skille
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Workforce Entry Support",
                text: "Foundational guidance for individuals preparing for their first job or next opportunity.",
              },
              {
                title: "Digital Confidence",
                text: "Technology training that makes modern workplace tools feel accessible and practical.",
              },
              {
                title: "Career Readiness",
                text: "Resume support, job assistance, and structured coaching designed to move people forward.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.75rem] border border-white/70 bg-white p-7 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
              >
                <h3 className="text-xl font-extrabold tracking-tight text-slate-950">{item.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_30px_80px_rgba(15,23,42,0.08)] ring-1 ring-black/5">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
                alt="Students collaborating in a welcoming learning space"
                className="h-full min-h-[360px] w-full object-cover"
              />
            </div>

            <div>
              <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-600">About Skille</div>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                A warm, practical place to build real-world job skills.
              </h2>
              <div className="mt-6 h-2 w-28 rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-cyan-400" />
              <p className="mt-8 text-lg leading-8 text-slate-700">
                Skille serves the Chula Vista community by providing supportive, accessible workforce development services for people entering the workforce and those returning after time away. Our approach combines encouragement, practical instruction, and career preparation in a setting that feels welcoming, professional, and empowering.
              </p>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                We focus on essential digital skills, computer fluency, resume building, and job assistance so participants can move forward with greater confidence and readiness. Skille exists to help people gain tools they can use immediately in today’s workplace.
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="relative overflow-hidden bg-white py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.08),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.09),_transparent_30%)]" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mx-auto max-w-3xl text-center">
              <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-600">Services</div>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                Practical programs designed for workforce success.
              </h2>
              <div className="mx-auto mt-6 h-2 w-28 rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-cyan-400" />
              <p className="mt-8 text-lg leading-8 text-slate-700">
                Our MVP service offering centers on the skills people need most to compete, adapt, and thrive in modern work environments.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="group rounded-[1.75rem] bg-[#F8F6F1] p-7 shadow-[0_20px_60px_rgba(15,23,42,0.08)] ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(15,23,42,0.12)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-lime-400 to-cyan-400 text-2xl shadow-lg shadow-emerald-200">
                    <span>{service.icon}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-slate-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 px-8 py-12 shadow-[0_30px_90px_rgba(15,23,42,0.18)] md:px-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <div className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-200 ring-1 ring-white/10">
                  Education • Access • Opportunity
                </div>
                <h2 className="mt-6 text-4xl font-black tracking-tight text-white md:text-5xl">
                  Ready to strengthen your skills and move toward employment?
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
                  Skille helps learners build confidence with technology, improve their professional materials, and prepare for real job opportunities in a supportive setting.
                </p>
              </div>
              <div className="flex justify-start lg:justify-end">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-extrabold text-slate-950 transition hover:scale-[1.01] hover:bg-emerald-50"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-600">Contact</div>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
              Connect with Skille
            </h2>
            <div className="mx-auto mt-6 h-2 w-28 rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-cyan-400" />
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[2rem] bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] ring-1 ring-black/5">
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-950">Business Information</h3>
              <div className="mt-8 space-y-6 text-slate-700">
                <div>
                  <div className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Address</div>
                  <p className="mt-2 text-lg leading-7">Chula Vista, CA</p>
                </div>
                <div>
                  <div className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Phone</div>
                  <p className="mt-2 text-lg leading-7">702-625-3095</p>
                </div>
                <div>
                  <div className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Hours</div>
                  <p className="mt-2 text-lg leading-7">Monday – Friday: 9:00 AM – 5:00 PM</p>
                </div>
                <div>
                  <div className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Email</div>
                  <p className="mt-2 text-lg leading-7">info@skilleinc.online</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] ring-1 ring-black/5 md:p-10">
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-950">Inquiry Form</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">
                This MVP form is styled for launch readiness and can be connected to Formspree, Netlify Forms, or a custom email handler.
              </p>
              <form className="mt-8 grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Name"
                  className="rounded-2xl border border-slate-200 bg-[#F8F6F1] px-5 py-4 text-base outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  className="rounded-2xl border border-slate-200 bg-[#F8F6F1] px-5 py-4 text-base outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="md:col-span-2 rounded-2xl border border-slate-200 bg-[#F8F6F1] px-5 py-4 text-base outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                />
                <textarea
                  rows={5}
                  placeholder="Tell us how we can help"
                  className="md:col-span-2 rounded-2xl border border-slate-200 bg-[#F8F6F1] px-5 py-4 text-base outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                />
                <button
                  type="button"
                  className="md:col-span-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-cyan-400 px-7 py-4 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-200 transition hover:scale-[1.01]"
                >
                  Contact Us
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.1fr_0.9fr_0.9fr] lg:px-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-lime-400 to-cyan-400">
                <div className="h-4 w-4 rounded-full border-4 border-white" />
              </div>
              <div>
                <div className="text-2xl font-black tracking-tight">Skille</div>
                <div className="text-xs uppercase tracking-[0.28em] text-slate-400">Nonprofit Workforce Training</div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              A welcoming nonprofit in Chula Vista dedicated to computer training, career readiness, resume support, and workforce re-entry assistance.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Navigation</h4>
            <div className="mt-5 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-base text-slate-200 transition hover:text-emerald-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Contact Details</h4>
            <div className="mt-5 space-y-3 text-base text-slate-200">
              <p>Chula Vista, CA</p>
              <p>702-625-3095</p>
              <p>info@skilleinc.online</p>
              <p>Mon–Fri, 9:00 AM–5:00 PM</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
