import { Brush, Building2, Sparkles, Briefcase, Anchor, Factory, Package, Truck, Palette, Wrench } from "lucide-react";

const services = [
  { icon: Brush, title: "Interior Painting", desc: "Smooth, washable, premium-finish walls and ceilings for homes and offices." },
  { icon: Building2, title: "Exterior Painting", desc: "Weather-resistant facades engineered for tropical and subtropical climates worldwide." },
  { icon: Sparkles, title: "Decorative Finishes", desc: "Polished plaster, metallic, suede and texture finishes for luxury interiors." },
  { icon: Briefcase, title: "Commercial Projects", desc: "Hotels, malls, offices and hospitals delivered on schedule, at scale." },
  { icon: Anchor, title: "Marine Painting", desc: "Anti-corrosive marine coatings for vessels, jetties and offshore assets." },
  { icon: Factory, title: "Industrial Coatings", desc: "Heavy-duty epoxy, polyurethane and fire-retardant industrial systems." },
  { icon: Package, title: "Paint Manufacturing", desc: "In-house production using globally sourced resins and pigments." },
  { icon: Truck, title: "Supply & Distribution", desc: "Bulk supply to contractors, retailers and corporate clients across Nigeria and Africa." },
  { icon: Palette, title: "Color Consultation", desc: "Bespoke color schemes from our in-house designers and color scientists." },
  { icon: Wrench, title: "Renovation Touch-ups", desc: "Repaint and refresh services for homes, offices and commercial spaces." },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.3em] text-ember font-semibold flex items-center gap-2">
            <span className="w-8 h-0.5 bg-ember" /> What we do
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            One company. Every coating challenge.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            From a single luxury bedroom to a 50,000 sqm industrial complex —
            Embro delivers the right system, the right finish, every time.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="group relative bg-card rounded-2xl p-6 border border-border hover-lift overflow-hidden"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="absolute -top-12 -right-12 size-32 rounded-full bg-gradient-ember opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
              <div className="size-12 rounded-xl bg-gradient-ember grid place-items-center text-ember-foreground shadow-elegant">
                <s.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-xl text-primary">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
