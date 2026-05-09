import { motion } from "framer-motion";

const items = [
  { name: "Anita Mehra", role: "Secretary, Aurélia Heights", quote: "Aurix replaced four separate apps. Our committee finally has clarity — and our residents love the experience." },
  { name: "Rohit Kapoor", role: "Facility Director, Skyline Greens", quote: "The AI assistant alone saves us 10+ hours a week. Notices, summaries, approvals — all conversational." },
  { name: "Priya Nair", role: "Resident, Marina Bay Towers", quote: "Visitor passes, dues, parking — everything just works. It feels like an Apple product for my building." },
];

export function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Loved by communities</div>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Words from our residents.</h2>
        </motion.div>
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }} className="glass rounded-2xl p-6">
              <div className="text-sm leading-relaxed">"{t.quote}"</div>
              <div className="mt-6 flex items-center gap-3">
                <div className="size-10 rounded-full bg-hero-gradient grid place-items-center text-primary-foreground font-semibold">{t.name[0]}</div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
