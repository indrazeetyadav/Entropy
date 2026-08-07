import { Terminal, Github, Linkedin, Twitter } from "lucide-react";

const QUICK_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Stories", href: "#testimonials" },
  { label: "Dashboard", href: "#" },
];

const SOCIALS = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="section py-14 flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-10">
          <div className="flex flex-col gap-3 max-w-xs">
            <a href="#top" className="flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-b from-violet-400 to-violet-600">
                <Terminal className="w-4 h-4 text-white" strokeWidth={2.5} />
              </span>
              <span className="font-display font-semibold text-[17px] tracking-tight">
                AB<span className="text-violet-400">Talks</span>
              </span>
            </a>
            <p className="text-muted text-sm leading-relaxed">
              A 60-day coding streak that turns quiet practice into public,
              provable consistency.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Quick Links
            </span>
            <div className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-ink2/80 hover:text-violet-400 transition-colors duration-200 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Connect
            </span>
            <div className="flex items-center gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="glass flex items-center justify-center w-9 h-9 rounded-lg text-muted hover:text-violet-400 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <social.icon className="w-4 h-4" strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-border">
          <p className="text-muted text-xs font-mono">
            © {new Date().getFullYear()} ABTalks. All rights reserved.
          </p>
          <p className="text-muted text-xs font-mono">
            Built for the 48-hour hackathon.
          </p>
        </div>
      </div>
    </footer>
  );
}
