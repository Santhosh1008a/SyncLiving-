import { motion } from "framer-motion";
import { Lock, KeyRound, Building, CreditCard } from "lucide-react";

const items = [
  { icon: KeyRound, title: "Role-based access", desc: "Granular permissions for residents, committee, security and vendors." },
  { icon: Building, title: "Society-level isolation", desc: "Each community's data stays within its own boundary — no cross-leak." },
  { icon: CreditCard, title: "Secure payment integrations", desc: "Payments handled through trusted gateways with clear transaction logs." },
  { icon: Lock, title: "Encrypted communications", desc: "Privacy-first architecture with encryption in transit by default." },
];

export function Security() {
  return (
    <section id="security" className="relative py-28 bg-[oklch(0.13_0.03_265)]">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Security & Privacy</div>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Privacy-first by design.<br /><span className="text-gradient">Calm by default.</span></h2>
            <p className="mt-5 text-muted-foreground max-w-lg">SyncLiving is built so your residents and operations stay protected — with sensible defaults, clear access boundaries and no unnecessary data collection.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-4">
            {items.map((it, i) => (
              <motion.div key={it.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="glass rounded-2xl p-5">
                <div className="size-10 rounded-xl bg-hero-gradient grid place-items-center"><it.icon className="size-5 text-primary-foreground" /></div>
                <div className="mt-4 font-medium">{it.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{it.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
