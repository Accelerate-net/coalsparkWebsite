// DUMMY MENU: names partly from the current site, prices and descriptions are placeholders.
// price: { blr: Bengaluru HSR, hyd: Hyderabad Gachibowli } in rupees.
export const menu = [
  {
    id: 'mandi',
    name: 'Mandi',
    intro: 'Slow-cooked meat on long-grain rice scented with smoke, saffron and our house spice blend.',
    items: [
      { id: 'chicken-mandi', name: 'Chicken Mandi', desc: 'Quarter chicken, slow-roasted, on smoked mandi rice with salata and chilli dip.', price: { blr: 349, hyd: 329 }, serves: 1, signature: true, dish: 'mandi/chicken-mandi' },
      { id: 'chicken-mandi-full', name: 'Chicken Mandi, full', desc: 'A whole chicken on a shared platter of mandi rice.', price: { blr: 1199, hyd: 1149 }, serves: 4, dish: 'mandi/chicken-mandi' },
      { id: 'mutton-mandi', name: 'Mutton Mandi', desc: 'Bone-in mutton cooked for hours until it falls off the bone.', price: { blr: 549, hyd: 529 }, serves: 1, signature: true, dish: 'mandi/mutton-mandi' },
      { id: 'al-faham-mandi', name: 'Al Faham Mandi', desc: 'Charcoal-grilled alfaham chicken on mandi rice.', price: { blr: 399, hyd: 379 }, serves: 1, dish: 'mandi/al-faham-mandi' },
      { id: 'mushakkal-mandi', name: 'Mushakkal Mandi', desc: 'The mixed platter: mutton, alfaham, chicken mandi and kebabs on one tray.', price: { blr: 1899, hyd: 1799 }, serves: 4, signature: true, dish: 'mandi/mushakkal-mandi' },
    ],
  },
  {
    id: 'bbq',
    name: 'Arabian BBQ and grills',
    intro: 'Cooked over charcoal, not gas. Every grill order comes with garlic toum and kuboos.',
    items: [
      { id: 'alfaham-half', name: 'Alfaham Chicken, half', desc: 'Half chicken in a pepper, lime and spice marinade, grilled over coal.', price: { blr: 329, hyd: 309 }, serves: 1, signature: true, dish: 'alfaham', image: 'featured-menu/clope-mashwy.jpg' },
      { id: 'alfaham-full', name: 'Alfaham Chicken, full', desc: 'Whole chicken, same marinade, for the table.', price: { blr: 599, hyd: 569 }, serves: 3, dish: 'alfaham' },
      { id: 'laham-kebab', name: 'Laham Barbeque Kebab', desc: 'Minced mutton kebab on skewers, grilled over coal.', price: { blr: 449, hyd: 429 }, serves: 2, dish: 'kebabs', image: 'featured-menu/laham-barbeque-kebab.jpg' },
      { id: 'shish-tawook', name: 'Shish Tawook', desc: 'Garlic and yoghurt chicken cubes on skewers.', price: { blr: 349, hyd: 329 }, serves: 2, dish: 'kebabs' },
      { id: 'special-platter', name: 'CoalSpark Special Platter', desc: 'Alfaham, kebabs, tawook, wings and fries on one tray, with rice.', price: { blr: 1699, hyd: 1599 }, serves: 4, signature: true, dish: 'arabian-bbq-platter', image: 'featured-menu/special-platter.jpg' },
      { id: 'tandoori', name: 'Special Tandoori Chicken', desc: 'Our tandoor chicken with a smoky red marinade.', price: { blr: 379, hyd: 359 }, serves: 2, dish: 'tandoori', image: 'featured-menu/special-tandoori-chicken.jpg' },
    ],
  },
  {
    id: 'arabian',
    name: 'Mezze, shawarma and Arabian plates',
    items: [
      { id: 'hummus', name: 'Hummus', desc: 'Chickpea and tahini dip with olive oil.', price: { blr: 199, hyd: 189 }, veg: true, serves: 2, dish: 'hummus' },
      { id: 'hummus-bil-dejaj', name: 'Hummus Bil Dejaj', desc: 'Hummus topped with spiced chicken.', price: { blr: 279, hyd: 259 }, serves: 2, dish: 'hummus', image: 'featured-menu/hummus-bil-dejaj.jpg' },
      { id: 'mutabal', name: 'Mutabal', desc: 'Smoked aubergine with tahini.', price: { blr: 199, hyd: 189 }, veg: true, serves: 2 },
      { id: 'fattoush', name: 'Fattoush', desc: 'Crisp salad with toasted bread and sumac.', price: { blr: 229, hyd: 219 }, veg: true, serves: 2 },
      { id: 'shawarma-roll', name: 'Chicken Shawarma Roll', desc: 'Rotisserie chicken in kuboos with toum and pickles.', price: { blr: 159, hyd: 149 }, serves: 1, dish: 'shawarma' },
      { id: 'shawarma-plate', name: 'Chicken Shawarma Plate', desc: 'Shawarma with fries, salad, toum and kuboos.', price: { blr: 299, hyd: 279 }, serves: 1, dish: 'shawarma' },
      { id: 'queso-dejaj', name: 'Queso Dejaj Makli', desc: 'Crumb-fried chicken with a cheese filling.', price: { blr: 349, hyd: 329 }, serves: 2, image: 'featured-menu/queso-dejaj-makli.jpg' },
    ],
  },
  {
    id: 'seafood',
    name: 'Seafood',
    items: [
      { id: 'rainbow-rubian', name: 'Rainbow Rubian', desc: 'Arabian-style prawns, crisp and tossed in a bright spice glaze.', price: { blr: 499, hyd: 479 }, serves: 2, signature: true, dish: 'seafood-prawns', image: 'featured-menu/rainbow-rubian.jpg' },
      { id: 'kozi-samak', name: 'Kozi Samak', desc: 'Fish fillet in a house masala, pan-seared.', price: { blr: 449, hyd: 429 }, serves: 2, dish: 'seafood-prawns', image: 'featured-menu/kozi-samak.jpg' },
      { id: 'samak-makli', name: 'Clope Samak Makli', desc: 'Fried fish, Arabian spice crust.', price: { blr: 429, hyd: 409 }, serves: 2, dish: 'seafood-prawns', image: 'featured-menu/clope-samak-makli.jpg' },
    ],
  },
  {
    id: 'indian',
    name: 'North Indian and biryani',
    items: [
      { id: 'chicken-biryani', name: 'Chicken Biryani', desc: 'Dum-cooked basmati with chicken, mint and fried onion.', price: { blr: 299, hyd: 279 }, serves: 1, dish: 'biryani', image: 'featured-menu/chicken-biriyani.jpg' },
      { id: 'mutton-biryani', name: 'Mutton Biryani', desc: 'Dum biryani with tender mutton.', price: { blr: 399, hyd: 379 }, serves: 1, dish: 'biryani' },
      { id: 'butter-chicken', name: 'Butter Chicken', desc: 'Tandoori chicken in a tomato, butter and cream gravy.', price: { blr: 349, hyd: 329 }, serves: 2 },
      { id: 'paneer-tikka', name: 'Paneer Tikka', desc: 'Paneer cubes, peppers and onion from the tandoor.', price: { blr: 299, hyd: 279 }, veg: true, serves: 2, dish: 'tandoori' },
      { id: 'dal-makhani', name: 'Dal Makhani', desc: 'Black lentils simmered overnight.', price: { blr: 249, hyd: 239 }, veg: true, serves: 2 },
    ],
  },
  {
    id: 'chinese',
    name: 'Chinese',
    items: [
      { id: 'fried-rice', name: 'Chicken Fried Rice', desc: 'Wok-tossed rice with egg and chicken.', price: { blr: 249, hyd: 229 }, serves: 1, image: 'featured-menu/fried-rice.jpg' },
      { id: 'chilli-chicken', name: 'Chilli Chicken', desc: 'Dry or gravy, with peppers and spring onion.', price: { blr: 289, hyd: 269 }, serves: 2 },
      { id: 'veg-manchurian', name: 'Veg Manchurian', desc: 'Vegetable dumplings in a soy-garlic sauce.', price: { blr: 229, hyd: 219 }, veg: true, serves: 2 },
    ],
  },
  {
    id: 'sizzlers',
    name: 'Sizzlers',
    items: [
      { id: 'dejaj-sizzler', name: 'Dejaj Stuffing Sizzler', desc: 'Stuffed chicken, rice, vegetables and sauce on a hot iron plate.', price: { blr: 449, hyd: 429 }, serves: 1, dish: 'sizzlers', image: 'featured-menu/dejaj-stuffing-sizzler.jpg' },
      { id: 'paneer-sizzler', name: 'Paneer Shashlik Sizzler', desc: 'Grilled paneer and peppers with rice and sauce.', price: { blr: 399, hyd: 379 }, veg: true, serves: 1, dish: 'sizzlers' },
    ],
  },
  {
    id: 'drinks-desserts',
    name: 'Drinks and desserts',
    items: [
      { id: 'saudi-cocktail', name: 'Saudi Cocktail', desc: 'Fruit, cream and nuts, served cold. Non-alcoholic.', price: { blr: 179, hyd: 169 }, veg: true, serves: 1 },
      { id: 'kunafa', name: 'Kunafa', desc: 'Crisp kataifi pastry with soft cheese and syrup.', price: { blr: 249, hyd: 239 }, veg: true, serves: 2 },
      { id: 'mint-lime', name: 'Mint lime', desc: 'Fresh lime, mint and soda.', price: { blr: 119, hyd: 109 }, veg: true, serves: 1 },
    ],
  },
];

export const allItems = menu.flatMap((c) => c.items.map((i) => ({ ...i, category: c.name })));
export const itemById = (id) => allItems.find((i) => i.id === id);
export const itemsForDish = (dishPath) => allItems.filter((i) => i.dish === dishPath);
