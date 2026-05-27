import heroImg from "@/assets/hero-building.jpg";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, ShieldCheck, Award, Factory, Globe } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-end overflow-hidden">
      <img
        src={heroImg}
        alt="Luxury high-rise building painted by Embro Paint and Decor in Asaba, Nigeria"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-overlay" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 pb-20 pt-32 md:pt-40 md:pb-28 w-full">
        <div className="max-w-3xl text-primary-foreground">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.25em] mb-6 animate-fade-up border border-ember/30">
            <span className="size-2 rounded-full bg-ember animate-pulse" />
            Global Premium Paint &amp; Coating House
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.05] text-balance animate-fade-up">
            Color that <span className="text-ember italic">endures.</span>
            <br />
            Finishes that <span className="text-ember italic">define.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-primary-foreground/85 max-w-xl text-balance animate-fade-up" style={{ animationDelay: "120ms" }}>
            From luxury interiors in Asaba to industrial coatings across Nigeria,
            Africa and the world — Embro Paint &amp; Decor manufactures and applies
            world-class finishes built for every climate.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "240ms" }}>
            <Button asChild size="lg" className="rounded-full bg-gradient-ember border-0 text-ember-foreground hover:opacity-90 px-7 h-12 text-base shadow-elegant">
              <a href="#booking">
                Book Appointment <ArrowRight className="ml-1 size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary px-7 h-12 text-base backdrop-blur">
              <a href="#projects">
                <Play className="mr-1 size-4" /> View Our Projects
              </a>
            </Button>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-xl animate-fade-up" style={{ animationDelay: "360ms" }}>
            {[
              { icon: Factory, label: "In-house manufacturing" },
              { icon: ShieldCheck, label: "Marine-grade durability" },
              { icon: Award, label: "International standards" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col gap-2">
                <b.icon className="size-5 text-gold" />
                <div className="text-xs sm:text-sm text-primary-foreground/80 leading-snug">
                  {b.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 hidden lg:block animate-float">
        <div className="glass rounded-2xl p-4 max-w-xs text-primary-foreground border-l-4 border-ember">
          <div className="text-xs uppercase tracking-widest text-ember font-semibold flex items-center gap-2">
            <Globe className="size-3.5" /> Trusted across
          </div>
          <div className="font-display text-xl mt-1">Nigeria · Africa · Worldwide</div>
          <div className="text-xs text-primary-foreground/70 mt-1">
            Three offices. Global delivery. One standard — premium.
          </div>
        </div>
      </div>
    </section>
  );
}
