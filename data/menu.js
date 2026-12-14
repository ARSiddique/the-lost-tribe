// app/data/menu.js

// --- Home: "From the Kitchen" PREVIEW (3 items, use LOCAL jpegs) ---
export const MENU_PREVIEW = [
  {
    title: "Biryani & Pulao",
    desc: "Lamb shank pulao, kachi biryani, beef tehari & more.",
    img: "/images/menu2/lamb-shank.jpg",
  },
  {
    title: "TLT Special BBQ",
    desc: "Malai boti, tikka boti, seekh kabab & mix grill platters.",
    img: "/images/menu2/bbq-platter-sizzling.jpg",
  },
  {
    title: "Karahi & Desi Curries",
    desc: "Goat, chicken & beef karahi, haleem, butter chicken & more.",
    img: "/images/menu2/karahi-mutton.jpg",
  },
];

// --- Home: "Signature Dishes" (use different images than preview) ---
export const FEATURED_DISHES = [
  {
    title: "Lamb Shank Pulao",
    desc: "Our signature: fall-off-the-bone lamb shank on Kabuli pulao.",
    img: "/images/menu2/lamb-shank.jpg",
  },
  {
    title: "Mix Grill Platter",
    desc: "Malai boti, tikka boti, seekh kabab & tandoori chicken. Serves 2–4.",
    img: "/images/menu2/bbq-platter-sizzling.jpg",
  },
  {
    title: "Kachi Biryani",
    desc: "Meat and rice slow-cooked together dum-style in a sealed pot.",
    img: "/images/menu2/kachi-biryani.jpg",
  },
];

// --- Home: "Ambience" gallery (used by <AmbienceGallery/>) ---
export const AMBIENCE_IMAGES = [
  { alt: "Warm, intimate dining room", img: "/images/ambience-1.jpeg" },
  { alt: "Candle-lit tables with soft bokeh", img: "/images/ambience-2.jpeg" },
  { alt: "Cozy restaurant interior", img: "/images/ambience-3.jpeg" },
  { alt: "Evening mood with wood & glass", img: "/images/ambience-4.jpeg" },
];

