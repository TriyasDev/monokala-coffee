export type NavItem = { label: string; href: string };
export const siteConfig = {
    name: "MONOKALA",
    tagline: "Titik temu di setiap kala",
    description:
      "Titik temu di setiap kala, Monokala menyajikan hidangan dan tempat nyaman untuk hangout maupun diskusi pekerjaan",
    url: "https://monokala.com",
    hours: "Setiap hari, 10:00 - 23:00",
    address: "Kab Bandung, Kec Ciwidey, Jl Babakan Tiga",
    instagram: "https://www.instagram.com/monokalacoffee/",
    nav: [
        { label: "Branda", href: "/" },
        { label: "Menu", href: "/#menu" },
        { label: "Cerita", href: "/#cerita" },
        { label: "Event", href: "/#events" },
    ] satisfies NavItem[],
};