import { motion } from "framer-motion";
import { UserCheck, QrCode, Siren, Car, Bot, Wallet, Wrench, ShieldCheck } from "lucide-react";

const features = [
  { icon: UserCheck, title: "Visitor Management", desc: "Pre-approve, verify and track every guest with complete visit history." },
  { icon: QrCode, title: "QR Entry", desc: "Contactless entry with single-use QR passes for residents and guests." },
  { icon: Siren, title: "Emergency Access", desc: "Instant alerts and one-tap broadcast to security and residents." },
  { icon: Car, title: "Smart Parking", desc: "Automated slot allocation, vehicle tracking and visitor parking." },
  { icon: Bot, title: "AI Society Assistant", desc: "Conversational insights, summaries and operational suggestions." },
  { icon: Wallet, title: "Rent & Maintenance", desc: "Online payments, auto-reminders, receipts and reconciliation." },
  { icon: Wrench, title: "Vendor Services", desc: "Trusted vendor marketplace with ratings and digital workorders." },
  { icon: ShieldCheck, title: "Security Management", desc: "Guard rounds, incident logs and CCTV-aware perimeter control." },
];

export function Features() {
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Platform</div>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Everything your community needs.</h2>
          <p className="mt-4 text-muted-foreground">Eight powerful modules — built to feel like one elegant product.</p>
        </motion.div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group glass rounded-2xl p-6 hover:border-white/20 transition-all"
            >
              <div className="size-11 rounded-xl bg-hero-gradient grid place-items-center shadow-glow group-hover:scale-110 transition-transform">
                <f.icon className="size-5 text-primary-foreground" />
              </div>
              <h3 className="mt-5 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}