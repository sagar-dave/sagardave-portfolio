function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-6 py-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent" />

      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-bold tracking-wide text-slate-200">
            Sagar Dave
          </p>
          <p className="mt-1 text-slate-500">
            DevOps • Cloud • Platform Engineering
          </p>
        </div>

        <div className="text-left md:text-center">
          <p className="text-slate-500">
            Built with React, Vite, Tailwind CSS, Motion, and AWS Amplify.
          </p>
          <p className="mt-1 text-slate-600">
            © {new Date().getFullYear()} — Designed as a proof-driven cloud
            portfolio.
          </p>
        </div>

        <div className="flex gap-4">
          <a
            href="mailto:sagarsdave@gmail.com"
            className="transition hover:text-cyan-300"
          >
            Email
          </a>
          <a
            href="https://github.com/sagar-dave"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-cyan-300"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/dave-sagar/"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-cyan-300"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;