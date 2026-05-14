export const categories = [
  { slug: "barcha", label: "Hammasi", icon: "🛍️", tagline: "Barcha bo'limlar bir joyda" },
  { slug: "elektronika", label: "Elektronika", icon: "📱", tagline: "Smartfon, audio va gadjetlar" },
  { slug: "kiyim", label: "Kiyim-kechak", icon: "👗", tagline: "Trend kolleksiya va baza looklar" },
  { slug: "uy", label: "Uy va bog'", icon: "🏠", tagline: "Uy uchun foydali jihozlar" },
  { slug: "gozallik", label: "Go'zallik", icon: "💄", tagline: "Parvarish va self-care mahsulotlari" },
  { slug: "sport", label: "Sport", icon: "⚽", tagline: "Faol hayot uchun tanlovlar" },
  { slug: "oziq", label: "Oziq-ovqat", icon: "🍎", tagline: "Sifatli ta'm va premium setlar" },
  { slug: "bolalar", label: "Bolalar", icon: "🧸", tagline: "Ta'limiy va qiziqarli o'yinlar" },
  { slug: "kitob", label: "Kitoblar", icon: "📚", tagline: "Motivatsiya, retsept va bilim" },
  { slug: "hayvon", label: "Hayvonlar", icon: "🐾", tagline: "Uy hayvoningiz uchun parvarish" },
  { slug: "sovga", label: "Sovg'alar", icon: "🎁", tagline: "Tayyor gift box va kreativ tanlov" }
];

export const classicCatalogMenu = [
  { key: "yozgi", label: "Yozgi kolleksiya", icon: "🩴" },
  { key: "gozallik", label: "Sizning go'zalligingiz", icon: "💄" },
  { key: "xobbi", label: "Xobbi va ijod", icon: "🎨" },
  { key: "smartfon", label: "Smartfonlar", icon: "📱" },
  { key: "dacha", label: "Dacha mavzusi", icon: "🌿" },
  { key: "mebel", label: "Mebel", icon: "🛋️" },
  { key: "sayohat", label: "Turizm, baliq ovi va ovchilik", icon: "🏕️" },
  { key: "elektronika", label: "Elektronika", icon: "🎧" },
  { key: "maishiy", label: "Maishiy texnika", icon: "🔌" },
  { key: "kiyim", label: "Kiyim", icon: "👕" },
  { key: "poyabzal", label: "Poyabzallar", icon: "👟" },
  { key: "aksessuar", label: "Aksessuarlar", icon: "👜" }
];

