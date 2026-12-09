// Guides answer the questions people ask Google and AI assistants. Draft copy (DUMMY author).
export const guideAuthor = 'The CoalSpark kitchen team'; // DUMMY: replace with chef or founder name

export const guides = [
  {
    slug: 'what-is-mandi',
    title: 'What is mandi?',
    seoTitle: 'What Is Mandi? The Yemeni Dish Explained | CoalSpark',
    metaDescription: 'Mandi is a Yemeni dish of slow-cooked meat on rice cooked in its stock. Where it comes from, how it is made and how it differs from biryani.',
    published: '2026-12-09',
    lead: 'Mandi is a dish from Yemen of slow-cooked meat, usually chicken or mutton, served on long-grain rice cooked in the meat\'s own stock. It is aromatic rather than spicy, and it is traditionally eaten by hand from one shared tray.',
    sections: [
      { h: 'Where mandi comes from', p: ['Mandi comes from the Hadhramaut region of Yemen. The name is usually linked to the Arabic word for dew, a nod to how moist the meat stays. It spread across the Gulf and became popular in India through Kerala, Hyderabad and Bengaluru.'] },
      { h: 'How mandi is made', p: ['The meat gets a dry rub of spices such as cumin, coriander, black pepper and cardamom. Traditionally it was cooked in a sealed pit over coals, with the rice below catching the drippings. Restaurants today use ovens and smoke to get the same result: tender meat and smoky, savoury rice.'] },
      { h: 'What comes with it', p: ['Mandi is served with salata (a tomato and onion salad), a green chilli dip, and often a clear soup. The dip is where the heat is, so each person can make it as spicy as they like.'] },
    ],
    related: ['mandi', 'mandi/mutton-mandi', 'mandi/chicken-mandi'],
    faqs: [
      { q: 'Is mandi the same as biryani?', a: 'No. In biryani the meat and rice are layered and spiced together. In mandi, the meat is cooked separately and served on rice cooked in its stock, so it is milder and smokier.' },
      { q: 'Is mandi healthy?', a: 'It is mostly lean meat and rice with little oil, but portions are large. Sharing a platter is the usual way to eat it.' },
    ],
  },
  {
    slug: 'mandi-vs-biryani',
    title: 'Mandi vs biryani: what is the difference?',
    seoTitle: 'Mandi vs Biryani: The Difference Explained | CoalSpark',
    metaDescription: 'Mandi and biryani both pair meat with rice, but they are cooked, spiced and eaten differently. A side-by-side guide.',
    published: '2026-12-09',
    lead: 'Mandi and biryani both put meat and rice on one plate, but they taste very different. Biryani is layered, richly spiced and often hot; mandi is smoky, mild and lets the meat lead.',
    table: {
      head: ['', 'Mandi', 'Biryani'],
      rows: [
        ['Origin', 'Yemen', 'Indian subcontinent'],
        ['How the meat is cooked', 'Separately, slow-roasted or smoked', 'Marinated and cooked with the rice'],
        ['Rice', 'Cooked in the meat stock', 'Par-cooked, layered, dum-cooked'],
        ['Spice level', 'Mild and aromatic', 'Medium to hot'],
        ['Served with', 'Salata, chilli dip, soup', 'Raita, salan or gravy'],
        ['Usually eaten', 'From one shared tray', 'Individual plates'],
      ],
    },
    sections: [
      { h: 'Which should you order?', p: ['If you like bold masala, go for biryani. If you want to taste the meat and the smoke, order mandi. At CoalSpark you can have both at the same table.'] },
    ],
    related: ['mandi', 'biryani'],
    faqs: [{ q: 'Which is spicier, mandi or biryani?', a: 'Biryani is usually spicier. Mandi gets its heat from the chilli dip served on the side.' }],
  },
  {
    slug: 'how-to-eat-mandi',
    title: 'How to eat mandi',
    seoTitle: 'How to Eat Mandi the Traditional Way | CoalSpark',
    metaDescription: 'Sharing the tray, eating by hand, and what to do with the dip and salata. A short guide for first-timers.',
    published: '2026-12-09',
    lead: 'Mandi is traditionally shared from one large tray and eaten with the right hand. Cutlery is always fine, but here is how it is done at home in Yemen and the Gulf.',
    sections: [
      { h: 'Share the tray', p: ['Groups sit around one platter. Each person eats from the part of the tray in front of them.'] },
      { h: 'Use the sides', p: ['Pull a piece of meat, take some rice, add a little chilli dip, and eat it with a bite of salata. The soup is sipped between bites.'] },
      { h: 'Order for the table', p: ['A single mandi feeds one. For a group of four, one mushakkal mandi or a full chicken mandi plus a starter is usually enough.'] },
    ],
    related: ['mandi/mushakkal-mandi', 'mandi'],
    faqs: [{ q: 'Do I have to eat mandi with my hands?', a: 'No. Spoons and forks are always available.' }],
  },
  {
    slug: 'arabic-dish-names-explained',
    title: 'Arabic dish names on our menu, explained',
    seoTitle: 'Arabic Food Names Explained: Dejaj, Laham, Rubian | CoalSpark',
    metaDescription: 'What dejaj, laham, samak, rubian, mashwy and alfaham mean, so you can read an Arabian menu with confidence.',
    published: '2026-12-09',
    lead: 'Arabian menus use a handful of Arabic words again and again. Learn these eight and you can read most of our menu.',
    table: {
      head: ['Word', 'Meaning', 'On our menu'],
      rows: [
        ['Dejaj', 'Chicken', 'Hummus Bil Dejaj, Dejaj Stuffing Sizzler'],
        ['Laham', 'Meat, usually mutton', 'Laham Barbeque Kebab'],
        ['Samak', 'Fish', 'Kozi Samak'],
        ['Rubian', 'Prawns', 'Rainbow Rubian'],
        ['Mashwy', 'Grilled', 'Grills and platters'],
        ['Al faham', 'The charcoal', 'Alfaham Chicken, Al Faham Mandi'],
        ['Mushakkal', 'Assorted', 'Mushakkal Mandi'],
        ['Bil', 'With', 'Hummus Bil Dejaj (hummus with chicken)'],
      ],
    },
    sections: [],
    related: ['alfaham', 'seafood-prawns', 'hummus'],
    faqs: [{ q: 'What is kuboos?', a: 'Kuboos is a soft Arabic flatbread served with grills and shawarma.' }],
  },
  {
    slug: 'party-food-for-groups',
    title: 'Ordering for a group: how much to get',
    seoTitle: 'Group Dining and Party Food Guide | How Much to Order | CoalSpark',
    metaDescription: 'How many mandi platters and grills to order for 4, 8 or 20 people, plus how our banquet hall works.',
    published: '2026-12-09',
    lead: 'For groups, plan on one shared platter for every four guests, plus a starter for every two platters. Here is a quick guide by group size.',
    table: {
      head: ['Group size', 'Suggested order'],
      rows: [
        ['4 people', '1 mushakkal mandi, 1 hummus'],
        ['8 people', '1 mushakkal mandi, 1 Special Platter, 2 starters, drinks'],
        ['12 people', '2 mushakkal mandi, 1 Special Platter, 3 starters, desserts'],
        ['20 or more', 'Book the banquet hall; we set a fixed menu with you'],
      ],
    },
    sections: [
      { h: 'Birthdays, team lunches and family events', p: ['Both branches can host groups, and the banquet hall takes private events. Send us the date and guest count and we will suggest a menu.'] },
    ],
    related: ['mandi/mushakkal-mandi', 'arabian-bbq-platter'],
    faqs: [{ q: 'Do I need to book for a group?', a: 'For six or more, yes, especially on Friday to Sunday evenings.' }],
  },
];

export const guideBySlug = (s) => guides.find((g) => g.slug === s);
