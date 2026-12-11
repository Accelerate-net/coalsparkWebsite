import { branches } from '../data/branches.js';
import { dishes } from '../data/dishes.js';
import { guides } from '../data/guides.js';

export function allRoutes() {
  return [
    '/',
    '/menu/',
    ...branches.map((b) => `/${b.slug}/`),
    ...dishes.map((d) => `/${d.path}/`),
    '/guides/',
    ...guides.map((g) => `/guides/${g.slug}/`),
    '/banquet-and-parties/',
    '/about/',
    '/reviews/',
    '/offers/',
    '/contact/',
  ];
}
