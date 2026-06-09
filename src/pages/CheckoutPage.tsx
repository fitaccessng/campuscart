import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { useProducts } from "@/features/products/hooks";
import { useVendorById } from "@/features/vendors/hooks";
import { EmptyState, ErrorState, LoadingState } from "@/components";
import { buildOrderMessage, buildWhatsAppLink, formatCurrency } from "../data/mvp";

export function CheckoutPage() {
  const { data: products, isLoading, isError } = useProducts();
  const [productId, setProductId] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("Kelvin");

  const selectedProduct = useMemo(
    () => products?.find((item) => item.id === productId) ?? products?.[0],
    [productId, products],
  );
  const { data: vendor } = useVendorById(selectedProduct?.vendor_id);

  if (isLoading) return <LoadingState message="Loading checkout..." />;
  if (isError) return <ErrorState message="Unable to load checkout products." />;
  if (!selectedProduct) return <EmptyState title="No products available" description="Add products in the dashboard first." />;

  const orderMessage = buildOrderMessage({
    storeName: vendor?.store_name ?? "Store",
    productName: selectedProduct.title,
    price: Number(selectedProduct.price),
    quantity,
    customerName,
  });
  const orderLink = vendor?.whatsapp_number ? buildWhatsAppLink(vendor.whatsapp_number, orderMessage) : "#";

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="panel space-y-4">
        <p className="section-kicker">WhatsApp order generator</p>
        <h1 className="section-title">No payment flow, just a faster order handoff</h1>
        <p className="section-copy">This route keeps the sale inside WhatsApp while pulling live products from the backend.</p>

        <div>
          <label className="field-label">Product</label>
          <select className="input-field mt-2" value={productId ?? selectedProduct.id} onChange={(event) => setProductId(event.target.value)}>
            {products?.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title} - {formatCurrency(Number(item.price))}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="field-label">Quantity</label>
            <input
              type="number"
              min={1}
              className="input-field mt-2"
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value) || 1)}
            />
          </div>
          <div>
            <label className="field-label">Customer name</label>
            <input className="input-field mt-2" value={customerName} onChange={(event) => setCustomerName(event.target.value)} />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <a href={orderLink} target="_blank" rel="noreferrer" className="primary-button">
            Open WhatsApp
          </a>
          <Link to={`/products/${selectedProduct.id}`} className="secondary-button">
            View product
          </Link>
        </div>
      </section>

      <section className="panel space-y-4">
        <p className="section-kicker">Order preview</p>
        <h2 className="section-title">{selectedProduct.title}</h2>
        <div className="rounded-[24px] bg-[#f7f4ef] p-4 text-sm leading-7 text-black/75">
          {orderMessage.split("\n").map((line, index) => (
            <div key={`${line}-${index}`}>{line || "\u00a0"}</div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">Selected item</div>
            <div className="mt-2 text-2xl font-semibold">{selectedProduct.title}</div>
          </div>
          <div className="metric-card">
            <div className="text-xs uppercase tracking-[0.24em] text-black/45">WhatsApp link</div>
            <div className="mt-2 break-all text-sm font-semibold">{orderLink}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