// Menu synced with the Google Maps listing (December 14, 2026).
export const MENU_SECTIONS = [
  {
    id: "royal-mandi-order-2-days-ahead",
    title: "ROYAL MANDI (ORDER 2 DAYS AHEAD)",
    items: [
      { name: "Royal Mandi: Baby Goat (5 Lb)", price: "$162.99", desc: "Baby goat slow-roasted through the night, served Arabic-style on fragrant mandi rice. 5 lb portion ($25 per lb in-store, 5 lb minimum or 1 whole baby goat leg); add more for extra 5 lb. Pre-order only: please order at least 2 days ahead (schedule your order) or call (610) 862-6680.", img: "/images/menu2/goat.jpg" },
      { name: "Royal Mandi: Whole Baby Goat", price: "$700.00", desc: "The ultimate feast: a whole baby goat slow-roasted overnight, served Arabic-style on fragrant mandi rice. Made for big gatherings. Pre-order only: please order at least 2 days ahead (schedule your order) or call (610) 862-6680.", img: "/images/menu2/goat.jpg" },
    ],
  },
  {
    id: "gyros",
    title: "GYROS",
    items: [
      { name: "Lamb Gyro", price: "$15.99", desc: "Tender, seasoned halal lamb wrapped in soft, warm pita with fresh veggies & our signature white sauce. 0.77 lb meat · 71g protein.", img: "/images/menu1/Lamb Shawarma.jpg" },
      { name: "Chicken Gyro", price: "$12.99", desc: "Juicy, spiced halal chicken wrapped in warm pita with fresh veggies & our creamy white sauce. A quick, filling favorite. 0.77 lb meat · 70g protein.", img: "/images/menu1/Chicken Shawarma.jpg" },
      { name: "Mix Gyro", price: "$15.99", desc: "Can't decide? Get both: halal chicken & lamb in warm pita with fresh veggies & creamy white sauce. 0.77 lb meat · 70g protein.", img: "/images/menu1/Beef Shawarma.jpg" },
    ],
  },
  {
    id: "snacks-burgers-fries",
    title: "SNACKS, BURGERS & FRIES",
    items: [
      { name: "Chicken Nuggets (8 Pc)", price: "$16.99", desc: "Golden, crunchy halal chicken nuggets, served with fries. Great for kids and snacking. 0.44 lb meat · 45g protein." },
      { name: "Veggie Burger", price: "$11.99", desc: "Crispy vegetable patty with lettuce, tomato & sauce on a toasted bun. Vegetarian.", img: "/images/menu1/Green Burger.jpg" },
      { name: "Curly Fries", price: "$9.99", desc: "Seasoned, extra-crispy curly fries. Vegetarian.", img: "/images/menu1/Curly Fries.jpg" },
      { name: "Chicken Tenders (4 Pc)", price: "$13.99", desc: "Crispy, juicy halal chicken tenders, fried golden. Kid-approved. 0.55 lb meat · 56g protein." },
      { name: "Chicken Pakora", price: "$20.99", desc: "Spiced chicken in crispy gram-flour batter, fried golden, with mint chutney for dipping. 0.88 lb meat · 90g protein.", img: "/images/menu1/Chicken Parkora  .jpg" },
      { name: "Samosa Chaat", price: "$13.99", desc: "Crushed samosas loaded with yogurt, chickpeas, mango chutney & tangy imli. Sweet, spicy, crunchy. Vegetarian.", img: "/images/menu1/Samosa Chaat.jpg" },
      { name: "Fish Pakora", price: "$25.99", desc: "Flaky fish in a spiced, crispy Lahori-style batter, fried golden. A crowd favorite. 1.10 lb meat · 100g protein.", img: "/images/menu1/Fish PakoraFish Pakora.jpg" },
      { name: "Loaded Fries", price: "$17.99", desc: "Crispy fries piled high with halal chicken, melted cheese & signature sauces.", img: "/images/menu1/Chicken Loaded Fries.jpg" },
      { name: "Masala Fries", price: "$7.99", desc: "Crispy fries tossed in our desi masala spice blend. Vegetarian.", img: "/images/menu1/Masala Fries.jpg" },
      { name: "Cheese Burger", price: "$11.99", desc: "Halal beef patty with melted cheese, lettuce, tomato & sauce on a toasted bun. 0.24 lb meat · 19g protein.", img: "/images/menu1/Beef Smash Burger.jpg" },
      { name: "Veggie Samosa (3 Pc)", price: "$7.99", desc: "Crispy golden pastries stuffed with spiced potatoes & peas. The perfect snack. Vegetarian.", img: "/images/menu2/samosa.jpg" },
      { name: "Hot Chicken Burger", price: "$11.99", desc: "Crispy, spicy fried chicken fillet with lettuce & creamy sauce on a soft bun. Hot, crunchy & seriously addictive. 0.28 lb meat · 29g protein.", img: "/images/menu1/Zinger Burger.jpg" },
    ],
  },
  {
    id: "desi-curries-haleem",
    title: "DESI CURRIES & HALEEM",
    items: [
      { name: "Mutton Haleem", price: "$21.99", desc: "Tender mutton slow-cooked with wheat & lentils into a deeply flavorful, hearty haleem, topped with fried onions & ginger. 0.55 lb meat · 50–56g protein.", img: "/images/menu2/haleem.jpg" },
      { name: "Chicken Haleem", price: "$21.99", desc: "Slow-cooked chicken, wheat & lentils stirred into a thick, hearty stew, topped with fried onions, ginger & lemon. 0.55 lb meat · 50–56g protein.", img: "/images/menu1/Chicken Haleem.jpg" },
      { name: "Chilli Chicken", price: "$21.99", desc: "Crispy halal chicken tossed in a fiery Indo-Chinese chilli sauce with bell peppers, onions & green chilli. Served with boiled rice. 0.99 lb meat · 101g protein.", img: "/images/menu1/Chilli Chicken.jpg" },
      { name: "Chicken Tikka Masala", price: "$21.99", desc: "Smoky grilled chicken tikka in a creamy, spiced tomato masala. 0.55 lb meat · 56g protein.", img: "/images/menu2/tikka-masala.jpg" },
      { name: "Palak Paneer", price: "$17.99", desc: "Fresh paneer in silky spiced spinach, finished with cream. Vegetarian.", img: "/images/menu2/palak-paneer.jpg" },
      { name: "Daal Makhni", price: "$17.99", desc: "Black lentils simmered low and slow with butter & cream. Silky, smoky comfort. Vegetarian.", img: "/images/menu1/Daal Makhni.jpg" },
      { name: "Daal Tarka", price: "$17.99", desc: "Yellow lentils finished with a sizzling garlic, cumin & red chilli tarka. Vegetarian.", img: "/images/menu2/daal.jpg" },
      { name: "Shahi Paneer", price: "$17.99", desc: "Soft paneer cubes in a royal, creamy cashew-tomato gravy. Rich and mildly spiced. Vegetarian." },
      { name: "Lahori Channa Masala", price: "$17.99", desc: "Chickpeas slow-cooked Lahori-style in a tangy, spiced onion-tomato masala. Vegetarian.", img: "/images/menu1/Lahori Channay.jpg" },
      { name: "Chicken Palak Gosht", price: "$21.99", desc: "Tender halal chicken slow-cooked with fresh spinach, garlic, ginger & warm spices into a rich, earthy curry.", img: "/images/menu1/Palak Ghosht.jpg" },
      { name: "Beef Haleem", price: "$21.99", desc: "Beef, wheat & lentils slow-cooked for hours into a rich, comforting stew, topped with fried onions & ginger. 0.55 lb meat · 50–56g protein.", img: "/images/menu1/Beef Haleem.jpg" },
      { name: "Beef Palak Gosht", price: "$21.99", desc: "Tender halal beef slow-cooked with fresh spinach, garlic, ginger & warm spices into a rich, earthy curry.", img: "/images/menu2/palak-gosht.jpg" },
      { name: "Butter Chicken", price: "$21.99", desc: "Charcoal-grilled halal chicken simmered in a velvety tomato, butter & cream sauce. Mild and rich. 0.55 lb meat · 56g protein.", img: "/images/menu2/butter-chicken.jpg" },
      { name: "Mutton Palak Gosht", price: "$21.99", desc: "Tender halal mutton slow-cooked with fresh spinach, garlic, ginger & warm spices into a rich, earthy curry.", img: "/images/menu1/Palak Ghosht.jpg" },
    ],
  },
  {
    id: "rolls",
    title: "ROLLS",
    items: [
      { name: "Chicken Seekh Kabab Roll", price: "$16.99", desc: "Juicy charcoal-grilled chicken seekh kabab rolled with onion, lettuce & mint chutney. A Tribe favorite. 0.33 lb meat · 26g protein.", img: "/images/menu1/Chicken Tikka Paratha Roll.jpg" },
      { name: "Paneer Roll", price: "$16.99", desc: "Spiced grilled paneer rolled up warm with fresh veggies & mint chutney. Vegetarian." },
      { name: "Chicken Tikka Boti Roll", price: "$18.99", desc: "Smoky charcoal-grilled chicken tikka rolled up warm with lettuce, onion & mint chutney. 0.60 lb meat · 61g protein.", img: "/images/menu1/Chicken Tikka Paratha Roll.jpg" },
      { name: "Chicken Malai Boti Roll", price: "$18.99", desc: "Creamy, mild malai boti off the charcoal grill, rolled up warm with lettuce, onion & mint chutney. 0.60 lb meat · 61g protein.", img: "/images/menu1/Malai Boti Paratha Roll.jpg" },
    ],
  },
  {
    id: "biryani-pulao",
    title: "BIRYANI & PULAO",
    items: [
      { name: "Beef Tehari", price: "$22.00", desc: "Bengali-style beef tehari: tender beef cooked into fragrant, mustard-oil spiced rice. 0.77 lb meat · 70g protein.", img: "/images/menu2/beef-tehari.jpg" },
      { name: "Chicken Over Rice", price: "$13.99", desc: "Halal street-cart favorite: grilled chicken over seasoned rice with salad, white sauce & hot sauce. 0.88 lb meat · 80g protein." },
      { name: "Chicken Biryani", price: "$18.99", desc: "Our best-selling biryani: spiced halal chicken layered with fragrant long-grain rice, saffron & fried onions. 1.43 lb with bone · 98g protein.", img: "/images/menu2/chicken-biryani-enhanced.jpg" },
      { name: "Beef Biryani", price: "$25.99", desc: "Slow-cooked halal beef layered with aromatic spiced rice and caramelized onions. 0.77 lb meat · 70g protein.", img: "/images/menu2/biryani-beef.jpg" },
      { name: "Roast Pulao", price: "$18.00", desc: "Bengali wedding-style roast chicken over buttery, aromatic pulao. Rich, festive & comforting. 0.55 lb with bone · 38g protein.", img: "/images/menu2/roast-pulao.jpg" },
      { name: "Goat Biryani", price: "$24.99", desc: "Tender halal goat layered with fragrant spiced rice, fried onions & fresh herbs. 0.77 lb with bone · 54g protein.", img: "/images/menu2/biryani-mutton.jpg" },
      { name: "Lamb Shank Pulao", price: "$31.99", desc: "Our signature: a fall-off-the-bone lamb shank on Kabuli pulao with sweet raisins & carrots, slow-cooked over charcoal. 1.48 lb with bone · 89g protein.", img: "/images/menu2/lamb-shank.jpg" },
      { name: "Veggie Biryani", price: "$18.99", desc: "Fragrant spiced rice layered with garden vegetables, herbs & fried onions. 100% vegetarian.", img: "/images/menu2/veg-biryani.jpg" },
      { name: "Kachi Biryani", price: "$26.00", desc: "Marinated meat and rice slow-cooked together dum-style in a sealed pot. Deep, aromatic, unforgettable. 0.77 lb with bone · 54g protein.", img: "/images/menu2/kachi-biryani.jpg" },
    ],
  },
  {
    id: "tlt-special-bbq",
    title: "TLT SPECIAL BBQ",
    items: [
      { name: "Mix Grill Platter (Serves 2–4)", price: "$64.99", desc: "Charcoal-grilled feast: 8 malai boti, 8 chicken tikka boti, 3 chicken seekh kabab & 2 tandoori chicken. Serves 2–4. 3.86 lb meat · 334g protein.", img: "/images/menu2/bbq-platter-sizzling.jpg" },
      { name: "Chicken Chapli Kabab (3 Pc)", price: "$17.99", desc: "Peshawari-style flat chicken kababs packed with herbs and crushed spices, crisp at the edges. 0.99 lb meat · 78g protein.", img: "/images/menu1/Chicken Chapli Kabab.jpg" },
      { name: "Chicken Seekh Kabab (3 Pc)", price: "$17.99", desc: "Three skewers of spiced minced chicken, hand-pressed and grilled over charcoal. Juicy, smoky, addictive. 0.99 lb meat · 78g protein.", img: "/images/menu2/seekh.jpg" },
      { name: "Tandoori Chicken (2 Pc)", price: "$16.99", desc: "Bone-in chicken marinated in yogurt & tandoori spices, fire-grilled until smoky and tender. 1.10 lb with bone · 75g protein.", img: "/images/menu2/tandoori.jpg" },
      { name: "Chicken Malai Boti (8 Pc)", price: "$17.99", desc: "Juicy boneless chicken in a creamy, mild malai marinade, charred over open fire. 0.88 lb meat · 90g protein.", img: "/images/menu2/malai.jpg" },
      { name: "Tandoori Chicken (Full, 4 Pc)", price: "$30.99", desc: "A full order of bone-in tandoori chicken, yogurt-marinated and charred over real charcoal. 2.20 lb with bone · 150g protein.", img: "/images/menu2/img-tandoori.jpg" },
      { name: "Chicken Tikka Boti (8 Pc)", price: "$17.99", desc: "Smoky boneless chicken tikka, marinated in red spices and grilled over real charcoal. 0.88 lb meat · 90g protein.", img: "/images/menu2/tikka.jpg" },
      { name: "Chicken Seekh Kabab (1 Skewer)", price: "$5.99", desc: "Spiced minced chicken hand-pressed onto skewers and grilled over charcoal. Juicy, smoky, addictive. 0.33 lb meat · 26g protein.", img: "/images/menu2/img-seekh.jpg" },
      { name: "Jumbo Mix Grill (Serves 4–6)", price: "$103.99", desc: "The big one: 12 malai boti, 12 chicken tikka boti, 4 seekh kabab, 3 tandoori chicken & 3 chapli kabab, all off the charcoal grill. Serves 4–6. 6.61 lb meat · 565g protein.", img: "/images/menu2/bbq-full.jpg" },
    ],
  },
  {
    id: "fresh-naan-roti",
    title: "FRESH NAAN & ROTI",
    items: [
      { name: "Tandoori Roti", price: "$3.99", desc: "Whole-wheat flatbread baked fresh in the tandoor.", img: "/images/menu2/naan.jpg" },
      { name: "Garlic Naan", price: "$4.99", desc: "Fresh tandoor naan brushed with garlic & butter.", img: "/images/menu1/Garlic Naan.jpg" },
      { name: "Plain Naan", price: "$3.99", desc: "Soft, fluffy naan baked fresh in the tandoor.", img: "/images/menu1/Simple Naan.jpg" },
      { name: "Sesame Naan", price: "$4.99", desc: "Fresh tandoor naan topped with toasted sesame seeds.", img: "/images/menu1/Sesame Naan.jpg" },
    ],
  },
  {
    id: "12-meal-box",
    title: "$12 MEAL BOX",
    items: [
      { name: "Chicken Biryani & Side Salad", price: "$12.00", desc: "Our best-selling biryani: spiced halal chicken layered with fragrant long-grain rice, saffron & fried onions. Served with side salad.", img: "/images/menu2/chicken-biryani-enhanced.jpg" },
      { name: "Roast Pulao, Rice & Side Salad", price: "$12.00", desc: "Bengali wedding-style roast chicken over buttery, aromatic pulao. Rich, festive & comforting. Served with side of rice and salad.", img: "/images/menu2/roast-pulao.jpg" },
      { name: "Zinger Burger With Curly Fries", price: "$12.00", desc: "Crispy, spicy fried chicken fillet with lettuce & creamy sauce on a soft bun. The halal fast-food legend.", img: "/images/menu1/Zinger Burger.jpg" },
    ],
  },
  {
    id: "karahi",
    title: "KARAHI",
    items: [
      { name: "Beef Karahi", price: "$23.99", desc: "Halal beef slow-cooked to order in the karahi with tomato, ginger & green chilli for a rich, bold gravy. 0.77 lb meat · 70g protein.", img: "/images/menu2/karahi-beef.jpg" },
      { name: "Chicken Karahi", price: "$23.99", desc: "Halal chicken cooked fresh in the iron karahi with tomato, ginger, garlic & green chilli. A Pakistani classic. 1.43 lb with bone · 98g protein.", img: "/images/menu2/karahi-chicken.jpg" },
      { name: "Goat Karahi", price: "$25.99", desc: "Tender halal goat cooked to order in a sizzling iron karahi with tomato, ginger, green chilli & fresh spices. 0.77 lb with bone · 54g protein.", img: "/images/menu2/karahi-mutton.jpg" },
    ],
  },
  {
    id: "desserts",
    title: "DESSERTS",
    items: [
      { name: "Kheer", price: "$6.99", desc: "Creamy, slow-cooked rice pudding topped with pistachio.", img: "/images/menu2/kheer.jpg" },
      { name: "Gulab Jamun (3 Pc)", price: "$6.99", desc: "Three soft, warm milk dumplings soaked in fragrant sugar syrup.", img: "/images/menu2/gulab-jamun.jpg" },
    ],
  },
  {
    id: "tlt-special-bengali-dishes",
    title: "TLT SPECIAL BENGALI DISHES",
    items: [
      { name: "Mrigal Fish Fried", price: "$15.00", desc: "Bengali-style mrigal (rohu family) fish marinated in turmeric, chilli & mustard oil, then fried until crispy and golden.", img: "/images/menu2/mrigal-fried.jpg" },
      { name: "Mrigal Fish Grilled", price: "$22.00", desc: "Bengali-style mrigal fish marinated in turmeric, chilli, garlic & mustard oil, then grilled with a smoky char.", img: "/images/menu2/mrigal-grilled.jpg" },
      { name: "Beef Tehari", price: "$22.00", desc: "Bengali-style beef tehari: tender beef cooked into fragrant, mustard-oil spiced rice. 0.77 lb meat · 70g protein.", img: "/images/menu2/beef-tehari.jpg" },
      { name: "Hilsa Fish Fried (3 Pc)", price: "$30.00", desc: "Bengali-style ilish (hilsa), the king of Bengali fish. Marinated in turmeric, chilli & mustard oil, then fried until golden. 3 pieces.", img: "/images/menu2/hilsa.jpg" },
      { name: "Roast Pulao", price: "$18.00", desc: "Bengali wedding-style roast chicken over buttery, aromatic pulao. Rich, festive & comforting. 0.55 lb with bone · 38g protein.", img: "/images/menu2/roast-pulao.jpg" },
      { name: "Kachi Biryani", price: "$26.00", desc: "Marinated meat and rice slow-cooked together dum-style in a sealed pot. Deep, aromatic, unforgettable. 0.77 lb with bone · 54g protein.", img: "/images/menu2/kachi-biryani.jpg" },
    ],
  },
  {
    id: "drinks",
    title: "DRINKS",
    items: [
      { name: "Salty Lassi", price: "$7.99", desc: "Traditional savory yogurt lassi, lightly salted. Cools down any spice." },
      { name: "Mango Lassi", price: "$6.99", desc: "Thick, chilled yogurt shake blended with sweet mango." },
      { name: "Doodh Patti Chai", price: "$3.99", desc: "Strong Pakistani milk tea, brewed rich and creamy.", img: "/images/menu2/chai-enhanced.jpg" },
      { name: "Diet Coke", price: "$2.50", desc: "Ice-cold Diet Coke, 12 oz can.", img: "/images/menu2/drinks.jpg" },
      { name: "Coca-Cola", price: "$2.50", desc: "Ice-cold Coca-Cola, 12 oz can.", img: "/images/menu2/drinks.jpg" },
      { name: "Bottled Water", price: "$1.99", desc: "Chilled bottled water." },
      { name: "Rooh Afza Lassi", price: "$7.99", desc: "Chilled, creamy yogurt lassi swirled with fragrant rose Rooh Afza. Pink, floral & refreshing." },
      { name: "Sweet Lassi", price: "$7.99", desc: "Classic chilled sweet yogurt lassi. Cool and refreshing." },
      { name: "Sprite", price: "$2.50", desc: "Ice-cold Sprite, 12 oz can.", img: "/images/menu2/drinks.jpg" },
    ],
  },
];
