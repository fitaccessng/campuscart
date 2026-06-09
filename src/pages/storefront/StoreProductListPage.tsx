import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, StorefrontBottomNav, StorefrontShell } from "@/components";
import { StorefrontMediaFrame } from "@/components/storefront/StorefrontChrome";
import { useProducts } from "@/features/products/hooks";
import { useVendorBySlug } from "@/features/vendors/hooks";
import { addToCart } from "@/lib/cart";
import { formatCurrency, getThemeById, storeThemes } from "@/data/mvp";
import { getStorefrontJourneyTone } from "./journeyTone";

import { getStoreSlug } from "./shared";

type StorefrontProduct = {
  id: string;
  title: string;
  description?: string;
  price: number;
  category: string;
  status: string;
  stock: number;
  images: string[];
  badge?: string;
};

export default function StoreProductListPage() {
  const { slug } = useParams();
  const { data: vendor, isLoading, isError } = useVendorBySlug(slug);
  const productsQuery = useProducts(undefined, vendor?.id, !!vendor);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "price-low">("latest");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const theme = getThemeById(vendor?.theme_id ?? storeThemes[0].id);
  const tone = getStorefrontJourneyTone("product", (vendor as any)?.selectedTemplate ?? vendor?.template_id ?? "asos-marketplace");
  const storeSlug = getStoreSlug(vendor, slug ?? "");

  const liveProducts = useMemo<StorefrontProduct[]>(
    () =>
      (productsQuery.data ?? []).map((product) => ({
        id: product.id,
        title: product.title,
        description: product.description ?? "",
        price: Number(product.price),
        category: (product as any).category ?? vendor?.category ?? "Products",
        status: product.status,
        stock: product.stock,
        images: product.images,
        badge: product.status,
      })),
    [productsQuery.data, vendor?.category],
  );

  const categories = useMemo(() => {
    const list = new Set<string>();
    liveProducts.forEach((product) => {
      if (product.category) list.add(product.category);
    });
    return ["All", ...Array.from(list)];
  }, [liveProducts]);

  const processedProducts = useMemo(() => {
    let result = [...liveProducts];

    if (selectedCategory !== "All") {
      result = result.filter((product) => product.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (product) => product.title.toLowerCase().includes(query) || product.description?.toLowerCase().includes(query),
      );
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    return result;
  }, [liveProducts, selectedCategory, searchQuery, sortBy]);

  const heroSoftTextClass = tone.mode === "dense" ? "text-slate-700" : "text-white/80";
  const cardGridClass =
    tone.mode === "feed"
      ? "grid gap-4 md:grid-cols-2 2xl:grid-cols-3"
      : tone.mode === "compact"
        ? "grid gap-3 md:grid-cols-2 xl:grid-cols-3"
        : tone.mode === "dense"
          ? "grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          : "grid gap-4 md:grid-cols-2 xl:grid-cols-2";

  if (isLoading || productsQuery.isLoading) return <LoadingState message="Loading the product list..." />;
  if (isError) return <ErrorState message="Could not load this storefront." />;
  if (!vendor) {
    return <EmptyState title="Storefront offline" description="The store could not be matched to a live vendor record." />;
  }

  return (
    <StorefrontShell
      vendor={vendor}
      slug={storeSlug}
      theme={theme}
      tone={tone}
      showHero={false}
      showBottomNav={false}
      activeNav="products"
      title={vendor.store_name ?? tone.title}
      description={vendor.description || tone.copy}
    >
      <div
        className={`mx-auto w-full max-w-7xl overflow-hidden ${theme.shellClass}`}
        style={{
          backgroundColor: theme.background,
          color: theme.text,
          borderColor: theme.border,
          fontFamily: theme.bodyFontFamily,
        }}
      >
        <section
          className={`relative overflow-hidden px-4 py-5 sm:px-6 sm:py-6 ${tone.heroClass}`}
          style={{
            background: vendor.banner_url ? undefined : tone.mode === "chat" ? "#075E54" : theme.bannerGradient,
            color: tone.mode === "dense" ? theme.text : "#fff",
          }}
        >
          {vendor.banner_url ? (
            <img
              src={vendor.banner_url}
              alt={vendor.store_name ?? "Store banner"}
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
          ) : null}
          <div className={`absolute inset-0 ${tone.mode === "dense" ? "bg-white/10" : "bg-black/35"}`} />
          <div className="relative z-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="space-y-3">
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.28em] ${
                  tone.mode === "dense" ? "border-slate-200 bg-white text-slate-700" : "border-white/15 bg-white/12 text-white"
                }`}
              >
                {tone.eyebrow}
              </span>
              <div className="space-y-2">
                <h1 className={`max-w-3xl text-[30px] font-black leading-tight sm:text-[38px] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                  {tone.title}
                </h1>
                <p className={`max-w-2xl text-sm leading-7 sm:text-base ${heroSoftTextClass}`}>{tone.copy}</p>
                <p className={`max-w-2xl text-sm leading-7 ${heroSoftTextClass}`}>Browse everything in {vendor.store_name ?? "the store"} with the same template personality from discovery to checkout.</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-white/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white">
                  {processedProducts.length} items
                </span>
                <span className="rounded-full bg-white/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white">
                  {categories.length - 1} categories
                </span>
                <span className="rounded-full bg-white/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white">
                  {formatCurrency(liveProducts.reduce((sum, product) => sum + product.price, 0))}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to={`/store/${storeSlug}/cart`}
                  className="rounded-full px-4 py-3 text-[11px] font-black uppercase tracking-[0.22em] text-white"
                  style={{ backgroundColor: theme.accent }}
                >
                  Open cart
                </Link>
                <Link
                  to={`/store/${storeSlug}/payment`}
                  className="rounded-full border px-4 py-3 text-[11px] font-black uppercase tracking-[0.22em]"
                  style={{ borderColor: tone.mode === "dense" ? theme.border : "rgba(255,255,255,0.2)" }}
                >
                  Checkout
                </Link>
              </div>
            </div>

            <div className={`rounded-[28px] border px-4 py-4 backdrop-blur-xl ${tone.mode === "dense" ? "border-slate-200 bg-white text-slate-900" : "border-white/15 bg-white/12 text-white"}`} style={{ borderColor: tone.mode === "dense" ? theme.border : undefined }}>
              <div className={`text-[10px] font-black uppercase tracking-[0.24em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/70"}`}>
                Store highlight
              </div>
              <div className={`mt-3 text-xl font-black leading-tight ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {vendor.description ?? "Clean storefront catalog with quick purchase options."}
              </div>
              <div className={`mt-4 flex items-center justify-between text-sm ${tone.mode === "dense" ? "text-slate-600" : "text-white/75"}`}>
                <span>{vendor.location ?? "Online store"}</span>
                <span>{vendor.category ?? "General"}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-2xl border px-3 py-3" style={{ borderColor: tone.mode === "dense" ? theme.border : "rgba(255,255,255,0.15)" }}>
                  <div className={`text-[9px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Mode</div>
                  <div className="mt-1 text-sm font-black">{tone.mode}</div>
                </div>
                <div className="rounded-2xl border px-3 py-3" style={{ borderColor: tone.mode === "dense" ? theme.border : "rgba(255,255,255,0.15)" }}>
                  <div className={`text-[9px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Checkout</div>
                  <div className="mt-1 text-sm font-black">{vendor.whatsapp_number ? "WhatsApp + card" : "Card only"}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`grid gap-4 px-4 pb-32 pt-4 sm:px-5 lg:grid-cols-[300px_1fr] ${tone.gridClass}`}>
          <aside className="space-y-4 lg:sticky lg:top-4 lg:self-start">
            <div className={tone.panelClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Search and sort
              </div>
              <div className="mt-3 space-y-3">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px]" style={{ color: theme.muted }}>
                    search
                  </span>
                  <input
                    className={`w-full py-3 pl-10 pr-4 text-sm outline-none ${theme.searchClass}`}
                    style={{ borderColor: theme.border, backgroundColor: theme.surface }}
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={`Search ${vendor.store_name ?? "store"}...`}
                  />
                </div>
                <div className={tone.mode === "compact" ? "grid gap-2" : "grid grid-cols-2 gap-2"}>
                  <button
                    type="button"
                    className={`rounded-[18px] border px-3 py-3 text-sm font-bold ${theme.buttonClass}`}
                    style={{
                      borderColor: sortBy === "latest" ? theme.accent : theme.border,
                      backgroundColor: sortBy === "latest" ? `${theme.accent}14` : theme.surface,
                      color: sortBy === "latest" ? theme.accent : theme.text,
                    }}
                    onClick={() => setSortBy("latest")}
                  >
                    Latest
                  </button>
                  <button
                    type="button"
                    className={`rounded-[18px] border px-3 py-3 text-sm font-bold ${theme.buttonClass}`}
                    style={{
                      borderColor: sortBy === "price-low" ? theme.accent : theme.border,
                      backgroundColor: sortBy === "price-low" ? `${theme.accent}14` : theme.surface,
                      color: sortBy === "price-low" ? theme.accent : theme.text,
                    }}
                    onClick={() => setSortBy("price-low")}
                  >
                    Price low
                  </button>
                </div>
              </div>
            </div>

            <div className={tone.panelClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Categories
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((category) => {
                  const isSelected = category === selectedCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      className={`rounded-full border px-3 py-2 text-[11px] font-black uppercase tracking-[0.18em] ${theme.pillStyle}`}
                      style={{
                        borderColor: isSelected ? theme.accent : theme.border,
                        backgroundColor: isSelected ? `${theme.accent}14` : theme.surface,
                        color: isSelected ? theme.accent : theme.muted,
                      }}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={tone.summaryClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Checkout path
              </div>
              <div className={`mt-2 text-2xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                Browsing to payment
              </div>
              <p className="mt-2 text-sm leading-7" style={{ color: theme.muted }}>
                Keep the same template personality all the way through cart and checkout. The next step is already wired in.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to={`/store/${storeSlug}/cart`}
                  className="rounded-full px-4 py-3 text-[10px] font-black uppercase tracking-[0.22em] text-white"
                  style={{ backgroundColor: theme.accent }}
                >
                  Go to cart
                </Link>
                <Link
                  to={`/store/${storeSlug}/payment`}
                  className="rounded-full border px-4 py-3 text-[10px] font-black uppercase tracking-[0.22em]"
                  style={{ borderColor: theme.border }}
                >
                  Open payment
                </Link>
              </div>
            </div>
          </aside>

          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                  Results
                </p>
                <h2 className={`mt-1 text-xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                  {processedProducts.length} products ready to buy
                </h2>
              </div>
              <div
                className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em]"
                style={{ borderColor: theme.border, color: theme.muted }}
              >
                {vendor.whatsapp_number ? "WhatsApp enabled" : "Card checkout only"}
              </div>
            </div>

            {processedProducts.length ? (
              <div className={cardGridClass}>
                {processedProducts.map((product) => {
                  const image = product.images[0] ?? null;
                  const isFeed = tone.mode === "feed";
                  const isCompact = tone.mode === "compact";
                  const cardImageClass = isFeed ? "aspect-[4/5]" : isCompact ? "aspect-[5/4]" : "aspect-[4/3]";

                  return (
                    <article
                      key={product.id}
                      className={`group overflow-hidden border transition hover:-translate-y-1 ${tone.cardClass} ${
                        isCompact ? "shadow-[0_10px_28px_-22px_rgba(15,23,42,0.18)]" : "shadow-[0_14px_40px_-24px_rgba(15,23,42,0.22)]"
                      }`}
                      style={{ borderColor: theme.border, backgroundColor: theme.surface }}
                    >
                    <Link to={`/store/${storeSlug}/product/${product.id}`} className="block">
                        <div className={`relative overflow-hidden ${cardImageClass}`}>
                          <StorefrontMediaFrame src={image} alt={product.title} className="transition duration-500 group-hover:scale-105" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                          <span
                            className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.22em] text-white"
                            style={{ backgroundColor: theme.accent }}
                          >
                            {product.badge ?? "Item"}
                          </span>
                        </div>
                      </Link>

                      <div className="space-y-3 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                              {product.category}
                            </p>
                            <h3 className={`mt-1 line-clamp-2 text-lg font-black leading-tight ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                              {product.title}
                            </h3>
                          </div>
                          <div className="text-right">
                            <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                              Price
                            </div>
                            <div className="text-lg font-black font-mono" style={{ color: theme.accent }}>
                              {formatCurrency(product.price)}
                            </div>
                          </div>
                        </div>

                        {product.description ? (
                          <p className="line-clamp-2 text-sm leading-6" style={{ color: theme.muted }}>
                            {product.description}
                          </p>
                        ) : null}

                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="rounded-full border px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em]"
                            style={{ borderColor: theme.border, color: theme.muted }}
                          >
                            Stock {product.stock}
                          </span>
                          <div className="flex items-center gap-2">
                  <Link
                    to={`/store/${storeSlug}/product/${product.id}`}
                    className="rounded-full border px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.18em]"
                    style={{ backgroundColor: `${theme.accent}12`, color: theme.accent, borderColor: theme.border }}
                  >
                              View
                            </Link>
                            <button
                              type="button"
                              className="rounded-full px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-white"
                              style={{ backgroundColor: theme.accent }}
                              onClick={() =>
                                addToCart(
                                  {
                                    productId: product.id,
                                    title: product.title,
                                    price: product.price,
                                    imageUrl: image ?? undefined,
                                    vendorId: vendor.id,
                                    vendorSlug: storeSlug,
                                  },
                                  1,
                                  storeSlug,
                                )
                              }
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <EmptyState title="No products match" description="Try a different category or clear the search field." />
            )}

            <section className={tone.summaryClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                    Ready for checkout
                  </p>
                  <h3 className={`text-2xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                    Continue with the same theme through cart and payment.
                  </h3>
                  <p className="max-w-2xl text-sm leading-7" style={{ color: theme.muted }}>
                    This page now behaves like the opening chapter of the template rather than a generic product index.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <Link
                    to={`/store/${storeSlug}/cart`}
                    className="rounded-full px-5 py-3 text-sm font-black text-white"
                    style={{ backgroundColor: theme.accent }}
                  >
                    Open cart
                  </Link>
                  <Link
                    to={`/store/${storeSlug}/payment`}
                    className="rounded-full border px-5 py-3 text-sm font-black"
                    style={{ borderColor: theme.border }}
                  >
                    Go to payment
                  </Link>
                </div>
              </div>
            </section>
          </section>
        </section>

        <StorefrontBottomNav basePath={`/store/${storeSlug}`} active="products" accent={theme.accent} />
      </div>
    </StorefrontShell>
  );
}
