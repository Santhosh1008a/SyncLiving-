import { motion } from "framer-motion";

function MiniBar() {
  return (
    <div className="flex items-end gap-1.5 h-20">
      {[40, 70, 55, 85, 65, 90, 75].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.05 }}
          className="w-3 rounded-t bg-hero-gradient"
        />
      ))}
    </div>
  );
}

export function Dashboard() {
  return (
    <section id="dashboard" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Dashboards</div>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Built for every role.</h2>
          <p className="mt-4 text-muted-foreground">Tailored interfaces for residents, security, parking and finance — with shared data and zero duplication.</p>
        </motion.div>

        <div className="mt-16 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-strong rounded-3xl p-6 shadow-elegant">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs text-muted-foreground">Community overview</div>
                <div className="text-xl font-semibold">Sample Heights · Demo</div>
              </div>
              <div className="flex gap-2 text-xs">
                <span className="glass rounded-lg px-3 py-1.5">Last 30 days</span>
                <span className="bg-hero-gradient rounded-lg px-3 py-1.5 text-primary-foreground">Export</span>
              </div>
            </div>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { label: "Collections", value: "On track", delta: "this month" },
                { label: "Visitors today", value: "Sample data", delta: "demo" },
                { label: "Open tickets", value: "Few pending", delta: "preview" },
                { label: "Occupancy", value: "Healthy", delta: "preview" },
              ].map((s) => (
                <div key={s.label} className="glass rounded-2xl p-4">
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                  <div className="mt-1 text-2xl font-semibold">{s.value}</div>
                  <div className="text-xs text-emerald-400 mt-1">{s.delta}</div>
                </div>
              ))}
            </div>
            <div className="grid lg:grid-cols-3 gap-4 mt-4">
              <div className="glass rounded-2xl p-5 lg:col-span-2">
                <div className="flex justify-between items-center mb-3">
                  <div className="text-sm font-medium">Activity</div>
                  <div className="text-xs text-muted-foreground">Mon → Sun</div>
                </div>
                <MiniBar />
              </div>
              <div className="glass rounded-2xl p-5">
                <div className="text-sm font-medium mb-3">Recent activity</div>
                <ul className="space-y-3 text-sm">
                  {["QR pass · Apt 1402","Payment ₹24,500 · Apt 902","Vendor booked · electrician","Notice published"].map((a, i) => (
                    <li key={i} className="flex items-center gap-2 text-muted-foreground">
                      <span className="size-1.5 rounded-full bg-primary" />{a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="hidden md:block absolute -top-8 -left-6 w-56 glass-strong rounded-2xl p-4 shadow-elegant">
            <div className="text-xs text-muted-foreground">Security Panel</div>
            <div className="mt-2 text-sm font-medium">All gates · Normal</div>
            <div className="mt-2 text-xs text-emerald-400">No incidents</div>
          </motion.div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="hidden md:block absolute -bottom-8 -right-6 w-60 glass-strong rounded-2xl p-4 shadow-elegant">
            <div className="text-xs text-muted-foreground">Parking</div>
            <div className="mt-1 text-sm font-medium">B-14 · Tesla Model 3</div>
            <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div initial={{ width: 0 }} whileInView={{ width: "78%" }} viewport={{ once: true }} className="h-full bg-hero-gradient" />
            </div>
            <div className="mt-1 text-xs text-muted-foreground">78% occupied</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}