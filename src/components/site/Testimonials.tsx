import { motion } from "framer-motion";
import { Home, Users, ShieldCheck } from "lucide-react";

const personas = [
  {
    icon: Home,
    role: "For residents",
    title: "A calmer way to live in your building.",
    points: ["Pre-approve visitors in seconds", "Pay maintenance without chasing receipts", "See parking, notices and services in one place"],
  },
  {
    icon: Users,
    role: "For admins & committees",
    title: "Operations without the spreadsheet chaos.",
    points: ["AI summaries of weekly activity", "One-click notices in multiple languages", "Clear visibility into dues and tickets"],
  },
  {
    icon: ShieldCheck,
    role: "For security teams",
    title: "A modern gate, without the noise.",
    points: ["QR-based visitor verification", "Incident logs with timeline view", "Live perimeter and gate status"],
  },
];

export function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Designed for everyone</div>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Why communities need SyncLiving.</h2>
          <p className="mt-4 text-muted-foreground">One platform, three perspectives — built so every person in the building feels at ease.</p>
        </motion.div>
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {personas.map((p, i) => (
            <motion.div
              key={p.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 flex flex-col"
            >
              <div className="size-10 rounded-xl bg-hero-gradient grid place-items-center shadow-glow">
                <p.icon className="size-5 text-primary-foreground" />
              </div>
              <div className="mt-5 text-xs uppercase tracking-[0.18em] text-primary">{p.role}</div>
              <div className="mt-1 text-lg font-semibold tracking-tight">{p.title}</div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}