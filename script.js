'use strict';

/* ─── Tamil Nadu Food Data ──────────────────────────────────── */
const FOODS = [

  /* ══ CHENNAI ══════════════════════════════════════════════ */
  {
    id: 1, city: "Chennai",
    name: "Chettinad Chicken Curry",
    category: "non-veg",
    desc: "Fiery, aromatic curry with freshly ground Chettinad spices — a bold South Indian classic.",
    fullDesc: "Chettinad Chicken Curry is the crown jewel of Tamil cuisine. Prepared with a masala of kalpasi (stone flower), marathi mokku, and freshly ground pepper, the curry is deep, complex and unmistakably bold. Served with rice, parotta or idiyappam, this dish defines the culinary heritage of the Chettinad region and is famous across Chennai's iconic restaurants.",
    price: 320, priceLabel: "₹320",
    restaurant: "Anjappar Chettinad Restaurant",
    location: "Anna Salai, Chennai",
    bestTime: "Lunch 12 PM – 3 PM",
    mustTry: "Chettinad Chicken Curry with parotta",
    tags: ["Non-Veg", "Spicy", "Traditional", "Chettinad"],
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&q=80"
  },
  {
    id: 2, city: "Chennai",
    name: "Idli & Sambar",
    category: "veg",
    desc: "Pillowy steamed rice cakes with tangy lentil sambar — Chennai's beloved breakfast institution.",
    fullDesc: "No breakfast in Chennai is complete without idli and sambar. The idlis at Saravana Bhavan are legendarily soft, made from perfectly fermented batter. The sambar — loaded with pearl onions, tomatoes and tamarind — is a meal in itself. Served with coconut chutney and the iconic red tomato chutney, this dish is timeless.",
    price: 60, priceLabel: "₹60",
    restaurant: "Saravana Bhavan",
    location: "T. Nagar, Chennai",
    bestTime: "Morning 6 AM – 11 AM",
    mustTry: "Mini idli with sambar & 3 chutneys",
    tags: ["Veg", "Breakfast", "Iconic", "Budget Friendly"],
    img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=700&q=80"
  },
  {
    id: 3, city: "Chennai",
    name: "Chennai Prawn Biryani",
    category: "non-veg",
    desc: "Fragrant basmati rice cooked with jumbo prawns in coastal spices — a seafood lover's dream.",
    fullDesc: "Chennai's coastal identity shines in its Prawn Biryani. Large, fresh prawns are marinated with coconut milk, fried onions and a special biryani masala before being layered with long-grain basmati and slow-cooked on dum. The result is a luxurious, ocean-kissed biryani unlike any inland version.",
    price: 380, priceLabel: "₹380",
    restaurant: "Buhari Hotel",
    location: "Anna Salai, Chennai",
    bestTime: "Lunch & Dinner",
    mustTry: "Prawn Biryani with raita & salna",
    tags: ["Non-Veg", "Seafood", "Biryani", "Coastal"],
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1630851840633-f96999247032?w=700&q=80"
  },
  {
    id: 4, city: "Chennai",
    name: "Filter Coffee",
    category: "drinks",
    desc: "Strong decoction blended with hot frothy milk — poured elegantly between tumbler and davara.",
    fullDesc: "Chennai's filter coffee is an institution. Dark-roasted Arabica-Robusta blend dripped through a brass filter, mixed with full-fat boiled milk and aerated by pouring between a steel tumbler and davara. The frothy, caramel-brown result is deeply satisfying. Available at every mess and roadside stall from 5 AM.",
    price: 25, priceLabel: "₹25",
    restaurant: "Saravana Bhavan",
    location: "T. Nagar, Chennai",
    bestTime: "Morning 5 AM – 10 AM",
    mustTry: "Double decoction filter coffee",
    tags: ["Drinks", "Iconic", "Breakfast", "Classic"],
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80"
  },
  {
    id: 5, city: "Chennai",
    name: "Marina Beach Sundal",
    category: "snacks",
    desc: "Steamed chickpeas tempered with mustard, curry leaves and grated coconut — classic beach snack.",
    fullDesc: "Marina Beach sundal is one of Chennai's most beloved street foods. Vendors set up stalls along the world's second-longest beach selling freshly made sundal in newspaper cones. Boiled legumes are tempered with mustard seeds, dried chilli, curry leaves and fresh coconut. Chickpea, black-eyed pea and white pea varieties are all popular.",
    price: 20, priceLabel: "₹20",
    restaurant: "Marina Beach Vendors",
    location: "Marina Beach, Chennai",
    bestTime: "Evening 4 PM – 8 PM",
    mustTry: "Konda Kadalai Sundal at Marina Beach",
    tags: ["Veg", "Snack", "Beach Food", "Healthy"],
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80"
  },

  /* ══ MADURAI ══════════════════════════════════════════════ */
  {
    id: 6, city: "Madurai",
    name: "Jigarthanda",
    category: "drinks",
    desc: "Madurai's iconic chilled drink with milk, almond gum, nannari syrup & ice cream — a summer legend.",
    fullDesc: "Jigarthanda (literally 'cool heart') is Madurai's most beloved beverage. Prepared with full-fat milk reduced to a creamy consistency, combined with nannari (sarsaparilla) syrup, China grass jelly, almond gum (badam pisin), and topped with a generous scoop of ice cream. The drink is uniquely Madurai — you won't find its authentic version anywhere else in the world.",
    price: 80, priceLabel: "₹80",
    restaurant: "Famous Jigarthanda",
    location: "East Masi Street, Madurai",
    bestTime: "Afternoons, 2 PM – 8 PM",
    mustTry: "Original Jigarthanda with extra ice cream",
    tags: ["Iconic", "Summer Special", "Street Food", "Must Try"],
    img: "https://images.unsplash.com/photo-1541658016709-82835474ad98?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1470338745628-171cf53de3a8?w=700&q=80"
  },
  {
    id: 7, city: "Madurai",
    name: "Kari Dosa",
    category: "non-veg",
    desc: "Crispy dosa stuffed with spiced minced mutton keema — a non-veg dosa that Madurai does best.",
    fullDesc: "Kari Dosa is a Madurai specialty where a thin, crispy rice crepe is filled with a flavourful minced mutton (kari) stuffing cooked with onions, red chillies, fennel and South Indian spices. Served piping hot with a fiery red chutney, it is a carnivore's dream and a true Madurai original.",
    price: 120, priceLabel: "₹120",
    restaurant: "Murugan Idli Shop",
    location: "Simmakkal, Madurai",
    bestTime: "Morning 7 AM – 11 AM",
    mustTry: "Kari Dosa with coconut chutney & sambar",
    tags: ["Non-Veg", "Breakfast", "Madurai Special", "Spicy"],
    img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=700&q=80"
  },
  {
    id: 8, city: "Madurai",
    name: "Madurai Mutton Biryani",
    category: "non-veg",
    desc: "Dum-cooked seeraga samba rice with tender mutton and whole spices — a royal Madurai feast.",
    fullDesc: "Madurai Mutton Biryani uses the short-grain seeraga samba rice (not basmati) which absorbs spices beautifully. The mutton is marinated with freshly ground spices, cooked in a heavy vessel with the rice and sealed for dum. Served with raita, dalcha and brinjal curry, it is redder and spicier than most biryanis.",
    price: 250, priceLabel: "₹250",
    restaurant: "Nandu Mess",
    location: "Kalavasal, Madurai",
    bestTime: "Lunch 12 PM – 3 PM",
    mustTry: "Mutton Biryani with bone piece & dalcha",
    tags: ["Non-Veg", "Lunch", "Spicy", "Traditional"],
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1630851840633-f96999247032?w=700&q=80"
  },
  {
    id: 9, city: "Madurai",
    name: "Parotta & Salna",
    category: "non-veg",
    desc: "Flaky layered flatbread with rich aromatic salna curry — Madurai's legendary midnight street food.",
    fullDesc: "Parotta is a multi-layered flatbread made from maida, beaten until flaky and fluffy. In Madurai, it is always paired with Salna — a thin, spiced gravy made with tomatoes, coconut, and whole spices. The combo can be had with chicken, mutton or an egg, and is the quintessential Madurai midnight meal.",
    price: 100, priceLabel: "₹100",
    restaurant: "Amma Mess",
    location: "Near Periyar Bus Stand, Madurai",
    bestTime: "Night 8 PM – 2 AM",
    mustTry: "Kothu Parotta with egg salna",
    tags: ["Non-Veg", "Street Food", "Late Night", "Spicy"],
    img: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700&q=80"
  },
  {
    id: 10, city: "Madurai",
    name: "Thaen Mittai",
    category: "snacks",
    desc: "Rose-tinted honey-sweet sugar candy balls — a nostalgic Madurai childhood treat sold at temples.",
    fullDesc: "Thaen Mittai (honey sweets) are small, round, glossy sugar candy balls flavoured with rose water and coloured pink. Made by boiling sugar to the hard-crack stage, they melt on the tongue in a burst of sweetness. An iconic Madurai street sweet sold near the Meenakshi Amman Temple.",
    price: 10, priceLabel: "₹10",
    restaurant: "Temple Street Vendors",
    location: "North Chitrai Street, Madurai",
    bestTime: "All day",
    mustTry: "Assorted coloured Thaen Mittai",
    tags: ["Veg", "Sweet", "Snack", "Street Food"],
    img: "https://images.unsplash.com/photo-1582819509237-d5b75f20ff7a?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=700&q=80"
  },
  {
    id: 11, city: "Madurai",
    name: "Nannari Sherbet",
    category: "drinks",
    desc: "A cooling herbal sarsaparilla drink with lime and rose syrup — summer bliss in a glass.",
    fullDesc: "Nannari (sarsaparilla) sherbet is a traditional Tamil summer coolant made by boiling dried roots of Hemidesmus indicus to extract a fragrant, earthy syrup. Mixed with water, lime juice and rose syrup, served chilled. The drink has medicinal cooling properties and is beloved across Tamil Nadu in summer.",
    price: 30, priceLabel: "₹30",
    restaurant: "Meenakshi Juice Shop",
    location: "Meenakshi Temple Road, Madurai",
    bestTime: "Afternoons",
    mustTry: "Nannari Sherbet with basil seeds",
    tags: ["Drinks", "Herbal", "Summer Special", "Veg"],
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1560526860-1f0e56046c85?w=700&q=80"
  },

  /* ══ COIMBATORE ═══════════════════════════════════════════ */
  {
    id: 12, city: "Coimbatore",
    name: "Coimbatore Salna",
    category: "non-veg",
    desc: "A thin, fragrant meat gravy paired with parotta or idiyappam — the street food pride of Coimbatore.",
    fullDesc: "Coimbatore's salna is lighter and more aromatic than Madurai's version, featuring a coconut-tomato base with fennel and star anise. Usually served with fresh-off-the-griddle parotta or delicate idiyappam, this dish is a staple at every roadside mess in the city.",
    price: 80, priceLabel: "₹80",
    restaurant: "Annamalai Hotel",
    location: "RS Puram, Coimbatore",
    bestTime: "Morning & Dinner",
    mustTry: "Salna with crispy parotta",
    tags: ["Non-Veg", "Street Food", "Breakfast", "Local Favourite"],
    img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=700&q=80"
  },
  {
    id: 13, city: "Coimbatore",
    name: "Kavuni Arisi Halwa",
    category: "snacks",
    desc: "Black glutinous rice pudding sweetened with jaggery and coconut — a rare, rich Coimbatore dessert.",
    fullDesc: "Kavuni Arisi (black glutinous rice) halwa is a traditional Chettinad-influenced sweet popular in Coimbatore. The rice is soaked overnight, cooked to a sticky, dark purple mass with jaggery and ghee, and garnished with cashews and coconut. Dense, deeply flavoured and completely unique.",
    price: 60, priceLabel: "₹60",
    restaurant: "Sree Annapoorna Sweets",
    location: "Gandhipuram, Coimbatore",
    bestTime: "Evening 4 PM – 8 PM",
    mustTry: "Kavuni Arisi Halwa fresh from the tray",
    tags: ["Veg", "Sweet", "Traditional", "Rare"],
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=700&q=80"
  },
  {
    id: 14, city: "Coimbatore",
    name: "Chicken 65",
    category: "non-veg",
    desc: "Crispy, fiery deep-fried chicken marinated in yogurt and red chillies — Tamil Nadu's iconic starter.",
    fullDesc: "Coimbatore's Chicken 65 is spicier and crunchier than most. Small bone-in pieces are marinated in a blend of red chilli paste, ginger-garlic, yogurt and spices, then deep-fried to a dark crimson crunch. Served with onion rings and a squeeze of lime. Every restaurant in Coimbatore has its own signature version.",
    price: 200, priceLabel: "₹200",
    restaurant: "Hotel Annamalai",
    location: "Nehru Street, Coimbatore",
    bestTime: "Lunch & Dinner",
    mustTry: "Bone-in Chicken 65 with lime",
    tags: ["Non-Veg", "Starter", "Spicy", "Iconic"],
    img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=80"
  },
  {
    id: 15, city: "Coimbatore",
    name: "Paal Payasam",
    category: "snacks",
    desc: "Creamy rice pudding simmered in full-fat milk with cardamom, saffron and nuts — pure comfort.",
    fullDesc: "Paal Payasam (rice kheer) is Tamil Nadu's most cherished dessert, offered as prasadam in temples and served at every feast. Rice is cooked slowly in full-fat cow's milk until it thickens, sweetened with sugar and flavoured with cardamom, saffron and rose water. Topped with fried cashews and raisins.",
    price: 60, priceLabel: "₹60",
    restaurant: "Sree Annapoorna",
    location: "Gandhipuram, Coimbatore",
    bestTime: "Afternoon & Dinner",
    mustTry: "Warm Paal Payasam with extra cashews",
    tags: ["Veg", "Sweet", "Dessert", "Traditional"],
    img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80"
  },

  /* ══ TRICHY ═══════════════════════════════════════════════ */
  {
    id: 16, city: "Trichy",
    name: "Srirangam Puliyodharai",
    category: "veg",
    desc: "Temple tamarind rice from Srirangam — tangy, spiced and sanctified with turmeric and sesame.",
    fullDesc: "Puliyodharai (tamarind rice) made at the Srirangam Ranganathaswamy Temple is considered prasadam and is legendary across Tamil Nadu. Cooked rice is mixed with a thick paste of tamarind, sesame seeds, dry red chillies and peanuts. The temple version has an unmatched depth of flavour, available in the temple stalls and nearby eateries.",
    price: 40, priceLabel: "₹40",
    restaurant: "Temple Prasadam Stall",
    location: "Srirangam Temple, Trichy",
    bestTime: "Morning after puja",
    mustTry: "Puliyodharai with pappad",
    tags: ["Veg", "Temple Food", "Traditional", "Budget"],
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&q=80"
  },
  {
    id: 17, city: "Trichy",
    name: "Trichy Mutton Chops",
    category: "non-veg",
    desc: "Tender mutton ribs slow-cooked in a dry spice rub — smoky, aromatic and impossible to resist.",
    fullDesc: "Trichy's mutton chops are slow-cooked on a flat tawa with freshly ground pepper, fennel seeds and dried chilli. The meat falls off the bone after being simmered in masala and then finished dry on the griddle. Served alongside parotta or rice with a raw onion salad.",
    price: 220, priceLabel: "₹220",
    restaurant: "Ponni's Mess",
    location: "Thillai Nagar, Trichy",
    bestTime: "Dinner 7 PM – 11 PM",
    mustTry: "Mutton Chops with parotta & raw onion",
    tags: ["Non-Veg", "Dry Fry", "Spicy", "Late Night"],
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=700&q=80"
  },

  /* ══ THANJAVUR ════════════════════════════════════════════ */
  {
    id: 18, city: "Thanjavur",
    name: "Sakkarai Pongal",
    category: "veg",
    desc: "Sweet rice porridge with jaggery, ghee and cashews — a temple city offering as comforting as it gets.",
    fullDesc: "Sweet Pongal (Sakkarai Pongal) from Thanjavur is made with the region's famous Ponni rice, cooked with jaggery, cardamom, cashews, raisins and a generous pour of desi ghee. The Thanjavur Brihadeeswarar Temple version is distributed as prasadam and is considered the gold standard across Tamil Nadu.",
    price: 50, priceLabel: "₹50",
    restaurant: "Sri Bhojanalayas",
    location: "Near Big Temple, Thanjavur",
    bestTime: "Morning 8 AM – 12 PM",
    mustTry: "Sakkarai Pongal with extra ghee",
    tags: ["Veg", "Sweet", "Temple Food", "Traditional"],
    img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80"
  },
  {
    id: 19, city: "Thanjavur",
    name: "Kaveri Crab Masala",
    category: "non-veg",
    desc: "Fresh Kaveri delta crabs cooked in a bold coconut-chilli masala — a Thanjavur delta specialty.",
    fullDesc: "Thanjavur, sitting in the Kaveri delta, has access to some of the freshest freshwater and coastal crabs in Tamil Nadu. The crab masala here is cooked with freshly grated coconut, tomatoes, whole spices and chillies until the shell turns deep orange and the masala clings to every crevice.",
    price: 350, priceLabel: "₹350",
    restaurant: "Sathya Restaurant",
    location: "Medical College Road, Thanjavur",
    bestTime: "Lunch & Dinner",
    mustTry: "Crab Masala with steamed Ponni rice",
    tags: ["Non-Veg", "Seafood", "Delta Special", "Spicy"],
    img: "https://images.unsplash.com/photo-1559742811-822873691df8?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=80"
  },

  /* ══ SALEM ════════════════════════════════════════════════ */
  {
    id: 20, city: "Salem",
    name: "Mutton Kola Urundai Curry",
    category: "non-veg",
    desc: "Robust mutton curry with spiced meatballs in a rich, dark Kongu Nadu gravy — Salem's signature.",
    fullDesc: "Salem's mutton curry stands out for its inclusion of kola urundai (spiced mutton meatballs) simmered in a dark, aromatic gravy made with black pepper, coriander, tomatoes and freshly ground spices. The region's Kongu Nadu culinary tradition gives it a unique depth.",
    price: 280, priceLabel: "₹280",
    restaurant: "Hotel Sapphire",
    location: "Cherry Road, Salem",
    bestTime: "Lunch 12 PM – 3 PM",
    mustTry: "Mutton Kola Urundai Curry with rice",
    tags: ["Non-Veg", "Kongu Nadu", "Spicy", "Traditional"],
    img: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700&q=80"
  },
  {
    id: 21, city: "Salem",
    name: "Onion Samosa",
    category: "snacks",
    desc: "Crispy pastry filled with spicy onion and fennel stuffing — a Salem tea-time staple.",
    fullDesc: "Salem's version of samosa forgoes potato in favour of a sharp, spicy onion and fennel seed filling, fried in small triangular pockets of maida. Crunchy, peppery and addictive, they are sold at every bakery and tea shop in the city and pair perfectly with strong milky tea.",
    price: 10, priceLabel: "₹10",
    restaurant: "Sri Murugan Bakery",
    location: "Four Roads Junction, Salem",
    bestTime: "Evening 4 PM – 7 PM",
    mustTry: "Onion Samosa with green chutney",
    tags: ["Veg", "Snack", "Tea Time", "Budget"],
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=700&q=80"
  },

  /* ══ TIRUNELVELI ══════════════════════════════════════════ */
  {
    id: 22, city: "Tirunelveli",
    name: "Tirunelveli Halwa",
    category: "snacks",
    desc: "Translucent, ghee-soaked wheat halwa — the most famous sweet of Tamil Nadu, made by candlelight.",
    fullDesc: "Tirunelveli Halwa is made exclusively with Thamirabarani river water. Whole wheat is soaked, ground, strained and cooked for hours with sugar, ghee and cardamom until it turns translucent amber. Iruttu Kadai (the dark shop) sells it by candlelight and is legendary across South India.",
    price: 30, priceLabel: "₹30",
    restaurant: "Iruttu Kadai (Krishna Vilas)",
    location: "Junction Road, Tirunelveli",
    bestTime: "Evening 5 PM – 10 PM",
    mustTry: "Wheat Halwa from Iruttu Kadai",
    tags: ["Veg", "Sweet", "Iconic", "Must Try"],
    img: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700&q=80"
  },
  {
    id: 23, city: "Tirunelveli",
    name: "Idiyappam & Salna",
    category: "non-veg",
    desc: "Delicate rice noodle strings with a coconut-rich salna — a light, southern breakfast classic.",
    fullDesc: "Tirunelveli's salna is cooked with freshly ground coconut, tomatoes, whole garam masala and curry leaves, producing a thin but deeply flavourful gravy. Paired with idiyappam (rice string hoppers), this is a breakfast and dinner staple across the city with a subtle coconut-forward character.",
    price: 70, priceLabel: "₹70",
    restaurant: "Arasan Mess",
    location: "High Ground, Tirunelveli",
    bestTime: "Morning & Dinner",
    mustTry: "Idiyappam with salna & egg",
    tags: ["Non-Veg", "Breakfast", "Street Food", "Coconut Rich"],
    img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=700&q=80"
  },

  /* ══ CHETTINAD ════════════════════════════════════════════ */
  {
    id: 24, city: "Chettinad",
    name: "Kuzhi Paniyaram",
    category: "veg",
    desc: "Crispy-outside, fluffy-inside rice dumplings — a Chettinad breakfast staple in sweet & savoury forms.",
    fullDesc: "Kuzhi Paniyaram are small, round dumplings made from the same batter as idli/dosa, cooked in a special cast-iron pan with hemispherical moulds. In Chettinad, both sweet (with jaggery) and savoury (with onion and chilli tempering) versions are served together as breakfast.",
    price: 60, priceLabel: "₹60",
    restaurant: "Bangala Hotel",
    location: "Karaikudi, Chettinad",
    bestTime: "Morning 7 AM – 11 AM",
    mustTry: "Both sweet & savoury paniyaram together",
    tags: ["Veg", "Breakfast", "Chettinad", "Traditional"],
    img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700&q=80"
  },
  {
    id: 25, city: "Chettinad",
    name: "Nandu Rasam",
    category: "non-veg",
    desc: "Thin, peppery crab rasam bursting with the ocean's flavour — a unique Chettinad coastal treasure.",
    fullDesc: "Nandu (crab) Rasam is a thin, peppery broth made by boiling fresh crab claws with tamarind, tomatoes, black pepper, cumin and garlic. The crab imparts an intense, sweet-savoury depth to the rasam. Served as a starter to a full Chettinad meal or poured over steamed rice.",
    price: 150, priceLabel: "₹150",
    restaurant: "Visalam Hotel",
    location: "Kanadukathan, Chettinad",
    bestTime: "Lunch",
    mustTry: "Nandu Rasam over hot rice",
    tags: ["Non-Veg", "Seafood", "Chettinad", "Rare"],
    img: "https://images.unsplash.com/photo-1613844237701-8f3664fc2eff?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80"
  },
  {
    id: 26, city: "Chettinad",
    name: "Kavuni Arisi Sweet",
    category: "snacks",
    desc: "Sticky black rice pudding cooked in coconut milk and jaggery — a rare Chettinad dessert gem.",
    fullDesc: "Kavuni Arisi is a traditional Chettinad sweet made from black glutinous rice cooked in fresh coconut milk and sweetened with palm jaggery. Garnished with roasted cashews and cardamom, it has a striking purple-black colour and a rich, creamy flavour. Available at authentic Chettinad restaurants in Karaikudi.",
    price: 80, priceLabel: "₹80",
    restaurant: "Bangala Hotel",
    location: "Karaikudi, Chettinad",
    bestTime: "Afternoon & Dinner",
    mustTry: "Kavuni Arisi with fresh coconut cream",
    tags: ["Veg", "Sweet", "Chettinad", "Rare"],
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=700&q=80"
  },

  /* ══ KUMBAKONAM ═══════════════════════════════════════════ */
  {
    id: 27, city: "Kumbakonam",
    name: "Degree Coffee",
    category: "drinks",
    desc: "Exceptionally rich filter coffee made with pure cow milk — the gold standard of South Indian coffee.",
    fullDesc: "Kumbakonam Degree Coffee gets its name from the 'degree' (pure, undiluted) full-fat cow milk used. The coffee decoction is made from a premium blend of beans, mixed with the creamy milk and aerated to perfection. Served in a traditional steel tumbler-davara set, this is considered the finest filter coffee in all of India.",
    price: 30, priceLabel: "₹30",
    restaurant: "Sri Sarangapani Coffee Hotel",
    location: "Sarangapani Street, Kumbakonam",
    bestTime: "Morning 5 AM – 10 AM",
    mustTry: "Degree Coffee with no sugar",
    tags: ["Drinks", "Iconic", "Must Try", "Premium"],
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80"
  },
  {
    id: 28, city: "Kumbakonam",
    name: "Athirasam",
    category: "snacks",
    desc: "Deep-fried jaggery-rice sweet discs with a crispy crust and chewy centre — a festival favourite.",
    fullDesc: "Athirasam is a traditional Tamil sweet made from soaked raw rice ground with jaggery syrup, shaped into flat discs and deep-fried in ghee or oil. The exterior is golden-crispy while the interior remains soft and chewy. Kumbakonam, with its many temples, is the heartland of this ancient recipe.",
    price: 15, priceLabel: "₹15",
    restaurant: "Murugan Sweets",
    location: "Head Post Office Road, Kumbakonam",
    bestTime: "Festival season & mornings",
    mustTry: "Fresh hot Athirasam from the wok",
    tags: ["Veg", "Sweet", "Traditional", "Festival"],
    img: "https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1582819509237-d5b75f20ff7a?w=700&q=80"
  },

  /* ══ OOTY ═════════════════════════════════════════════════ */
  {
    id: 29, city: "Ooty",
    name: "Nilgiri Tea",
    category: "drinks",
    desc: "Light, golden, floral black tea from the misty Nilgiri hills — the world's finest orthodox tea.",
    fullDesc: "Nilgiri tea, grown at elevations above 1,000m in the Blue Mountains, is known for its bright colour, brisk flavour and mild floral aroma. Smooth and less tannic than Darjeeling. Sipped at the tea estates or from a roadside vendor overlooking the misty valleys, it is a transcendent experience.",
    price: 20, priceLabel: "₹20",
    restaurant: "Nilgiris Tea Estate Stalls",
    location: "Ooty Tea Gardens, Nilgiris",
    bestTime: "Morning & Evening",
    mustTry: "Orthodox Nilgiri black tea at sunrise",
    tags: ["Drinks", "Nilgiris", "Premium", "Iconic"],
    img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&q=80"
  },
  {
    id: 30, city: "Ooty",
    name: "Varkey Biscuit",
    category: "snacks",
    desc: "Flaky, buttery layered biscuit from the Nilgiris — a colonial-era snack now uniquely Ooty's own.",
    fullDesc: "Varkey is a traditional South Indian layered biscuit with a flaky, croissant-like texture, made from maida, butter and a touch of sugar. In Ooty, the Nilgiri bakeries have perfected this recipe over generations. It pairs beautifully with Nilgiri tea and is a beloved souvenir.",
    price: 20, priceLabel: "₹20",
    restaurant: "King Star Bakery",
    location: "Commercial Street, Ooty",
    bestTime: "Morning with tea",
    mustTry: "Varkey with Nilgiri Tea",
    tags: ["Veg", "Snack", "Bakery", "Nilgiris"],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=700&q=80"
  },
  {
    id: 31, city: "Ooty",
    name: "Ooty Homemade Chocolate",
    category: "snacks",
    desc: "Hand-crafted chocolates with cashew, almond and fruit fillings — Ooty's sweetest mountain souvenir.",
    fullDesc: "Ooty's cool climate has nurtured a thriving homemade chocolate industry since the colonial era. Local shops make fresh chocolates daily in dozens of flavours — pure dark, milk with cashews, fruit and nut, coffee crunch — all at incredibly affordable prices. Best eaten fresh in the cool mountain air.",
    price: 50, priceLabel: "₹50",
    restaurant: "King Star Chocolate Shop",
    location: "Ooty Market Road, Nilgiris",
    bestTime: "All day",
    mustTry: "Dark chocolate with cashew & fruit mix",
    tags: ["Veg", "Sweet", "Snack", "Souvenir"],
    img: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1582819509237-d5b75f20ff7a?w=700&q=80"
  },

  /* ══ RAMESWARAM ═══════════════════════════════════════════ */
  {
    id: 32, city: "Rameswaram",
    name: "Pamban Crab Curry",
    category: "non-veg",
    desc: "Fresh Pamban Channel crabs in a tangy, spiced tomato-coconut curry — straight from the sea.",
    fullDesc: "The crabs caught in the Pamban Channel near Rameswaram are famous for their sweet, firm flesh. Local fishermen sell them directly to small restaurants where they are cooked the same day in a fiery masala of tomatoes, coconut, red chillies and curry leaves. Eaten with hot rice in a small coastal shack.",
    price: 400, priceLabel: "₹400",
    restaurant: "Seashore Restaurant",
    location: "Near Pamban Bridge, Rameswaram",
    bestTime: "Lunch 11 AM – 2 PM",
    mustTry: "Pamban Crab Curry with steamed rice",
    tags: ["Non-Veg", "Seafood", "Coastal", "Fresh Catch"],
    img: "https://images.unsplash.com/photo-1559742811-822873691df8?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=80"
  },
  {
    id: 33, city: "Rameswaram",
    name: "Fresh Coconut Water",
    category: "drinks",
    desc: "Sweet tender coconut water from sea-air palm groves — the ultimate coastal hydration.",
    fullDesc: "Rameswaram's tender coconuts are smaller, sweeter and more fragrant than those found inland, thanks to the sea air and sandy soil. Vendors line the path to the Ramanathaswamy Temple selling fresh coconuts chopped open with a machete. The water is clear, slightly sweet and deeply refreshing.",
    price: 30, priceLabel: "₹30",
    restaurant: "Temple Road Vendors",
    location: "Ramanathaswamy Temple Road, Rameswaram",
    bestTime: "All day",
    mustTry: "Fresh coconut water + scrape the flesh",
    tags: ["Drinks", "Veg", "Natural", "Coastal"],
    img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=700&q=80"
  },

  /* ══ PONDICHERRY ══════════════════════════════════════════ */
  {
    id: 34, city: "Pondicherry",
    name: "French Crepes",
    category: "veg",
    desc: "French-style thin crepes with sweet or savoury fillings — a Franco-Tamil fusion on the Promenade.",
    fullDesc: "Pondicherry's French Quarter is dotted with charming cafés serving authentic Breton-style crepes and buckwheat galettes. Both sweet versions (with Nutella, banana or jam) and savoury galettes (with eggs, cheese and ham) are available. Best enjoyed at a pavement café on Mission Street.",
    price: 150, priceLabel: "₹150",
    restaurant: "Le Café",
    location: "Goubert Avenue, Pondicherry",
    bestTime: "Breakfast & Brunch",
    mustTry: "Nutella banana crepe at the Promenade",
    tags: ["Veg", "French Fusion", "Breakfast", "Unique"],
    img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=700&q=80"
  },
  {
    id: 35, city: "Pondicherry",
    name: "Pondicherry Fish Curry",
    category: "non-veg",
    desc: "Tangy coconut-based fish curry with a French-Tamil twist — Pondicherry's unique coastal style.",
    fullDesc: "Pondicherry's fish curry blends Tamil and French culinary traditions. The curry base is made with coconut milk, tamarind and a mild chilli paste, with fresh mackerel or red snapper from the Bay of Bengal. Some restaurants add French herbs to the gravy. Served with steamed rice or baguette.",
    price: 280, priceLabel: "₹280",
    restaurant: "Café des Arts",
    location: "Romain Rolland Street, Pondicherry",
    bestTime: "Lunch & Dinner",
    mustTry: "Fish Curry with baguette",
    tags: ["Non-Veg", "Seafood", "French Fusion", "Coastal"],
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=80"
  },

  /* ══ KANYAKUMARI ══════════════════════════════════════════ */
  {
    id: 36, city: "Kanyakumari",
    name: "Kanyakumari Fish Fry",
    category: "non-veg",
    desc: "Crispy golden-fried fresh catch from where three seas meet — seasoned with coastal spices.",
    fullDesc: "At the tip of India where three seas converge, the fish caught daily are exceptionally fresh. Kanyakumari's fish fry uses the morning's catch — usually seer fish, pomfret or red snapper — coated in a dry spice mix of red chilli, turmeric and fennel, then shallow-fried until golden.",
    price: 200, priceLabel: "₹200",
    restaurant: "Sri Murugan Restaurant",
    location: "Beach Road, Kanyakumari",
    bestTime: "Lunch 11 AM – 2 PM",
    mustTry: "Seer Fish Fry with lemon rice",
    tags: ["Non-Veg", "Seafood", "Tip of India", "Coastal"],
    img: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=700&q=80"
  },
  {
    id: 37, city: "Kanyakumari",
    name: "Banana Halwa",
    category: "snacks",
    desc: "Rich, dense halwa made from Nendran bananas — a sweet Kanyakumari specialty.",
    fullDesc: "Kanyakumari's Banana Halwa is made from the fat, starchy Nendran banana variety grown locally. The bananas are mashed and cooked down with sugar, ghee and cardamom until the mixture thickens into a glossy, amber-coloured halwa. Dense, buttery and intensely banana-flavoured.",
    price: 40, priceLabel: "₹40",
    restaurant: "Kanyakumari Sweets",
    location: "Near Vivekananda Rock, Kanyakumari",
    bestTime: "All day",
    mustTry: "Banana Halwa with a cup of tea",
    tags: ["Veg", "Sweet", "Local Speciality", "Souvenir"],
    img: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700&q=80"
  },

  /* ══ VELLORE / AMBUR ══════════════════════════════════════ */
  {
    id: 38, city: "Vellore",
    name: "Ambur Mutton Biryani",
    category: "non-veg",
    desc: "Seeraga samba rice biryani cooked on dum with bone-in mutton — the legendary biryani of North TN.",
    fullDesc: "Ambur (near Vellore) Biryani is one of Tamil Nadu's most storied biryanis. Made with seeraga samba rice, it is lighter and drier than Hyderabadi biryani. The mutton is cooked separately with a simple masala of onions, tomatoes and spices, then layered with the rice for dum. Served with brinjal curry and raita.",
    price: 260, priceLabel: "₹260",
    restaurant: "Star Biryani, Ambur",
    location: "Ambur Town, Vellore District",
    bestTime: "Lunch & Dinner",
    mustTry: "Mutton Ambur Biryani with brinjal curry",
    tags: ["Non-Veg", "Biryani", "Iconic", "North TN"],
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1630851840633-f96999247032?w=700&q=80"
  },

  /* ══ DINDIGUL ═════════════════════════════════════════════ */
  {
    id: 39, city: "Dindigul",
    name: "Dindigul Thalappakatti Biryani",
    category: "non-veg",
    desc: "Spicy seeraga samba biryani with cube-cut mutton and a tangy curd gravy — world-famous.",
    fullDesc: "Dindigul Thalappakatti Biryani is Tamil Nadu's most franchised and beloved biryani style. The mutton is cut in large cubes and cooked with seeraga samba rice, a special garam masala and curd. The result is a slightly tangy, aromatic biryani that is drier than Hyderabadi. Served with salna, onion raita and pickle.",
    price: 240, priceLabel: "₹240",
    restaurant: "Thalappakatti Hotel",
    location: "Dindigul Town",
    bestTime: "Lunch & Dinner",
    mustTry: "Mutton Biryani with salna & raita",
    tags: ["Non-Veg", "Biryani", "Famous", "Tangy"],
    img: "https://images.unsplash.com/photo-1630851840633-f96999247032?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80"
  },

  /* ══ ERODE ════════════════════════════════════════════════ */
  {
    id: 40, city: "Erode",
    name: "Kongu Nadu Samba Sadam",
    category: "veg",
    desc: "Earthy samba rice cooked with sesame and spices — a humble, wholesome Kongu Nadu staple.",
    fullDesc: "Erode, located in the Kongu Nadu region, is famous for its seeraga samba and native rice varieties. Samba Sadam (samba rice) is cooked with a simple sesame-and-chilli tempering, producing a nutty, wholesome meal. Often served with a side of mashed potato curry and curd. The rice's natural nuttiness is the star.",
    price: 50, priceLabel: "₹50",
    restaurant: "Kongu Virundhu Hotel",
    location: "Brough Road, Erode",
    bestTime: "Lunch",
    mustTry: "Samba Sadam with sesame chutney",
    tags: ["Veg", "Traditional", "Kongu Nadu", "Budget"],
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80",
    imgFallback: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&q=80"
  }
];

