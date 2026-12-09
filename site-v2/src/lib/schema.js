import { site } from '../data/site.js';
import { branches, fullAddress } from '../data/branches.js';
import { menu } from '../data/menu.js';

const abs = (p = '/') => new URL(p, site.url).href;
const orgId = abs('/#organization');
export const restaurantId = (b) => abs(`/${b.slug}/#restaurant`);

export function organization() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: site.brand,
    legalName: site.legalName,
    url: site.url,
    logo: abs('/favicon.png'),
    email: site.email,
    telephone: site.guestPhone,
    sameAs: site.sameAs,
    subOrganization: branches.filter((b) => b.status === 'open').map((b) => ({ '@id': restaurantId(b) })),
  };
}

export function website() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': abs('/#website'), url: site.url, name: site.brand, publisher: { '@id': orgId } };
}

export function restaurant(b, imageUrl) {
  // Midnight closing is written as 23:59 so the hours stay on the same day.
  const closes = b.hours.closes === '00:00' ? '23:59' : b.hours.closes;
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': restaurantId(b),
    name: b.name,
    url: abs(`/${b.slug}/`),
    image: imageUrl ? abs(imageUrl) : undefined,
    telephone: b.phone,
    priceRange: `₹${b.priceForTwo} for two`,
    servesCuisine: ['Arabian', 'Middle Eastern', 'Mandi', 'Barbecue', 'North Indian', 'Chinese', 'Seafood'],
    acceptsReservations: true,
    hasMenu: abs('/menu/'),
    hasMap: b.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.street,
      addressLocality: b.locality,
      addressRegion: b.region,
      postalCode: b.postalCode,
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: b.geo.lat, longitude: b.geo.lng },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: b.hours.days, opens: b.hours.opens, closes }],
    areaServed: b.nearby,
    parentOrganization: { '@id': orgId },
  };
}

export function menus() {
  const open = branches.filter((b) => b.status === 'open');
  const key = { 'bengaluru-hsr-layout': 'blr', 'hyderabad-gachibowli': 'hyd' };
  return open.map((b) => ({
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${b.name} menu`,
    url: abs('/menu/'),
    inLanguage: 'en-IN',
    isPartOf: { '@id': restaurantId(b) },
    hasMenuSection: menu.map((c) => ({
      '@type': 'MenuSection',
      name: c.name,
      hasMenuItem: c.items.map((i) => ({
        '@type': 'MenuItem',
        name: i.name,
        description: i.desc,
        suitableForDiet: i.veg ? 'https://schema.org/VegetarianDiet' : undefined,
        offers: { '@type': 'Offer', price: i.price[key[b.slug]], priceCurrency: 'INR' },
      })),
    })),
  }));
}

export function faq(items) {
  if (!items || !items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbs(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: abs(t.href) })),
  };
}

export function article({ title, description, path, published, author, imageUrl }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: abs(path),
    image: imageUrl ? abs(imageUrl) : undefined,
    datePublished: published,
    dateModified: published,
    author: { '@type': 'Organization', name: author },
    publisher: { '@id': orgId },
  };
}

export { fullAddress };
