import { useState } from "react";
import { CalendarCheck, Clock, MapPin, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xykvqedv";

const services = [
  "Residential Painting",
  "Commercial Painting",
  "Industrial Coating",
  "Marine Coating",
  "Interior Decoration",
  "Exterior Facade",
  "Color Consultation",
  "Other",
];

export function Booking() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const fd = new FormData(form);

    const service = String(fd.get("service") || "").trim();
    const date = String(fd.get("date") || "").trim();
    const time = String(fd.get("time") || "").trim();

    fd.append("_subject", `Appointment Booking — ${service} on ${date} at ${time}`);
    fd.set("_replyto", String(fd.get("email") || "").trim());

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      const result: unknown = await res.json().catch(() => null);
      const responseData =
        result && typeof result === "object" ? (result as Record<string, unknown>) : null;
      if (!res.ok || responseData?.ok === false) {
        const errors = Array.isArray(responseData?.errors)
          ? responseData.errors
              .map((item) =>
                item && typeof item === "object" && "message" in item
                  ? String(item.message)
                  : String(item),
              )
              .filter(Boolean)
          : [];
        throw new Error(errors.join(" ") || "Formspree couldn't accept this booking.");
      }
      toast.success("Booking sent! We'll confirm within 24 hours.");
      form.reset();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Please try again.";
      toast.error(`Couldn't send booking. ${message}`);
    } finally {
      setLoading(false);
    }
  };

  // Min date = today
  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="booking" className="py-24 sm:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <div className="text-xs uppercase tracking-[0.3em] text-ember font-semibold flex items-center gap-2">
            <span className="w-8 h-0.5 bg-ember" /> Book an appointment
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            Schedule a site visit or consultation.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            Pick a date and time that works for you. Our team will confirm your appointment within
            24 hours via email or phone.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex gap-4 items-start">
              <div className="size-10 rounded-xl bg-gradient-ember grid place-items-center text-ember-foreground shrink-0">
                <CalendarCheck className="size-5" />
              </div>
              <div>
                <div className="font-medium text-primary">Free on-site assessment</div>
                <div className="text-sm text-muted-foreground">No obligation, no hidden fees.</div>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="size-10 rounded-xl bg-gradient-gold grid place-items-center text-gold-foreground shrink-0">
                <Clock className="size-5" />
              </div>
              <div>
                <div className="font-medium text-primary">Flexible scheduling</div>
                <div className="text-sm text-muted-foreground">
                  Mon–Sat, 8:00 AM – 6:00 PM (WAT).
                </div>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="size-10 rounded-xl bg-gradient-ember grid place-items-center text-ember-foreground shrink-0">
                <MapPin className="size-5" />
              </div>
              <div>
                <div className="font-medium text-primary">Nationwide & global service</div>
                <div className="text-sm text-muted-foreground">
                  Available across Nigeria, Africa and worldwide.
                </div>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="lg:col-span-3 bg-card border rounded-3xl p-8 sm:p-10 shadow-elegant"
        >
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-gradient-ember grid place-items-center text-ember-foreground">
              <User className="size-5" />
            </div>
            <div>
              <h3 className="font-display text-2xl text-primary">Booking details</h3>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="bk-name">Full name</Label>
              <Input id="bk-name" name="name" required placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bk-phone">Phone</Label>
              <Input id="bk-phone" name="phone" required placeholder="080..." />
            </div>
          </div>

          <div className="space-y-2 mt-4">
            <Label htmlFor="bk-email">Email</Label>
            <Input id="bk-email" name="email" type="email" required placeholder="you@email.com" />
          </div>

          <div className="space-y-2 mt-4">
            <Label htmlFor="bk-service">Service required</Label>
            <select
              id="bk-service"
              name="service"
              required
              defaultValue=""
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring md:text-sm"
            >
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="bk-date">Preferred date</Label>
              <Input id="bk-date" name="date" type="date" required min={today} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bk-time">Preferred time</Label>
              <Input id="bk-time" name="time" type="time" required />
            </div>
          </div>

          <div className="space-y-2 mt-4">
            <Label htmlFor="bk-location">Project location</Label>
            <Input id="bk-location" name="location" required placeholder="City, state / country" />
          </div>

          <div className="space-y-2 mt-4">
            <Label htmlFor="bk-notes">Additional notes (optional)</Label>
            <Textarea
              id="bk-notes"
              name="notes"
              rows={4}
              placeholder="Tell us about the project size, surface, special requirements..."
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            size="lg"
            className="w-full mt-6 bg-gradient-ember border-0 text-ember-foreground hover:opacity-90 rounded-full h-12"
          >
            <CalendarCheck className="size-4 mr-2" />
            {loading ? "Sending booking..." : "Book appointment"}
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Your booking is sent directly to our team. We'll confirm within 24 hours.
          </p>
        </form>
      </div>
    </section>
  );
}
