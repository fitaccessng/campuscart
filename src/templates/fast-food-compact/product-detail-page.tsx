import { Link, useParams } from "react-router-dom";

import { formatCurrency } from "@/data/mvp";
import { addToCart } from "@/lib/cart";

import { FastFoodShell, useFastFoodStorefront } from "./shared";

export function ProductDetailPage() {
  const { products, slug, theme } = useFastFoodStorefront();
  const { id } = useParams();
  const product = products.find((item) => item.id === id) ?? products[0];
  if (!product) return <FastFoodShell><div className="rounded-[24px] border border-orange-100 bg-white p-6">No product available.</div></FastFoodShell>;
  return (
    <FastFoodShell>
      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div className="overflow-hidden rounded-[28px] border border-orange-100 bg-white">
          <img src={product.images?.[0] ?? ""} alt={product.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-5 rounded-[28px] border border-orange-100 bg-white p-5">
          <div className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: theme.muted }}>{(product as any).category ?? "Item"}</div>
          <h2 className={`text-4xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>{product.title}</h2>
          <p className="text-sm leading-8" style={{ color: theme.muted }}>{product.description ?? ""}</p>
          <div className="text-2xl font-black" style={{ color: theme.accent }}>{formatCurrency(Number(product.price ?? 0))}</div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-full bg-orange-600 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em] text-white" onClick={() => addToCart({ productId: product.id, title: product.title, price: Number(product.price ?? 0), image: product.images?.[0] ?? undefined, vendorId: product.vendor_id, vendorSlug: slug }, 1, slug)}>Add</button>
            <Link to={`/store/${slug}/checkout`} className="rounded-full border border-orange-200 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em]">Checkout</Link>
          </div>
        </div>
      </div>
    </FastFoodShell>
  );
}

export default ProductDetailPage;
