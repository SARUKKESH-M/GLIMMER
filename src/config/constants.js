// Application Route & Operational Constants

export const APP_NAME = 'GLIMMER';
export const APP_TAGLINE = 'Premium Tamil Nadu Artisan Marketplace & Storytelling Experience';

export const ROUTES = {
  // Public & General
  HOME: '/',
  MARKETPLACE: '/marketplace',
  TIMELINE: '/timeline',
  DISCOVER: '/discover',
  PRODUCT_DETAILS: '/product/:id',
  ARTISAN_PROFILE: '/artisan/:id',
  ABOUT: '/about',

  // Authentication
  LOGIN: '/login',
  REGISTER: '/register',

  // Patron / Buyer Portal
  BUYER_DASHBOARD: '/buyer/dashboard',
  BUYER_PROFILE: '/buyer/profile',
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDER_SUCCESS: '/order-success',

  // Artisan Portal
  ARTISAN_DASHBOARD: '/artisan/dashboard',
  MY_PRODUCTS: '/artisan/products',
  MANAGE_CRAFT: '/artisan/craft/manage',
  MANAGE_CRAFT_EDIT: '/artisan/craft/edit/:id',
  MANAGE_ORDERS: '/artisan/orders',
  STORY_WIZARD: '/artisan/story-wizard',
};

export const PORTALS = {
  BUYER: 'BUYER',
  ARTISAN: 'ARTISAN',
};

export const CRAFT_DISCIPLINES = [
  { id: 'all', label: 'All Crafts' },
  { id: 'textiles', label: 'Textiles & Weaves', tag: 'Kanchipuram Silk' },
  { id: 'sculpture', label: 'Bronze & Stone', tag: 'Swamimalai Bronze' },
  { id: 'paintings', label: 'Tanjore Paintings', tag: '22k Gold Gilding' },
  { id: 'woodwork', label: 'Chettinad Woodcraft', tag: 'Carved Teak' },
  { id: 'pottery', label: 'Terracotta & Clay', tag: 'Manamadurai Clay' },
];

export const HERITAGE_PACKAGING_COST = 500;
