import { useLocation } from "react-router-dom";

import { type TemplatePageProps } from "../runtime/templatePageSuite";
import { AccountPage, CartPage, CategoryPage, CheckoutPage, Homepage, OrdersPage, ProductDetailPage, ProductListPage, SearchPage, WishlistPage } from "./pages";

export default function TemplateRoot(props: TemplatePageProps) {
  const location = useLocation();
  if (location.pathname.includes("/wishlist")) return <WishlistPage {...props} />;
  if (location.pathname.includes("/search")) return <SearchPage {...props} />;
  if (location.pathname.includes("/account")) return <AccountPage {...props} />;
  if (location.pathname.includes("/orders")) return <OrdersPage {...props} />;
  if (location.pathname.includes("/checkout") || location.pathname.includes("/payment")) return <CheckoutPage {...props} />;
  if (location.pathname.includes("/cart")) return <CartPage {...props} />;
  if (location.pathname.includes("/product/")) return <ProductDetailPage {...props} />;
  if (location.pathname.includes("/products")) return <ProductListPage {...props} />;
  if (location.pathname.includes("/category")) return <CategoryPage {...props} />;
  return <Homepage {...props} />;
}
