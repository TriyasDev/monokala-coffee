import { events } from "@/data/events";

export function splitEvents(now: Date = new Date()) {
  const sorted = [...events].sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const isUpcoming = (startsAt: string) => Date.parse(startsAt) >= now.getTime();

  return {
    upcoming: sorted.filter((e) => isUpcoming(e.startsAt)),
    past: sorted.filter((e) => !isUpcoming(e.startsAt)).reverse(),
  };
}