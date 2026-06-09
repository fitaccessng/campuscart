import { Link } from "react-router-dom";

import type { StorefrontTheme } from "@/data/mvp";

export interface StorefrontTemplateProps {
  store: any;
  products: any[];
  theme: StorefrontTheme;
}

export type TemplateMode =
  | "minimalGrid"
  | "electronics"
  | "instagram"
  | "luxury"
  | "fastFood"
  | "marketplace"
  | "catalog"
  | "oneProduct"
  | "campusVibes"
  | "streetwear";

export interface StorefrontTemplateConfig {
  mode: TemplateMode;
  eyebrow: string;
  title: string;
  copy: string;
  heroPosition: "top" | "split" | "stacked" | "inline";
  productLayoutClass: string;
  cardVariant: "grid" | "list" | "feed" | "compact" | "feature" | "catalog";
  showSearch: boolean;
  showCategories: boolean;
  showCheckout: boolean;
  showFooterNav: boolean;
}

function getProductImage(product: any) {
  return product.imageUrl ?? product.images?.[0] ?? "";
}

function getProductName(product: any) {
  return product.name ?? product.title ?? "";
}

function getProductDescription(product: any) {
  return product.description ?? product.summary ?? "";
}

function getProductPrice(product: any) {
  const value = Number(product.price ?? 0);
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(value);
}

function getProductBadge(product: any) {
  const badge = String(product.badge ?? product.status ?? "NEW").toUpperCase();
  return badge.length > 12 ? badge.slice(0, 12) : badge;
}

