export type MenuItem = {
    id: string;
    name: string;
    category: string;
    price: number;
    description: string;
};

export const featuredMenu: MenuItem[] = [    
  { id: "kala-latte", name: "Kala Latte", category: "Kopi", price: 28000, description: "Espresso, susu segar, dan gula aren." },
  { id: "monokala-blend", name: "Monokala Blend", category: "Kopi", price: 24000, description: "Racikan signature kami, seimbang dan tegas." },
  { id: "roti-bakar", name: "Roti Bakar Kala", category: "Makanan", price: 22000, description: "Roti tebal panggang, cocok untuk teman diskusi." },
]