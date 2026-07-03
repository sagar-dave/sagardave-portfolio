import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Projects", href: "#tradevault" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    closeMenu();

    if (href === "#home") {
      window.history.pushState(null, "", "#home");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector(href);

    if (!target) return;

    const navbarHeight = 72;
    const sectionLandingOffset = window.innerWidth < 768 ? 45 : 65;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight +
      sectionLandingOffset;

    window.history.pushState(null, "", href);

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, "#home")}
          className="text-lg font-bold tracking-tight text-white"
        >
          Sagar Dave
        </a>

        <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(event) => handleNavClick(event, link.href)}
              className="transition hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="/Sagar_Dave_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-cyan-400/40 px-5 py-2 text-sm font-semibold text-cyan-300 transition hover:border-cyan-300 hover:bg-cyan-400/10"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition hover:bg-cyan-400/15 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-slate-950/95 px-6 pb-6 pt-2 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                className="rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}

            <a
              href="/Sagar_Dave_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-4 text-sm font-bold text-cyan-200 transition hover:bg-cyan-400/15"
            >
              View Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;