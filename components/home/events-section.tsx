import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { eventCategoryLabels } from "@/data/events";
import { splitEvents } from "@/lib/events";
import { formatDate, formatPrice, formatTime } from "@/lib/format";

export function EventsSection() {
  const items = splitEvents().upcoming.slice(0, 3);

  return (
    <section id="events" aria-labelledby="events-title" className="py-16">
      <Container>
        <SectionHeading
          id="events-title"
          title="Event Terdekat"
          subtitle="Tempat bertemu, belajar, dan menikmati kopi bersama."
        />

        {items.length === 0 ? (
          <p className="text-muted">Jadwal event berikutnya segera hadir. Pantau terus info terbaru kami.</p>
        ) : (
          <ul className="grid gap-6 md:grid-cols-3">
            {items.map((event) => (
              <li key={event.id} className="flex flex-col rounded-lg border border-border bg-surface p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-primary px-2 py-1 font-heading text-xs font-black text-background">
                    {eventCategoryLabels[event.category]}
                  </span>
                  {event.seatsLeft !== undefined && (
                    <span className="text-sm font-bold text-foreground">Sisa {event.seatsLeft} kursi</span>
                  )}
                </div>
                <h3 className="mt-4 font-heading text-lg font-black text-foreground">{event.title}</h3>
                <p className="mt-3 text-foreground">{event.description}</p>
                <p className="mt-4 text-sm text-muted">
                  <time dateTime={event.startsAt}>
                    {formatDate(event.startsAt)} · {formatTime(event.startsAt)} WIB
                  </time>
                </p>
                <p className="text-sm text-muted">{event.venue}</p>
                <p className="mt-2 font-bold text-foreground">
                  {event.price === 0 ? "Gratis" : `HTM ${formatPrice(event.price)}`}
                  {event.perks && ` (${event.perks})`}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}