/* ─── State ─────────────────────────────────────────────────── */
let favourites   = new Set(JSON.parse(localStorage.getItem('tnfav') || '[]'));
let activeFilter = 'all';
let activeCity   = 'all';
let searchQuery  = '';
let sortMode     = 'default';
let openFoodId   = null;

/* ─── DOM Refs ──────────────────────────────────────────────── */
const grid        = document.getElementById('cardsGrid');
const emptyState  = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const clearBtn    = document.getElementById('clearSearch');
const filterBtns  = document.querySelectorAll('.filter-btn');
const sortSelect  = document.getElementById('sortSelect');
const overlay     = document.getElementById('modalOverlay');
const totalCount  = document.getElementById('totalCount');
const cityCount   = document.getElementById('cityCount');
const shopCount   = document.getElementById('shopCount');
const favCount    = document.getElementById('favCount');
const resultsText = document.getElementById('resultsText');
const themeToggle = document.getElementById('themeToggle');
const cityPills   = document.getElementById('cityPills');

/* ─── Theme ─────────────────────────────────────────────────── */
const savedTheme = localStorage.getItem('tntheme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('tntheme', next);
});

/* ─── Helpers ───────────────────────────────────────────────── */
function saveFavs() { localStorage.setItem('tnfav', JSON.stringify([...favourites])); }
function badgeClass(cat) {
  return { veg: 'badge-veg', 'non-veg': 'badge-nonveg', drinks: 'badge-drinks', snacks: 'badge-snacks' }[cat] || 'badge-veg';
}
function badgeLabel(cat) {
  return { veg: 'Veg', 'non-veg': 'Non-Veg', drinks: 'Drink', snacks: 'Snack' }[cat] || cat;
}

