import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoMark from "@/assets/logo-mark.png";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#why", label: "Why Us" },
  { href: "#locations", label: "Locations" },
  { href: "#booking", label: "Book" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 transition-all duration-500 ${
          scrolled
            ? "glass-light shadow-card rounded-full mx-3 sm:mx-6"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between h-14">
          <a href="#top" className="flex items-center gap-2 group">
            <img
              src={logoMark}
              alt="Embro Paint & Decor logo"
              width={40}
              height={40}
              className="size-10 object-contain drop-shadow-[0_2px_6px_rgba(200,140,40,0.35)]"
            />
            <div className="leading-tight">
              <div className="font-display text-base sm:text-lg font-semibold text-primary">
                Embro
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Paint &amp; Decor
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary gold-underline pb-1"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:07010600063"
              className="flex items-center gap-2 text-sm font-medium text-primary"
            >
              <Phone className="size-4 text-ember" />
              0701 060 0063
            </a>
            <Button asChild variant="default" size="sm" className="rounded-full bg-gradient-ember border-0 hover:opacity-90 text-ember-foreground">
              <a href="#booking">Book Now</a>
            </Button>
          </div>

          <button
            className="lg:hidden p-2 rounded-md text-primary"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-1 pt-2">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-md hover:bg-muted text-foreground/90 font-medium"
                >
                  {l.label}
                </a>
              ))}
              <Button asChild className="mt-2 bg-gradient-ember border-0 text-ember-foreground">
                <a href="#booking" onClick={() => setOpen(false)}>Book Appointment</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
