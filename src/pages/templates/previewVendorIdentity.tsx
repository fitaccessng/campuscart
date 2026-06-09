import type { StorefrontTheme } from "@/data/mvp";

export type PreviewVendorProfile = {
  name: string;
  description: string;
  owner: string;
  location: string;
  category: string;
  whatsapp: string;
  email: string;
  rating: string;
  responseTime: string;
  orderCount: string;
  badge: string;
  handle: string;
  logo: string;
  banner: string;
};

export const previewVendorProfiles: Record<string, PreviewVendorProfile> = {
  "luxury-editorial": {
    name: "Maison Atelier",
    description: "Quiet, refined curation for premium buyers.",
    owner: "Amina Okafor",
    location: "Victoria Island, Lagos",
    category: "Luxury fashion",
    whatsapp: "+234 803 000 1111",
    email: "hello@maisonatelier.africa",
    rating: "4.9",
    responseTime: "Responds in 9 mins",
    orderCount: "1.2k orders",
    badge: "Boutique",
    handle: "@maisonatelier",
    logo: "MA",
    banner: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
  },
  "asos-marketplace": {
    name: "Vibe Market",
    description: "Dense, searchable marketplace for everyday fashion buys.",
    owner: "Daniel Adebayo",
    location: "Ikeja, Lagos",
    category: "Marketplace",
    whatsapp: "+234 816 200 4400",
    email: "support@vibemarket.ng",
    rating: "4.7",
    responseTime: "Replies within 12 mins",
    orderCount: "4.8k orders",
    badge: "Marketplace",
    handle: "@vibemarket",
    logo: "VM",
    banner: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1200&q=80",
  },
  "revolve-editorial": {
    name: "Runway Edit",
    description: "Fashion stories staged like campaign editorials.",
    owner: "Tara Bello",
    location: "Lekki Phase 1",
    category: "Editorial fashion",
    whatsapp: "+234 701 555 3300",
    email: "studio@runwayedit.co",
    rating: "4.8",
    responseTime: "Replies within 8 mins",
    orderCount: "860 orders",
    badge: "Campaign",
    handle: "@runwayedit",
    logo: "RE",
    banner: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
  },
  "instagram-feed": {
    name: "Studio Scroll",
    description: "Feed-native beauty and lifestyle commerce.",
    owner: "Mimi Johnson",
    location: "Yaba, Lagos",
    category: "Social commerce",
    whatsapp: "+234 812 444 9090",
    email: "hey@studioscroll.co",
    rating: "4.8",
    responseTime: "Replies in 15 mins",
    orderCount: "2.1k orders",
    badge: "Feed store",
    handle: "@studioscroll",
    logo: "SS",
    banner: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
  },
  "streetwear-drop": {
    name: "Drop Room",
    description: "High-heat limited releases with scarcity-first merchandising.",
    owner: "King Nwosu",
    location: "Surulere, Lagos",
    category: "Streetwear",
    whatsapp: "+234 810 900 1212",
    email: "drops@droproom.co",
    rating: "4.9",
    responseTime: "Replies in 5 mins",
    orderCount: "940 orders",
    badge: "Limited drop",
    handle: "@droproom",
    logo: "DR",
    banner: "https://images.unsplash.com/photo-1556906781-9a4f3af571a6?auto=format&fit=crop&w=1200&q=80",
  },
  "fast-food-compact": {
    name: "K-Kitchen",
    description: "Quick commerce for meals, drinks, and daily cravings.",
    owner: "Kemi Okonkwo",
    location: "Abeokuta Road, Lagos",
    category: "Quick commerce",
    whatsapp: "+234 809 101 2020",
    email: "orders@k-kitchen.ng",
    rating: "4.8",
    responseTime: "Replies in 3 mins",
    orderCount: "7.4k orders",
    badge: "Fast order",
    handle: "@kkitchen",
    logo: "KK",
    banner: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
  },
  "electronics-catalog": {
    name: "Nexus Lab",
    description: "Specs-first catalog for phones, gadgets, and accessories.",
    owner: "Seyi Martins",
    location: "Computer Village, Lagos",
    category: "Electronics",
    whatsapp: "+234 813 222 7788",
    email: "support@nexuslab.ng",
    rating: "4.7",
    responseTime: "Replies in 18 mins",
    orderCount: "3.1k orders",
    badge: "Tech store",
    handle: "@nexuslab",
    logo: "NL",
    banner: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80",
  },
  "campus-marketplace": {
    name: "Campus Cart",
    description: "Student sellers, social proof, and quick local discovery.",
    owner: "Tosin Adeyemi",
    location: "University Gate, Ibadan",
    category: "Campus marketplace",
    whatsapp: "+234 702 303 4040",
    email: "hello@campuscart.ng",
    rating: "4.8",
    responseTime: "Replies in 11 mins",
    orderCount: "2.8k orders",
    badge: "Student-led",
    handle: "@campuscart",
    logo: "CC",
    banner: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
  },
  "whatsapp-catalog": {
    name: "ChatCart",
    description: "Chat-first catalog for fast handoff and direct closures.",
    owner: "Bola Yusuf",
    location: "Magodo, Lagos",
    category: "WhatsApp commerce",
    whatsapp: "+234 811 909 5050",
    email: "sales@chatcart.ng",
    rating: "4.9",
    responseTime: "Replies in 4 mins",
    orderCount: "5.2k orders",
    badge: "Chat store",
    handle: "@chatcart",
    logo: "CH",
    banner: "https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&w=1200&q=80",
  },
  "one-product-focus": {
    name: "Focus Goods",
    description: "Single-product landing pages built for conversion.",
    owner: "Ada Nwafor",
    location: "Ikoyi, Lagos",
    category: "Conversion store",
    whatsapp: "+234 807 321 1122",
    email: "hello@focusgoods.ng",
    rating: "5.0",
    responseTime: "Replies in 7 mins",
    orderCount: "590 orders",
    badge: "Hero product",
    handle: "@focusgoods",
    logo: "FG",
    banner: "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80",
  },
};

