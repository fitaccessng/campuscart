import { resolveTemplateId, type TemplateId } from "@/templates";

export type StorefrontJourneyPage = "product" | "cart" | "orders" | "payment";

export type StorefrontJourneyTone = {
  templateId: TemplateId;
  mode: "editorial" | "dense" | "feed" | "compact" | "chat" | "focus";
  heroClass: string;
  railClass: string;
  panelClass: string;
  cardClass: string;
  summaryClass: string;
  gridClass: string;
  methodGridClass: string;
  timelineClass: string;
  actionStackClass: string;
  title: string;
  copy: string;
  eyebrow: string;
};

const templateGroups: Record<TemplateId, StorefrontJourneyTone["mode"]> = {
  "luxury-editorial": "editorial",
  "revolve-editorial": "editorial",
  "asos-marketplace": "dense",
  "electronics-catalog": "dense",
  "instagram-feed": "feed",
  "campus-marketplace": "feed",
  "streetwear-drop": "compact",
  "fast-food-compact": "compact",
  "whatsapp-catalog": "chat",
  "one-product-focus": "focus",
};

const baseTone: Record<StorefrontJourneyTone["mode"], Omit<StorefrontJourneyTone, "templateId" | "mode" | "title" | "copy" | "eyebrow">> = {
  editorial: {
    heroClass: "relative overflow-hidden rounded-[30px] border bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(247,241,229,0.92))] p-5 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.28)]",
    railClass: "space-y-4",
    panelClass: "rounded-[28px] border bg-white/90 p-4 shadow-sm",
    cardClass: "rounded-[26px] border bg-white shadow-[0_14px_40px_-24px_rgba(15,23,42,0.18)]",
    summaryClass: "rounded-[28px] border bg-[#fbfaf6] p-4",
    gridClass: "grid gap-4 lg:grid-cols-[1.02fr_0.98fr]",
    methodGridClass: "grid gap-2 sm:grid-cols-2",
    timelineClass: "grid gap-2 sm:grid-cols-4",
    actionStackClass: "flex flex-wrap gap-3",
  },
  dense: {
    heroClass: "relative overflow-hidden rounded-[28px] border bg-white p-4 shadow-[0_16px_42px_-28px_rgba(15,23,42,0.22)]",
    railClass: "space-y-4",
    panelClass: "rounded-[24px] border bg-white p-4 shadow-sm",
    cardClass: "rounded-[24px] border bg-white shadow-[0_12px_32px_-22px_rgba(15,23,42,0.18)]",
    summaryClass: "rounded-[26px] border bg-white p-4",
    gridClass: "grid gap-4 lg:grid-cols-[280px_1fr]",
    methodGridClass: "grid gap-2 sm:grid-cols-3",
    timelineClass: "grid gap-2 sm:grid-cols-4",
    actionStackClass: "grid gap-3 sm:grid-cols-2",
  },
  feed: {
    heroClass: "relative overflow-hidden rounded-[30px] border bg-slate-950 p-5 text-white shadow-[0_20px_50px_-30px_rgba(2,6,23,0.65)]",
    railClass: "space-y-4",
    panelClass: "rounded-[28px] border border-white/10 bg-white/96 p-4 shadow-sm",
    cardClass: "overflow-hidden rounded-[26px] border bg-white shadow-[0_14px_36px_-24px_rgba(15,23,42,0.18)]",
    summaryClass: "rounded-[28px] border border-white/10 bg-slate-950/95 p-4 text-white",
    gridClass: "grid gap-4 lg:grid-cols-[1fr_0.92fr]",
    methodGridClass: "grid gap-2 sm:grid-cols-2",
    timelineClass: "grid gap-2 sm:grid-cols-4",
    actionStackClass: "grid gap-3 sm:grid-cols-2",
  },
  compact: {
    heroClass: "relative overflow-hidden rounded-[28px] border bg-[#111827] p-4 text-white shadow-[0_18px_40px_-24px_rgba(17,24,39,0.65)]",
    railClass: "space-y-4",
    panelClass: "rounded-[24px] border bg-white p-4 shadow-sm",
    cardClass: "rounded-[22px] border bg-white shadow-[0_10px_30px_-22px_rgba(15,23,42,0.18)]",
    summaryClass: "rounded-[24px] border bg-white p-4",
    gridClass: "grid gap-4 lg:grid-cols-[1fr_0.86fr]",
    methodGridClass: "grid gap-2",
    timelineClass: "grid gap-2 sm:grid-cols-4",
    actionStackClass: "grid gap-3",
  },
  chat: {
    heroClass: "relative overflow-hidden rounded-[30px] border bg-[#075E54] p-5 text-white shadow-[0_18px_46px_-28px_rgba(7,94,84,0.7)]",
    railClass: "space-y-4",
    panelClass: "rounded-[28px] border bg-[#f8fff9] p-4 shadow-sm",
    cardClass: "rounded-[24px] border bg-white shadow-[0_12px_34px_-24px_rgba(15,23,42,0.18)]",
    summaryClass: "rounded-[28px] border bg-[#effaf2] p-4",
    gridClass: "grid gap-4 lg:grid-cols-[1fr_0.86fr]",
    methodGridClass: "grid gap-2 sm:grid-cols-2",
    timelineClass: "grid gap-2 sm:grid-cols-4",
    actionStackClass: "flex flex-wrap gap-3",
  },
  focus: {
    heroClass: "relative overflow-hidden rounded-[32px] border bg-white p-6 shadow-[0_18px_44px_-28px_rgba(15,23,42,0.2)]",
    railClass: "space-y-4",
    panelClass: "rounded-[28px] border bg-white p-5 shadow-sm",
    cardClass: "rounded-[28px] border bg-white shadow-[0_14px_36px_-24px_rgba(15,23,42,0.18)]",
    summaryClass: "rounded-[30px] border bg-slate-50 p-4",
    gridClass: "grid gap-4 lg:grid-cols-[1fr_0.84fr]",
    methodGridClass: "grid gap-2 sm:grid-cols-2",
    timelineClass: "grid gap-2 sm:grid-cols-4",
    actionStackClass: "flex flex-wrap gap-3",
  },
};

