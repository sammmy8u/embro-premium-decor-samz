const colors = [
  { name: "Royal Navy", hex: "#0F1B3D" },
  { name: "Ember Red", hex: "#C84B2A" },
  { name: "Pure Gold", hex: "#D4A24C" },
  { name: "Lagoon Teal", hex: "#1F6F75" },
  { name: "Ivory Cream", hex: "#F4ECE0" },
  { name: "Charcoal Mist", hex: "#3B3F46" },
  { name: "Terracotta", hex: "#A0522D" },
  { name: "Atlantic Blue", hex: "#2C6E91" },
];

export function PaletteShowcase() {
  return (
    <section className="py-20 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-ember font-semibold flex items-center gap-2">
              <span className="w-8 h-0.5 bg-ember" /> Signature palette
            </div>
            <h3 className="mt-2 font-display text-3xl sm:text-4xl text-primary">A spectrum built for the world, perfected in Nigeria.</h3>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm">
            Custom-mixable across our entire emulsion, gloss, and industrial range.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {colors.map((c) => (
            <div key={c.name} className="group">
              <div
                className="aspect-square rounded-xl shadow-card transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundColor: c.hex }}
              />
              <div className="mt-2 text-xs font-medium text-primary">{c.name}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{c.hex}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
