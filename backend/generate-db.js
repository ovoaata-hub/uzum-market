
const fs = require("fs");

/* ================== DATA ================== */

const categories = [
  { id: 1, name: "Atirlar", slug: "atirlar" },
  { id: 2, name: "Kosmetika", slug: "kosmetika" },
  { id: 3, name: "Kiyim", slug: "kiyim" },
  { id: 4, name: "Oyoq kiyim", slug: "oyoq-kiyim" },
  { id: 5, name: "Elektronika", slug: "elektronika" },
  { id: 6, name: "Aksessuarlar", slug: "aksessuarlar" },
  { id: 7, name: "Uy jihozlari", slug: "uy-jihozlari" },
];

const brands = [
  "Fullspeed",
  "Nike",
  "Adidas",
  "Samsung",
  "Apple",
  "Xiaomi",
  "Zara",
  "Loreal",
  "Chanel",
  "Puma",
];

const titles = {
  Atirlar: "erkaklar atiri",
  Kosmetika: "yuz uchun krem",
  Kiyim: "erkaklar futbolkasi",
  "Oyoq kiyim": "sport krossovkasi",
  Elektronika: "smartfon",
  Aksessuarlar: "qo‘l soati",
  "Uy jihozlari": "oshxona blenderi",
};

const badges = ["🔥 TOP", "💎 Premium", "⚡ Aksiya", "🆕 Yangi"];

/* ================== HELPERS ================== */

const random = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const discountPercent = () => random(5, 50);

/* ================== PRODUCTS ================== */

const products = [];

for (let i = 1; i <= 1000; i++) {
  const category = randomFrom(categories);
  const brand = randomFrom(brands);

  const oldPrice = random(100000, 3000000);
  const discount = Math.random() > 0.5 ? discountPercent() : 0;
  const price = discount
    ? Math.floor(oldPrice - (oldPrice * discount) / 100)
    : oldPrice;

  products.push({
    id: i,
    title: `${brand} ${titles[category.name]}`,
    price,
    oldPrice,
    discountPercent: discount,
    rating: +(Math.random() * (5 - 3.8) + 3.8).toFixed(1),
    reviews: random(0, 1200),
    brand,
    category: category.name,
    categoryId: category.id,
    badge: Math.random() > 0.6 ? randomFrom(badges) : null,
    description: `${brand} ${titles[category.name]} — Uzum marketplace uchun sifatli mahsulot. Aksiya va tezkor yetkazib berish mavjud.`,
    image: `https://picsum.photos/seed/uzum${i}/500/500`,
    stock: random(0, 150),
    isNew: Math.random() > 0.7,
    isPopular: Math.random() > 0.6,
  });
}

/* ================== USERS ================== */

const users = [];

for (let i = 1; i <= 50; i++) {
  users.push({
    id: i,
    name: `User ${i}`,
    phone: `+99890${random(1000000, 9999999)}`,
    role: "user",
  });
}

/* ================== CART ================== */

const carts = users.map((user) => ({
  id: user.id,
  userId: user.id,
  items: [
    {
      productId: random(1, 1000),
      quantity: random(1, 3),
    },
  ],
}));

/* ================== ORDERS ================== */

const orders = [];

for (let i = 1; i <= 80; i++) {
  orders.push({
    id: i,
    userId: random(1, users.length),
    items: [
      {
        productId: random(1, 1000),
        quantity: random(1, 4),
      },
    ],
    status: randomFrom(["new", "processing", "delivered"]),
    totalPrice: random(150000, 5000000),
    createdAt: new Date().toISOString(),
  });
}

/* ================== DB ================== */

const db = {
  categories,
  products,
  users,
  carts,
  orders,
};

fs.writeFileSync("db.json", JSON.stringify(db, null, 2), "utf-8");

console.log("✅ Uzum-style db.json yaratildi (products + users + cart + orders)");