export const classicCatalogData = {
  yozgi: {
    title: "Yozgi kolleksiya",
    columns: [
      { title: "Yozgi kiyimlar", links: ["Yengil ko'ylaklar", "Linen shimlar", "Yozgi futbolkalar"] },
      { title: "Dam olish", links: ["Plyaj sochiqlari", "Sovutkich sumkalar", "Sayohat to'plamlari"] },
      { title: "Aksessuar", links: ["Quyosh ko'zoynagi", "Panama shlyapa", "Bel sumkalar"] },
      { title: "Yozgi poyabzal", links: ["Kross sandallar", "Shippaklar", "Yengil keda"] }
    ],
    products: [
      { name: "Plyaj to'plami", price: "189 000 so'm", emoji: "🏖️" },
      { name: "Linen ko'ylak", price: "249 000 so'm", emoji: "👔" },
      { name: "UV ko'zoynak", price: "119 000 so'm", emoji: "🕶️" },
      { name: "Yozgi sandal", price: "279 000 so'm", emoji: "👡" },
      { name: "Travel suv idishi", price: "89 000 so'm", emoji: "🥤" }
    ]
  },
  gozallik: {
    title: "Go'zallik va parvarish",
    columns: [
      { title: "Yuz parvarishi", links: ["Serumlar", "Namlagich kremlar", "SPF himoya"] },
      { title: "Soch parvarishi", links: ["Shampunlar", "Maskalar", "Styling vositalari"] },
      { title: "Makiyaj", links: ["Ton krem", "Pomada", "Ko'z paletkalari"] },
      { title: "Parfyumeriya", links: ["Ayollar ifori", "Erkaklar ifori", "Body mist"] }
    ],
    products: [
      { name: "Hyaluron serum", price: "139 000 so'm", emoji: "🧴" },
      { name: "SPF 50 krem", price: "128 000 so'm", emoji: "☀️" },
      { name: "Keratin maska", price: "99 000 so'm", emoji: "💆" },
      { name: "Nude pomada", price: "79 000 so'm", emoji: "💄" },
      { name: "Floral atir", price: "219 000 so'm", emoji: "🌸" }
    ]
  },
  xobbi: {
    title: "Xobbi va ijod",
    columns: [
      { title: "Rasm chizish", links: ["Akril bo'yoq", "Kanvas", "Brush to'plami"] },
      { title: "Qo'l mehnati", links: ["Polimer loy", "Qirqim seti", "Dekor toshlar"] },
      { title: "Musiqa", links: ["Ukulele", "Mikrofon", "Studio quloqchin"] },
      { title: "DIY", links: ["Yelim pistolet", "Asboblar", "Model to'plamlari"] }
    ],
    products: [
      { name: "Akril art set", price: "159 000 so'm", emoji: "🎨" },
      { name: "Sketchbook A4", price: "39 000 so'm", emoji: "📒" },
      { name: "Mini ukulele", price: "329 000 so'm", emoji: "🎸" },
      { name: "DIY tool kit", price: "199 000 so'm", emoji: "🧰" },
      { name: "Craft quti", price: "129 000 so'm", emoji: "🪄" }
    ]
  },
  smartfon: {
    title: "Elektronika",
    columns: [
      { title: "Smartfon brendlari", links: ["Samsung", "Apple iPhone", "Xiaomi Redmi"] },
      { title: "Model seriyalari", links: ["Galaxy S seriyasi", "iPhone seriyasi", "Redmi Note seriyasi"] },
      { title: "Xotira va versiyalar", links: ["128GB", "256GB", "Flagship va midrange"] },
      { title: "Aksessuarlar", links: ["G'iloflar", "Himoya oynalari", "Original zaryadlovchi"] }
    ],
    products: [
      { productId: 21 },
      { productId: 23 },
      { productId: 22 },
      { productId: 24 },
      { productId: 1 }
    ]
  },
  dacha: {
    title: "Dacha va bog'",
    columns: [
      { title: "Bog' asboblari", links: ["Belkurak", "Sug'orish shlangi", "Mini ketmon"] },
      { title: "Mebel", links: ["Bog' stoli", "Katlanadigan stul", "Hamak"] },
      { title: "BBQ", links: ["Mangallar", "Ko'mir", "Grill anjomlari"] },
      { title: "Yoritish", links: ["Solar chiroq", "Bog' lampasi", "LED lenta"] }
    ],
    products: [
      { name: "Bog' shlangi 20m", price: "149 000 so'm", emoji: "🪴" },
      { name: "Katlama stul", price: "119 000 so'm", emoji: "🪑" },
      { name: "Mangal set", price: "389 000 so'm", emoji: "🔥" },
      { name: "Solar chiroq", price: "59 000 so'm", emoji: "💡" },
      { name: "Hamak", price: "209 000 so'm", emoji: "🌴" }
    ]
  },
  mebel: {
    title: "Mebel",
    columns: [
      { title: "Karavot va matraslar", links: ["Matraslar", "Karavotlar", "Yotoqxona uchun mebel"] },
      { title: "Oshxona mebellari", links: ["Oshxona burchaklari", "Garnituralar", "Modullar"] },
      { title: "Stollar va stullar", links: ["Yozuv stoli", "Ovqat stoli", "Stullar"] },
      { title: "Yumshoq mebel", links: ["Divanlar", "Kreslolar", "Pufiklar"] }
    ],
    products: [
      { name: "2 kishilik divan", price: "2 890 000 so'm", emoji: "🛋️" },
      { name: "Ovqat stoli", price: "1 190 000 so'm", emoji: "🍽️" },
      { name: "Office kreslo", price: "899 000 so'm", emoji: "💺" },
      { name: "Yotoq karavot", price: "3 490 000 so'm", emoji: "🛏️" },
      { name: "Ortapedik matras", price: "1 690 000 so'm", emoji: "🧸" }
    ]
  },
  sayohat: {
    title: "Turizm, baliq ovi va ovchilik",
    columns: [
      { title: "Kamping", links: ["Chodirlar", "Yotoq qoplari", "Fonariklar"] },
      { title: "Baliq ovi", links: ["Spinninglar", "Qarmoqlar", "Blesna set"] },
      { title: "Trekking", links: ["Ryukzak", "Termos", "Trekking tayoq"] },
      { title: "Outdoor kiyim", links: ["Termo kiyim", "Suv o'tkazmas kurtka", "Qo'lqop"] }
    ],
    products: [
      { name: "4 kishilik chodir", price: "799 000 so'm", emoji: "⛺" },
      { name: "Fishing set", price: "459 000 so'm", emoji: "🎣" },
      { name: "Outdoor ryukzak", price: "289 000 so'm", emoji: "🎒" },
      { name: "Termos 1L", price: "99 000 so'm", emoji: "🧊" },
      { name: "Headlamp", price: "79 000 so'm", emoji: "🔦" }
    ]
  },
  elektronika: {
    title: "Elektronika",
    columns: [
      { title: "Kompyuter", links: ["Monitorlar", "SSD disklar", "Klaviatura"] },
      { title: "Audio", links: ["Bluetooth speaker", "Soundbar", "Mikrofonlar"] },
      { title: "Smart uy", links: ["Wi-Fi kamera", "Aqlli rozetka", "Robot changyutgich"] },
      { title: "Foto/video", links: ["Action kamera", "Tripod", "Ring light"] }
    ],
    products: [
      { name: "24\" IPS monitor", price: "1 290 000 so'm", emoji: "🖥️" },
      { name: "Bluetooth speaker", price: "349 000 so'm", emoji: "🔊" },
      { name: "Robot changyutgich", price: "2 490 000 so'm", emoji: "🤖" },
      { name: "Wi-Fi kamera", price: "259 000 so'm", emoji: "📷" },
      { name: "Ring light", price: "169 000 so'm", emoji: "💡" }
    ]
  },
  maishiy: {
    title: "Maishiy texnika",
    columns: [
      { title: "Oshxona", links: ["Air fryer", "Blender", "Elektr choynak"] },
      { title: "Tozalash", links: ["Changyutgich", "Bug'li tozalagich", "Robot tozalagich"] },
      { title: "Iqlim", links: ["Konditsioner", "Namlagich", "Isitgich"] },
      { title: "Katta texnika", links: ["Kir yuvish mashina", "Muzlatgich", "Gaz plita"] }
    ],
    products: [
      { name: "Air fryer 6L", price: "1 590 000 so'm", emoji: "🍟" },
      { name: "Blender set", price: "449 000 so'm", emoji: "🥤" },
      { name: "Kir yuvish mashina", price: "4 990 000 so'm", emoji: "🧺" },
      { name: "Muzlatgich", price: "6 790 000 so'm", emoji: "🧊" },
      { name: "Namlagich", price: "299 000 so'm", emoji: "💨" }
    ]
  },
  kiyim: {
    title: "Kiyim",
    columns: [
      { title: "Ayollar kiyimi", links: ["Yupkalar", "Koftalar", "Kundalik ko'ylaklar"] },
      { title: "Erkaklar kiyimi", links: ["Shimlar", "Futbolkalar", "Ko'ylaklar"] },
      { title: "Sport kiyim", links: ["Triko", "Hudi", "Legins"] },
      { title: "Uy kiyimi", links: ["Pijama", "Xalat", "Basic set"] }
    ],
    products: [
      { productId: 26 },
      { productId: 27 },
      { productId: 28 },
      { productId: 25 },
      { productId: 3 }
    ]
  },
  poyabzal: {
    title: "Poyabzallar",
    columns: [
      { title: "Krossovka", links: ["Running", "Casual", "Sport style"] },
      { title: "Klassik", links: ["Loafer", "Oxford", "Derby"] },
      { title: "Ayollar", links: ["Tufli", "Botinka", "Balerina"] },
      { title: "Bolalar", links: ["Maktab oyoq kiyim", "Yozgi", "Qishki"] }
    ],
    products: [
      { name: "Running kross", price: "399 000 so'm", emoji: "👟" },
      { name: "Classic loafer", price: "359 000 so'm", emoji: "👞" },
      { name: "Ayollar botinka", price: "449 000 so'm", emoji: "🥾" },
      { name: "Casual keda", price: "289 000 so'm", emoji: "👟" },
      { name: "Bolalar kross", price: "239 000 so'm", emoji: "🧒" }
    ]
  },
  aksessuar: {
    title: "Aksessuarlar",
    columns: [
      { title: "Sumkalar", links: ["Shopper", "Crossbody", "Ryukzak"] },
      { title: "Zargarlik", links: ["Sirg'a", "Uzuk", "Bilaguzuk"] },
      { title: "Soatlar", links: ["Erkaklar soati", "Ayollar soati", "Smart soat"] },
      { title: "Qo'shimcha", links: ["Kamar", "Hamyon", "Brelok"] }
    ],
    products: [
      { name: "Crossbody sumka", price: "179 000 so'm", emoji: "👜" },
      { name: "Minimal soat", price: "329 000 so'm", emoji: "⌚" },
      { name: "Charm kamar", price: "99 000 so'm", emoji: "👔" },
      { name: "Hamyon", price: "109 000 so'm", emoji: "👛" },
      { name: "Silver uzuk", price: "149 000 so'm", emoji: "💍" }
    ]
  }
};

