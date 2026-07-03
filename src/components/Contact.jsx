import { motion } from "motion/react";
import {
  ArrowRight,
  Code2,
  FileText,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";

const contactLinks = [
  {
    icon: <Mail className="h-5 w-5" />,
    label: "Email",
    value: "sagarsdave@gmail.com",
    href: "mailto:sagarsdave@gmail.com",
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    label: "LinkedIn",
    value: "Professional profile",
    href: "https://www.linkedin.com/in/dave-sagar/",
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    label: "GitHub",
    value: "Project repositories",
    href: "https://github.com/sagar-dave",
  },
];

const roleTags = [
  "DevOps Engineer",
  "Cloud Engineer",
  "Platform Engineer",
  "SRE-focused roles",
];

function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-16 overflow-hidden border-t border-white/10 px-6 pb-28 pt-14 md:pb-32 md:pt-20"
    >
      <div className="pointer-events-none absolute left-1/2 top-8 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-8rem] right-[-6rem] h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-10 h-72 w-72 rounded-full bg-emerald-400/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">
            Final Signal
          </p>

          <h2 className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-white md:text-5xl">
            Let&apos;s build reliable cloud systems.
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
            Open to DevOps, Cloud, Platform Engineering, and SRE-focused
            opportunities where engineering discipline meets infrastructure
            ownership.
          </p>
        </motion.div>

        <motion.div
          className="grid overflow-hidden rounded-[2.5rem] border border-cyan-400/20 bg-slate-950/60 shadow-[0_0_70px_rgba(34,211,238,0.08)] backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="relative overflow-hidden p-8 md:p-12">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.11),transparent_45%,rgba(16,185,129,0.08))]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent" />

            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.8)]" />
                Available for the right role
              </div>

              <h3 className="max-w-3xl text-3xl font-black tracking-tight text-white md:text-4xl">
                DevOps-minded software engineer focused on cloud delivery.
              </h3>

              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
                I bring software engineering experience and a growing
                production-style DevOps portfolio: AWS infrastructure,
                Kubernetes delivery, Terraform automation, GitHub Actions,
                ArgoCD GitOps, RDS connectivity, and proof-based documentation.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {roleTags.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100"
                  >
                    {role}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="mailto:sagarsdave@gmail.com"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-7 py-3 font-bold text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.28)] transition hover:bg-cyan-300"
                >
                  <Send className="h-4 w-4" />
                  Email Me
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>

                <a
                  href="/Sagar_Dave_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-7 py-3 font-bold text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-300"
                >
                  <FileText className="h-4 w-4" />
                  View Resume
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-white/[0.025] p-8 md:p-12 lg:border-l lg:border-t-0">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/20">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                  Recruiter Actions
                </p>
                <p className="mt-1 font-bold text-white">
                  Contact, verify, review.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {contactLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/50 p-5 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    ease: "easeOut",
                    delay: 0.1 + index * 0.06,
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/20 transition group-hover:bg-cyan-400/20">
                      {link.icon}
                    </div>

                    <div>
                      <p className="font-bold text-white">{link.label}</p>
                      <p className="mt-1 text-sm text-slate-400">
                        {link.value}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-300" />
                </motion.a>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/45 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-white">
                <Code2 className="h-4 w-4 text-cyan-300" />
                Best-fit environment
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                Teams that value automation, infrastructure ownership,
                documentation, reliability, and engineers who can connect
                software delivery with cloud operations.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;