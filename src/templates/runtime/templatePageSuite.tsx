import { useMemo, useState, type ReactNode, type ReactElement } from "react";
import { Link } from "react-router-dom";

import { EmptyState, StorefrontShell } from "@/components";
import { StorefrontMediaFrame } from "@/components/storefront/StorefrontChrome";
import { formatCurrency, type StorefrontTheme } from "@/data/mvp";
import { getStorefrontJourneyTone, type StorefrontJourneyPage } from "@/pages/storefront/journeyTone";
import { getStoreSlug } from "@/pages/storefront/shared";

import type { TemplateThemeConfig } from "./templateThemeConfigs";

export type TemplatePageProps = {
  store: any;
  products: any[];
  categories?: string[];
  cart?: any[];
  orders?: any[];
  wishlist?: any[];
  vendor?: any;
  theme: StorefrontTheme;
};

type TemplatePageSuite = {
  Navbar: (props: TemplatePageProps) => ReactElement;
  Footer: (props: TemplatePageProps) => ReactElement;
  Homepage: (props: TemplatePageProps) => ReactElement;
  CategoryPage: (props: TemplatePageProps) => ReactElement;
  ProductListPage: (props: TemplatePageProps) => ReactElement;
  ProductDetailPage: (props: TemplatePageProps) => ReactElement;
  CartPage: (props: TemplatePageProps) => ReactElement;
  CheckoutPage: (props: TemplatePageProps) => ReactElement;
  OrdersPage: (props: TemplatePageProps) => ReactElement;
  AccountPage: (props: TemplatePageProps) => ReactElement;
  SearchPage: (props: TemplatePageProps) => ReactElement;
  WishlistPage: (props: TemplatePageProps) => ReactElement;
  Layout: (props: TemplatePageProps & { children: ReactNode }) => ReactElement;
};

