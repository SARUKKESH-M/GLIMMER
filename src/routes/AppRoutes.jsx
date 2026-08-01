import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ROUTES } from '../config/constants';
import { ProtectedRoute } from './ProtectedRoute';

// Layouts
import { MainLayout } from '../layouts/MainLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { BuyerLayout } from '../layouts/BuyerLayout';
import { ArtisanLayout } from '../layouts/ArtisanLayout';

// Public Pages
import { LandingPage } from '../pages/public/LandingPage';
import { MarketplacePage } from '../pages/public/MarketplacePage';
import { HeritageTimelinePage } from '../pages/public/HeritageTimelinePage';
import { ProductDetailsPage } from '../pages/public/ProductDetailsPage';
import { ArtisanProfilePage } from '../pages/public/ArtisanProfilePage';
import { DiscoverPage } from '../pages/public/DiscoverPage';
import { AboutPage } from '../pages/public/AboutPage';

// Auth Pages
import { LoginPage } from '../pages/authentication/LoginPage';
import { RegisterPage } from '../pages/authentication/RegisterPage';

// Buyer Pages
import { BuyerDashboardPage } from '../pages/buyer/BuyerDashboardPage';
import { BuyerProfilePage } from '../pages/buyer/BuyerProfilePage';
import { CartPage } from '../pages/buyer/CartPage';
import { CheckoutPage } from '../pages/buyer/CheckoutPage';
import { OrderSuccessPage } from '../pages/buyer/OrderSuccessPage';

// Artisan Pages
import { ArtisanDashboardPage } from '../pages/artisan/ArtisanDashboardPage';
import { MyProductsPage } from '../pages/artisan/MyProductsPage';
import { ManageCraftPage } from '../pages/artisan/ManageCraftPage';
import { ManageOrdersPage } from '../pages/artisan/ManageOrdersPage';
import { StoryWizardPage } from '../pages/artisan/StoryWizardPage';

// Not Found Page
import { NotFoundPage } from '../pages/NotFoundPage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages Layout */}
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<LandingPage />} />
        <Route path={ROUTES.MARKETPLACE} element={<MarketplacePage />} />
        <Route path={ROUTES.TIMELINE} element={<HeritageTimelinePage />} />
        <Route path={ROUTES.PRODUCT_DETAILS} element={<ProductDetailsPage />} />
        <Route path={ROUTES.ARTISAN_PROFILE} element={<ArtisanProfilePage />} />
        <Route path={ROUTES.DISCOVER} element={<DiscoverPage />} />
        <Route path={ROUTES.ABOUT} element={<AboutPage />} />
      </Route>

      {/* Authentication Layout */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
      </Route>

      {/* Buyer / Patron Protected Layout */}
      <Route element={
        <ProtectedRoute allowedRoles={['BUYER', 'ARTISAN', 'ADMIN']}>
          <BuyerLayout />
        </ProtectedRoute>
      }>
        <Route path={ROUTES.BUYER_DASHBOARD} element={<BuyerDashboardPage />} />
        <Route path={ROUTES.BUYER_PROFILE} element={<BuyerProfilePage />} />
        <Route path={ROUTES.CART} element={<CartPage />} />
        <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
        <Route path={ROUTES.ORDER_SUCCESS} element={<OrderSuccessPage />} />
      </Route>

      {/* Artisan Studio Protected Layout */}
      <Route element={
        <ProtectedRoute allowedRoles={['ARTISAN', 'ADMIN']}>
          <ArtisanLayout />
        </ProtectedRoute>
      }>
        <Route path={ROUTES.ARTISAN_DASHBOARD} element={<ArtisanDashboardPage />} />
        <Route path={ROUTES.MY_PRODUCTS} element={<MyProductsPage />} />
        <Route path={ROUTES.MANAGE_CRAFT} element={<ManageCraftPage />} />
        <Route path={ROUTES.MANAGE_CRAFT_EDIT} element={<ManageCraftPage />} />
        <Route path={ROUTES.MANAGE_ORDERS} element={<ManageOrdersPage />} />
        <Route path={ROUTES.STORY_WIZARD} element={<StoryWizardPage />} />
      </Route>

      {/* 404 Catch All */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
