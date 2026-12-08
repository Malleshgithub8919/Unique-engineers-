/**
 * Canonical navigation and route definitions for Unique Engineers.
 */
export const ROUTES = {
  home: '/',
  about: '/about',
  products: '/products',
  services: '/services',
  gallery: '/gallery',
  blog: '/blog',
  blogArticle: '/blog/:slug',
  contact: '/contact',
};

export const PRIMARY_NAV_ITEMS = [
  { label: 'Home', path: ROUTES.home },
  { label: 'About Us', path: ROUTES.about },
  { label: 'Products', path: ROUTES.products },
  { label: 'Services', path: ROUTES.services },
  { label: 'Gallery', path: ROUTES.gallery },
  { label: 'Blog', path: ROUTES.blog },
  { label: 'Contact Us', path: ROUTES.contact },
];
