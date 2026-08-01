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
  { id: 'paintings', label: 'Paintings & Fine Art', tag: '22k Gold & Folk Canvas' },
  { id: 'silk', label: 'Handloom Silks & Sarees', tag: 'Kanchipuram & Banarasi Brocades' },
  { id: 'metalcraft', label: 'Metalcraft & Bronze', tag: 'Swamimalai Bronze & Bidriware' },
  { id: 'woodwork', label: 'Woodcraft & Toys', tag: 'Sandalwood & Channapatna Toys' },
  { id: 'pottery', label: 'Pottery & Sculpture', tag: 'Blue Pottery & Stone Sculpture' },
  { id: 'embroidery', label: 'Embroidery & Needlework', tag: 'Kutch Mirrorwork & Phulkari' },
  { id: 'crafts', label: 'Eco Natural Crafts', tag: 'Bamboo, Cane & Palm Leaf' },
];

export const HERITAGE_PACKAGING_COST = 500;
