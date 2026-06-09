import { useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import { useStorefront } from "@/components";
import { formatCurrency } from "@/data/mvp";
import { addToCart, removeFromCart, updateCartQuantity } from "@/lib/cart";

function useStreetwearStorefront() {
  const context = useStorefront();
  const slug = context.store?.slug ?? String(context.store?.store_name ?? "store").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { ...context, slug };
}

function Shell({ children }: { children: React.ReactNode }) {
  const { store, theme, slug } = useStreetwearStorefront();
  return (
    <div className="min-h-screen bg-[#050507] px-4 py-4 text-white sm:px-6">
      <main className={`mx-auto w-full max-w-7xl overflow-hidden ${theme.shellClass}`} style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}>
        <header className="flex items-center justify-between border-b px-4 pb-4 pt-5" style={{ borderColor: theme.border }}>
          <Link to={`/store/${slug}`} className={`text-lg font-black uppercase tracking-[0.26em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store?.store_name ?? "Streetwear"}
          </Link>
          <nav className="flex items-center gap-2">
            <Link to={`/store/${slug}/products`} className="rounded-full border border-white/15 px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em]">
              Shop
            </Link>
            <Link to={`/store/${slug}/cart`} className="rounded-full border border-white/15 px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em]">
              Cart
            </Link>
          </nav>
        </header>
        <div className="space-y-5 p-4 sm:p-5">{children}</div>
      </main>
    </div>
  );
}

function Hero() {
  const { store, products, theme, slug } = useStreetwearStorefront();
  const featured = products.slice(0, 3);

  return (
    <section className={`relative overflow-hidden rounded-[28px] border-2 border-zinc-800 bg-gradient-to-br from-[#160b10] via-[#09090b] to-[#220814] p-5 shadow-[0_20px_50px_-30px_rgba(244,63,94,0.45)]`} style={{ color: "#fff" }}>
      {store?.banner_url ? <img src={store.banner_url} alt={store.store_name ?? "Banner"} className="absolute inset-0 h-full w-full object-cover opacity-20" /> : null}
      <div className="relative z-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.26em] text-white/80">
            {store?.category ?? "Streetwear"}
          </span>
          <h1 className={`mt-3 text-4xl font-black uppercase tracking-[0.08em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store?.store_name ?? "Drop season"}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/75">
            {store?.description ?? "A high-contrast storefront tuned for limited drops, fast decisions, and a sharp mobile-first buying flow."}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to={`/store/${slug}/products`} className="rounded-full bg-rose-500 px-5 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-white">
              Shop the drop
            </Link>
            <Link to={`/store/${slug}/checkout`} className="rounded-full border border-white/20 px-5 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-white">
              Checkout
            </Link>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {featured.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-[22px] border border-white/10 bg-black/30 backdrop-blur-sm">
              <div className="aspect-[4/5] bg-white/5">
                <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-2 p-3">
                <div className="text-[9px] font-black uppercase tracking-[0.22em] text-white/55">{(product as any).category ?? store?.category ?? "Drop"}</div>
                <div className="text-sm font-black uppercase tracking-[0.06em]">{product.title}</div>
                <div className="text-[10px] font-mono text-white/70">{formatCurrency(Number(product.price ?? 0))}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductGrid({ products }: { products: any[] }) {
  const { slug, theme } = useStreetwearStorefront();
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <article key={product.id} className={`${theme.productCardClass} overflow-hidden`} style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <Link to={`/store/${slug}/product/${product.id}`} className="block">
            <div className="aspect-square">
              <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
            </div>
            <div className="space-y-2 p-4">
              <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>
                {(product as any).category ?? "Drop"}
              </div>
              <div className={`text-lg font-black uppercase tracking-[0.05em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {product.title}
              </div>
              <div className="text-sm leading-7" style={{ color: theme.muted }}>
                {product.description ?? ""}
              </div>
              <div className="flex items-center justify-between">
                <div className="text-base font-black font-mono" style={{ color: theme.accent }}>
                  {formatCurrency(Number(product.price ?? 0))}
                </div>
                <button
                  type="button"
                  className={`${theme.quickAddClass} rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em]`}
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
      ))}
    </div>
  );
}

export function Navbar() {
  const { store, slug, theme, cart } = useStreetwearStorefront();
  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[9px] font-black uppercase tracking-[0.28em]" style={{ color: theme.muted }}>Navigation</div>
          <div className={`text-lg font-black uppercase tracking-[0.08em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
            {store?.store_name ?? "Streetwear"}
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em]">
          <span className="rounded-full border px-3 py-2" style={{ borderColor: theme.border, color: theme.muted }}>{cart.length} items</span>
          <Link to={`/store/${slug}/cart`} className="rounded-full bg-rose-500 px-3 py-2 text-white">Cart</Link>
        </div>
      </div>
    </Shell>
  );
}

export function Footer() {
  const { store, theme } = useStreetwearStorefront();
  return (
    <Shell>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[22px] border border-zinc-800 bg-black/20 p-4">
          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Contact</div>
          <div className="mt-2 text-sm font-medium">{store?.whatsapp_number ?? (store as any)?.phone ?? (store as any)?.contact_email ?? "No contact configured"}</div>
        </div>
        <div className="rounded-[22px] border border-zinc-800 bg-black/20 p-4">
          <div className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Policies</div>
          <div className="mt-2 text-sm leading-7 text-white/75">{(store as any)?.shipping_policy ?? (store as any)?.returns_policy ?? "Store policies appear here when configured."}</div>
        </div>
      </div>
    </Shell>
  );
}

export function Homepage() {
  const { products } = useStreetwearStorefront();
  return <Shell><Hero /><ProductGrid products={products.slice(0, 6)} /></Shell>;
}

export function CategoryPage() {
  const { categories, products, theme } = useStreetwearStorefront();
  const [selected, setSelected] = useState("All");
  const visible = selected === "All" ? products : products.filter((product) => (product as any).category === selected);
  return (
    <Shell>
      <div className="flex flex-wrap gap-2">
        {["All", ...categories].map((category) => (
          <button key={category} type="button" onClick={() => setSelected(category)} className="rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em]" style={{ borderColor: selected === category ? theme.accent : theme.border, color: selected === category ? theme.accent : theme.muted }}>
            {category}
          </button>
        ))}
      </div>
      <ProductGrid products={visible} />
    </Shell>
  );
}

export function ProductListPage() {
  const { products } = useStreetwearStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""} ${(product as any).category ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  const { theme } = useStreetwearStorefront();
  return (
    <Shell>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the drop" className="w-full rounded-[18px] border bg-black/30 px-4 py-3 text-sm outline-none" style={{ borderColor: theme.border }} />
      <ProductGrid products={filtered} />
    </Shell>
  );
}

export function ProductDetailPage() {
  const { products, slug, theme } = useStreetwearStorefront();
  const { id } = useParams();
  const product = products.find((item) => item.id === id) ?? products[0];
  if (!product) {
    return <Shell><div className="rounded-[24px] border border-zinc-800 bg-black/20 p-6">No product available.</div></Shell>;
  }
  return (
    <Shell>
      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-[28px] border border-zinc-800 bg-black/30">
          <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-4 rounded-[28px] border border-zinc-800 bg-black/20 p-5">
          <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>{(product as any).category ?? "Drop"}</div>
          <h2 className={`text-3xl font-black uppercase tracking-[0.05em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{product.title}</h2>
          <p className="text-sm leading-7 text-white/75">{product.description ?? ""}</p>
          <div className="text-2xl font-black font-mono" style={{ color: theme.accent }}>{formatCurrency(Number(product.price ?? 0))}</div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-full bg-rose-500 px-5 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-white" onClick={() => addToCart({ productId: product.id, title: product.title, price: Number(product.price ?? 0), image: product.images?.[0] ?? undefined, vendorId: product.vendor_id, vendorSlug: slug }, 1, slug)}>Add to cart</button>
            <Link to={`/store/${slug}/checkout`} className="rounded-full border border-white/20 px-5 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-white">Checkout</Link>
          </div>
        </div>
      </div>
    </Shell>
  );
}

export function CartPage() {
  const { cart, slug, theme } = useStreetwearStorefront();
  return (
    <Shell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="space-y-3">
          {cart.length ? cart.map((item) => (
            <article key={item.productId} className="flex gap-3 rounded-[24px] border border-zinc-800 bg-black/20 p-3">
              <div className="h-20 w-20 overflow-hidden rounded-[18px] bg-white/5"><img src={item.imageUrl ?? item.image ?? ""} alt={item.title} className="h-full w-full object-cover" /></div>
              <div className="flex-1">
                <div className="text-lg font-black uppercase tracking-[0.05em]">{item.title}</div>
                <div className="text-sm text-white/70">{formatCurrency(item.price)}</div>
                <div className="mt-3 flex items-center gap-2">
                  <button type="button" onClick={() => updateCartQuantity(item.productId, Math.max(1, item.quantity - 1), slug)} className="rounded-full border border-white/15 px-3 py-2 text-[10px] font-black uppercase">-</button>
                  <span className="text-sm font-black">{item.quantity}</span>
                  <button type="button" onClick={() => updateCartQuantity(item.productId, item.quantity + 1, slug)} className="rounded-full border border-white/15 px-3 py-2 text-[10px] font-black uppercase">+</button>
                  <button type="button" onClick={() => removeFromCart(item.productId, slug)} className="rounded-full border border-white/15 px-3 py-2 text-[10px] font-black uppercase">Remove</button>
                </div>
              </div>
            </article>
          )) : <div className="rounded-[24px] border border-zinc-800 bg-black/20 p-6">Cart is empty.</div>}
        </div>
        <aside className="rounded-[28px] border border-zinc-800 bg-black/20 p-5">
          <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>Checkout</div>
          <div className="mt-2 text-2xl font-black font-mono" style={{ color: theme.accent }}>{formatCurrency(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</div>
          <Link to={`/store/${slug}/payment`} className="mt-4 inline-flex rounded-full bg-rose-500 px-5 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-white">Continue</Link>
        </aside>
      </div>
    </Shell>
  );
}

export function CheckoutPage() {
  const { store, cart, theme, slug } = useStreetwearStorefront();
  return (
    <Shell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[28px] border border-zinc-800 bg-black/20 p-5">
          <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>Payment options</div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <button className="rounded-[18px] border border-white/15 px-4 py-3 text-sm font-black">Card</button>
            <button className="rounded-[18px] border border-white/15 px-4 py-3 text-sm font-black">WhatsApp</button>
          </div>
          <div className="mt-5 text-sm leading-7 text-white/75">
            {store?.whatsapp_number ? `Use ${store.whatsapp_number} for chat handoff.` : "Payment settings come from the vendor account."}
          </div>
        </div>
        <div className="rounded-[28px] border border-zinc-800 bg-black/20 p-5">
          <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>Order summary</div>
          <div className="mt-3 space-y-2">
            {cart.map((item) => <div key={item.productId} className="flex items-center justify-between text-sm"><span>{item.title}</span><span>{formatCurrency(item.price * item.quantity)}</span></div>)}
          </div>
          <div className="mt-4 border-t border-white/10 pt-4 text-lg font-black font-mono" style={{ color: theme.accent }}>{formatCurrency(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</div>
          <Link to={`/store/${slug}/account?tab=login`} className="mt-4 inline-flex rounded-full bg-rose-500 px-5 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-white">Pay now</Link>
        </div>
      </div>
    </Shell>
  );
}

export function OrdersPage() {
  const { orders, theme } = useStreetwearStorefront();
  return (
    <Shell>
      <div className="space-y-3">
        {orders.length ? orders.map((order) => (
          <article key={order.id} className="rounded-[24px] border border-zinc-800 bg-black/20 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-black uppercase tracking-[0.18em]">{order.status}</div>
              <div className="text-sm font-mono" style={{ color: theme.accent }}>{formatCurrency(order.total_amount)}</div>
            </div>
          </article>
        )) : <div className="rounded-[24px] border border-zinc-800 bg-black/20 p-6">No orders yet.</div>}
      </div>
    </Shell>
  );
}

export function AccountPage() {
  const { store, theme } = useStreetwearStorefront();
  return (
    <Shell>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[28px] border border-zinc-800 bg-black/20 p-5">
          <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>Store profile</div>
          <div className={`mt-2 text-3xl font-black uppercase tracking-[0.06em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{store?.store_name ?? ""}</div>
          <div className="mt-3 text-sm leading-7 text-white/75">{store?.description ?? ""}</div>
        </div>
        <div className="rounded-[28px] border border-zinc-800 bg-black/20 p-5">
          <div className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: theme.muted }}>Contact</div>
          <div className="mt-2 text-sm">{store?.whatsapp_number ?? (store as any)?.phone ?? (store as any)?.contact_email ?? "No contact configured"}</div>
        </div>
      </div>
    </Shell>
  );
}

export function SearchPage() {
  const { products } = useStreetwearStorefront();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.title} ${product.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  return (
    <Shell>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="w-full rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none" />
      <ProductGrid products={filtered} />
    </Shell>
  );
}

export function WishlistPage() {
  const { wishlist, products } = useStreetwearStorefront();
  const visible = wishlist.length ? wishlist : products.filter((product) => Boolean((product as any).is_wishlisted));
  return <Shell>{visible.length ? <ProductGrid products={visible} /> : <div className="rounded-[24px] border border-zinc-800 bg-black/20 p-6">Wishlist is empty.</div>}</Shell>;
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
