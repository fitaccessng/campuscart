import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, StorefrontBottomNav, StorefrontShell } from "@/components";
import { StorefrontMediaFrame } from "@/components/storefront/StorefrontChrome";
import { useProduct, useProducts } from "@/features/products/hooks";
import { useVendorById } from "@/features/vendors/hooks";
import { formatCurrency, getThemeById, storeThemes } from "@/data/mvp";
import { addToCart } from "@/lib/cart";
import { buildWhatsAppCheckoutLink } from "@/lib/whatsappCheckout";
import { getStorefrontJourneyTone } from "./journeyTone";

import { getStoreSlug } from "./shared";

type StorefrontProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
  stock: number;
  status: string;
  imageLabel: string;
  image?: string;
  vendor_id?: string;
};

export default function ProductDetailsPage() {
  const { id, slug } = useParams();
  const productQuery = useProduct(id);
  const liveProduct: StorefrontProduct | null = productQuery.data
    ? {
        id: productQuery.data.id,
        name: productQuery.data.title,
        description: productQuery.data.description ?? "",
        price: Number(productQuery.data.price),
        category: (productQuery.data as any).category ?? productQuery.data.status,
        tags: [productQuery.data.status],
        stock: productQuery.data.stock,
        status: productQuery.data.status,
        imageLabel: productQuery.data.images[0] ?? productQuery.data.title,
        image: productQuery.data.images[0] ?? undefined,
        vendor_id: productQuery.data.vendor_id,
      }
    : null;
  const { data: vendor } = useVendorById(liveProduct?.vendor_id);
  const { data: vendorProducts = [], isLoading: productsLoading } = useProducts(undefined, vendor?.id, !!vendor);
  const store = vendor as any;
  const theme = getThemeById(vendor?.theme_id ?? storeThemes[0].id);
  const tone = getStorefrontJourneyTone("product", (vendor as any)?.selectedTemplate ?? vendor?.template_id ?? "asos-marketplace");
  const storeSlug = getStoreSlug(vendor, slug ?? "");
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");

  const relatedProducts = useMemo(
    () =>
      vendorProducts
        .filter((product) => product.id !== liveProduct?.id)
        .slice(0, 4)
        .map((product) => ({
          id: product.id,
          name: product.title,
          category: (product as any).category ?? product.status,
          price: Number(product.price),
          image: product.images?.[0] ?? "",
        })),
    [liveProduct?.id, vendorProducts],
  );

  const product = useMemo(() => liveProduct, [liveProduct]);
  const orderLink = store?.whatsapp_number && product
    ? buildWhatsAppCheckoutLink({
        storeName: store?.store_name ?? "Store",
        phoneNumber: store.whatsapp_number,
        items: [
          {
            productId: product.id,
            title: product.name,
            price: product.price,
            quantity,
            imageUrl: product.image ?? undefined,
            vendorId: product.vendor_id,
            vendorSlug: storeSlug,
          },
        ],
        customerName: customerName || undefined,
      })
    : "#";

  if (productQuery.isLoading || productsLoading) return <LoadingState message="Loading product..." />;
  if (productQuery.isError) return <ErrorState message="Unable to load product details." />;
  if (!product) return <EmptyState title="Product not found" description="The product may have been removed." />;

  const primaryImage = product.image;
  const totalPrice = product.price * quantity;
  const isDense = tone.mode === "dense";
  const isFeed = tone.mode === "feed";
  const isCompact = tone.mode === "compact";

  return (
    <StorefrontShell
      vendor={store}
      slug={storeSlug}
      theme={theme}
      tone={tone}
      showHero={false}
      showBottomNav={false}
      activeNav="products"
      title={store?.store_name ?? "Storefront"}
      description={vendor?.description ?? product.description}
    >
      <div
        className={`mx-auto w-full max-w-7xl overflow-hidden ${theme.shellClass}`}
        style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}
      >
        <section className={`relative overflow-hidden px-4 py-5 sm:px-6 sm:py-6 ${tone.heroClass}`} style={{ background: theme.bannerGradient, color: "#fff" }}>
          {store?.banner_url ? <img src={store.banner_url} alt={store.store_name ?? "Banner"} className="absolute inset-0 h-full w-full object-cover opacity-25" /> : null}
          <div className="relative z-10 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="space-y-3">
              <span className="inline-flex rounded-full border border-white/15 bg-white/12 px-2.5 py-1 text-[8px] font-black uppercase tracking-[0.24em] text-white">
                {tone.eyebrow}
              </span>
              <h1 className={`max-w-3xl text-2xl font-black leading-tight sm:text-4xl ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {vendor?.store_name ?? "Storefront"} · {product.name}
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-white/80">
                {vendor?.description ?? product.description}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-white/85">
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">{vendor?.location ?? "Online store"}</span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">{vendor?.category ?? product.category}</span>
                {store?.whatsapp_number ? <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">{store.whatsapp_number}</span> : null}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/15 bg-white/12 p-4 text-white backdrop-blur-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.22em] text-white/60">Vendor profile</div>
              <div className="mt-2 text-2xl font-black">{store?.store_name ?? "Vendor"}</div>
              {store?.description ? <div className="mt-1 text-sm text-white/75">{store.description}</div> : null}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-[18px] border border-white/15 bg-white/10 px-3 py-3">
                  <div className="text-[9px] font-black uppercase tracking-[0.22em] text-white/60">Owner</div>
                  <div className="mt-1 text-sm font-black">{store?.owner_name ?? store?.store_name ?? "Vendor"}</div>
                </div>
                <div className="rounded-[18px] border border-white/15 bg-white/10 px-3 py-3">
                  <div className="text-[9px] font-black uppercase tracking-[0.22em] text-white/60">Contact</div>
                  <div className="mt-1 text-sm font-black">{vendor?.whatsapp_number ?? "N/A"}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`grid gap-4 px-4 pb-32 pt-4 sm:px-5 lg:grid-cols-[1.05fr_0.95fr] ${tone.gridClass}`}>
          <div className="space-y-4">
            <section className={`${tone.cardClass} overflow-hidden`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
              <div className="relative aspect-square overflow-hidden bg-black/5">
                <StorefrontMediaFrame src={primaryImage ?? null} alt={product.name} />
                <span className="absolute left-3 top-3 rounded-full px-2 py-1 text-[8px] font-black uppercase tracking-[0.24em] text-white" style={{ backgroundColor: theme.accent }}>
                  {product.status}
                </span>
              </div>

              <div className="space-y-4 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                      {product.category}
                    </p>
                    <h2 className={`mt-1 text-2xl font-black leading-tight ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                      {product.name}
                    </h2>
                  </div>
                  <div className="text-right">
                    <div className="text-[8px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>
                      Price
                    </div>
                    <div className="text-2xl font-black font-mono" style={{ color: theme.accent }}>
                      {formatCurrency(product.price)}
                    </div>
                  </div>
                </div>

                {product.description ? (
                  <p className="text-sm leading-7" style={{ color: theme.muted }}>
                    {product.description}
                  </p>
                ) : null}

                <div className={isCompact ? "grid gap-3" : "grid gap-3 sm:grid-cols-2"}>
                  <div className="rounded-[22px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.background }}>
                    <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                      Quantity
                    </div>
                    <input
                      type="number"
                      min={1}
                      className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none"
                      style={{ borderColor: theme.border }}
                      value={quantity}
                      onChange={(event) => setQuantity(Number(event.target.value) || 1)}
                    />
                  </div>
                  <div className="rounded-[22px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.background }}>
                    <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                      Customer name
                    </div>
                    <input
                      className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none"
                      style={{ borderColor: theme.border }}
                      value={customerName}
                      onChange={(event) => setCustomerName(event.target.value)}
                    />
                  </div>
                </div>

                <div className={isDense ? "grid gap-3 sm:grid-cols-3" : "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"}>
                  <div className="rounded-[22px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.background }}>
                    <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                      Stock
                    </div>
                    <div className="mt-2 text-xl font-black">{product.stock}</div>
                  </div>
                  <div className="rounded-[22px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.background }}>
                    <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                      Total
                    </div>
                    <div className="mt-2 text-xl font-black font-mono" style={{ color: theme.accent }}>
                      {formatCurrency(totalPrice)}
                    </div>
                  </div>
                  <div className="rounded-[22px] border p-4" style={{ borderColor: theme.border, backgroundColor: theme.background }}>
                    <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                      Payment
                    </div>
                    <div className="mt-2 text-sm font-bold">WhatsApp or card checkout</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="rounded-full px-4 py-3 text-sm font-extrabold text-white"
                    style={{ backgroundColor: theme.accent }}
                    onClick={() =>
                      addToCart({
                        productId: product.id,
                        title: product.name,
                        price: product.price,
                        imageUrl: product.image ?? undefined,
                        vendorId: product.vendor_id,
                        vendorSlug: storeSlug,
                      }, 1, storeSlug)
                    }
                  >
                    Add to cart
                  </button>
                  <a href={orderLink} target="_blank" rel="noreferrer" className="rounded-full border px-4 py-3 text-sm font-extrabold" style={{ borderColor: theme.border }}>
                    Checkout via WhatsApp
                  </a>
                  <Link to={`/store/${storeSlug}/payment`} className="rounded-full border px-4 py-3 text-sm font-extrabold" style={{ borderColor: theme.border }}>
                    Pay now
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-4">
            <section className={tone.summaryClass} style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                Vendor summary
              </div>
              <div className={`mt-2 text-2xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {store?.store_name ?? "Related products"}
              </div>
              <p className="mt-2 text-sm leading-7" style={{ color: theme.muted }}>
                {store?.location ?? "Online storefront"} · {store?.whatsapp_number ? "WhatsApp-enabled" : "Card checkout only"}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
                  <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Rating</div>
                  <div className="mt-1 text-sm font-black">{store?.rating ?? "4.8"}</div>
                </div>
                <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
                  <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Orders</div>
                  <div className="mt-1 text-sm font-black">{store?.orders_count ?? "1.2k"}</div>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                    Related items
                  </p>
                  <h3 className={`mt-1 text-lg font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                    More from {vendor?.store_name ?? "the store"}
                  </h3>
                </div>
                <Link to={`/store/${storeSlug}`} className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.accent }}>
                  View store
                </Link>
              </div>

              {relatedProducts.length ? (
                <div className={isFeed ? "grid gap-3 md:grid-cols-2 xl:grid-cols-1" : "grid grid-cols-2 gap-3"}>
                  {relatedProducts.map((item) => (
                    <article key={item.id} className="overflow-hidden rounded-[24px] border" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
                      <div className="relative aspect-square">
                        <StorefrontMediaFrame src={item.image || null} alt={item.name} />
                      </div>
                      <div className="space-y-2 p-3">
                        <div className={`truncate text-[12px] font-bold ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                          {item.name}
                        </div>
                        <div className="text-[10px]" style={{ color: theme.muted }}>
                          {item.category}
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold font-mono" style={{ color: theme.accent }}>
                            {formatCurrency(item.price)}
                          </span>
                          <Link
                            to={`/store/${storeSlug}/product/${item.id}`}
                            className="rounded-full px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.22em]"
                            style={{ backgroundColor: `${theme.accent}12`, color: theme.accent }}
                          >
                            View
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState title="No related products" description="Add more items to show matching recommendations." />
              )}
            </section>
          </aside>
        </section>

        <div
          className={`fixed inset-x-4 bottom-4 z-20 mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-[22px] border px-3 py-3 text-white shadow-[0_18px_45px_-22px_rgba(15,23,42,0.28)] ${tone.mode === "chat" ? "bg-[#128C7E]" : ""}`}
          style={{ backgroundColor: tone.mode === "chat" ? "#128C7E" : theme.accent, borderColor: theme.border }}
        >
          <div className="min-w-0">
            <div className="text-[8px] font-black uppercase tracking-[0.28em] text-white/60">Checkout summary</div>
            <div className="truncate text-[11px] font-black font-mono text-white">
              {quantity} item{quantity > 1 ? "s" : ""} · {formatCurrency(totalPrice)}
            </div>
          </div>
          <Link to={`/store/${storeSlug}/payment`} className="rounded-full bg-emerald-500 px-4 py-2 text-[10px] font-extrabold text-white">
            Proceed to payment
          </Link>
        </div>

        <StorefrontBottomNav basePath={`/store/${storeSlug}`} active="home" accent={theme.accent} />
      </div>
    </StorefrontShell>
  );
}
