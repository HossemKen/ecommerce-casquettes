// Seed the database with demo caps + indexes.
// Run with:  npm run seed   (loads .env.local automatically)
// Re-running replaces the demo products but keeps any you added in the admin
// that don't share a demo slug.

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "casquettes";

if (!uri) {
  console.error("\n✗ MONGODB_URI is not set. Add it to .env.local first.\n");
  process.exit(1);
}

const img = (kw, lock) =>
  `https://loremflickr.com/700/700/${kw}?lock=${lock}`;

const now = Date.now();
const daysAgo = (d) => new Date(now - d * 86400000);

const DEMO = [
  {
    slug: "volt-snapback-noir",
    name: "Volt Snapback — Noir",
    description:
      "Snapback structurée 6 panneaux, visière plate, broderie 3D. Fermeture snap réglable.\n\nStructured 6-panel snapback with a flat brim and 3D embroidery.",
    price: 2900,
    oldPrice: 3500,
    category: "snapback",
    colors: ["Noir", "Blanc"],
    sizes: [],
    stock: 24,
    featured: true,
    images: [img("snapback,cap,black", 11), img("cap,streetwear", 12)],
    createdAt: daysAgo(1),
  },
  {
    slug: "classic-trucker-mesh",
    name: "Classic Trucker Mesh",
    description:
      "Casquette trucker avec filet respirant à l'arrière. Parfaite pour l'été.\n\nBreathable mesh-back trucker cap, summer ready.",
    price: 2200,
    category: "trucker",
    colors: ["Noir/Blanc", "Bleu", "Rouge"],
    sizes: [],
    stock: 40,
    featured: true,
    images: [img("trucker,hat", 21), img("trucker,cap,mesh", 22)],
    createdAt: daysAgo(2),
  },
  {
    slug: "dad-hat-washed",
    name: "Dad Hat Washed",
    description:
      "Dad hat en coton lavé, profil bas, boucle métallique au dos. Look vintage.\n\nWashed-cotton low-profile dad hat with a metal buckle.",
    price: 1900,
    category: "dad",
    colors: ["Beige", "Olive", "Noir"],
    sizes: [],
    stock: 35,
    featured: true,
    images: [img("dad,hat,cap", 31), img("cap,vintage", 32)],
    createdAt: daysAgo(3),
  },
  {
    slug: "fitted-pro-59",
    name: "Fitted Pro 59",
    description:
      "Casquette fitted ajustée, forme structurée premium. Disponible en plusieurs tailles.\n\nPremium structured fitted cap in multiple sizes.",
    price: 3400,
    category: "fitted",
    colors: ["Noir", "Navy"],
    sizes: ["S/M", "M/L", "L/XL"],
    stock: 18,
    featured: true,
    images: [img("fitted,cap,baseball", 41), img("baseball,cap", 42)],
    createdAt: daysAgo(4),
  },
  {
    slug: "beanie-ribbed",
    name: "Beanie Ribbed",
    description:
      "Bonnet côtelé en maille douce, chaud et stretch. Taille unique.\n\nSoft ribbed-knit beanie, warm and stretchy.",
    price: 1500,
    category: "beanie",
    colors: ["Noir", "Gris", "Crème"],
    sizes: [],
    stock: 50,
    featured: false,
    images: [img("beanie,hat", 51), img("beanie,winter", 52)],
    createdAt: daysAgo(5),
  },
  {
    slug: "bucket-hat-reversible",
    name: "Bucket Hat Reversible",
    description:
      "Bob réversible 2-en-1, tissu déperlant. Style streetwear assumé.\n\nReversible 2-in-1 bucket hat with water-repellent fabric.",
    price: 2600,
    oldPrice: 3100,
    category: "bucket",
    colors: ["Noir/Camo", "Beige"],
    sizes: ["S/M", "L/XL"],
    stock: 22,
    featured: false,
    images: [img("bucket,hat", 61), img("bucket,hat,streetwear", 62)],
    createdAt: daysAgo(6),
  },
  {
    slug: "snapback-flame",
    name: "Snapback Flame",
    description:
      "Édition limitée, broderie flammes volt sur fond noir mat.\n\nLimited edition with volt flame embroidery on matte black.",
    price: 3200,
    category: "snapback",
    colors: ["Noir"],
    sizes: [],
    stock: 12,
    featured: false,
    images: [img("snapback,cap,fire", 71), img("cap,black,street", 72)],
    createdAt: daysAgo(7),
  },
  {
    slug: "trucker-retro-curve",
    name: "Trucker Retro Curve",
    description:
      "Trucker à visière courbée, patch brodé old-school.\n\nCurved-brim trucker with an old-school embroidered patch.",
    price: 2100,
    category: "trucker",
    colors: ["Vert", "Marron"],
    sizes: [],
    stock: 0,
    featured: false,
    images: [img("trucker,retro,cap", 81), img("cap,retro", 82)],
    createdAt: daysAgo(8),
  },
];

async function main() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);
  const products = db.collection("products");
  const orders = db.collection("orders");

  console.log(`\nConnected to "${dbName}".`);

  // indexes
  await products.createIndex({ slug: 1 }, { unique: true });
  await products.createIndex({ category: 1 });
  await products.createIndex({ featured: 1 });
  await products.createIndex({ createdAt: -1 });
  await orders.createIndex({ orderNumber: 1 }, { unique: true });
  await orders.createIndex({ createdAt: -1 });
  await orders.createIndex({ status: 1 });
  console.log("✓ Indexes ensured.");

  // upsert demo products by slug (won't duplicate on re-run)
  let inserted = 0;
  for (const p of DEMO) {
    const res = await products.updateOne(
      { slug: p.slug },
      { $set: p },
      { upsert: true }
    );
    if (res.upsertedCount) inserted++;
  }

  console.log(
    `✓ Seeded ${DEMO.length} demo caps (${inserted} new, ${DEMO.length - inserted} updated).`
  );
  console.log("\nDone! Start the app with:  npm run dev\n");

  await client.close();
}

main().catch((err) => {
  console.error("\n✗ Seed failed:", err.message, "\n");
  process.exit(1);
});
