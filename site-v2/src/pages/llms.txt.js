import { site } from '../data/site.js';
import { branches, fullAddress } from '../data/branches.js';
import { dishes } from '../data/dishes.js';
import { guides } from '../data/guides.js';

// A plain-text summary for AI assistants, generated from the same data as the site.
export function GET() {
  const u = (p) => new URL(p, site.url).href;
  const lines = [
    `# ${site.brand}`,
    '',
    `> ${site.brand} is an Arabian restaurant brand in India known for mandi and coal-fired BBQ, with North Indian, Chinese and seafood on the same menu.`,
    '',
    '## Restaurants',
    ...branches.map((b) =>
      b.status === 'open'
        ? `- [${b.name}](${u(`/${b.slug}/`)}): ${fullAddress(b)}. Phone ${b.phoneDisplay}. Open ${b.hoursText}. About ₹${b.priceForTwo.toLocaleString('en-IN')} for two.`
        : `- [${b.name}](${u(`/${b.slug}/`)}): opening ${b.opening} in ${b.area}.`,
    ),
    '',
    '## Menu and signature dishes',
    `- [Full menu with prices](${u('/menu/')})`,
    ...dishes.map((d) => `- [${d.title}](${u(`/${d.path}/`)}): ${d.metaDescription}`),
    '',
    '## Guides',
    ...guides.map((g) => `- [${g.title}](${u(`/guides/${g.slug}/`)}): ${g.metaDescription}`),
    '',
    '## Contact',
    `- Guest relations: ${site.guestPhoneDisplay}, ${site.email}`,
    `- Group bookings and events: ${u('/banquet-and-parties/')}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
