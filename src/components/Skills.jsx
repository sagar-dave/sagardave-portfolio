import { motion } from "motion/react";
import {
  Boxes,
  CloudCog,
  Code2,
  Database,
  GitBranch,
  ServerCog,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const skillGroups = [
  {
    icon: <CloudCog className="h-5 w-5" />,
    eyebrow: "Cloud Foundation",
    title: "Cloud & Infrastructure",
    description:
      "Designing deployable AWS environments with networking, compute, managed databases, secrets, and repeatable infrastructure-as-code.",
    skills: ["AWS", "EKS", "ALB", "RDS", "Terraform", "External Secrets"],
  },
  {
    icon: <Boxes className="h-5 w-5" />,
    eyebrow: "Runtime Layer",
    title: "Containers & Kubernetes",
    description:
      "Packaging services into containers and running them through Kubernetes-based delivery patterns with Helm and GitOps.",
    skills: ["Docker", "Kubernetes", "Helm", "ArgoCD", "GitOps"],
  },
  {
    icon: <GitBranch className="h-5 w-5" />,
    eyebrow: "Delivery System",
    title: "CI/CD & GitOps",
    description:
      "Building source-controlled workflows that move code from commit to deployment with clear automation and promotion steps.",
    skills: ["GitHub Actions", "CI/CD", "Git", "Automation", "ArgoCD"],
  },
  {
    icon: <Terminal className="h-5 w-5" />,
    eyebrow: "Operations",
    title: "Linux & Troubleshooting",
    description:
      "Working with Linux systems, shell workflows, logs, processes, ports, permissions, networking basics, and incident-style debugging.",
    skills: ["Linux", "Shell", "Logs", "Processes", "Networking", "Debugging"],
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    eyebrow: "Application Layer",
    title: "Backend & APIs",
    description:
      "Building API services that can be containerized, deployed, validated, and connected to cloud data systems.",
    skills: ["FastAPI", "Python", "REST APIs", "PostgreSQL"],
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    eyebrow: "Production Discipline",
    title: "Security & Reliability Basics",
    description:
      "Applying practical production habits around secrets, access boundaries, validation, documentation, and cost-controlled teardown.",
    skills: ["Secrets", "IAM Basics", "Validation", "Cost Control", "Docs"],
  },
];

const capabilityStats = [
  { label: "Primary Focus", value: "DevOps" },
  { label: "Cloud Target", value: "AWS" },
  { label: "Delivery Model", value: "GitOps" },
  { label: "Proof Style", value: "Documented" },
];

function Skills() {
  const handleContactClick = (event) => {
    event.preventDefault();

    const target = document.querySelector("#contact");

    if (!target) return;

    const navbarHeight = 72;
    const sectionLandingOffset = window.innerWidth < 768 ? 25 : 45;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight +
      sectionLandingOffset;

    window.history.pushState(null, "", "#contact");

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-16 overflow-hidden border-t border-white/10 px-6 pb-24 pt-14 md:pb-28 md:pt-20"
    >
      <div className="pointer-events-none absolute left-10 top-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mb-14 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-cyan-400">
              Capability Matrix
            </p>

            <h2 className="max-w-3xl text-4xl font-black tracking-tight text-white md:text-5xl">
              DevOps capabilities,
              <span className="block bg-gradient-to-r from-cyan-300 via-sky-300 to-white bg-clip-text text-transparent">
                not just tool names.
              </span>
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
              A practical toolkit built around cloud infrastructure,
              containerized delivery, CI/CD automation, GitOps workflows,
              backend APIs, and operational troubleshooting.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {capabilityStats.map((item) => (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl transition hover:border-cyan-400/35"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_45%)] opacity-0 transition group-hover:opacity-100" />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                    {item.label}
                  </p>
                  <p className="mt-2 text-lg font-bold text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/50 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.045]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.06,
              }}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.11),transparent_42%)] opacity-0 transition group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />

              <div className="relative">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/20">
                    {group.icon}
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {group.eyebrow}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white">{group.title}</h3>

                <p className="mt-3 min-h-24 text-sm leading-7 text-slate-400">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/55 backdrop-blur-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        >
          <div className="relative p-6 md:p-7">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.08),transparent_45%,rgba(16,185,129,0.08))]" />

            <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
                  <ServerCog className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
                    Current Direction
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Building toward DevOps, SRE, and Platform Engineering.
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-400">
                    Focused on infrastructure, Kubernetes, automation,
                    production-style delivery, and recruiter-verifiable proof
                    through real projects.
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                onClick={handleContactClick}
                className="inline-flex justify-center rounded-full border border-cyan-400/30 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/10 hover:text-cyan-100"
              >
                Let’s connect
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;