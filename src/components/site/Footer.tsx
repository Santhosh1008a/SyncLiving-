import { Twitter, Linkedin, Github, Instagram } from "lucide-react";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-5 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <BrandMark className="size-9" />
            <span className="font-semibold tracking-tight text-lg">SyncLiving</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">AI-powered apartment operations for modern communities. Currently in early access.</p>
          <div className="mt-6 flex gap-3">
            {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
              <a key={i} href="#" className="size-9 grid place-items-center rounded-lg glass hover:bg-white/10 transition"><Icon className="size-4" /></a>
            ))}
          </div>
        </div>
        {[
          { title: "Product", links: ["Features","AI Assistant","Dashboards","Security"] },
          { title: "Company", links: ["About","Customers","Careers","Press"] },
          { title: "Resources", links: ["Docs","Blog","Help center","Status"] },
        ].map((c) => (
          <div key={c.title}>
            <div className="text-sm font-medium">{c.title}</div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {c.links.map((l) => <li key={l}><a href="#" className="hover:text-foreground transition">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 flex flex-wrap items-center justify-between text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} SyncLiving. All rights reserved.</div>
          <div className="flex gap-6"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a></div>
        </div>
      </div>
    </footer>
  );
}
