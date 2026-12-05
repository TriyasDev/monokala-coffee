import { Alfa_Slab_One, Unbounded, Plus_Jakarta_Sans } from "next/font/google";

export const fontDisplay = Alfa_Slab_One({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-alfa",
    display: "swap",
});

export const fontHeading = Unbounded({
    subsets: ["latin"],
    variable: "--font-unbounded",
    display: "swap",
});

export const fontBody = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-jakarta",
    display: "swap",
});
 