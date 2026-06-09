import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, StorefrontShell } from "@/components";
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

export default function StoreHomePage() {
  const { slug } = useParams();
  const { data: vendor, isLoading, isError } = useVendorBySlug(slug);
  const productsQuery = useProducts(undefined, vendor?.id, !!vendor);
  const store = vendor as any;
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "price-low">("latest");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const theme = getThemeById(store?.theme_id ?? storeThemes[0].id);
  const tone = getStorefrontJourneyTone("product", store?.selectedTemplate ?? store?.template_id ?? "asos-marketplace");
  const storeSlug = getStoreSlug(store, slug ?? "");

  const liveProducts = useMemo<StorefrontProduct[]>(
    () =>
      (productsQuery.data ?? []).map((product) => ({
        id: product.id,
        title: product.title,
        description: product.description ?? "",
        price: Number(product.price),
        category: (product as any).category ?? store?.category ?? product.status ?? "Products",
        status: product.status,
        stock: product.stock,
        images: product.images,
        badge: product.status,
      })),
    [productsQuery.data, store?.category],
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

  if (isLoading || productsQuery.isLoading) return <LoadingState message="Connecting to merchant storefront node..." />;
  if (isError) return <ErrorState message="Could not sync active store catalog records." />;
  if (!vendor) {
    return <EmptyState title="Storefront Offline" description="The requested merchant endpoint does not match any current registry records." />;
  }

  const isFeed = tone.mode === "feed";
  const isCompact = tone.mode === "compact";

  return (
    <StorefrontShell
      vendor={store}
      slug={storeSlug}
      theme={theme}
      tone={tone}
      activeNav="home"
      title={store.store_name ?? tone.title}
      description={store.description || tone.copy}
      subcopy="The home page now matches the personality of the rest of the storefront, so browsing feels continuous from first glance."
      metrics={[
        { label: "items", value: String(processedProducts.length) },
        { label: "categories", value: String(categories.length - 1) },
        { label: "catalog value", value: formatCurrency(liveProducts.reduce((sum, product) => sum + product.price, 0)) },
      ]}
      heroActions={
        <>
          <Link to={`/store/${storeSlug}/products`} className="rounded-full px-4 py-3 text-[11px] font-black uppercase tracking-[0.22em] text-white" style={{ backgroundColor: theme.accent }}>
            Browse catalog
          </Link>
          <Link to={`/store/${storeSlug}/cart`} className="rounded-full border px-4 py-3 text-[11px] font-black uppercase tracking-[0.22em]" style={{ borderColor: store?.theme_id ? theme.border : "rgba(255,255,255,0.2)" }}>
            Open cart
          </Link>
        </>
      }
      heroCard={
        <>
          <div className={`text-[10px] font-black uppercase tracking-[0.24em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/70"}`}>Store highlight</div>
          <div className={`mt-3 text-xl font-black leading-tight ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store.location ?? store.category ?? "Online storefront"}
          </div>
          <div className={`mt-4 flex items-center justify-between text-sm ${tone.mode === "dense" ? "text-slate-600" : "text-white/75"}`}>
            <span>{store.whatsapp_number ? "WhatsApp enabled" : "Card checkout"}</span>
            <span>{store.category ?? "General"}</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-2xl border px-3 py-3" style={{ borderColor: tone.mode === "dense" ? theme.border : "rgba(255,255,255,0.15)" }}>
              <div className={`text-[9px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Tone</div>
              <div className="mt-1 text-sm font-black capitalize">{tone.mode}</div>
            </div>
            <div className="rounded-2xl border px-3 py-3" style={{ borderColor: tone.mode === "dense" ? theme.border : "rgba(255,255,255,0.15)" }}>
              <div className={`text-[9px] font-black uppercase tracking-[0.22em] ${tone.mode === "dense" ? "text-slate-500" : "text-white/60"}`}>Products</div>
              <div className="mt-1 text-sm font-black">{processedProducts.length}</div>
            </div>
          </div>
        </>
      }
    >
      <section className={`grid gap-4 lg:grid-cols-[300px_1fr] ${tone.gridClass}`}>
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
                    placeholder={`Search ${store.store_name ?? "store"}...`}
                  />
                </div>
                <div className={isCompact ? "grid gap-2" : "grid grid-cols-2 gap-2"}>
                  <button
                    type="button"
                    className={`rounded-[18px] border px-3 py-3 text-sm font-bold ${theme.buttonClass}`}
                    style={{ borderColor: sortBy === "latest" ? theme.accent : theme.border, backgroundColor: sortBy === "latest" ? `${theme.accent}14` : theme.surface, color: sortBy === "latest" ? theme.accent : theme.text }}
                    onClick={() => setSortBy("latest")}
                  >
                    Latest
                  </button>
                  <button
                    type="button"
                    className={`rounded-[18px] border px-3 py-3 text-sm font-bold ${theme.buttonClass}`}
                    style={{ borderColor: sortBy === "price-low" ? theme.accent : theme.border, backgroundColor: sortBy === "price-low" ? `${theme.accent}14` : theme.surface, color: sortBy === "price-low" ? theme.accent : theme.text }}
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
                      style={{ borderColor: isSelected ? theme.accent : theme.border, backgroundColor: isSelected ? `${theme.accent}14` : theme.surface, color: isSelected ? theme.accent : theme.muted }}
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
                Quick path
              </div>
              <div className={`mt-2 text-2xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                Browse, choose, add
              </div>
              <p className="mt-2 text-sm leading-7" style={{ color: theme.muted }}>
                The same style language now carries through to cart and checkout, so the journey feels designed end-to-end.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to={`/store/${storeSlug}/cart`} className="rounded-full px-4 py-3 text-[10px] font-black uppercase tracking-[0.22em] text-white" style={{ backgroundColor: theme.accent }}>
                  Cart
                </Link>
                <Link to={`/store/${storeSlug}/payment`} className="rounded-full border px-4 py-3 text-[10px] font-black uppercase tracking-[0.22em]" style={{ borderColor: theme.border }}>
                  Payment
                </Link>
              </div>
            </div>
          </aside>

          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                  Browse
                </p>
                <h2 className={`mt-1 text-xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                  {processedProducts.length} products ready to buy
                </h2>
              </div>
              <div className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em]" style={{ borderColor: theme.border, color: theme.muted }}>
                {store.whatsapp_number ? "WhatsApp enabled" : "Card checkout only"}
              </div>
            </div>

            <div className={isFeed ? "grid gap-4 md:grid-cols-2 2xl:grid-cols-3" : isCompact ? "grid gap-3 md:grid-cols-2 xl:grid-cols-3" : "grid gap-4 md:grid-cols-2 xl:grid-cols-3"}>
              {processedProducts.map((product) => {
                const image = product.images[0] ?? null;
                return (
                  <article
                    key={product.id}
                    className={`group overflow-hidden border transition hover:-translate-y-1 ${tone.cardClass} ${isCompact ? "shadow-[0_10px_28px_-22px_rgba(15,23,42,0.18)]" : "shadow-[0_14px_40px_-24px_rgba(15,23,42,0.22)]"}`}
                    style={{ borderColor: theme.border, backgroundColor: theme.surface }}
                  >
                    <Link to={`/store/${storeSlug}/product/${product.id}`} className="block">
                      <div className={`relative overflow-hidden ${isFeed ? "aspect-[4/5]" : isCompact ? "aspect-[5/4]" : "aspect-[4/3]"}`}>
                        <StorefrontMediaFrame src={image} alt={product.title} className="transition duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                        <span className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.22em] text-white" style={{ backgroundColor: theme.accent }}>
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
                        <span className="rounded-full border px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em]" style={{ borderColor: theme.border, color: theme.muted }}>
                          Stock {product.stock}
                        </span>
                        <div className="flex items-center gap-2">
                          <Link to={`/store/${storeSlug}/product/${product.id}`} className="rounded-full border px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.18em]" style={{ backgroundColor: `${theme.accent}12`, color: theme.accent, borderColor: theme.border }}>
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
                                  vendorId: store.id,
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

            <section className={tone.summaryClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                    Ready for checkout
                  </p>
                  <h3 className={`text-2xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                    Continue with the same theme through cart and payment.
                  </h3>
                  <p className="max-w-2xl text-sm leading-7" style={{ color: theme.muted }}>
                    The storefront now reads as one unified template instead of three separate pages.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <Link to={`/store/${storeSlug}/cart`} className="rounded-full px-5 py-3 text-sm font-black text-white" style={{ backgroundColor: theme.accent }}>
                    Open cart
                  </Link>
                  <Link to={`/store/${storeSlug}/payment`} className="rounded-full border px-5 py-3 text-sm font-black" style={{ borderColor: theme.border }}>
                    Go to payment
                  </Link>
                </div>
              </div>
            </section>
          </section>
      </section>
    </StorefrontShell>
  );
}
