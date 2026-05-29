import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import logoMark from "@/assets/logo-mark.png";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <img
                src={logoMark}
                alt="Embro Paint & Decor logo"
                width={48}
                height={48}
                className="size-12 object-contain drop-shadow-[0_2px_8px_rgba(232,184,74,0.4)]"
              />
              <div className="font-display text-2xl">Embro Paint &amp; Decor</div>
            </div>
            <p className="mt-4 text-primary-foreground/70 max-w-md leading-relaxed">
              A premium paint manufacturer and decorator with Nigerian roots,
              delivering residential, commercial, industrial and marine coatings
              to international standards across Africa and the world.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="size-10 rounded-full glass grid place-items-center hover:bg-ember hover:text-ember-foreground transition-colors"
                  aria-label="Social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="font-display text-lg text-ember">Quick links</div>
            <ul className="mt-4 space-y-2 text-sm">
              {["About", "Services", "Projects", "Why Us", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(" ", "")}`} className="text-primary-foreground/70 hover:text-ember transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-display text-lg text-ember">Reach us</div>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
              <li>HQ: Asaba, Delta State</li>
              <li>Offices: Edo &amp; Lagos</li>
              <li><a href="tel:08051190881" className="hover:text-ember">0805 119 0881</a></li>
              <li><a href="tel:07010600063" className="hover:text-ember">0701 060 0063</a></li>
              <li className="pt-2 border-t border-ember/30 mt-3">Mon – Sat · 8:00 – 18:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-primary-foreground/60">
          <div>© {new Date().getFullYear()} Embro Paint &amp; Decor. All rights reserved.</div>
          <div>Based in Asaba, Nigeria — delivering worldwide.</div>
        </div>
      </div>
    </footer>
  );
}
