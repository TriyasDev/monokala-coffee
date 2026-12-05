import { time } from "console";

export type EventItem = {
    id: string;
    title: string;
    date: string;
    time: string;
    description: string;
};

export const upcomingEvents: EventItem[] = [
    {
        id: "acoustic-night",
        title: "Acoustic Night",
        date: "2026-12-12",
        time: "19:00 WIB",
        description: "Musik akustik santai ditemani kopi susu adalan monokala.",
    },
    {
        id: "coffee-cupping",
        title: "Coffee Cupping Class",
        date: "2026-12-19",
        time: "15:00 WIB",
        description: "Belajar mengenali rasa kopi langsung bersama barista.",
    },
    {
        id: "run-event",
        title: "Lari 5k Monokala bersama runners",
        date: "2026-12-30",
        time: "07:00 WIB",
        description: "Acara lari bersama"
    },
];