import { Terminal } from "lucide-react";
import Button from "./ui/Button";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Stories", href: "#testimonials" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="section pt-4">
        <nav className="glass flex items-center justify-between rounded-2xl px-4 sm:px-5 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-b from-violet-400 to-violet-600 shadow-glow">
              <Terminal className="w-4 h-4 text-white" strokeWidth={2.5} />
            </span>
            <span className="font-display font-semibold text-[17px] tracking-tight">
              AB<span className="text-violet-400">Talks</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted hover:text-ink2 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <Button variant="primary" className="!px-4 !py-2.5 !text-[13px] hidden sm:inline-flex">
            Join Challenge
          </Button>

          <a
            href="#hero"
            className="sm:hidden font-mono text-[11px] text-mint border border-mint/30 rounded-lg px-3 py-2"
          >
            Join
          </a>
        </nav>
      </div>
    </header>
  );
}
