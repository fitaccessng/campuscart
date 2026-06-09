import type { CartItem } from "./cart";

export type WhatsAppCheckoutOptions = {
  storeName: string;
  phoneNumber: string;
  items: CartItem[];
  customerName?: string;
  deliveryAddress?: string;
  customerNote?: string;
};

export function formatCurrency(value: number) {
  return `₦${Number(value).toLocaleString("en-NG")}`;
}

function resolveImageUrl(item: CartItem) {
  return (item.imageUrl ?? item.image ?? "").trim();
}

export function buildWhatsAppCheckoutMessage({
  storeName,
  items,
  customerName,
  deliveryAddress,
  customerNote,
}: Omit<WhatsAppCheckoutOptions, "phoneNumber">) {
  const safeItems = items.filter((item) => item.quantity > 0);
  const grandTotal = safeItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  const lines: string[] = [
    `*Order request from ${storeName}*`,
    "",
    "Order summary:",
    "------------------------------",
  ];

  safeItems.forEach((item, index) => {
    const lineTotal = Number(item.price) * item.quantity;
    const imageUrl = resolveImageUrl(item);
    lines.push(
      `${index + 1}. ${item.title}`,
      `   Quantity: ${item.quantity}`,
      `   Unit price: ${formatCurrency(Number(item.price))}`,
      `   Product image URL: ${imageUrl || "Not provided"}`,
      `   Subtotal: ${formatCurrency(lineTotal)}`,
      "",
    );
  });

  lines.push(
    "------------------------------",
    `Grand total: ${formatCurrency(grandTotal)}`,
  );

  if (customerName) {
    lines.push(`Customer name: ${customerName}`);
  }

  if (deliveryAddress) {
    lines.push(`Delivery address: ${deliveryAddress}`);
  }

  if (customerNote) {
    lines.push(`Note: ${customerNote}`);
  }

  lines.push("", "Please confirm availability and next steps.");
  return lines.join("\n").trim();
}

export function buildWhatsAppCheckoutLink(options: WhatsAppCheckoutOptions) {
  const digits = options.phoneNumber.replace(/\D/g, "");
  if (!digits) return "#";
  const message = buildWhatsAppCheckoutMessage(options);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