function getText(value: unknown, fallback = "") {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function getProductImage(product: any) {
  return product?.imageUrl ?? product?.images?.[0] ?? product?.image ?? null;
}

function getProductName(product: any) {
  return getText(product?.name ?? product?.title, "Product");
}

function getProductDescription(product: any) {
  return getText(product?.description ?? product?.summary);
}

function getProductCategory(product: any) {
  return getText(product?.category ?? product?.collection);
}

function getProductPrice(product: any) {
  const value = Number(product?.price ?? 0);
  return Number.isFinite(value) ? formatCurrency(value) : "";
}

function getStoreName(store: any) {
  return getText(store?.store_name ?? store?.name, "Storefront");
}

function getStoreDescription(store: any) {
  return getText(store?.description);
}

function getStoreBanner(store: any) {
  return store?.banner_url ?? null;
}

function getStoreLogo(store: any) {
  return store?.logo_url ?? store?.avatar_url ?? null;
}

function getPolicies(store: any) {
  if (Array.isArray(store?.policies)) return store.policies.filter(Boolean);
  const policies = [store?.shipping_policy, store?.returns_policy, store?.privacy_policy, store?.payment_policy].filter(
    (policy): policy is string => typeof policy === "string" && policy.trim().length > 0,
  );
  return policies;
}

function buildRouteSlug(store: any, fallback = "store") {
  return getStoreSlug(store, fallback);
}

function createPageFrame(templateId: string, page: StorefrontJourneyPage, store: any, theme: StorefrontTheme, activeNav: "home" | "products" | "orders" | "settings", title: string, description: string, children: ReactNode) {
  const tone = getStorefrontJourneyTone(page, templateId);
  const slug = buildRouteSlug(store);

  return (
    <StorefrontShell
      vendor={store}
      slug={slug}
      theme={theme}
      tone={tone}
      activeNav={activeNav}
      title={title}
      description={description}
      showBottomNav={false}
    >
      {children}
    </StorefrontShell>
  );
}

function renderProductCard(product: any, theme: StorefrontTheme, slug: string, index: number) {
  const name = getProductName(product);
  const image = getProductImage(product);
  const description = getProductDescription(product);
  const price = getProductPrice(product);
  const category = getProductCategory(product);

  return (
    <article
      key={product?.id ?? `${name}-${index}`}
      className={`${theme.productCardClass} overflow-hidden`}
      style={{ backgroundColor: theme.surface, borderColor: theme.border }}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <StorefrontMediaFrame src={image} alt={name} className="transition duration-500 group-hover:scale-105" />
      </div>
      <div className="space-y-2 p-4">
        {category ? (
          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
            {category}
          </div>
        ) : null}
        <h3 className={`text-sm font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
          {name}
        </h3>
        {description ? <p className="text-xs leading-6" style={{ color: theme.muted }}>{description}</p> : null}
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-bold" style={{ color: theme.accent }}>
            {price}
          </span>
          <Link
            to={`/store/${slug}/product/${product?.id ?? index}`}
            className={`px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] ${theme.buttonClass}`}
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}

function renderEmpty(title: string, description: string) {
  return <EmptyState title={title} description={description} />;
}

export function createTemplatePageSuite(templateId: string, _themeConfig: TemplateThemeConfig): TemplatePageSuite {
  function Layout({ store, theme, children }: TemplatePageProps & { children: ReactNode }) {
    const slug = buildRouteSlug(store);
    const tone = getStorefrontJourneyTone("product", templateId);
    return (
      <StorefrontShell
        vendor={store}
        slug={slug}
        theme={theme}
        tone={tone}
        activeNav="home"
        title={getStoreName(store)}
        description={getStoreDescription(store)}
        showBottomNav={false}
      >
        <div className="space-y-6">{children}</div>
      </StorefrontShell>
    );
  }

  function Navbar({ store, theme }: TemplatePageProps) {
    const slug = buildRouteSlug(store);
    return createPageFrame(
      templateId,
      "product",
      store,
      theme,
      "home",
      getStoreName(store),
      getStoreDescription(store),
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 overflow-hidden rounded-2xl border" style={{ borderColor: theme.border }}>
            <StorefrontMediaFrame src={getStoreLogo(store)} alt={getStoreName(store)} />
          </div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
              Store
            </div>
            <div className={`text-lg font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
              {getStoreName(store)}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to={`/store/${slug}/products`} className={`px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] ${theme.buttonClass}`}>
            Shop
          </Link>
        </div>
      </div>,
    );
  }

  function Footer({ store, theme }: TemplatePageProps) {
    const policies = getPolicies(store);
    return createPageFrame(
      templateId,
      "orders",
      store,
      theme,
      "settings",
      getStoreName(store),
      getStoreDescription(store),
      <div className="space-y-4">
        <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
          Policies and contact
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className={`${theme.cardStyle} p-4`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
            <div className="text-sm font-bold">Contact</div>
            <div className="mt-2 text-sm" style={{ color: theme.muted }}>
              {getText(store?.contact_email ?? store?.email ?? store?.phone ?? store?.whatsapp_number, "No contact details configured")}
            </div>
          </div>
          <div className={`${theme.cardStyle} p-4`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
            <div className="text-sm font-bold">Policies</div>
            <div className="mt-2 space-y-1 text-sm" style={{ color: theme.muted }}>
              {policies.length ? policies.map((policy: string, index: number) => <div key={`${policy}-${index}`}>{policy}</div>) : <div>No policies configured yet.</div>}
            </div>
          </div>
        </div>
      </div>,
    );
  }

  function Homepage(props: TemplatePageProps) {
    const { store, products, theme } = props;
    const slug = buildRouteSlug(store);
    const featured = products.slice(0, 6);

    if (!products.length) {
      return createPageFrame(templateId, "product", store, theme, "home", getStoreName(store), getStoreDescription(store), renderEmpty("No products yet", "This storefront is live, but the vendor has not published any products yet."));
    }

    return createPageFrame(
      templateId,
      "product",
      store,
      theme,
      "home",
      getStoreName(store),
      getStoreDescription(store),
      <section className="space-y-6">
        <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <div className={`${theme.cardStyle} overflow-hidden`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
            <div className="aspect-[16/9]">
              <StorefrontMediaFrame src={getStoreBanner(store) ?? getStoreLogo(store)} alt={getStoreName(store)} />
            </div>
          </div>
          <div className={`${theme.cardStyle} flex flex-col justify-between p-5`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                Storefront
              </div>
              <div className={`mt-2 text-2xl font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {getStoreName(store)}
              </div>
              {getStoreDescription(store) ? <p className="mt-3 text-sm leading-7" style={{ color: theme.muted }}>{getStoreDescription(store)}</p> : null}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={`/store/${slug}/products`} className={`px-4 py-3 text-[10px] font-black uppercase tracking-[0.18em] ${theme.buttonClass}`}>
                Browse products
              </Link>
              <Link to={`/store/${slug}/cart`} className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.18em]" style={{ border: `1px solid ${theme.border}` }}>
                Open cart
              </Link>
            </div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((product, index) => renderProductCard(product, theme, slug, index))}
        </div>
      </section>,
    );
  }

  function CategoryPage(props: TemplatePageProps) {
    const { store, products, categories, theme } = props;
    const slug = buildRouteSlug(store);
    const categoryList = categories?.length ? categories : Array.from(new Set(products.map(getProductCategory).filter(Boolean)));
    const selectedCategory = categoryList[0];
    const filtered = selectedCategory ? products.filter((product) => !selectedCategory || getProductCategory(product) === selectedCategory) : products;

    return createPageFrame(
      templateId,
      "product",
      store,
      theme,
      "products",
      getStoreName(store),
      getStoreDescription(store),
      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {categoryList.length ? categoryList.map((category) => (
            <span key={category} className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em]" style={{ borderColor: theme.border, color: theme.text }}>
              {category}
            </span>
          )) : <span className="text-sm" style={{ color: theme.muted }}>No categories available yet.</span>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.length ? filtered.map((product, index) => renderProductCard(product, theme, slug, index)) : renderEmpty("No category matches", "This category currently has no products.") }
        </div>
      </section>,
    );
  }

  function ProductListPage(props: TemplatePageProps) {
    const { store, products, theme } = props;
    const slug = buildRouteSlug(store);
    return createPageFrame(
      templateId,
      "product",
      store,
      theme,
      "products",
      getStoreName(store),
      getStoreDescription(store),
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {products.length ? products.map((product, index) => renderProductCard(product, theme, slug, index)) : renderEmpty("No products yet", "The vendor has not published a catalog yet.") }
      </section>,
    );
  }

  function ProductDetailPage(props: TemplatePageProps) {
    const { store, products, theme } = props;
    const slug = buildRouteSlug(store);
    const product = products[0];

    if (!product) {
      return createPageFrame(templateId, "product", store, theme, "products", getStoreName(store), getStoreDescription(store), renderEmpty("Product unavailable", "The selected product could not be found."));
    }

    return createPageFrame(
      templateId,
      "product",
      store,
      theme,
      "products",
      getStoreName(store),
      getStoreDescription(store),
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className={`${theme.cardStyle} overflow-hidden`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="aspect-[4/5]">
            <StorefrontMediaFrame src={getProductImage(product)} alt={getProductName(product)} />
          </div>
        </div>
        <div className={`${theme.cardStyle} space-y-4 p-5`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
            Product detail
          </div>
          <h2 className={`text-3xl font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {getProductName(product)}
          </h2>
          {getProductDescription(product) ? <p className="text-sm leading-7" style={{ color: theme.muted }}>{getProductDescription(product)}</p> : null}
          <div className="text-lg font-bold" style={{ color: theme.accent }}>
            {getProductPrice(product)}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={`/store/${slug}/cart`} className={`px-4 py-3 text-[10px] font-black uppercase tracking-[0.18em] ${theme.buttonClass}`}>
              Add to cart
            </Link>
            <Link to={`/store/${slug}/checkout`} className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.18em]" style={{ border: `1px solid ${theme.border}` }}>
              Buy now
            </Link>
          </div>
        </div>
      </section>,
    );
  }

  function CartPage(props: TemplatePageProps) {
    const { store, cart = [], theme } = props;
    const slug = buildRouteSlug(store);
    const total = cart.reduce((sum, item) => sum + Number(item?.price ?? 0) * Number(item?.quantity ?? 1), 0);

    return createPageFrame(
      templateId,
      "cart",
      store,
      theme,
      "products",
      getStoreName(store),
      getStoreDescription(store),
      cart.length ? (
        <section className="space-y-4">
          <div className="grid gap-4">
            {cart.map((item, index) => (
              <article key={item?.id ?? index} className={`${theme.cardStyle} flex gap-3 p-4`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
                <div className="h-20 w-20 overflow-hidden rounded-2xl border" style={{ borderColor: theme.border }}>
                  <StorefrontMediaFrame src={getProductImage(item)} alt={getProductName(item)} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold">{getProductName(item)}</div>
                  <div className="text-xs" style={{ color: theme.muted }}>{getText(item?.description)}</div>
                </div>
              </article>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-[24px] border p-4" style={{ borderColor: theme.border }}>
            <div className="text-sm font-bold">Subtotal</div>
            <div className="text-base font-bold">{formatCurrency(total)}</div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={`/store/${slug}/checkout`} className={`px-4 py-3 text-[10px] font-black uppercase tracking-[0.18em] ${theme.buttonClass}`}>
              Continue to checkout
            </Link>
          </div>
        </section>
      ) : renderEmpty("Cart is empty", "Add products from the catalog to build a live checkout."),
    );
  }

  function CheckoutPage(props: TemplatePageProps) {
    const { store, cart = [], theme } = props;
    const subtotal = cart.reduce((sum, item) => sum + Number(item?.price ?? 0) * Number(item?.quantity ?? 1), 0);
    const paymentSettings = store?.payment_settings ?? store?.payment_methods ?? [];

    return createPageFrame(
      templateId,
      "payment",
      store,
      theme,
      "orders",
      getStoreName(store),
      getStoreDescription(store),
      <section className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className={`${theme.cardStyle} p-5`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
            Payment settings
          </div>
          <div className="mt-3 space-y-2 text-sm" style={{ color: theme.muted }}>
            {Array.isArray(paymentSettings) && paymentSettings.length
              ? paymentSettings.map((setting: any, index: number) => <div key={`${String(setting)}-${index}`}>{typeof setting === "string" ? setting : JSON.stringify(setting)}</div>)
              : <div>No payment settings configured yet.</div>}
          </div>
        </div>
        <div className={`${theme.cardStyle} p-5`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
            Order summary
          </div>
          <div className="mt-3 space-y-2">
            {cart.length ? cart.map((item, index) => (
              <div key={item?.id ?? index} className="flex items-center justify-between gap-3 text-sm">
                <span>{getProductName(item)}</span>
                <span>{formatCurrency(Number(item?.price ?? 0) * Number(item?.quantity ?? 1))}</span>
              </div>
            )) : <div className="text-sm" style={{ color: theme.muted }}>No items in checkout.</div>}
          </div>
          <div className="mt-4 flex items-center justify-between border-t pt-4" style={{ borderColor: theme.border }}>
            <span className="text-sm font-bold">Total</span>
            <span className="text-base font-bold">{formatCurrency(subtotal)}</span>
          </div>
        </div>
      </section>,
    );
  }

  function OrdersPage(props: TemplatePageProps) {
    const { store, orders = [], theme } = props;
    return createPageFrame(
      templateId,
      "orders",
      store,
      theme,
      "orders",
      getStoreName(store),
      getStoreDescription(store),
      orders.length ? (
        <section className="space-y-3">
          {orders.map((order, index) => (
            <article key={order?.id ?? index} className={`${theme.cardStyle} p-4`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-bold">{getText(order?.reference ?? order?.id, "Order")}</div>
                <div className="text-xs uppercase tracking-[0.18em]" style={{ color: theme.muted }}>
                  {getText(order?.status, "Pending")}
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : renderEmpty("No orders yet", "Order history appears here once customers start purchasing."),
    );
  }

  function AccountPage(props: TemplatePageProps) {
    const { store, theme } = props;
    const policies = getPolicies(store);
    return createPageFrame(
      templateId,
      "orders",
      store,
      theme,
      "settings",
      getStoreName(store),
      getStoreDescription(store),
      <section className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className={`${theme.cardStyle} p-5`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
            Store profile
          </div>
          <div className="mt-3 space-y-2 text-sm">
            <div><strong>Name:</strong> {getStoreName(store)}</div>
            <div><strong>Contact:</strong> {getText(store?.contact_email ?? store?.email ?? store?.phone ?? store?.whatsapp_number, "Not configured")}</div>
            <div><strong>Location:</strong> {getText(store?.location ?? store?.city ?? store?.address, "Not configured")}</div>
          </div>
        </div>
        <div className={`${theme.cardStyle} p-5`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
            Policies
          </div>
          <div className="mt-3 space-y-2 text-sm" style={{ color: theme.muted }}>
            {policies.length ? policies.map((policy: string, index: number) => <div key={`${policy}-${index}`}>{policy}</div>) : <div>No policies configured yet.</div>}
          </div>
        </div>
      </section>,
    );
  }

  function SearchPage(props: TemplatePageProps) {
    const { store, products, theme } = props;
    const slug = buildRouteSlug(store);
    const [query, setQuery] = useState("");
    const visible = useMemo(
      () =>
        products.filter((product) => {
          const haystack = `${getProductName(product)} ${getProductDescription(product)} ${getProductCategory(product)}`.toLowerCase();
          return haystack.includes(query.toLowerCase());
        }),
      [products, query],
    );

    return createPageFrame(
      templateId,
      "product",
      store,
      theme,
      "products",
      getStoreName(store),
      getStoreDescription(store),
      <section className="space-y-4">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products"
          className="w-full rounded-2xl border px-4 py-3 text-sm outline-none"
          style={{ borderColor: theme.border, backgroundColor: theme.surface, color: theme.text }}
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.length ? visible.map((product, index) => renderProductCard(product, theme, slug, index)) : renderEmpty("No search results", "Try a different keyword or browse the full catalog.") }
        </div>
      </section>,
    );
  }

  function WishlistPage(props: TemplatePageProps) {
    const { store, wishlist = [], products, theme } = props;
    const slug = buildRouteSlug(store);
    const visible = wishlist.length ? wishlist : products.filter((product) => Boolean(product?.is_wishlisted));

    return createPageFrame(
      templateId,
      "product",
      store,
      theme,
      "products",
      getStoreName(store),
      getStoreDescription(store),
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.length ? visible.map((product, index) => renderProductCard(product, theme, slug, index)) : renderEmpty("Wishlist is empty", "Saved items appear here once shoppers start hearting products.") }
      </section>,
    );
  }

  return {
    Navbar,
    Footer,
    Homepage,
    CategoryPage,
    ProductListPage,
    ProductDetailPage,
    CartPage,
    CheckoutPage,
    OrdersPage,
    AccountPage,
    SearchPage,
    WishlistPage,
    Layout,
  };
}
