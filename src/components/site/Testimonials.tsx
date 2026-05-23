import { Quote, Star } from "lucide-react";

const items = [
  {
    quote: "Embro repainted our 4-storey residence in Asaba and the finish still looks fresh after two rainy seasons. Truly premium work.",
    name: "Mrs. Adaeze Nwachukwu",
    role: "Homeowner, Asaba",
  },
  {
    quote: "We engaged Embro for protective coating on three of our cargo vessels. Professional team, marine-grade materials, on-time delivery.",
    name: "Capt. Emmanuel Okon",
    role: "Operations Director, Atlantic Marine Ltd",
  },
  {
    quote: "Their decorative finish on our hotel lobby in Lagos turned heads from day one. Our guests constantly ask who did the walls.",
    name: "Tunde Bakare",
    role: "GM, Coastline Boutique Hotel",
  },
  {
    quote: "Beyond paint supply, Embro consulted on our entire industrial coating system. Reliable partner from spec to handover.",
    name: "Engr. Patience Obi",
    role: "Project Lead, Delta Industrial Park",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.3em] text-ember font-semibold flex items-center gap-2">
            <span className="w-8 h-0.5 bg-ember" /> Client voices
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            Trusted by homes, businesses and the high seas.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {items.map((t) => (
            <figure key={t.name} className="bg-card border rounded-2xl p-8 shadow-card hover-lift relative">
              <Quote className="absolute -top-4 left-8 size-10 text-ember bg-background p-2 rounded-full shadow-card" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-ember text-ember" />
                ))}
              </div>
              <blockquote className="text-foreground/85 leading-relaxed text-lg">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-ember/20">
                <div className="font-display text-lg text-primary">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