export function PreviewVendorIdentity({
  vendor,
  theme,
}: {
  vendor: PreviewVendorProfile;
  theme: StorefrontTheme;
}) {
  return (
    <section className="rounded-[28px] border p-4 sm:p-5" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.22em]" style={{ backgroundColor: `${theme.accent}14`, color: theme.accent }}>
              {vendor.badge}
            </span>
            <span className="rounded-full border px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.22em]" style={{ borderColor: theme.border, color: theme.muted }}>
              {vendor.handle}
            </span>
          </div>
          <div className="flex items-start gap-3">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-[20px] text-sm font-black text-white" style={{ backgroundColor: theme.accent }}>
              {vendor.logo}
            </div>
            <div className="min-w-0">
              <h2 className={`truncate text-xl font-black ${theme.headlineFont}`} style={{ fontFamily: theme.headlineFontFamily }}>
                {vendor.name}
              </h2>
              <p className="mt-1 text-sm leading-6" style={{ color: theme.muted }}>
                {vendor.description}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
            <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Owner</div>
            <div className="mt-1 text-sm font-black">{vendor.owner}</div>
          </div>
          <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
            <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Location</div>
            <div className="mt-1 text-sm font-black">{vendor.location}</div>
          </div>
          <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
            <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Contact</div>
            <div className="mt-1 text-sm font-black">{vendor.whatsapp}</div>
          </div>
          <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
            <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Response</div>
            <div className="mt-1 text-sm font-black">{vendor.responseTime}</div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
          <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Email</div>
          <div className="mt-1 text-sm font-black">{vendor.email}</div>
        </div>
        <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
          <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Rating</div>
          <div className="mt-1 text-sm font-black">{vendor.rating}</div>
        </div>
        <div className="rounded-[18px] border px-3 py-3" style={{ borderColor: theme.border }}>
          <div className="text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: theme.muted }}>Orders</div>
          <div className="mt-1 text-sm font-black">{vendor.orderCount}</div>
        </div>
      </div>
    </section>
  );
}
