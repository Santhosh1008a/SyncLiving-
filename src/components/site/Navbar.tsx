import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { BrandMark } from "./BrandMark";

const links = [
  { label: "Features", href: "#features" },
  { label: "AI Assistant", href: "#ai" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Security", href: "#security" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto mt-4 max-w-7xl px-4">
        <div className="glass-strong rounded-2xl px-5 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <BrandMark className="size-9" />
            <span className="font-semibold tracking-tight text-lg">SyncLiving</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <a href="#contact" className="rounded-xl bg-hero-gradient px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-90 transition">
              Get Early Access
            </a>
          </div>
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button onClick={() => setOpen(!open)} className="text-foreground">
              <Menu className="size-6" />
            </button>
          </div>
        </div>
        {open && (
          <div className="md:hidden glass mt-2 rounded-2xl p-4 flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-muted-foreground">{l.label}</a>
            ))}
            <a href="#contact" className="rounded-xl bg-hero-gradient px-4 py-2 text-sm font-medium text-primary-foreground text-center">Get Early Access</a>
          </div>
        )}
      </div>
    </motion.header>
  );
}