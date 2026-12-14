import type { CollectionId, Product } from "@/types";

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

export const products: Product[] = [
  {
    id: 1,
    name: "Pom-Pom Doll Keychain",
    price: 129,
    oldPrice: 179,
    collection: "keychains",
    category: "Plush Keychains",
    image: pexels(368736),
    rating: 4.8,
    reviews: 214,
    badge: "Bestseller",
    tags: ["plush", "fluffy", "bag charm", "gift"],
    description:
      "A super-fluffy pom-pom doll that bounces along on your keys, backpack or pencil pouch. Soft to squish, bright enough to spot your keys in a cluttered bag.",
    highlights: ["Extra-fluffy faux fur", "Sturdy lobster clasp", "Light enough for zips"],
    specs: [
      { label: "Size", value: "Approx. 10 cm (with chain)" },
      { label: "Material", value: "Faux fur, polyester fill, alloy clasp" },
      { label: "Care", value: "Spot clean only" },
    ],
    variant: { label: "Colour", options: ["Bubblegum Pink", "Sunny Yellow", "Sky Blue", "Lilac"] },
    stock: 42,
  },
  {
    id: 2,
    name: "Cheeky Monkey Plush Keychain",
    price: 149,
    oldPrice: 199,
    collection: "keychains",
    category: "Plush Keychains",
    image: pexels(2866305),
    rating: 4.7,
    reviews: 128,
    badge: "Trending",
    tags: ["plush", "monkey", "japan", "cute"],
    description:
      "Inspired by the mini mascots of Tokyo gift shops, this cheeky monkey hugs onto your bag strap and never lets go. A cuddly travel buddy for everyday adventures.",
    highlights: ["Hug-arm design wraps straps", "Ultra-soft plush", "Comes with name tag"],
    specs: [
      { label: "Size", value: "Approx. 9 cm" },
      { label: "Material", value: "Plush, polyester fill" },
      { label: "Care", value: "Spot clean only" },
    ],
    stock: 18,
  },
  {
    id: 3,
    name: "Crochet Bunny Duo Charm",
    price: 199,
    oldPrice: 249,
    collection: "keychains",
    category: "Crochet Charms",
    image: pexels(11664577),
    rating: 4.9,
    reviews: 96,
    badge: "New",
    tags: ["crochet", "handmade", "bunny", "best friends"],
    description:
      "Two hand-crocheted bunnies on one ring – keep one, gift one to your bestie. Each piece is made by hand, so every pair is a tiny bit unique.",
    highlights: ["Handmade by local artisans", "Set of 2 (split ring)", "Perfect BFF gift"],
    specs: [
      { label: "Size", value: "Approx. 8 cm each" },
      { label: "Material", value: "Cotton yarn, safety eyes" },
      { label: "Care", value: "Hand wash cold, air dry" },
    ],
    stock: 12,
  },
  {
    id: 4,
    name: "Amigurumi Elephant Keychain",
    price: 179,
    collection: "keychains",
    category: "Crochet Charms",
    image: pexels(6046655),
    rating: 4.8,
    reviews: 64,
    tags: ["crochet", "elephant", "handmade", "pastel"],
    description:
      "A sweet pastel elephant crocheted stitch by stitch. Clip it on your keys, hang it from your car mirror or sit it on your desk as a tiny study buddy.",
    highlights: ["Handmade amigurumi", "Pastel striped body", "Detachable keyring"],
    specs: [
      { label: "Size", value: "Approx. 9 cm" },
      { label: "Material", value: "Cotton yarn, fibre fill" },
      { label: "Care", value: "Hand wash cold" },
    ],
    variant: { label: "Colour", options: ["Mint & Lilac", "Pink & Cream"] },
    stock: 9,
  },
  {
    id: 5,
    name: "Pastel Snap Hair Clips (Set of 10)",
    price: 99,
    oldPrice: 149,
    collection: "accessories",
    category: "Hair Accessories",
    image: pexels(8468179),
    rating: 4.6,
    reviews: 182,
    badge: "Bestseller",
    tags: ["hair clips", "pastel", "snap clips", "everyday"],
    description:
      "Ten candy-coloured snap clips that hold flyaways in place all day. Mix them up for a playful look or keep one in every bag.",
    highlights: ["Set of 10 colours", "Strong snap grip", "No-snag rounded edges"],
    specs: [
      { label: "Size", value: "5 cm each" },
      { label: "Material", value: "Enamel-coated metal" },
      { label: "Pack", value: "10 clips" },
    ],
    stock: 60,
  },
  {
    id: 6,
    name: "Satin Scrunchie Trio",
    price: 179,
    oldPrice: 229,
    collection: "accessories",
    category: "Hair Accessories",
    image: pexels(6044135),
    rating: 4.8,
    reviews: 141,
    badge: "Trending",
    tags: ["scrunchie", "satin", "hair", "gift"],
    description:
      "Silky satin scrunchies that are gentle on hair – no dents, no breakage. Wear them on your wrist as a bracelet when you're not using them.",
    highlights: ["Gentle on hair", "Set of 3", "Doubles as a wrist accessory"],
    specs: [
      { label: "Size", value: "Approx. 12 cm diameter" },
      { label: "Material", value: "Satin, soft elastic" },
      { label: "Pack", value: "3 scrunchies" },
    ],
    variant: { label: "Shade", options: ["Lavender Mix", "Peach Mix"] },
    stock: 33,
  },
  {
    id: 7,
    name: "Lavender Dream Scrunchie Set",
    price: 149,
    collection: "accessories",
    category: "Hair Accessories",
    image: pexels(6044145),
    rating: 4.7,
    reviews: 58,
    tags: ["scrunchie", "lavender", "pastel", "hair"],
    description:
      "A dreamy pastel set in lavender, peach, cream and cocoa – the perfect palette for everyday ponytails and messy buns.",
    highlights: ["4 dreamy shades", "Soft satin finish", "Comes in a gift pouch"],
    specs: [
      { label: "Size", value: "Approx. 11 cm diameter" },
      { label: "Material", value: "Satin, elastic" },
      { label: "Pack", value: "4 scrunchies" },
    ],
    stock: 21,
  },
  {
    id: 8,
    name: "Embroidered Floral Hair Clips",
    price: 249,
    oldPrice: 299,
    collection: "accessories",
    category: "Hair Accessories",
    image: pexels(31702117),
    rating: 4.9,
    reviews: 37,
    badge: "Limited",
    tags: ["embroidered", "floral", "handmade", "hair clips"],
    description:
      "Delicate hand-embroidered flowers on soft padded clips. A little cottage-core touch for college days, weddings and weekend brunches.",
    highlights: ["Hand-embroidered", "Padded, comfy grip", "Set of 2"],
    specs: [
      { label: "Size", value: "6 cm each" },
      { label: "Material", value: "Cotton thread, felt, metal clip" },
      { label: "Pack", value: "2 clips" },
    ],
    stock: 7,
  },
  {
    id: 9,
    name: "Retro Pin Badge Set",
    price: 199,
    collection: "accessories",
    category: "Pins & Badges",
    image: pexels(13524505),
    rating: 4.5,
    reviews: 49,
    tags: ["pins", "badges", "backpack", "denim"],
    description:
      "Give your backpack, denim jacket or tote some personality with a mix of retro button badges and enamel pins.",
    highlights: ["Mix of 8 badges & pins", "Secure butterfly backs", "Great for backpacks"],
    specs: [
      { label: "Size", value: "2.5 – 4 cm" },
      { label: "Material", value: "Tin, enamel, metal" },
      { label: "Pack", value: "8 pieces" },
    ],
    stock: 25,
  },
  {
    id: 10,
    name: "Slim Pastel Pencil Pouch",
    price: 199,
    oldPrice: 249,
    collection: "accessories",
    category: "Pouches",
    image:
      "https://assets-production.mochi.media/products/161514/photos/305123-single-slim-pencil-pocket-v8-be4f6f.jpg",
    rating: 4.7,
    reviews: 113,
    badge: "Bestseller",
    tags: ["pouch", "pencil case", "slim", "minimal"],
    description:
      "A slim, structured pouch that slides into any bag. Fits 12 pens, a ruler and your favourite highlighters without the bulk.",
    highlights: ["Fits 12+ pens", "Water-resistant fabric", "Smooth metal zip"],
    specs: [
      { label: "Size", value: "20 × 5 × 5 cm" },
      { label: "Material", value: "Water-resistant polyester" },
      { label: "Care", value: "Wipe clean" },
    ],
    variant: { label: "Colour", options: ["Sage", "Powder Blue", "Blush", "Lemon"] },
    stock: 30,
  },
  {
    id: 11,
    name: "Everyday Zip Pouch",
    price: 249,
    collection: "accessories",
    category: "Pouches",
    image: pexels(3731255),
    rating: 4.6,
    reviews: 72,
    tags: ["pouch", "zip", "travel", "organizer"],
    description:
      "A roomy flat zip pouch for pens, chargers, lip balm and all the little things that get lost in your bag.",
    highlights: ["Roomy flat design", "Durable zip", "Use it for travel too"],
    specs: [
      { label: "Size", value: "22 × 12 cm" },
      { label: "Material", value: "Canvas" },
      { label: "Care", value: "Hand wash" },
    ],
    stock: 16,
  },
  {
    id: 12,
    name: "Rainbow Cloud Erasers (Set of 3)",
    price: 79,
    oldPrice: 99,
    collection: "stationery",
    category: "Desk Essentials",
    image:
      "https://s.alicdn.com/@sc04/kf/H68ce6415bacb4d4880b8c483a4a645edT/3d-Erasers-Creative-and-Cute-rainbow-Cloud-Design-Korean-Stationery-Wholesale-School-Kids-Gifts-Pencil-Erasers-in-Bulk.jpg",
    rating: 4.6,
    reviews: 205,
    badge: "Bestseller",
    tags: ["eraser", "rainbow", "kids", "return gift"],
    description:
      "Smiley rainbow-and-cloud erasers that actually erase cleanly. Loved as return gifts and by anyone who needs a tiny mood boost while studying.",
    highlights: ["Smudge-free erasing", "Set of 3", "Great return gift"],
    specs: [
      { label: "Size", value: "5 cm each" },
      { label: "Material", value: "Non-toxic TPR" },
      { label: "Pack", value: "3 erasers" },
    ],
    stock: 80,
  },
  {
    id: 13,
    name: "Colour Pop Gel Pen Set",
    price: 149,
    oldPrice: 199,
    collection: "stationery",
    category: "Pens & Highlighters",
    image: pexels(6187589),
    rating: 4.8,
    reviews: 167,
    badge: "Trending",
    tags: ["gel pens", "colour", "journaling", "notes"],
    description:
      "Twelve juicy gel pens that glide across the page – made for colour-coded notes, bullet journals and doodles in the margins.",
    highlights: ["12 vibrant colours", "0.5 mm smooth tip", "Quick-dry ink"],
    specs: [
      { label: "Tip", value: "0.5 mm" },
      { label: "Ink", value: "Quick-dry gel" },
      { label: "Pack", value: "12 pens" },
    ],
    stock: 54,
  },
  {
    id: 14,
    name: "Pastel Highlighter & Tabs Kit",
    price: 169,
    collection: "stationery",
    category: "Pens & Highlighters",
    image: pexels(6969314),
    rating: 4.7,
    reviews: 88,
    badge: "New",
    tags: ["highlighter", "sticky tabs", "pastel", "study"],
    description:
      "Soft pastel highlighters paired with matching sticky tabs – the aesthetic study kit for exam season.",
    highlights: ["4 mild highlighters", "100 matching tabs", "No bleed-through"],
    specs: [
      { label: "Tip", value: "Chisel, 1–4 mm" },
      { label: "Includes", value: "4 highlighters + 100 tabs" },
      { label: "Ink", value: "Water-based" },
    ],
    stock: 40,
  },
  {
    id: 15,
    name: "Grid Journal + Sticky Notes",
    price: 199,
    oldPrice: 249,
    collection: "stationery",
    category: "Notebooks",
    image: pexels(9743075),
    rating: 4.8,
    reviews: 73,
    tags: ["journal", "grid", "sticky notes", "planner"],
    description:
      "A soft-cover grid journal with a pad of mint sticky notes – plan your week, track habits or sketch out your next big idea.",
    highlights: ["120 grid pages", "Lay-flat binding", "Bonus sticky note pad"],
    specs: [
      { label: "Size", value: "A5" },
      { label: "Paper", value: "100 GSM, grid" },
      { label: "Pages", value: "120" },
    ],
    stock: 28,
  },
  {
    id: 16,
    name: "Pastel Notebook Duo",
    price: 159,
    collection: "stationery",
    category: "Notebooks",
    image: pexels(5594328),
    rating: 4.6,
    reviews: 51,
    tags: ["notebook", "pastel", "ruled", "college"],
    description:
      "Two slim notebooks in baby blue and blush – one for lectures, one for everything else.",
    highlights: ["Set of 2", "Ruled pages", "Slim & light"],
    specs: [
      { label: "Size", value: "A5" },
      { label: "Paper", value: "80 GSM, ruled" },
      { label: "Pages", value: "80 each" },
    ],
    stock: 35,
  },
  {
    id: 17,
    name: "“Enjoy the Little Things” Notebook",
    price: 129,
    oldPrice: 169,
    collection: "stationery",
    category: "Notebooks",
    image: pexels(6193937),
    rating: 4.9,
    reviews: 119,
    badge: "Bestseller",
    tags: ["notebook", "quote", "spiral", "gift"],
    description:
      "Our signature spiral notebook with a little reminder on the cover. Thick pages, smooth writing and a happy teal cover.",
    highlights: ["Spiral bound", "Thick 100 GSM paper", "Signature MiniNest quote"],
    specs: [
      { label: "Size", value: "A5" },
      { label: "Paper", value: "100 GSM, dotted" },
      { label: "Pages", value: "100" },
    ],
    stock: 47,
  },
  {
    id: 18,
    name: "Washi Tape & Sticker Box",
    price: 299,
    oldPrice: 399,
    collection: "stationery",
    category: "Stickers & Washi",
    image: pexels(33740763),
    rating: 4.9,
    reviews: 62,
    badge: "Limited",
    tags: ["washi tape", "stickers", "journaling", "scrapbook"],
    description:
      "Everything you need to decorate a journal spread: patterned washi rolls and vintage sticker sheets, packed in a keepsake box.",
    highlights: ["8 washi rolls", "6 sticker sheets", "Reusable keepsake box"],
    specs: [
      { label: "Includes", value: "8 washi tapes + 6 sticker sheets" },
      { label: "Washi width", value: "15 mm" },
      { label: "Theme", value: "Vintage botanical" },
    ],
    stock: 11,
  },
  {
    id: 19,
    name: "Pastel Sticky Note Set",
    price: 99,
    collection: "stationery",
    category: "Desk Essentials",
    image: pexels(6193083),
    rating: 4.5,
    reviews: 94,
    tags: ["sticky notes", "pastel", "desk", "office"],
    description:
      "Pastel sticky notes in three sizes for reminders, to-do lists and little love notes on the fridge.",
    highlights: ["3 sizes", "400 sheets total", "Re-stickable adhesive"],
    specs: [
      { label: "Sizes", value: "76×76, 76×51, 38×51 mm" },
      { label: "Sheets", value: "400" },
      { label: "Adhesive", value: "Removable" },
    ],
    stock: 70,
  },
  {
    id: 20,
    name: "Study Desk Starter Kit",
    price: 349,
    oldPrice: 449,
    collection: "stationery",
    category: "Desk Essentials",
    image: pexels(7054754),
    rating: 4.8,
    reviews: 45,
    badge: "New",
    tags: ["kit", "desk", "binder clips", "back to school"],
    description:
      "A colourful starter kit for a fresh semester: pencils, coloured pens, binder clips, push pins and a spiral notepad – all in one box.",
    highlights: ["20+ pieces", "Back-to-school ready", "Gift-ready box"],
    specs: [
      { label: "Includes", value: "Pencils, pens, clips, pins, notepad" },
      { label: "Pieces", value: "22" },
      { label: "Box", value: "Recyclable kraft" },
    ],
    stock: 14,
  },
];

export function getProductById(id: number | string | undefined) {
  const numericId = Number(id);
  return products.find((product) => product.id === numericId);
}

export function getProductsByCollection(collection: CollectionId) {
  return products.filter((product) => product.collection === collection);
}

export function getRelatedProducts(product: Product, limit = 4) {
  const sameCategory = products.filter(
    (item) => item.id !== product.id && item.category === product.category,
  );
  const sameCollection = products.filter(
    (item) =>
      item.id !== product.id &&
      item.collection === product.collection &&
      item.category !== product.category,
  );
  return [...sameCategory, ...sameCollection].slice(0, limit);
}

export const categoriesByCollection = products.reduce<Record<CollectionId, string[]>>(
  (acc, product) => {
    if (!acc[product.collection].includes(product.category)) {
      acc[product.collection].push(product.category);
    }
    return acc;
  },
  { keychains: [], accessories: [], stationery: [] },
);
