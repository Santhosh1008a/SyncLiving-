import { motion } from "framer-motion";
import { QrCode, Car, Truck, Shield } from "lucide-react";

function Building({ x, height, windows, delay = 0 }: { x: number; height: number; windows: number; delay?: number }) {
  return (
    <motion.g initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, delay }}>
      <rect x={x} y={300 - height} width={70} height={height} rx={6}
        fill="url(#bldGrad)" stroke="oklch(1 0 0 / 0.12)" />
      {Array.from({ length: windows }).flatMap((_, row) =>
        Array.from({ length: 4 }).map((_, col) => {
          const wx = x + 8 + col * 14;
          const wy = 300 - height + 12 + row * 18;
          const lit = (row + col + Math.floor(x)) % 3 !== 0;
          return (
            <motion.rect
              key={`${row}-${col}`}
              x={wx} y={wy} width={10} height={12} rx={1.5}
              fill={lit ? "oklch(0.85 0.16 85)" : "oklch(0.3 0.03 265)"}
              animate={lit ? { opacity: [0.7, 1, 0.7] } : {}}
              transition={{ duration: 3 + row, repeat: Infinity, delay: col * 0.3 }}
            />
          );
        })
      )}
    </motion.g>
  );
}

export function ApartmentScene() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-glow opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-muted-foreground mb-4">
            <span className="size-1.5 rounded-full bg-primary animate-pulse" /> Live community simulation
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">A living, breathing community</h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            A glimpse of SyncLiving in motion — visitors, vehicles, deliveries and security working in quiet harmony.
          </p>
        </motion.div>

        <div className="glass-strong rounded-3xl p-4 md:p-6 shadow-elegant">
          <div className="relative w-full aspect-[16/8] rounded-2xl overflow-hidden bg-[oklch(0.13_0.03_265)]">
            <svg viewBox="0 0 800 400" className="w-full h-full">
              <defs>
                <linearGradient id="bldGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.32 0.05 265)" />
                  <stop offset="100%" stopColor="oklch(0.18 0.04 265)" />
                </linearGradient>
                <linearGradient id="skyGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.25 0.06 280)" />
                  <stop offset="100%" stopColor="oklch(0.16 0.03 265)" />
                </linearGradient>
                <radialGradient id="moon" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0%" stopColor="oklch(0.95 0.05 90)" />
                  <stop offset="100%" stopColor="oklch(0.95 0.05 90 / 0)" />
                </radialGradient>
              </defs>
              <rect width="800" height="400" fill="url(#skyGrad)" />
              <circle cx="650" cy="80" r="60" fill="url(#moon)" />
              {/* Stars */}
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.circle
                  key={i}
                  cx={(i * 53) % 800}
                  cy={(i * 17) % 200}
                  r={Math.random() * 1.2 + 0.3}
                  fill="white"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
              {/* Buildings */}
              <Building x={60} height={220} windows={10} delay={0} />
              <Building x={150} height={260} windows={12} delay={0.1} />
              <Building x={240} height={200} windows={9} delay={0.2} />
              <Building x={490} height={250} windows={11} delay={0.3} />
              <Building x={580} height={210} windows={10} delay={0.4} />
              <Building x={670} height={240} windows={11} delay={0.5} />

              {/* Ground */}
              <rect x="0" y="300" width="800" height="100" fill="oklch(0.18 0.02 265)" />
              {/* Road */}
              <rect x="0" y="320" width="800" height="40" fill="oklch(0.14 0.02 265)" />
              {Array.from({ length: 10 }).map((_, i) => (
                <motion.rect
                  key={i}
                  x={i * 90}
                  y={338}
                  width={40} height={4}
                  fill="oklch(0.7 0.02 265)"
                  animate={{ x: [i * 90, i * 90 - 90] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
              ))}

              {/* Gate */}
              <rect x="345" y="260" width="110" height="60" fill="oklch(0.22 0.03 265)" stroke="oklch(0.72 0.18 245)" strokeWidth="1.5" rx="4" />
              <text x="400" y="285" textAnchor="middle" fill="oklch(0.78 0.16 200)" fontSize="10" fontFamily="monospace" letterSpacing="2">SYNC GATE</text>
              <motion.rect
                x="350" y="295" width="100" height="3" fill="oklch(0.78 0.16 200)"
                animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Cars */}
              <motion.g animate={{ x: [-100, 900] }} transition={{ duration: 9, repeat: Infinity, ease: "linear" }}>
                <rect x="0" y="328" width="34" height="14" rx="3" fill="oklch(0.72 0.18 245)" />
                <circle cx="8" cy="344" r="3" fill="oklch(0.2 0 0)" />
                <circle cx="26" cy="344" r="3" fill="oklch(0.2 0 0)" />
              </motion.g>
              <motion.g animate={{ x: [900, -100] }} transition={{ duration: 11, repeat: Infinity, ease: "linear", delay: 2 }}>
                <rect x="0" y="346" width="38" height="12" rx="3" fill="oklch(0.7 0.18 320)" />
                <circle cx="9" cy="360" r="3" fill="oklch(0.2 0 0)" />
                <circle cx="29" cy="360" r="3" fill="oklch(0.2 0 0)" />
              </motion.g>

              {/* Drone delivery */}
              <motion.g animate={{ x: [0, 800], y: [0, 20, 0] }} transition={{ x: { duration: 14, repeat: Infinity, ease: "linear" }, y: { duration: 2, repeat: Infinity } }}>
                <circle cx="0" cy="120" r="4" fill="oklch(0.78 0.16 200)" />
                <circle cx="0" cy="120" r="10" fill="oklch(0.78 0.16 200 / 0.2)" />
              </motion.g>
            </svg>

            {/* Floating UI cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              transition={{ y: { duration: 4, repeat: Infinity }, opacity: { duration: 0.8 } }}
              className="absolute top-6 left-6 glass-strong rounded-xl p-3 text-xs flex items-center gap-2 shadow-elegant"
            >
              <div className="size-8 rounded-lg bg-hero-gradient grid place-items-center"><QrCode className="size-4 text-primary-foreground" /></div>
              <div>
                <div className="font-medium">QR Verified</div>
                <div className="text-muted-foreground">Visitor #A-2241</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -10, 0] }}
              transition={{ y: { duration: 5, repeat: Infinity, delay: 0.5 }, opacity: { duration: 0.8, delay: 0.2 } }}
              className="absolute top-6 right-6 glass-strong rounded-xl p-3 text-xs flex items-center gap-2 shadow-elegant"
            >
              <div className="size-8 rounded-lg bg-hero-gradient grid place-items-center"><Shield className="size-4 text-primary-foreground" /></div>
              <div>
                <div className="font-medium">Perimeter Secure</div>
                <div className="text-muted-foreground">All zones · clear</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              transition={{ y: { duration: 4.5, repeat: Infinity, delay: 1 }, opacity: { duration: 0.8, delay: 0.4 } }}
              className="absolute bottom-6 left-6 glass-strong rounded-xl p-3 text-xs flex items-center gap-2 shadow-elegant"
            >
              <div className="size-8 rounded-lg bg-hero-gradient grid place-items-center"><Car className="size-4 text-primary-foreground" /></div>
              <div>
                <div className="font-medium">Slot B-14 assigned</div>
                <div className="text-muted-foreground">Tesla · KA01-MZ</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -10, 0] }}
              transition={{ y: { duration: 5, repeat: Infinity, delay: 1.5 }, opacity: { duration: 0.8, delay: 0.6 } }}
              className="absolute bottom-6 right-6 glass-strong rounded-xl p-3 text-xs flex items-center gap-2 shadow-elegant"
            >
              <div className="size-8 rounded-lg bg-hero-gradient grid place-items-center"><Truck className="size-4 text-primary-foreground" /></div>
              <div>
                <div className="font-medium">Delivery inbound</div>
                <div className="text-muted-foreground">Apt 1402 · ETA 2m</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}