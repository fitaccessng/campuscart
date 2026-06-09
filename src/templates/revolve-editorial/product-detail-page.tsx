import { Link, useParams } from "react-router-dom";

import { formatCurrency } from "@/data/mvp";
import { addToCart } from "@/lib/cart";

import { RevolveShell, useRevolveStorefront } from "./shared";

export function ProductDetailPage() {
  const { products, slug, theme } = useRevolveStorefront();
  const { id } = useParams();
  const product = products.find((item) => item.id === id) ?? products[0];
  if (!product) return <RevolveShell><div className="rounded-[28px] border border-slate-200 bg-white p-6">No product available.</div></RevolveShell>;
  return (
    <RevolveShell>
      <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white">
          <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-5 rounded-[28px] border border-slate-200 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>{(product as any).category ?? "Collection"}</div>
          <h2 className={`text-4xl font-light tracking-[0.05em] ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{product.title}</h2>
          <p className="text-sm leading-8" style={{ color: theme.muted }}>{product.description ?? ""}</p>
          <div className="text-2xl font-mono" style={{ color: theme.accent }}>{formatCurrency(Number(product.price ?? 0))}</div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-full bg-slate-900 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em] text-white" onClick={() => addToCart({ productId: product.id, title: product.title, price: Number(product.price ?? 0), image: product.images?.[0] ?? undefined, vendorId: product.vendor_id, vendorSlug: slug }, 1, slug)}>Add to cart</button>
            <Link to={`/store/${slug}/checkout`} className="rounded-full border border-slate-200 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em]">Checkout</Link>
          </div>
        </div>
      </div>
    </RevolveShell>
  );
}

export default ProductDetailPage;