export const classicSectionCategoryMap = {
  yozgi: "kiyim",
  gozallik: "gozallik",
  xobbi: "bolalar",
  smartfon: "elektronika",
  dacha: "uy",
  mebel: "uy",
  sayohat: "sport",
  elektronika: "elektronika",
  maishiy: "uy",
  kiyim: "kiyim",
  poyabzal: "kiyim",
  aksessuar: "sovga"
};

export const categoryThemes = {
  barcha: { accent: "#6f2cff", soft: "#f1e7ff" },
  elektronika: { accent: "#4f46e5", soft: "#e9ebff" },
  kiyim: { accent: "#ec4899", soft: "#ffe6f3" },
  uy: { accent: "#f97316", soft: "#fff0e5" },
  gozallik: { accent: "#c026d3", soft: "#fce8ff" },
  sport: { accent: "#16a34a", soft: "#e9fbef" },
  oziq: { accent: "#e11d48", soft: "#ffe6ee" },
  bolalar: { accent: "#f59e0b", soft: "#fff5df" },
  kitob: { accent: "#0f766e", soft: "#e6fffa" },
  hayvon: { accent: "#8b5cf6", soft: "#efe7ff" },
  sovga: { accent: "#f43f5e", soft: "#ffe7ee" }
};

export const products = [
  { id: 1, cat: "elektronika", brand: "Apple", name: "iPhone 15 Pro Max 256GB Natural Titanium", emoji: "📱", price: 14890000, oldPrice: 17500000, rating: 4.9, reviews: 2341, badge: "Bestseller", fast: true, stock: 12, short: "Titanium korpus, ProMotion ekran va kuchli kamera tizimi bilan premium smartfon.", features: ["6.7 dyuym OLED", "A17 Pro chip", "48 MP kamera", "USB-C"], isNew: false },
  { id: 2, cat: "elektronika", brand: "Sony", name: "Sony WH-1000XM5 noise cancelling quloqchin", emoji: "🎧", price: 3850000, oldPrice: 4590000, rating: 4.8, reviews: 1178, badge: "Top audio", fast: true, stock: 18, short: "Ofis, safar va musiqaga sho'ng'ish uchun premium shovqinni bosuvchi headset.", features: ["30 soat batareya", "Hi-Res Audio", "Multipoint", "Fast pair"], isNew: true },
  { id: 3, cat: "kiyim", brand: "Zara", name: "Zara Premium trench coat ayollar uchun", emoji: "🧥", price: 890000, oldPrice: 1190000, rating: 4.6, reviews: 382, badge: "Yangi drop", fast: false, stock: 9, short: "Shahar look'i uchun minimal, toza kesimli trench coat.", features: ["Water resistant", "Regular fit", "Belted waist", "Beige tone"], isNew: true },
  { id: 4, cat: "kiyim", brand: "Levi's", name: "Levi's denim overshirt unisex ko'ylak", emoji: "👕", price: 540000, oldPrice: 690000, rating: 4.7, reviews: 264, badge: "Streetwear", fast: true, stock: 24, short: "Layering uchun juda qulay, yumshoq denimdan tikilgan kundalik model.", features: ["Soft wash denim", "Relaxed fit", "Two pockets", "Button closure"], isNew: false },
  { id: 5, cat: "uy", brand: "Philips", name: "Philips Air Fryer XXL 7.3L sog'lom ovqat pishirgich", emoji: "🍗", price: 2190000, oldPrice: 2690000, rating: 4.8, reviews: 846, badge: "Oilaviy tanlov", fast: true, stock: 14, short: "Katta sig'im, kam yog' va tez pishirish bilan kundalik oshxona yordami.", features: ["7.3L hajm", "Rapid Air", "Dishwasher safe", "LED panel"], isNew: false },
  { id: 6, cat: "uy", brand: "IKEA", name: "IKEA Hektar stol lampasi industrial uslub", emoji: "💡", price: 620000, oldPrice: 790000, rating: 4.5, reviews: 211, badge: "Uy dekor", fast: true, stock: 22, short: "Ish stoliga premium ruh beradigan yumshoq yoritish yechimi.", features: ["Adjustable arm", "Warm light", "Metal body", "Industrial style"], isNew: true },
  { id: 7, cat: "gozallik", brand: "L'Oréal", name: "L'Oréal Revitalift serum va krem seti", emoji: "🧴", price: 289000, oldPrice: 389000, rating: 4.7, reviews: 915, badge: "Skin care", fast: false, stock: 31, short: "Har kunlik parvarish uchun namlik va taranglikni qo'llab-quvvatlovchi duo.", features: ["Hyaluronic acid", "Day + night set", "50ml + serum", "All skin types"], isNew: false },
  { id: 8, cat: "gozallik", brand: "Dyson", name: "Dyson Airwrap multi-styler complete long", emoji: "💇", price: 7990000, oldPrice: 8650000, rating: 4.9, reviews: 438, badge: "Premium care", fast: true, stock: 6, short: "Quritish, silliqlash va jingalak yaratishni bitta qurilmaga jamlagan premium set.", features: ["Coanda airflow", "6 attachments", "Heat control", "Travel case"], isNew: true },
  { id: 9, cat: "sport", brand: "Nike", name: "Nike Air Zoom Pegasus 40 yugurish krossovkasi", emoji: "👟", price: 1290000, oldPrice: 1590000, rating: 4.8, reviews: 672, badge: "Runner choice", fast: true, stock: 20, short: "Yengil amortizatsiya va barqaror qadamlash bilan kundalik trening uchun ideal.", features: ["Zoom Air", "Breathable mesh", "Road running", "Soft foam"], isNew: false },
  { id: 10, cat: "sport", brand: "Adidas", name: "Adidas Dri-FIT training set erkaklar uchun", emoji: "🏋️", price: 480000, oldPrice: 640000, rating: 4.6, reviews: 344, badge: "Gym ready", fast: true, stock: 28, short: "Zal yoki sayr uchun mos, yengil va tez quriydigan sport kiyim to'plami.", features: ["Quick dry", "Breathable fabric", "Slim fit", "2-piece set"], isNew: true },
  { id: 11, cat: "oziq", brand: "Lavazza", name: "Lavazza premium qahva kapsula seti 60 dona", emoji: "☕", price: 269000, oldPrice: 339000, rating: 4.8, reviews: 518, badge: "Morning boost", fast: false, stock: 34, short: "Uy yoki ofis uchun boy ta'mli premium qahva kapsulalari tanlovi.", features: ["60 capsules", "Medium roast", "Rich crema", "Office pack"], isNew: false },
  { id: 12, cat: "oziq", brand: "Belgian", name: "Belgian artisan chocolate sovg'a qutisi", emoji: "🍫", price: 189000, oldPrice: 259000, rating: 4.7, reviews: 291, badge: "Shirin set", fast: true, stock: 17, short: "Chiroyli qadoq va turli ta'mlar bilan bayramona shokolad to'plami.", features: ["16 pieces", "Gift packaging", "Assorted flavours", "Premium cocoa"], isNew: true },
  { id: 13, cat: "bolalar", brand: "LEGO", name: "LEGO City Rescue 5+ qurilish to'plami", emoji: "🚓", price: 759000, oldPrice: 899000, rating: 4.9, reviews: 228, badge: "Creative play", fast: true, stock: 12, short: "Fantaziyani kuchaytiruvchi, yig'ish va o'ynash uchun quvnoq set.", features: ["5+ age", "235 pieces", "Mini figures", "Instruction app"], isNew: false },
  { id: 14, cat: "bolalar", brand: "Fisher-Price", name: "Fisher-Price learning tablet ta'limiy o'yinchoq", emoji: "🧠", price: 329000, oldPrice: 449000, rating: 4.6, reviews: 402, badge: "Early learning", fast: true, stock: 26, short: "Harflar, tovushlar va ranglarni o'rgatadigan interaktiv o'yinchoq.", features: ["Multilingual", "Sound effects", "Light buttons", "3+ age"], isNew: true },
  { id: 15, cat: "kitob", brand: "Clear", name: "Atomic Habits o'zgarishlar haqida bestseller kitob", emoji: "📘", price: 149000, oldPrice: 189000, rating: 4.9, reviews: 1044, badge: "Best read", fast: false, stock: 47, short: "Odatlarni tizimli ravishda yaxshilash haqida amaliy va kuchli qo'llanma.", features: ["Bestseller", "Hard cover", "Practical framework", "Self-growth"], isNew: false },
  { id: 16, cat: "kitob", brand: "Mahorat", name: "O'zbek taomlari ensiklopediyasi maxsus nashr", emoji: "🍲", price: 219000, oldPrice: 279000, rating: 4.8, reviews: 357, badge: "Kitchen guide", fast: true, stock: 19, short: "Milliy taomlar, servis va retseptlar bilan boyitilgan chiroyli nashr.", features: ["Hard cover", "Step recipes", "Photo rich", "Gift format"], isNew: true },
  { id: 17, cat: "hayvon", brand: "Royal Canin", name: "Royal Canin indoor cat food 4kg premium yegulik", emoji: "🐈", price: 499000, oldPrice: 629000, rating: 4.8, reviews: 533, badge: "Vet pick", fast: true, stock: 15, short: "Uy mushuklari uchun balanslangan oziqa va yaxshi hazm bo'lish formulasi.", features: ["4kg pack", "Indoor formula", "Digestive support", "Vet trusted"], isNew: false },
  { id: 18, cat: "hayvon", brand: "PetCare", name: "Aqlli pet water fountain avtomatik ichimlik favvorasi", emoji: "🐶", price: 359000, oldPrice: 489000, rating: 4.5, reviews: 214, badge: "Fresh water", fast: true, stock: 11, short: "Uy hayvoni uchun doimiy filtrlanuvchi toza suv oqimi yaratadi.", features: ["2L capacity", "Silent pump", "Replaceable filter", "USB powered"], isNew: true },
  { id: 19, cat: "sovga", brand: "Uzum Gift", name: "Premium gift box self-care va shirinlik seti", emoji: "🎁", price: 429000, oldPrice: 559000, rating: 4.7, reviews: 188, badge: "Gift ready", fast: true, stock: 13, short: "Qadoqlangan holda tayyor, surprise sovg'a uchun estetik set.", features: ["Ready packaging", "Scented candle", "Chocolate", "Mini care items"], isNew: true },
  { id: 20, cat: "sovga", brand: "Fujifilm", name: "Instax mini Link 2 portativ foto printer", emoji: "📸", price: 1590000, oldPrice: 1890000, rating: 4.8, reviews: 267, badge: "Memory maker", fast: true, stock: 10, short: "Telefon rasmlarini bir necha soniyada mini formatda chop etuvchi kreativ gadjet.", features: ["Bluetooth", "Mini prints", "AR effects", "Compact body"], isNew: false },
  { id: 21, cat: "elektronika", brand: "Samsung", name: "Samsung Galaxy S24 256GB smartfon", emoji: "📱", price: 10990000, oldPrice: 12290000, rating: 4.8, reviews: 932, badge: "Flagship", fast: true, stock: 14, short: "Yuqori unumdorlik, yorqin AMOLED ekran va ilg'or kamera tizimi.", features: ["AMOLED 120Hz", "256GB", "AI kamera", "5G"], isNew: true },
  { id: 22, cat: "elektronika", brand: "Xiaomi", name: "Redmi Note 13 Pro 256GB smartfon", emoji: "📱", price: 4290000, oldPrice: 4990000, rating: 4.7, reviews: 1204, badge: "Value pick", fast: true, stock: 21, short: "Narx va sifat balansini ushlagan kuchli kundalik smartfon.", features: ["200MP kamera", "67W tez zaryad", "256GB", "120Hz"], isNew: true },
  { id: 23, cat: "elektronika", brand: "Apple", name: "iPhone 15 128GB smartfon", emoji: "📱", price: 11990000, oldPrice: 13190000, rating: 4.9, reviews: 1530, badge: "Apple", fast: true, stock: 11, short: "iOS ekotizimi, qulay kamera va barqaror ishlash bilan mashhur model.", features: ["A16 chip", "128GB", "Dynamic Island", "USB-C"], isNew: false },
  { id: 24, cat: "elektronika", brand: "Honor", name: "Honor X9b 256GB smartfon", emoji: "📱", price: 3790000, oldPrice: 4290000, rating: 4.6, reviews: 542, badge: "New", fast: true, stock: 17, short: "Katta batareya va kuchli ekran bilan ommabop smartfon tanlovi.", features: ["5800mAh", "120Hz OLED", "256GB", "Fast charge"], isNew: true },
  { id: 25, cat: "kiyim", brand: "Mango", name: "Mango basic paxtali futbolka", emoji: "👕", price: 99000, oldPrice: 139000, rating: 4.5, reviews: 286, badge: "Basic", fast: true, stock: 40, short: "Har kuni kiyish uchun qulay va universal basic futbolka.", features: ["100% cotton", "Regular fit", "Soft touch", "Daily wear"], isNew: false },
  { id: 26, cat: "kiyim", brand: "H&M", name: "H&M straight fit shim", emoji: "👖", price: 219000, oldPrice: 289000, rating: 4.6, reviews: 318, badge: "Office casual", fast: true, stock: 27, short: "Kundalik va ofis uslubiga mos toza kesimli shim.", features: ["Straight fit", "Wrinkle resist", "Comfort waist", "4 colors"], isNew: true },
  { id: 27, cat: "kiyim", brand: "LC Waikiki", name: "LC Waikiki ayollar midi yupka", emoji: "👗", price: 179000, oldPrice: 239000, rating: 4.5, reviews: 211, badge: "Trend", fast: true, stock: 24, short: "Yengil matoli, zamonaviy ko'rinishga ega midi model.", features: ["Midi length", "Soft fabric", "Elastic waist", "Seasonal"], isNew: true },
  { id: 28, cat: "kiyim", brand: "Pull&Bear", name: "Pull&Bear oversize kofta", emoji: "🧥", price: 259000, oldPrice: 329000, rating: 4.7, reviews: 365, badge: "Street", fast: true, stock: 19, short: "Oversize fasonli, sovuq havoda qulay va zamonaviy kofta.", features: ["Oversize", "Warm touch", "Unisex", "Street style"], isNew: false }
];

export const STORAGE_KEYS = {
  cart: "uzum_clone_cart_v4",
  favorites: "uzum_clone_favorites_v4",
  theme: "uzum_clone_theme_v1"
};