function getStoreSlug(store: any) {
  return store?.slug ?? String(store?.store_name ?? "store")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getStoreImage(store: any) {
  return store?.logo_url ?? store?.avatar_url ?? "";
}

function getStoreName(store: any) {
  return store?.store_name ?? store?.name ?? "";
}

function getStoreDescription(store: any) {
  return store?.description ?? "";
}

function getStoreLocation(store: any) {
  return store?.location ?? store?.city ?? "";
}

function getStoreCategory(store: any) {
  return store?.category ?? "";
}

function getStoreContact(store: any) {
  return store?.whatsapp_number ?? store?.phone ?? "";
}

function getStoreCategories(products: any[]) {
  const categories = new Set<string>();
  products.forEach((product) => {
    if (typeof product.category === "string" && product.category.trim()) {
      categories.add(product.category);
    }
  });
  return ["All", ...Array.from(categories).slice(0, 5)];
}

function renderProductCard(
  product: any,
  store: any,
  theme: StorefrontTheme,
  cardVariant: StorefrontTemplateConfig["cardVariant"],
  index: number,
) {
  const image = getProductImage(product);
  const name = getProductName(product);
  const description = getProductDescription(product);
  const price = getProductPrice(product);
  const badge = getProductBadge(product);
  const detailHref = `/shop/${getStoreSlug(store)}/product/${product.id ?? index}`;

  if (cardVariant === "list") {
    return (
      <article
        key={product.id ?? `${name}-${index}`}
        className={`${theme.productCardClass} flex gap-3 p-3`}
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
          <img src={image} alt={name} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className={`truncate text-[11px] font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {name}
              </div>
              <div className="mt-0.5 line-clamp-2 text-[10px] leading-relaxed" style={{ color: theme.muted }}>
                {description}
              </div>
            </div>
            <span className="rounded-full px-2 py-1 text-[8px] font-black uppercase tracking-[0.24em]" style={{ backgroundColor: `${theme.accent}15`, color: theme.accent }}>
              {badge}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold font-mono" style={{ color: theme.accent }}>
              {price}
            </span>
            <div className="flex items-center gap-2">
              <Link
                to={detailHref}
                className="rounded-full px-3 py-1.5 text-[9px] font-extrabold"
                style={{ backgroundColor: `${theme.accent}12`, color: theme.accent, border: `1px solid ${theme.border}` }}
              >
                View product
              </Link>
              <button type="button" className={`${theme.quickAddClass} px-3 py-1.5 text-[9px] font-extrabold`} style={{ backgroundColor: theme.accent }}>
                Add
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (cardVariant === "feed") {
    return (
      <article
        key={product.id ?? `${name}-${index}`}
        className={`${theme.productCardClass} overflow-hidden`}
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div className="relative aspect-[4/5]">
          <img src={image} alt={name} className="h-full w-full object-cover" />
          <span className="absolute left-3 top-3 rounded-full px-2 py-1 text-[8px] font-black uppercase tracking-[0.24em] text-white" style={{ backgroundColor: theme.accent }}>
            {badge}
          </span>
        </div>
        <div className="space-y-2 p-3">
          <div className={`truncate text-[12px] font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {name}
          </div>
          <div className="text-[10px] leading-relaxed" style={{ color: theme.muted }}>
            {description}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold font-mono" style={{ color: theme.accent }}>
              {price}
            </span>
            <div className="flex items-center gap-2">
              <Link
                to={detailHref}
                className="rounded-full px-3 py-1.5 text-[9px] font-extrabold"
                style={{ backgroundColor: `${theme.accent}12`, color: theme.accent, border: `1px solid ${theme.border}` }}
              >
                View
              </Link>
              <button type="button" className={`${theme.quickAddClass} px-3 py-1.5 text-[9px] font-extrabold`} style={{ backgroundColor: theme.accent }}>
                Add
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (cardVariant === "feature") {
    return (
      <article
        key={product.id ?? `${name}-${index}`}
        className={`${theme.productCardClass} overflow-hidden`}
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div className="grid gap-0 md:grid-cols-[1.2fr_0.8fr]">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[240px]">
            <img src={image} alt={name} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-between gap-4 p-4">
            <div>
              <span className="rounded-full px-2 py-1 text-[8px] font-black uppercase tracking-[0.24em]" style={{ backgroundColor: `${theme.accent}15`, color: theme.accent }}>
                Featured
              </span>
              <h3 className={`mt-3 text-xl font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {name}
              </h3>
              <p className="mt-2 text-sm leading-7" style={{ color: theme.muted }}>
                {description}
              </p>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-base font-bold font-mono" style={{ color: theme.accent }}>
                {price}
              </span>
              <div className="flex items-center gap-2">
                <Link
                  to={detailHref}
                  className="rounded-full px-4 py-2 text-[10px] font-extrabold"
                  style={{ backgroundColor: `${theme.accent}12`, color: theme.accent, border: `1px solid ${theme.border}` }}
                >
                  View product
                </Link>
                <button type="button" className={`${theme.quickAddClass} px-4 py-2 text-[10px] font-extrabold`} style={{ backgroundColor: theme.accent }}>
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (cardVariant === "catalog") {
    return (
      <article
        key={product.id ?? `${name}-${index}`}
        className={`${theme.productCardClass} flex items-center gap-3 p-3`}
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-2xl">
          <img src={image} alt={name} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className={`truncate text-[11px] font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {name}
          </div>
          <div className="mt-0.5 line-clamp-2 text-[10px]" style={{ color: theme.muted }}>
            {description}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[10px] font-bold font-mono" style={{ color: theme.accent }}>
              {price}
            </span>
            <Link to={detailHref} className="rounded-full px-2 py-1 text-[8px] font-black uppercase tracking-[0.24em]" style={{ backgroundColor: `${theme.accent}15`, color: theme.accent }}>
              View product
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      key={product.id ?? `${name}-${index}`}
      className={`${theme.productCardClass} overflow-hidden`}
      style={{ backgroundColor: theme.surface, borderColor: theme.border }}
    >
      <div className="relative aspect-square">
        <img src={image} alt={name} className="h-full w-full object-cover" />
        <span className="absolute left-2 top-2 rounded-full px-2 py-1 text-[8px] font-black uppercase tracking-[0.24em] text-white" style={{ backgroundColor: theme.accent }}>
          {badge}
        </span>
      </div>
      <div className="space-y-1.5 p-3">
        <div className={`truncate text-[11px] font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
          {name}
        </div>
        <div className="text-[10px] leading-relaxed" style={{ color: theme.muted }}>
          {description}
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold font-mono" style={{ color: theme.accent }}>
            {price}
          </span>
          <div className="flex items-center gap-2">
            <Link to={detailHref} className="rounded-full px-2 py-1 text-[8px] font-black uppercase tracking-[0.24em]" style={{ backgroundColor: `${theme.accent}15`, color: theme.accent }}>
              View product
            </Link>
            <button type="button" className={`${theme.quickAddClass} px-3 py-1.5 text-[9px] font-extrabold`} style={{ backgroundColor: theme.accent }}>
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function createStorefrontTemplate(config: StorefrontTemplateConfig) {
  return function StorefrontTemplate({ store, products, theme }: StorefrontTemplateProps) {
    const resolvedStore = store;
    const resolvedProducts = products ?? [];
    const categories = getStoreCategories(resolvedProducts);
    const storeSlug = getStoreSlug(resolvedStore);
    const heroProduct = resolvedProducts[0];
    const storeName = getStoreName(resolvedStore);
    const headline = config.mode === "oneProduct" && heroProduct ? getProductName(heroProduct) : storeName;
    const heroDescription = config.mode === "oneProduct" && heroProduct ? getProductDescription(heroProduct) : getStoreDescription(resolvedStore);
    const heroImage = heroProduct ? getProductImage(heroProduct) : "";
    const storeImage = getStoreImage(resolvedStore);
    const storeContact = getStoreContact(resolvedStore);
    const cartSubtotal = resolvedProducts.reduce((sum, item) => sum + Number(item.price ?? 0), 0);
    const cartItemCount = resolvedProducts.length;
    const heroShellClass =
      config.heroPosition === "split"
        ? "grid gap-0 md:grid-cols-[1.1fr_0.9fr]"
        : config.heroPosition === "inline"
          ? "grid gap-0 md:grid-cols-[0.9fr_1.1fr]"
          : config.heroPosition === "stacked"
            ? "block"
            : "block";

    return (
      <section
      className={`relative mx-auto w-full max-w-7xl overflow-hidden ${theme.shellClass}`}
      style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}
    >
        <header className="flex items-center justify-between border-b px-4 pb-4 pt-5" style={{ borderColor: theme.border }}>
          <div className="flex min-w-0 items-center gap-2">
            <div
              className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-2xl border"
              style={{ backgroundColor: theme.surface, color: theme.accent, borderColor: theme.border }}
            >
              {storeImage ? (
                <img src={storeImage} alt={resolvedStore?.store_name ?? "Store logo"} className="h-full w-full object-cover" />
              ) : (
                <span className="material-symbols-outlined text-[18px]">storefront</span>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[8px] font-black uppercase tracking-[0.28em]" style={{ color: theme.muted }}>
                {getStoreCategory(resolvedStore)}
              </div>
              <div className={`truncate text-[14px] font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {storeName}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <div className="text-[8px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                Cart
              </div>
              <div className="text-[11px] font-bold font-mono" style={{ color: theme.accent }}>
                {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(cartSubtotal)}
              </div>
            </div>
            <div className="grid h-9 w-9 place-items-center rounded-2xl border bg-white/60" style={{ borderColor: theme.border }}>
              <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
            </div>
          </div>
        </header>

        <div className="space-y-4 px-4 pb-24 pt-4 sm:px-5 lg:px-6">
          <div className={`relative overflow-hidden ${theme.heroClass} ${heroShellClass}`} style={{ background: theme.bannerGradient, color: "#fff" }}>
            {resolvedStore?.banner_url ? <img src={resolvedStore.banner_url} alt={resolvedStore?.store_name ?? "Store banner"} className="absolute inset-0 h-full w-full object-cover opacity-25" /> : null}
            <div className="relative p-4 md:p-5">
              {getStoreCategory(resolvedStore) ? (
                <span className="inline-flex rounded-full border border-white/15 bg-white/12 px-2.5 py-1 text-[8px] font-black uppercase tracking-[0.24em] text-white">
                  {getStoreCategory(resolvedStore)}
                </span>
              ) : null}
              <h2 className={`mt-2 text-xl font-black leading-tight ${theme.headlineFont} md:text-[1.7rem]`} style={{ fontFamily: theme.headlineFontFamily }}>
                {headline}
              </h2>
              {heroDescription ? <p className="mt-1 text-[11px] leading-relaxed text-white/75">{heroDescription}</p> : null}
              <div className="mt-3 flex flex-wrap gap-2 text-[8px] font-black uppercase tracking-[0.22em] text-white/85">
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">
                  {getStoreLocation(resolvedStore)}
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">
                  {getStoreCategory(resolvedStore)}
                </span>
                {storeContact ? (
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">
                    {storeContact}
                  </span>
                ) : null}
              </div>
            </div>
            {config.mode === "oneProduct" && heroProduct ? (
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[180px]">
                <img src={heroImage} alt={headline} className="h-full w-full object-cover" />
              </div>
            ) : null}
          </div>

          {config.showSearch ? (
            <div className={`flex items-center gap-2 px-3 py-2 ${theme.searchClass}`} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <span className="material-symbols-outlined text-sm" style={{ color: theme.muted }}>
                search
              </span>
              <input
                readOnly
                value=""
                placeholder="Search products, categories, brands..."
                className="w-full bg-transparent text-[11px] outline-none placeholder:opacity-100"
                style={{ color: theme.text, caretColor: theme.accent }}
              />
            </div>
          ) : null}

          {config.showCategories ? (
            <div className={`flex gap-2 overflow-x-auto pb-1 hide-scrollbar ${theme.filterRailClass}`} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
            {categories.map((category, index) => {
              const active = index === 0;
              return (
                  <span
                    key={category}
                    className={`whitespace-nowrap rounded-full px-3 py-2 text-[9px] font-bold uppercase tracking-[0.18em] ${
                      active ? theme.pillStyle : ""
                    }`}
                    style={
                      active
                        ? { backgroundColor: theme.accent, color: "#fff" }
                        : { border: `1px solid ${theme.border}`, color: theme.muted }
                    }
                  >
                    {category}
                  </span>
                );
              })}
            </div>
          ) : null}

          {config.mode === "oneProduct" && heroProduct ? (
            <div className="space-y-3">
              <div className={`rounded-2xl border p-3 ${theme.productCardClass}`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[8px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                      Featured product
                    </div>
                    <div className={`mt-1 text-base font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                      {getProductName(heroProduct)}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold font-mono" style={{ color: theme.accent }}>
                    {getProductPrice(heroProduct)}
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed" style={{ color: theme.muted }}>
                  {getProductDescription(heroProduct)}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {resolvedProducts.slice(1, 3).map((product, index) => renderProductCard(product, resolvedStore, theme, "compact", index))}
              </div>
            </div>
          ) : null}

          {resolvedProducts.length ? (
            <div className={config.productLayoutClass}>
              {resolvedProducts.map((product, index) => renderProductCard(product, resolvedStore, theme, config.cardVariant, index))}
            </div>
          ) : (
            <div className={`rounded-[28px] border p-5 ${theme.productCardClass}`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
              <div className={`text-lg font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                No products yet
              </div>
              <p className="mt-2 text-sm leading-7" style={{ color: theme.muted }}>
                Add products in the vendor dashboard and they will appear here automatically.
              </p>
            </div>
          )}
        </div>

        {config.showCheckout ? (
          <div
            className={`absolute bottom-14 left-3 right-3 z-20 flex items-center justify-between gap-3 border px-3 py-3 ${theme.checkoutSheetClass}`}
            style={{ background: theme.accent, borderColor: theme.border }}
          >
            <div className="min-w-0">
              <div className="text-[8px] font-black uppercase tracking-[0.28em] text-white/60">Cart + Checkout</div>
              <div className="truncate text-[11px] font-black font-mono text-white">
                {cartItemCount} items ready · {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(cartSubtotal)}
              </div>
              <div className="mt-0.5 text-[8px] uppercase tracking-[0.22em] text-white/60">
                Payment via WhatsApp or card on checkout
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" className={`${theme.buttonClass} px-3 py-2 text-[10px] font-extrabold`} style={{ backgroundColor: "#10b981" }}>
                Checkout
              </button>
              <button type="button" className="rounded-full border border-white/20 px-3 py-2 text-[10px] font-extrabold text-white/90">
                Pay
              </button>
            </div>
          </div>
        ) : null}

        {config.showFooterNav ? (
          <nav
            className={`absolute bottom-0 left-0 right-0 z-30 flex h-14 items-center justify-around px-2 text-[8px] font-bold ${theme.tabBarClass}`}
            style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.muted }}
            aria-label="Storefront navigation"
          >
            {[
              { icon: "home", label: "Home", to: `/shop/${storeSlug}` },
              { icon: "search", label: "Search", to: `/shop/${storeSlug}/products` },
              { icon: "shopping_bag", label: "Cart", to: `/shop/${storeSlug}/cart` },
              { icon: "person", label: "Account", to: `/shop/${storeSlug}/account` },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="flex flex-col items-center gap-0.5 rounded-xl px-2 py-1 transition active:scale-[0.98]"
                style={{ color: item.label === "Home" ? theme.accent : theme.muted }}
              >
                <span className="material-symbols-outlined text-sm">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        ) : null}
      </section>
    );
  };
}
