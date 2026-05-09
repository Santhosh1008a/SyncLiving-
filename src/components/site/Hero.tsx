import { motion } from "framer-motion";
import { ArrowRight, Sparkles, QrCode, Bot } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-36 pb-24 overflow-hidden grid-bg">
      <div className="absolute inset-0 bg-glow" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 size-[700px] rounded-full bg-hero-gradient opacity-20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 text-xs text-muted-foreground"
          >
            <Sparkles className="size-3.5 text-primary" />
            Early access · AI for apartment communities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]"
          >
            Apartment living,<br />
            <span className="text-gradient">in perfect sync.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-lg text-muted-foreground max-w-xl"
          >
            SyncLiving brings visitors, parking, payments and security into one calm interface — built for modern apartment communities and the people who run them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-xl bg-hero-gradient px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-90 transition">
              Get Early Access
              <ArrowRight className="size-4 group-hover:translate-x-0.5 transition" />
            </a>
            <a href="#features" className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-medium hover:bg-white/5 transition">
              Explore Features
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground"
          >
            <div>Built for <span className="text-foreground font-medium">modern</span> apartment communities</div>
            <div className="h-4 w-px bg-border hidden sm:block" />
            <div>Privacy-first architecture</div>
            <div className="h-4 w-px bg-border hidden sm:block" />
            <div>Designed for residents, admins & security</div>
          </motion.div>
        </div>

        <div className="relative h-[520px]">
          {/* Main device card */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 m-auto w-[340px] glass-strong rounded-3xl p-5 shadow-elegant"
          >
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>SyncLiving · Resident</span>
              <span className="size-2 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-4 rounded-2xl bg-hero-gradient p-5 text-primary-foreground">
              <div className="text-xs/4 opacity-80">Apartment</div>
              <div className="text-2xl font-semibold">Tower B · 1402</div>
              <div className="mt-4 flex justify-between text-xs">
                <div><div className="opacity-70">Dues</div><div className="font-medium">All clear</div></div>
                <div><div className="opacity-70">Visitors</div><div className="font-medium">2 today</div></div>
                <div><div className="opacity-70">Parking</div><div className="font-medium">B-14</div></div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px]">
              {["Pay Rent","Visitor","Service","Notice","Parking","Vendors"].map((t) => (
                <div key={t} className="rounded-xl bg-white/5 border border-white/10 py-3">{t}</div>
              ))}
            </div>
          </motion.div>

          {/* Floating QR card */}
          <motion.div
            initial={{ opacity: 0, x: -20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
            transition={{ y: { duration: 5, repeat: Infinity }, opacity: { duration: 0.8, delay: 0.3 } }}
            className="absolute left-0 top-10 glass-strong rounded-2xl p-4 w-52 shadow-elegant"
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><QrCode className="size-3.5" /> Visitor Pass</div>
            <div className="mt-3 aspect-square rounded-lg bg-[oklch(0.97_0.01_250)] grid place-items-center">
              <div className="grid grid-cols-8 gap-[2px]">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className={`size-2 rounded-[1px] ${Math.random() > 0.5 ? "bg-foreground" : ""}`} />
                ))}
              </div>
            </div>
            <div className="mt-2 text-xs"><span className="font-medium">Riya Sharma</span><div className="text-muted-foreground">Valid · 2h</div></div>
          </motion.div>

          {/* AI assistant card */}
          <motion.div
            initial={{ opacity: 0, x: 20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{ y: { duration: 4.5, repeat: Infinity, delay: 0.5 }, opacity: { duration: 0.8, delay: 0.5 } }}
            className="absolute right-0 bottom-10 glass-strong rounded-2xl p-4 w-64 shadow-elegant"
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><Bot className="size-3.5 text-primary" /> AI Assistant</div>
            <div className="mt-3 text-sm">"Two complaints pending in Tower A. Approve plumbing vendor for Apt 502?"</div>
            <div className="mt-3 flex gap-2">
              <button className="text-xs px-3 py-1.5 rounded-lg bg-hero-gradient text-primary-foreground">Approve</button>
              <button className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">Later</button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}