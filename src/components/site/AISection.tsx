import { motion } from "framer-motion";
import { Bot, Sparkles } from "lucide-react";

const messages = [
  { role: "user", text: "Summarize this week's community activity." },
  { role: "ai", text: "Visitor entries trending up, 3 maintenance requests pending, collections on track. Tower B parking nearing capacity." },
  { role: "user", text: "Draft a notice about water shutdown tomorrow 9–11am." },
  { role: "ai", text: "Drafted a multi-language notice for residents. Ready to publish?" },
];

export function AISection() {
  return (
    <section id="ai" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-glow opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 text-xs"><Sparkles className="size-3.5 text-primary" /> SyncLiving AI Assistant</div>
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight">Run your community<br /><span className="text-gradient">in plain language.</span></h2>
          <p className="mt-5 text-muted-foreground max-w-lg">Summaries, approvals, drafting notices, spotting anomalies — SyncLiving AI works alongside your committee, on demand.</p>
          <ul className="mt-8 space-y-3 text-sm">
            {["Conversational queries across every module","Smart weekly & monthly summaries","Operational insights and anomaly alerts","Multi-language notice drafting"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="size-1.5 rounded-full bg-primary" />{t}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-strong rounded-3xl p-5 shadow-elegant">
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <div className="size-9 rounded-xl bg-hero-gradient grid place-items-center"><Bot className="size-4 text-primary-foreground" /></div>
            <div>
              <div className="text-sm font-medium">SyncLiving Assistant</div>
              <div className="text-xs text-muted-foreground">Online · context: Tower B</div>
            </div>
          </div>
          <div className="space-y-3 py-4">
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${m.role === "user" ? "bg-hero-gradient text-primary-foreground" : "glass"}`}>
                  {m.text}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-2 glass rounded-xl px-4 py-3 text-sm text-muted-foreground flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary animate-pulse" /> Ask SyncLiving anything…
          </div>
        </motion.div>
      </div>
    </section>
  );
}