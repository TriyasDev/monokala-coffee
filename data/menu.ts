export type MenuCategory = "coffee" | "non-coffee" | "food";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  price: number; // rupiah
  note: string;
  description: string;
  badge?: string;
  featured?: boolean;
};

export const menuCategoryLabels: Record<MenuCategory, string> = {
  coffee: "Coffee",
  "non-coffee": "Non-Coffee",
  food: "Food & Snack",
};

export const menuItems: MenuItem[] = [
  { id: "signature-latte", name: "Signature Latte", category: "coffee", price: 32000, note: "Hot / Iced", badge: "Best Seller", featured: true,
    description: "Espresso house blend dan susu segar dengan rasa manis lembut khas Monokala." },
  { id: "dirty-latte", name: "Dirty Latte", category: "coffee", price: 35000, note: "Chilled Glass", badge: "Barista Pick", featured: true,
    description: "Double ristretto hangat langsung di atas susu dingin bertekstur tebal tanpa es batu." },
  { id: "es-kopi-susu", name: "Es Kopi Susu", category: "coffee", price: 26000, note: "Iced Only", badge: "Daily Favorite",
    description: "Kopi susu gula aren klasik yang seimbang, kopinya terasa jelas, manisnya pas." },
  { id: "matcha-oat-latte", name: "Matcha Oat Latte", category: "non-coffee", price: 36000, note: "Dairy Free",
    description: "Matcha ceremonial dikocok halus bersama susu oat creamy, tanpa rasa pahit berlebih." },
  { id: "tahu-lada-garam", name: "Tahu Lada Garam", category: "food", price: 26000, note: "Sharing Bowl", badge: "Nobar Buddy", featured: true,
    description: "Tahu renyah dengan tumisan bawang putih goreng, cabai merah, dan garam lada gurih." },
  { id: "pisang-goreng-wijen", name: "Pisang Goreng Wijen", category: "food", price: 25000, note: "4 Pcs", badge: "Best Seller", featured: true,
    description: "Pisang goreng garing bertabur wijen sangrai, nikmat disantap hangat bersama kopi hitam." },
  { id: "nasi-ayam", name: "Nasi Ayam", category: "food", price: 42000, note: "Main Course", badge: "Comfort Meal",
    description: "Nasi hangat dengan ayam panggang gurih, telur mata sapi, dan sambal rumahan." },
];

export const featuredMenu = menuItems.filter((item) => item.featured);