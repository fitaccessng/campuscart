import { createTemplatePageSuite } from "../runtime/templatePageSuite";
import { themeConfig } from "./theme-config";

export const { Navbar, Footer, Homepage, CategoryPage, ProductListPage, ProductDetailPage, CartPage, CheckoutPage, OrdersPage, AccountPage, SearchPage, WishlistPage, Layout } = createTemplatePageSuite("electronics-catalog", themeConfig);
