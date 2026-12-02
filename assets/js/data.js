/* =========================================================
   THE HARSUN THEORY — store data
   Change BRAND values here to rebrand the whole site.
   ========================================================= */
const BRAND = {
  name: "THE HARSUN THEORY",
  short: "HARSUN",
  title: "The Harsun Theory",
  tribe: "HARSUN TRIBE",
  tagline: "Train under every sun.",
  coupon: "HARSUN25",
  discount: 25,
  minOrder: 2499,
  freeShipping: 999,
  email: "care@theharsuntheory.in",
  instagram: "@theharsuntheory",
};

/* Unsplash image helper */
const IMG = (id, w = 800, h) =>
  `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}` : ""}&q=80&auto=format&fit=crop`;

const P = {
  wGirlCrunch: "1571019613454-1cb2f99b2d8b",
  barbellLegs: "1517836357463-d25dfeac3438",
  dumbbellRack: "1534438327276-14e5300c3a48",
  armCurl: "1583454110551-21f2fa2afe61",
  manCurl: "1581009146145-b5ef050c2e1e",
  wPullup: "1541534741688-6078c6bfb5c5",
  darkDumbbells: "1576678927484-cc907957088c",
  whiteTee: "1521572163474-6864f9cf17ab",
  blackTeeHanger: "1583743814966-8936f5b7be1a",
  hoodie: "1556821840-3a63f95609a7",
  sweatshirt: "1620799140408-edc6dcb6d633",
  manTeeCap: "1622445275463-afa2ab738c34",
  backpack: "1553062407-98eeb64c6a62",
  cap: "1588850561407-ed78c282e89b",
  bottle: "1602143407151-7111542de6e8",
  ropes: "1599058917212-d750089bc07e",
  wBackBW: "1574680096145-d05b474e2155",
  joggers: "1506629082955-511b1aa562c8",
  wGroup: "1518310383802-640c2de311b2",
  darkMan: "1605296867304-46d5465a13f1",
  wBW: "1550345332-09e3ac987658",
  gymWhite: "1540497077202-7c8a3999166f",
  gymDark: "1593079831268-3381b0db4a77",
  gear: "1584735935682-2f2b69dff9d2",
  yoga: "1544367567-0f2fcb009e0b",
  deadlift: "1517963879433-6ad2b056d712",
  backPullup: "1526506118085-60ce8714f8c5",
  wCrop: "1552902865-b72c031ac5ea",
  tankLat: "1532029837206-abbe2b7620e3",
  tankHead: "1611672585731-fa10603fb9e0",
  kettlebell: "1567013127542-490d757e51fc",
  greyTank: "1597347343908-2937e7dcc560",
  pushup: "1598971639058-fab3c3109a00",
  wMachine: "1571731956672-f2b94d7dd0cb",
  gymLarge: "1623874514711-0f321325f318",
  wallWords: "1579364046732-c21c2177730d",
  blackTeeLogo: "1618354691373-d851c5c3a990",
  foldedTees: "1562157873-818bc0726f68",
  manWhiteTee: "1586790170083-2f9ceadc732d",
  bomber: "1591047139829-d91aecb6caea",
};

const COLORS = {
  black: "#111111", white: "#f4f4f4", navy: "#1d2a44", olive: "#4b5320",
  grey: "#8a8a8a", sand: "#d8c9a8", maroon: "#5c1a1b", pink: "#e8909a",
  purple: "#4b2a7b", blue: "#22408a", sage: "#a8b8a0",
};

const PRODUCTS = [
  // ---- MEN ----
  { id: 1, name: "Apex Signature Polo", cat: "polo", gender: "men", fit: "Regular Fit", price: 1299, badge: "SIGNATURE", imgs: [P.manWhiteTee, P.manTeeCap], colors: ["white", "navy", "black", "sand"], rating: 4.8, reviews: 214, isNew: true },
  { id: 2, name: "Core Henley Tee", cat: "tshirt", gender: "men", fit: "Regular Fit", price: 1099, badge: "NEW", imgs: [P.whiteTee, P.foldedTees], colors: ["white", "black", "olive"], rating: 4.7, reviews: 168, isNew: true },
  { id: 3, name: "Core Henley Full-Sleeve", cat: "tshirt", gender: "men", fit: "Regular Fit", price: 1199, badge: "NEW", imgs: [P.blackTeeLogo, P.blackTeeHanger], colors: ["black", "maroon"], rating: 4.6, reviews: 92, isNew: true },
  { id: 4, name: "Pulse Seamless Compression Tee", cat: "compression", gender: "men", fit: "Compression Fit", price: 2449, badge: "BESTSELLER", imgs: [P.tankHead, P.tankLat], colors: ["black", "grey"], rating: 4.9, reviews: 512, isNew: true, featured: true },
  { id: 5, name: "Edge Compression Tee", cat: "compression", gender: "men", fit: "Compression Fit", price: 999, imgs: [P.darkMan, P.backPullup], colors: ["black", "navy"], rating: 4.6, reviews: 301, featured: true },
  { id: 6, name: "Titan High-Neck Compression", cat: "compression", gender: "men", fit: "Compression Fit", price: 1299, imgs: [P.backPullup, P.kettlebell], colors: ["black"], rating: 4.7, reviews: 188, featured: true },
  { id: 7, name: "Ace Compression Full Sleeve", cat: "compression", gender: "men", fit: "Compression Fit", price: 1199, imgs: [P.armCurl, P.manCurl], colors: ["black", "grey", "olive"], rating: 4.5, reviews: 77, featured: true },
  { id: 8, name: "Titan Ribbed Tank", cat: "tank", gender: "men", fit: "Muscle Fit", price: 799, imgs: [P.greyTank, P.tankLat], colors: ["grey", "black", "white"], rating: 4.7, reviews: 143 },
  { id: 9, name: "Raw Stringer Tank", cat: "tank", gender: "men", fit: "Stringer Fit", price: 699, imgs: [P.tankLat, P.greyTank], colors: ["black", "olive"], rating: 4.4, reviews: 58 },
  { id: 10, name: "Drift Everyday Oversize Tee", cat: "oversize", gender: "men", fit: "Oversize Fit", price: 999, imgs: [P.blackTeeHanger, P.blackTeeLogo], colors: ["black", "sand", "sage"], rating: 4.8, reviews: 406 },
  { id: 11, name: "Drift Heavyweight Oversize", cat: "oversize", gender: "men", fit: "Oversize Fit", price: 1149, imgs: [P.foldedTees, P.whiteTee], colors: ["white", "maroon", "navy"], rating: 4.6, reviews: 120 },
  { id: 12, name: "Vanta Zip Hoodie", cat: "jacket", gender: "men", fit: "Relaxed Fit", price: 2199, imgs: [P.hoodie, P.sweatshirt], colors: ["grey", "black"], rating: 4.8, reviews: 96 },
  { id: 13, name: "Storm Training Bomber", cat: "jacket", gender: "men", fit: "Regular Fit", price: 2799, imgs: [P.bomber, P.hoodie], colors: ["sand", "black"], rating: 4.5, reviews: 41 },
  { id: 14, name: "Glide 2-in-1 Shorts", cat: "shorts", gender: "men", fit: "7\" Inseam", price: 899, imgs: [P.barbellLegs, P.deadlift], colors: ["black", "navy"], rating: 4.6, reviews: 210 },
  { id: 15, name: "Sprint 5\" Training Shorts", cat: "shorts", gender: "men", fit: "5\" Inseam", price: 749, imgs: [P.pushup, P.deadlift], colors: ["black", "olive", "grey"], rating: 4.5, reviews: 88 },
  { id: 16, name: "Stride Tapered Joggers", cat: "joggers", gender: "men", fit: "Tapered Fit", price: 1499, imgs: [P.joggers, P.kettlebell], colors: ["sage", "black", "grey"], rating: 4.7, reviews: 175 },
  { id: 17, name: "Flow Track Pants", cat: "joggers", gender: "men", fit: "Regular Fit", price: 1299, imgs: [P.kettlebell, P.joggers], colors: ["black", "navy"], rating: 4.6, reviews: 132 },

  // ---- WOMEN (AURA) ----
  { id: 18, name: "AU Aire Crop Tee", cat: "women", gender: "women", fit: "Boxy Fit", price: 549, mrp: 749, badge: "SALE", imgs: [P.wCrop, P.wGroup], colors: ["pink", "purple", "blue", "sage"], rating: 4.7, reviews: 233, aura: true },
  { id: 19, name: "AU Contour Tee", cat: "women", gender: "women", fit: "Body Fit", price: 599, mrp: 799, badge: "SALE", imgs: [P.wBW, P.wBackBW], colors: ["black", "white"], rating: 4.6, reviews: 141, aura: true },
  { id: 20, name: "AU Flow Oversized Tee", cat: "women", gender: "women", fit: "Oversize Fit", price: 649, mrp: 899, badge: "SALE", imgs: [P.wGroup, P.wCrop], colors: ["pink", "sand"], rating: 4.5, reviews: 97, aura: true },
  { id: 21, name: "AU Dusk Leggings", cat: "women", gender: "women", fit: "Skinny Leg", price: 849, mrp: 1149, badge: "SALE", imgs: [P.wMachine, P.wPullup], colors: ["black", "navy"], rating: 4.8, reviews: 318, aura: true },
  { id: 22, name: "AU Terra Leggings", cat: "women", gender: "women", fit: "High Rise", price: 999, mrp: 1299, badge: "SALE", imgs: [P.wPullup, P.wMachine], colors: ["olive", "black"], rating: 4.7, reviews: 204, aura: true },
  { id: 23, name: "AU Sculpt Sports Bra", cat: "women", gender: "women", fit: "Medium Support", price: 699, mrp: 899, badge: "SALE", imgs: [P.wBackBW, P.wGirlCrunch], colors: ["black", "white", "pink"], rating: 4.6, reviews: 150, aura: true },

  // ---- ACCESSORIES ----
  { id: 24, name: "Harsun Sticker Pack", cat: "accessories", fit: "", price: 399, badge: "NEW", imgs: [P.wallWords, P.gymDark], rating: 4.9, reviews: 64 },
  { id: 25, name: "Compact Champ Gym Bag", cat: "accessories", fit: "Compact", price: 999, badge: "NEW SHADE", imgs: [P.backpack, P.gear], colors: ["navy", "black"], rating: 4.7, reviews: 121 },
  { id: 26, name: "Hybrid Waist Bag", cat: "accessories", fit: "", price: 799, mrp: 1199, badge: "SALE", imgs: [P.gear, P.backpack], colors: ["black"], rating: 4.5, reviews: 49 },
  { id: 27, name: "Roll Top Backpack", cat: "accessories", fit: "30L", price: 2399, badge: "30L BAG", imgs: [P.backpack, P.dumbbellRack], colors: ["black", "olive"], rating: 4.8, reviews: 87 },
  { id: 28, name: "Steel Tumbler 1.2L", cat: "accessories", fit: "1.2L", price: 1499, badge: "1.2L CAPACITY", imgs: [P.bottle, P.gear], colors: ["sage", "black"], rating: 4.9, reviews: 210 },
  { id: 29, name: "Suede Trucker Cap", cat: "accessories", fit: "Regular Fit", price: 999, badge: "NEW COLOUR", imgs: [P.cap, P.manTeeCap], colors: ["white", "black"], rating: 4.6, reviews: 73 },
  { id: 30, name: "Figure-8 Lifting Straps", cat: "accessories", fit: "Free Size", price: 499, imgs: [P.darkDumbbells, P.gear], colors: ["black"], rating: 4.7, reviews: 156 },
  { id: 31, name: "Resistance Band Set", cat: "accessories", fit: "5 Levels", price: 899, imgs: [P.ropes, P.gear], colors: ["black"], rating: 4.6, reviews: 66 },
];

const CATEGORIES = {
  compression: "Compressions", tshirt: "T-Shirts", polo: "Polo's", tank: "Tanks / Tops",
  oversize: "Oversize", jacket: "Jackets & Hoodies", shorts: "Shorts", joggers: "Joggers & Track Pants",
  women: "Women", accessories: "Accessories",
};

const REVIEWS = [
  { name: "Arjun Mehta", initials: "AM", text: "Fabric quality is next level. Wore the Pulse compression for a 2-hour leg day and it never rode up once.", product: "Pulse Seamless Compression Tee" },
  { name: "Riya Kapoor", initials: "RK", text: "Finally leggings that don't go see-through on squats. The waistband stays put. Ordering another colour!", product: "AU Dusk Leggings" },
  { name: "Karan S.", initials: "KS", text: "Oversize fit is perfect, not too boxy. Washed it 10+ times — no shrinking, print still crisp.", product: "Drift Everyday Oversize Tee" },
  { name: "Neha Joshi", initials: "NJ", text: "Super quick delivery and the packaging felt premium. The crop tee is my new favourite.", product: "AU Aire Crop Tee" },
  { name: "Vikram Rao", initials: "VR", text: "Bag is spacious, separate shoe compartment is a lifesaver. Zip could be smoother, otherwise 10/10.", product: "Compact Champ Gym Bag" },
  { name: "Aditya P.", initials: "AP", text: "Breathes really well in Mumbai humidity. Best Indian gym-wear brand I've tried so far.", product: "Edge Compression Tee" },
];

const REELS = [
  { img: P.deadlift, quote: "PR day hits different", pid: 14 },
  { img: P.tankHead, quote: "Built for the heavy sets", pid: 4 },
  { img: P.wCrop, quote: "Oversized fits are so boring", pid: 18 },
  { img: P.backPullup, quote: "Back day. No excuses.", pid: 6 },
  { img: P.wMachine, quote: "Leggings that stay put", pid: 21 },
  { img: P.greyTank, quote: "Pump cover? Never.", pid: 8 },
  { img: P.pushup, quote: "100 push-ups, one fit", pid: 15 },
];

const UGC = [P.deadlift, P.wPullup, P.tankLat, P.wBW, P.kettlebell, P.wGirlCrunch, P.manCurl, P.wMachine, P.ropes, P.backPullup, P.wCrop, P.armCurl];

const fmt = (n) => "₹" + n.toLocaleString("en-IN") + ".00";
const getProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