const pageCopy: Record<StorefrontJourneyPage, Record<StorefrontJourneyTone["mode"], Pick<StorefrontJourneyTone, "title" | "copy" | "eyebrow">>> = {
  product: {
    editorial: { eyebrow: "Editorial product view", title: "A slower, more luxurious detail page", copy: "This keeps the product hero spacious and photo-led, with the related items tucked into a calm editorial rail." },
    dense: { eyebrow: "Catalog product view", title: "A denser, comparison-ready detail page", copy: "The layout keeps pricing, stock, and related items easy to scan without losing the template’s catalog energy." },
    feed: { eyebrow: "Feed product view", title: "A social, scroll-native product page", copy: "The detail page feels like a post you can buy from, with stronger visual rhythm and lighter metadata." },
    compact: { eyebrow: "Compact product view", title: "A tight, fast product page", copy: "This route trims excess space so shoppers can add, pay, or hand off through WhatsApp with less friction." },
    chat: { eyebrow: "Chat product view", title: "A WhatsApp-first product page", copy: "The product hero behaves like a message thread starter, keeping the buying action one tap away." },
    focus: { eyebrow: "Focus product view", title: "A one-product conversion page", copy: "The layout centers one decisive item, with the supporting content minimized to remove distraction." },
  },
  cart: {
    editorial: { eyebrow: "Editorial cart", title: "A calmer review stage before payment", copy: "The cart reads like a luxury pause point, not a checkout dump." },
    dense: { eyebrow: "Cart review", title: "A quick scan and compare cart", copy: "The cart keeps dense product scrutiny intact, with totals and adjustments easy to reach." },
    feed: { eyebrow: "Feed cart", title: "A social cart with lighter presentation", copy: "The cart stays visually warm and feed-like, so it still feels native to the browsing flow." },
    compact: { eyebrow: "Compact cart", title: "A minimal cart for fast ordering", copy: "The cart compresses into a decisive review surface so shoppers can move to payment quickly." },
    chat: { eyebrow: "Chat cart", title: "A cart built for message handoff", copy: "The cart emphasizes the WhatsApp continuation path for stores that close orders in chat." },
    focus: { eyebrow: "Focus cart", title: "A single-product cart checkpoint", copy: "The cart stays sparse and conversion-led so the only goal is confirming the item and moving forward." },
  },
  orders: {
    editorial: { eyebrow: "Editorial orders", title: "Order history with breathing room", copy: "The order list is paced and readable, with status cues that don’t feel crowded." },
    dense: { eyebrow: "Order tracker", title: "A dense operational order view", copy: "The order screen favors status visibility and quick detail access for heavier commerce use cases." },
    feed: { eyebrow: "Feed orders", title: "A softer order history timeline", copy: "The orders screen keeps the narrative feel while still showing status progression clearly." },
    compact: { eyebrow: "Compact orders", title: "A lean order history surface", copy: "This view minimizes visual overhead so shoppers can get in and out fast." },
    chat: { eyebrow: "Chat orders", title: "Orders with message-friendly handoff", copy: "The order history leans toward chat continuation and clear support handoff." },
    focus: { eyebrow: "Focus orders", title: "A stripped-back order timeline", copy: "The order page stays disciplined and conversion-oriented, matching the single-product journey." },
  },
  payment: {
    editorial: { eyebrow: "Editorial payment", title: "A deliberate checkout screen", copy: "The payment page behaves like a final editorial spread, with the summary given plenty of space." },
    dense: { eyebrow: "Payment checkout", title: "A structured, efficient payment page", copy: "The checkout emphasizes method choice and order summary for faster decision-making." },
    feed: { eyebrow: "Feed payment", title: "A visually softer payment route", copy: "The payment experience stays lighter and more social, while still clearly leading to completion." },
    compact: { eyebrow: "Compact payment", title: "An ultra-fast payment page", copy: "This checkout is tuned for quick completion with the fewest possible steps." },
    chat: { eyebrow: "Chat payment", title: "A payment page that can close in chat", copy: "The payment screen keeps WhatsApp handoff visible and immediate." },
    focus: { eyebrow: "Focus payment", title: "A single-item checkout", copy: "The payment page is intentionally sparse, matching the one-product conversion model." },
  },
};

function getMode(templateId?: string | null) {
  return templateGroups[resolveTemplateId(templateId)] ?? "dense";
}

export function getStorefrontJourneyTone(page: StorefrontJourneyPage, templateId?: string | null): StorefrontJourneyTone {
  const resolvedTemplateId = resolveTemplateId(templateId);
  const mode = getMode(resolvedTemplateId);
  return {
    templateId: resolvedTemplateId,
    mode,
    ...baseTone[mode],
    ...pageCopy[page][mode],
  };
}
