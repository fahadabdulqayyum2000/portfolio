import Image from "next/image";
import Link from "next/link";
import {
  contact,
  education,
  experiences,
  profile,
  projects,
  services,
  skillGroups,
} from "@/data/profile";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute -z-10 inset-x-0 top-0 h-[480px] bg-gradient-to-b from-blue-600/20 via-transparent to-transparent blur-3xl" />
      <header className="mx-auto max-w-6xl px-6 pt-12 sm:pt-16">
        <nav className="flex flex-wrap items-center justify-between gap-6 rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur">
          <span className="text-sm font-semibold tracking-[0.35em] text-slate-200">FAHAD AQ</span>
          <div className="flex flex-wrap justify-center gap-3 text-sm font-medium text-slate-300 md:justify-start">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-1 justify-end gap-3 md:gap-4">
            <Link
              href={profile.resumeUrl}
              target="_blank"
              className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:border-white hover:bg-white/10"
            >
              Download CV
            </Link>
            <Link
              href={`mailto:${profile.email}`}
              className="hidden rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400 md:inline-flex"
            >
              Say hello
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24 pt-20 sm:pt-24">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]" id="about">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.4em] text-blue-300/80">{profile.role}</p>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
                {profile.name}
              </h1>
              <p className="text-base text-slate-300 sm:text-lg">
                {profile.about[0]}
              </p>
              <p className="text-base text-slate-300 sm:text-lg">
                {profile.about[1]}
              </p>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <dt className="text-xs uppercase tracking-[0.3em] text-slate-400">Based in</dt>
                <dd className="mt-2 text-lg font-semibold text-white">{profile.location}</dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <dt className="text-xs uppercase tracking-[0.3em] text-slate-400">Availability</dt>
                <dd className="mt-2 text-lg font-semibold text-white">
                  {profile.availability}
                </dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <dt className="text-xs uppercase tracking-[0.3em] text-slate-400">Email</dt>
                <dd className="mt-2 text-lg font-semibold text-white">
                  <Link
                    href={`mailto:${profile.email}`}
                    className="transition hover:text-blue-300"
                  >
                    {profile.email}
                  </Link>
                </dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <dt className="text-xs uppercase tracking-[0.3em] text-slate-400">Phone</dt>
                <dd className="mt-2 text-lg font-semibold text-white">
                  <Link href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="transition hover:text-blue-300">
                    {profile.phone}
                  </Link>
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3">
              {profile.socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-blue-400 hover:text-white"
                >
                  {social.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-white/0 p-4 shadow-2xl shadow-blue-900/40">
              <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-transparent to-transparent blur-3xl" />
              <Image
                src="/profile.png"
                alt="Portrait of Fahad Abdul Qayyum"
                width={512}
                height={512}
                className="h-auto w-full rounded-[1.8rem] object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <section id="services" className="mt-24 space-y-8">
          <div className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-[0.35em] text-blue-300/80">Services</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">What I help teams deliver</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="group flex h-full flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-blue-400/60 hover:bg-white/10"
              >
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="mt-24 space-y-8">
          <div className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-[0.35em] text-blue-300/80">Skills</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">A toolkit for shipping end-to-end products</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="mt-24 space-y-12">
          <div className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-[0.35em] text-blue-300/80">Resume</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Experience & education</h2>
          </div>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white">Experience</h3>
              <ul className="space-y-6">
                {experiences.map((item) => (
                  <li key={`${item.company}-${item.period}`} className="relative rounded-3xl border border-white/10 bg-white/5 p-6">
                    <span className="text-xs uppercase tracking-[0.3em] text-blue-300/80">{item.period}</span>
                    <h4 className="mt-3 text-lg font-semibold text-white">{item.role}</h4>
                    <p className="text-sm font-medium text-slate-300">{item.company}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white">Education</h3>
              <ul className="space-y-6">
                {education.map((item) => (
                  <li key={`${item.school}-${item.period}`} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <span className="text-xs uppercase tracking-[0.3em] text-blue-300/80">{item.period}</span>
                    <h4 className="mt-3 text-lg font-semibold text-white">{item.school}</h4>
                    <p className="text-sm font-medium text-slate-300">{item.program}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="mt-24 space-y-8">
          <div className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-[0.35em] text-blue-300/80">Projects</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Selected work shipped with care</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-blue-400/60 hover:bg-white/10"
              >
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
                  <Link
                    href={project.live}
                    target="_blank"
                    className="rounded-full border border-white/10 px-4 py-2 text-slate-200 transition hover:border-blue-400 hover:text-white"
                  >
                    Live
                  </Link>
                  <Link
                    href={project.source}
                    target="_blank"
                    className="rounded-full border border-white/10 px-4 py-2 text-slate-200 transition hover:border-blue-400 hover:text-white"
                  >
                    Source
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-24">
          <div className="rounded-[2.5rem] border border-white/10 bg-gradient-to-r from-blue-500/10 via-white/5 to-transparent p-10 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-6">
                <span className="text-sm uppercase tracking-[0.35em] text-blue-300/80">Contact</span>
                <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                  Let&apos;s collaborate on your next product
                </h2>
                <p className="text-base leading-relaxed text-slate-200">
                  I enjoy working with ambitious teams who value clear communication, modern tooling, and measurable impact. Drop a note and let&apos;s explore how we can build together.
                </p>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Email</p>
                  <Link
                    href={`mailto:${contact.email}`}
                    className="mt-2 block text-lg font-semibold text-white transition hover:text-blue-300"
                  >
                    {contact.email}
                  </Link>
                  <p className="mt-2 text-sm text-slate-300">Alternate: {profile.secondaryEmail}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Phone</p>
                  <Link
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="mt-2 block text-lg font-semibold text-white transition hover:text-blue-300"
                  >
                    {contact.phone}
                  </Link>
                  <Link
                    href={contact.whatsapp}
                    target="_blank"
                    className="mt-2 inline-flex items-center text-sm text-blue-300 hover:text-blue-200"
                  >
                    WhatsApp chat
                  </Link>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Location</p>
                  <p className="mt-2 text-lg font-semibold text-white">{contact.location}</p>
                  <Link
                    href={contact.github}
                    target="_blank"
                    className="mt-3 inline-flex items-center text-sm text-blue-300 hover:text-blue-200"
                  >
                    GitHub portfolio
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 pb-12">
        <div className="flex flex-col gap-4 rounded-full border border-white/10 bg-white/5 px-6 py-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} {profile.name}. Crafted with Next.js & Tailwind CSS.</p>
          <p className="text-slate-500">Karachi, Pakistan</p>
        </div>
      </footer>
    </div>
  );
}
