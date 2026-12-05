import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { upcomingEvents } from "@/data/events";
import { formatDate } from "@/lib/format";

export function EventsSection() {
  return (
    <section id="events" aria-labelledby="events-title" className="py-16">
      <Container>
        <SectionHeading
          id="events-title"
          title="Event Terdekat"
          subtitle="Tempat bertemu, belajar, dan menikmati kopi bersama."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {upcomingEvents.map((event) => (
            <li key={event.id} className="rounded-lg border border-border bg-surface p-6">
              <time dateTime={event.date} className="font-heading text-sm font-black text-primary">
                {formatDate(event.date)}
              </time>
              <h3 className="mt-3 font-heading text-lg font-black text-foreground">{event.title}</h3>
              <p className="mt-1 text-sm text-muted">{event.time}</p>
              <p className="mt-3 text-foreground">{event.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}