/* ─── Build City Pills ──────────────────────────────────────── */
function buildCityPills() {
  const cities = ['all', ...new Set(FOODS.map(f => f.city))].sort((a, b) => a === 'all' ? -1 : a.localeCompare(b));
  cityPills.innerHTML = '';
  cities.forEach(city => {
    const btn = document.createElement('button');
    btn.className = 'city-pill' + (city === activeCity ? ' active' : '');
    btn.textContent = city === 'all' ? '🗺 All Cities' : city;
    btn.addEventListener('click', () => {
      activeCity = city;
      document.querySelectorAll('.city-pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      renderCards();
    });
    cityPills.appendChild(btn);
  });
}

/* ─── Filter & Sort ─────────────────────────────────────────── */
function getFiltered() {
  let list = [...FOODS];
  if (activeFilter === 'favourites') list = list.filter(f => favourites.has(f.id));
  else if (activeFilter !== 'all')   list = list.filter(f => f.category === activeFilter);
  if (activeCity !== 'all')          list = list.filter(f => f.city === activeCity);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(f =>
      f.name.toLowerCase().includes(q) ||
      f.desc.toLowerCase().includes(q) ||
      f.restaurant.toLowerCase().includes(q) ||
      f.city.toLowerCase().includes(q) ||
      f.tags.some(t => t.toLowerCase().includes(q))
    );
  }
  if (sortMode === 'price-asc')  list.sort((a, b) => a.price - b.price);
  if (sortMode === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sortMode === 'name')       list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

/* ─── Render Cards ──────────────────────────────────────────── */
function renderCards() {
  const list = getFiltered();
  grid.innerHTML = '';
  if (list.length === 0) {
    emptyState.style.display = 'block';
    resultsText.textContent  = 'No dishes found';
  } else {
    emptyState.style.display = 'none';
    resultsText.textContent  = `${list.length} dish${list.length !== 1 ? 'es' : ''} found`;
    list.forEach((food, i) => grid.appendChild(buildCard(food, i)));
  }
  updateStats();
}

function buildCard(food, index) {
  const isFav = favourites.has(food.id);
  const card  = document.createElement('article');
  card.className = 'food-card';
  card.style.animationDelay = `${index * 0.035}s`;
  card.dataset.id = food.id;

  card.innerHTML = `
    <div class="card-img-wrap">
      <img class="card-img" src="${food.img}" alt="${food.name}"
           onerror="this.src='${food.imgFallback}'" loading="lazy" />
      <div class="card-img-gradient"></div>
      <span class="card-category ${badgeClass(food.category)}">${badgeLabel(food.category)}</span>
      <button class="fav-btn${isFav ? ' active' : ''}" data-id="${food.id}" title="Favourite" aria-label="Toggle favourite">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
      <div class="card-price-label">${food.priceLabel}</div>
    </div>
    <div class="card-body">
      <span class="card-city-tag">📍 ${food.city}</span>
      <h3 class="card-name">${food.name}</h3>
      <p class="card-desc">${food.desc}</p>
      <div class="card-meta">
        <span class="card-meta-item">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
          ${food.restaurant}
        </span>
      </div>
      <div class="card-footer">
        <div class="card-price">${food.priceLabel} <span>approx.</span></div>
        <button class="view-btn" data-id="${food.id}">
          View More
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  `;

  card.querySelector('.fav-btn').addEventListener('click', e => {
    e.stopPropagation();
    toggleFav(food.id, card.querySelector('.fav-btn'));
  });
  card.querySelector('.view-btn').addEventListener('click', e => {
    e.stopPropagation();
    openModal(food.id);
  });
  card.addEventListener('click', () => openModal(food.id));
  return card;
}

/* ─── Favourites ────────────────────────────────────────────── */
function toggleFav(id, btn) {
  if (favourites.has(id)) {
    favourites.delete(id);
    btn.classList.remove('active');
    btn.querySelector('svg').setAttribute('fill', 'none');
  } else {
    favourites.add(id);
    btn.classList.add('active');
    btn.querySelector('svg').setAttribute('fill', 'currentColor');
    btn.classList.add('pop');
    btn.addEventListener('animationend', () => btn.classList.remove('pop'), { once: true });
  }
  saveFavs();
  updateStats();
  if (activeFilter === 'favourites') renderCards();
  syncModalFav(id);
}

function syncModalFav(id) {
  if (openFoodId !== id) return;
  const btn = document.getElementById('modalFavBtn');
  if (!btn) return;
  btn.classList.toggle('active', favourites.has(id));
  btn.querySelector('svg').setAttribute('fill', favourites.has(id) ? 'currentColor' : 'none');
}

/* ─── Stats ─────────────────────────────────────────────────── */
function updateStats() {
  totalCount.textContent = FOODS.length;
  cityCount.textContent  = new Set(FOODS.map(f => f.city)).size;
  shopCount.textContent  = new Set(FOODS.map(f => f.restaurant)).size;
  favCount.textContent   = favourites.size;
}

/* ─── Modal ─────────────────────────────────────────────────── */
function openModal(id) {
  const food = FOODS.find(f => f.id === id);
  if (!food) return;
  openFoodId = id;

  const img = document.getElementById('modalImg');
  img.src = food.img;
  img.onerror = function(){ this.src = food.imgFallback; };
  img.alt = food.name;

  document.getElementById('modalBadge').textContent  = badgeLabel(food.category);
  document.getElementById('modalBadge').className    = `modal-category-badge ${badgeClass(food.category)}`;
  document.getElementById('modalTitle').textContent  = food.name;
  document.getElementById('modalPrice').textContent  = food.priceLabel;
  document.getElementById('modalDesc').textContent   = food.fullDesc;
  document.getElementById('modalRestaurant').textContent = food.restaurant;
  document.getElementById('modalLocation').textContent   = food.location;
  document.getElementById('modalBestTime').textContent   = food.bestTime;
  document.getElementById('modalMustTry').textContent    = food.mustTry;
  document.getElementById('modalMeta').innerHTML = `<span>📍 ${food.city}, Tamil Nadu</span>`;

  document.getElementById('modalTags').innerHTML = food.tags.map(t => `<span class="tag">${t}</span>`).join('');

  const favBtn = document.getElementById('modalFavBtn');
  favBtn.classList.toggle('active', favourites.has(id));
  favBtn.querySelector('svg').setAttribute('fill', favourites.has(id) ? 'currentColor' : 'none');

  favBtn.onclick = () => {
    toggleFav(id, favBtn);
    const cardBtn = grid.querySelector(`.fav-btn[data-id="${id}"]`);
    if (cardBtn) {
      cardBtn.classList.toggle('active', favourites.has(id));
      cardBtn.querySelector('svg').setAttribute('fill', favourites.has(id) ? 'currentColor' : 'none');
    }
  };

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  openFoodId = null;
}

document.getElementById('modalClose').addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ─── Search ────────────────────────────────────────────────── */
searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value.trim();
  clearBtn.classList.toggle('visible', searchQuery.length > 0);
  renderCards();
});
clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  clearBtn.classList.remove('visible');
  searchInput.focus();
  renderCards();
});

/* ─── Filters & Sort ────────────────────────────────────────── */
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderCards();
  });
});
sortSelect.addEventListener('change', () => { sortMode = sortSelect.value; renderCards(); });

/* ─── Init ──────────────────────────────────────────────────── */
buildCityPills();
renderCards();
