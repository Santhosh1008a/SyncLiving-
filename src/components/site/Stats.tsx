import { motion } from "framer-motion";
import { Layers, Bot, ShieldCheck, Smartphone } from "lucide-react";

const items = [
  { icon: Layers, title: "8 modules", desc: "Visitors, parking, payments, security and more — unified." },
  { icon: Bot, title: "AI-first", desc: "Conversational summaries, drafting and approvals built in." },
  { icon: ShieldCheck, title: "Privacy-first", desc: "Society-level isolation and role-based access by default." },
  { icon: Smartphone, title: "Mobile-ready", desc: "Designed mobile-first for residents, admins and security." },
];

export function Stats() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="glass-strong rounded-3xl p-8 md:p-10 shadow-elegant grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col gap-3"
            >
              <div className="size-10 rounded-xl bg-hero-gradient grid place-items-center shadow-glow">
                <s.icon className="size-5 text-primary-foreground" />
              </div>
              <div className="text-xl font-semibold tracking-tight">{s.title}</div>
              <div className="text-sm text-muted-foreground">{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}