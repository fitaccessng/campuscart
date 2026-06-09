import { useLocation } from "react-router-dom";

import { AccountPage } from "./account-page";
import { CartPage } from "./cart-page";
import { CategoryPage } from "./category-page";
import { CheckoutPage } from "./checkout-page";
import { Homepage } from "./homepage";
import { OrdersPage } from "./orders-page";
import { ProductDetailPage } from "./product-detail-page";
import { ProductListPage } from "./product-list-page";
import { SearchPage } from "./search-page";
import { WishlistPage } from "./wishlist-page";

export default function TemplateRoot() {
  const location = useLocation();
  if (location.pathname.includes("/wishlist")) return <WishlistPage />;
  if (location.pathname.includes("/search")) return <SearchPage />;
  if (location.pathname.includes("/account")) return <AccountPage />;
  if (location.pathname.includes("/orders")) return <OrdersPage />;
  if (location.pathname.includes("/checkout") || location.pathname.includes("/payment")) return <CheckoutPage />;
  if (location.pathname.includes("/cart")) return <CartPage />;
  if (location.pathname.includes("/product/")) return <ProductDetailPage />;
  if (location.pathname.includes("/products")) return <ProductListPage />;
  if (location.pathname.includes("/category")) return <CategoryPage />;
  return <Homepage />;
}
