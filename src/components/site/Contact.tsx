import { motion } from "framer-motion";
import { Mail, Phone, ArrowRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-glow" />
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="glass-strong rounded-3xl p-8 md:p-12 shadow-elegant grid lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Get in touch</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">Bring SyncLiving to your community.</h2>
            <p className="mt-4 text-muted-foreground max-w-md">We're rolling out early access to a small group of communities. Tell us about yours and we'll be in touch.</p>
            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3 text-muted-foreground"><Mail className="size-4 text-primary" /> hello@syncliving.app</div>
              <div className="flex items-center gap-3 text-muted-foreground"><Phone className="size-4 text-primary" /> Available on request</div>
            </div>
          </motion.div>
          <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input placeholder="Full name" className="w-full glass rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50" />
              <input placeholder="Society name" className="w-full glass rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50" />
            </div>
            <input placeholder="Work email" type="email" className="w-full glass rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50" />
            <input placeholder="Phone" className="w-full glass rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50" />
            <textarea placeholder="Tell us about your community" rows={4} className="w-full glass rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50 resize-none" />
            <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-hero-gradient px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-90 transition">
              Request Early Access <ArrowRight className="size-4" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
