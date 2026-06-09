import { useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import { useStorefront } from "@/components";
import { formatCurrency } from "@/data/mvp";
import { addToCart, removeFromCart, updateCartQuantity } from "@/lib/cart";

function useLuxuryStorefront() {
  const context = useStorefront();
  const slug = context.store?.slug ?? String(context.store?.store_name ?? "store").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { ...context, slug };
}

function Shell({ children }: { children: React.ReactNode }) {
  const { store, theme, slug } = useLuxuryStorefront();
  return (
    <div className="min-h-screen bg-[#f8f1e7] px-4 py-4 text-stone-900 sm:px-6">
      <main className={`mx-auto w-full max-w-7xl overflow-hidden ${theme.shellClass}`} style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}>
        <header className="flex items-center justify-between border-b px-4 pb-4 pt-5" style={{ borderColor: theme.border }}>
          <Link to={`/store/${slug}`} className={`text-2xl font-light tracking-[0.18em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store?.store_name ?? "Maison"}
          </Link>
          <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.26em]">
            <Link to={`/store/${slug}/products`} className="rounded-full border border-stone-300 px-3 py-2">Collections</Link>
            <Link to={`/store/${slug}/cart`} className="rounded-full border border-stone-300 px-3 py-2">Cart</Link>
          </nav>
        </header>
        <div className="space-y-5 p-4 sm:p-5">{children}</div>
      </main>
    </div>
  );
}

function ProductCard({ product }: { product: any }) {
  const { slug, theme } = useLuxuryStorefront();
  return (
    <article className={`${theme.productCardClass} overflow-hidden`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
      <Link to={`/store/${slug}/product/${product.id}`} className="block">
        <div className="aspect-[4/5] overflow-hidden">
          <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-3 p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>
            {(product as any).category ?? "Collection"}
          </div>
          <div className={`text-2xl font-light tracking-[0.04em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {product.title}
          </div>
          <p className="text-sm leading-7" style={{ color: theme.muted }}>
            {product.description ?? ""}
          </p>
          <div className="flex items-center justify-between">
            <div className="text-base font-bold font-mono" style={{ color: theme.accent }}>
              {formatCurrency(Number(product.price ?? 0))}
            </div>
            <button
              type="button"
              className={`rounded-none border border-stone-900 px-4 py-2 text-[9px] font-black uppercase tracking-[0.28em] ${theme.buttonClass}`}
              onClick={(event) => {
                event.preventDefault();
                addToCart({
                  productId: product.id,
                  title: product.title,
                  price: Number(product.price ?? 0),
                  image: product.images?.[0] ?? undefined,
                  vendorId: product.vendor_id,
                  vendorSlug: slug,
                }, 1, slug);
              }}
            >
              Add
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}

function ProductGrid({ products }: { products: any[] }) {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}

export function Navbar() {
  const { store, theme, cart, slug } = useLuxuryStorefront();
  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[9px] font-black uppercase tracking-[0.34em]" style={{ color: theme.muted }}>Atelier</div>
          <div className={`text-2xl font-light tracking-[0.12em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store?.store_name ?? "Maison"}
          </div>
        </div>
        <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.26em]">
          <span className="rounded-full border border-stone-300 px-3 py-2">{cart.length} items</span>
          <Link to={`/store/${slug}/checkout`} className="rounded-full bg-stone-900 px-3 py-2 text-white">Checkout</Link>
        </div>
      </div>
    </Shell>
  );
}

export function Footer() {
  const { store, theme } = useLuxuryStorefront();
  return (
    <Shell>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-none border border-stone-200 bg-white/90 p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Contact</div>
          <div className="mt-2 text-sm">{store?.whatsapp_number ?? (store as any)?.phone ?? (store as any)?.contact_email ?? "No contact configured"}</div>
        </div>
        <div className="rounded-none border border-stone-200 bg-white/90 p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Policies</div>
          <div className="mt-2 text-sm leading-7">{(store as any)?.returns_policy ?? (store as any)?.shipping_policy ?? "Store policies appear here when configured."}</div>
        </div>
      </div>
    </Shell>
  );
}

export function Homepage() {
  const { store, products, theme, slug } = useLuxuryStorefront();
  const featured = products.slice(0, 4);
  return (
    <Shell>
      <section className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-none border border-stone-200 bg-[#f6efe5] p-6">
          <div className="text-[9px] font-black uppercase tracking-[0.32em]" style={{ color: theme.muted }}>
            Editorial storefront
          </div>
          <h1 className={`mt-3 max-w-xl text-5xl font-light tracking-[0.05em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store?.store_name ?? "Quiet luxury"}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-8" style={{ color: theme.muted }}>
            {store?.description ?? "An airy editorial storefront that puts vendor inventory, branding, and premium composition first."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`/store/${slug}/products`} className="rounded-none border border-stone-900 bg-stone-900 px-5 py-3 text-[9px] font-black uppercase tracking-[0.28em] text-white">
              View collection
            </Link>
            <Link to={`/store/${slug}/cart`} className="rounded-none border border-stone-300 px-5 py-3 text-[9px] font-black uppercase tracking-[0.28em]">
              Open cart
            </Link>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {featured.map((product) => (
            <article key={product.id} className="overflow-hidden border border-stone-200 bg-white">
              <div className="aspect-[4/5]">
                <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-2 p-4">
                <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>
                  {(product as any).category ?? "Collection"}
                </div>
                <div className={`text-xl font-light tracking-[0.05em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{product.title}</div>
                <div className="text-sm font-mono" style={{ color: theme.accent }}>{formatCurrency(Number(product.price ?? 0))}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}

export function CategoryPage() {
  const { categories, products, theme } = useLuxuryStorefront();
  const [selected, setSelected] = useState("All");
  const visible = selected === "All" ? products : products.filter((product) => (product as any).category === selected);
  return (
    <Shell>
      <div className="flex flex-wrap gap-2">
        {["All", ...categories].map((category) => (
          <button key={category} type="button" onClick={() => setSelected(category)} className="rounded-none border px-3 py-2 text-[9px] font-black uppercase tracking-[0.28em]" style={{ borderColor: selected === category ? theme.accent : theme.border, color: selected === category ? theme.accent : theme.muted }}>
            {category}
          </button>
        ))}
      </div>
      <ProductGrid products={visible} />
    </Shell>
  );
}

export function ProductListPage() {
  const { products, theme } = useLuxuryStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <Shell>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" className="w-full border border-stone-200 bg-white px-4 py-3 text-sm outline-none" />
      <ProductGrid products={filtered} />
    </Shell>
  );
}

export function ProductDetailPage() {
  const { products, slug, theme } = useLuxuryStorefront();
  const { id } = useParams();
  const product = products.find((item) => item.id === id) ?? products[0];
  if (!product) return <Shell><div className="border border-stone-200 bg-white p-6">No product available.</div></Shell>;
  return (
    <Shell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="overflow-hidden border border-stone-200 bg-white">
          <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-4 border border-stone-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>{(product as any).category ?? "Collection"}</div>
          <h2 className={`text-4xl font-light tracking-[0.06em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{product.title}</h2>
          <p className="text-sm leading-8" style={{ color: theme.muted }}>{product.description ?? ""}</p>
          <div className="font-mono text-xl" style={{ color: theme.accent }}>{formatCurrency(Number(product.price ?? 0))}</div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-none border border-stone-900 bg-stone-900 px-5 py-3 text-[9px] font-black uppercase tracking-[0.28em] text-white" onClick={() => addToCart({ productId: product.id, title: product.title, price: Number(product.price ?? 0), image: product.images?.[0] ?? undefined, vendorId: product.vendor_id, vendorSlug: slug }, 1, slug)}>Add to cart</button>
            <Link to={`/store/${slug}/checkout`} className="rounded-none border border-stone-300 px-5 py-3 text-[9px] font-black uppercase tracking-[0.28em]">Checkout</Link>
          </div>
        </div>
      </div>
    </Shell>
  );
}

export function CartPage() {
  const { cart, slug, theme } = useLuxuryStorefront();
  return (
    <Shell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="space-y-3">
          {cart.length ? cart.map((item) => (
            <article key={item.productId} className="flex gap-3 border border-stone-200 bg-white p-3">
              <div className="h-20 w-20 overflow-hidden bg-stone-100"><img src={item.imageUrl ?? item.image ?? ""} alt={item.title} className="h-full w-full object-cover" /></div>
              <div className="flex-1">
                <div className="text-xl font-light tracking-[0.05em]">{item.title}</div>
                <div className="text-sm font-mono" style={{ color: theme.accent }}>{formatCurrency(item.price)}</div>
                <div className="mt-3 flex items-center gap-2">
                  <button type="button" onClick={() => updateCartQuantity(item.productId, Math.max(1, item.quantity - 1), slug)} className="border border-stone-300 px-3 py-2 text-[9px] font-black uppercase">-</button>
                  <span className="text-sm font-black">{item.quantity}</span>
                  <button type="button" onClick={() => updateCartQuantity(item.productId, item.quantity + 1, slug)} className="border border-stone-300 px-3 py-2 text-[9px] font-black uppercase">+</button>
                  <button type="button" onClick={() => removeFromCart(item.productId, slug)} className="border border-stone-300 px-3 py-2 text-[9px] font-black uppercase">Remove</button>
                </div>
              </div>
            </article>
          )) : <div className="border border-stone-200 bg-white p-6">Cart is empty.</div>}
        </div>
        <aside className="border border-stone-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Summary</div>
          <div className="mt-2 text-2xl font-mono" style={{ color: theme.accent }}>{formatCurrency(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</div>
          <Link to={`/store/${slug}/payment`} className="mt-4 inline-flex border border-stone-900 bg-stone-900 px-5 py-3 text-[9px] font-black uppercase tracking-[0.28em] text-white">Proceed</Link>
        </aside>
      </div>
    </Shell>
  );
}

export function CheckoutPage() {
  const { store, cart, theme, slug } = useLuxuryStorefront();
  return (
    <Shell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="border border-stone-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Payment settings</div>
          <div className="mt-3 text-sm leading-8" style={{ color: theme.muted }}>
            {store?.whatsapp_number ? `Chat checkout available on ${store.whatsapp_number}.` : "Card and transfer options are driven by vendor payment settings."}
          </div>
        </div>
        <div className="border border-stone-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Order summary</div>
          <div className="mt-3 space-y-2">
            {cart.map((item) => <div key={item.productId} className="flex items-center justify-between text-sm"><span>{item.title}</span><span>{formatCurrency(item.price * item.quantity)}</span></div>)}
          </div>
          <div className="mt-4 border-t border-stone-200 pt-4 text-xl font-mono" style={{ color: theme.accent }}>{formatCurrency(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</div>
          <Link to={`/store/${slug}/account?tab=login`} className="mt-4 inline-flex border border-stone-900 bg-stone-900 px-5 py-3 text-[9px] font-black uppercase tracking-[0.28em] text-white">Pay now</Link>
        </div>
      </div>
    </Shell>
  );
}

export function OrdersPage() {
  const { orders, theme } = useLuxuryStorefront();
  return <Shell>{orders.length ? orders.map((order) => <article key={order.id} className="border border-stone-200 bg-white p-4"><div className="flex items-center justify-between"><div className="text-sm uppercase tracking-[0.18em]">{order.status}</div><div className="font-mono" style={{ color: theme.accent }}>{formatCurrency(order.total_amount)}</div></div></article>) : <div className="border border-stone-200 bg-white p-6">No orders yet.</div>}</Shell>;
}

export function AccountPage() {
  const { store, theme } = useLuxuryStorefront();
  return (
    <Shell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="border border-stone-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Store profile</div>
          <div className={`mt-2 text-4xl font-light tracking-[0.06em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{store?.store_name ?? ""}</div>
          <div className="mt-3 text-sm leading-8" style={{ color: theme.muted }}>{store?.description ?? ""}</div>
        </div>
        <div className="border border-stone-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>Contact</div>
          <div className="mt-2 text-sm">{store?.whatsapp_number ?? (store as any)?.phone ?? (store as any)?.contact_email ?? "No contact configured"}</div>
        </div>
      </div>
    </Shell>
  );
}

export function SearchPage() {
  const { products } = useLuxuryStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <Shell>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" className="w-full border border-stone-200 bg-white px-4 py-3 text-sm outline-none" />
      <ProductGrid products={filtered} />
    </Shell>
  );
}

export function WishlistPage() {
  const { wishlist, products } = useLuxuryStorefront();
  const visible = wishlist.length ? wishlist : products.filter((product) => Boolean((product as any).is_wishlisted));
  return <Shell>{visible.length ? <ProductGrid products={visible} /> : <div className="border border-stone-200 bg-white p-6">Wishlist is empty.</div>}</Shell>;
}

export function Layout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}

export function TemplateRoot() {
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
