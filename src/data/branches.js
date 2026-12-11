// One entry per branch. Every branch page, schema block, map link and
// action button is generated from here, so facts stay identical site-wide.
// Fields marked DUMMY are placeholders.
const allWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const branches = [
  {
    slug: 'bengaluru-hsr-layout',
    status: 'open',
    city: 'Bengaluru',
    area: 'HSR Layout',
    name: 'CoalSpark HSR Layout',
    // NOTE: District lists "NGR Complex, 27th Main, BTM Layout" — confirm which is correct.
    street: 'Link Road, BDA Layout, HSR Layout',
    locality: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560102',
    geo: { lat: 12.9121, lng: 77.6446 }, // DUMMY
    phone: '+919743036444',
    phoneDisplay: '+91 97430 36444',
    whatsapp: '919743036444',
    mapsUrl: 'https://maps.app.goo.gl/sbjboxNyhGdft4JN6',
    hours: { days: allWeek, opens: '11:30', closes: '00:00' },
    hoursText: '11:30 am to midnight, every day',
    priceForTwo: 1500, // from District listing; confirm
    rating: { value: 4.6, count: 1731, source: 'District', url: 'https://www.district.in/dining/bangalore/coal-spark-hsr-bangalore' }, // update monthly
    nearby: ['HSR Layout', 'BTM Layout', 'Koramangala', 'Bellandur', 'Agara', 'Sarjapur Road', 'Madiwala'],
    seating: 'Family seating for about 120 guests, with tables for large groups', // DUMMY
    parking: 'Street parking on Link Road, valet on weekends', // DUMMY
    banquet: true, // DUMMY
    order: { swiggy: 'https://www.swiggy.com/', zomato: 'https://www.zomato.com/' }, // DUMMY links
    reserve: { district: 'https://www.district.in/dining/bangalore/coal-spark-hsr-bangalore' },
    image: 'branches/coalspark-bengaluru.jpg',
    gallery: ['about/coalspark-bengaluru-service.jpg', 'about/coalspark-bengaluru-experience.jpg'],
    signature: ['mandi/mutton-mandi', 'mandi/mushakkal-mandi', 'arabian-bbq-platter', 'alfaham'],
  },
  {
    slug: 'hyderabad-gachibowli',
    status: 'open',
    city: 'Hyderabad',
    area: 'Gachibowli',
    name: 'CoalSpark Gachibowli',
    street: 'Gachibowli - Miyapur Road, Opp. Platina Mall, Banjara Basthi, Anjaiah Nagar, Gachibowli',
    locality: 'Hyderabad',
    region: 'Telangana',
    postalCode: '500084',
    geo: { lat: 17.4569, lng: 78.3557 }, // DUMMY
    phone: '+919603844449',
    phoneDisplay: '+91 96038 44449',
    whatsapp: '919603844449', // DUMMY: confirm this number is on WhatsApp
    mapsUrl: 'https://maps.app.goo.gl/renoaeovG9Uu12Xd9',
    hours: { days: allWeek, opens: '11:30', closes: '00:00' },
    hoursText: '11:30 am to midnight, every day',
    priceForTwo: 1400, // DUMMY
    rating: { value: 4.5, count: 900, source: 'Google', url: 'https://maps.app.goo.gl/renoaeovG9Uu12Xd9' }, // DUMMY
    nearby: ['Gachibowli', 'Kondapur', 'Hitech City', 'Madhapur', 'Financial District', 'Miyapur', 'Nanakramguda'],
    seating: 'Indoor dining for about 150 guests across two floors', // DUMMY
    parking: 'Basement parking for cars and two-wheelers', // DUMMY
    banquet: true, // DUMMY
    order: { swiggy: 'https://www.swiggy.com/', zomato: 'https://www.zomato.com/' }, // DUMMY links
    reserve: { eazydiner: 'https://www.eazydiner.com/hyderabad/coal-spark-gachibowli-hyderabad-703691/reviews' },
    image: 'branches/coalspark-hyderabad.jpg',
    gallery: ['about/coalspark-hyderabad-indoor-dining.jpg', 'about/coalspark-hyderabad-seating.jpg', 'about/coalspark-hyderabad-experience.jpg'],
    signature: ['mandi/chicken-mandi', 'mandi/al-faham-mandi', 'kebabs', 'seafood-prawns'],
  },
  {
    slug: 'chennai',
    status: 'coming-soon',
    city: 'Chennai',
    area: 'Adyar', // DUMMY: confirm area
    name: 'CoalSpark Chennai',
    street: 'Address to be announced', // DUMMY
    locality: 'Chennai',
    region: 'Tamil Nadu',
    postalCode: '',
    opening: 'early 2027', // DUMMY
    phone: '+919504744444',
    phoneDisplay: '95047 44444',
    whatsapp: '919743036444',
    hoursText: '11:30 am to midnight, every day (planned)',
    nearby: ['Adyar', 'Besant Nagar', 'Thiruvanmiyur', 'Mylapore', 'Velachery'], // DUMMY
    image: 'branches/coalspark-chennai.jpg',
    gallery: [],
    signature: ['mandi/mutton-mandi', 'arabian-bbq-platter', 'alfaham', 'seafood-prawns'],
  },
];

export const openBranches = branches.filter((b) => b.status === 'open');
export const branchBySlug = (slug) => branches.find((b) => b.slug === slug);
export const fullAddress = (b) =>
  [b.street, b.locality, [b.region, b.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ');
