import { Link } from "react-router-dom";

type PublicBottomNavProps = {
  slug?: string;
  basePath?: string;
  active?: "home" | "search" | "cart" | "account";
  accent?: string;
};

export default function PublicBottomNav({ slug, basePath, active = "home", accent = "#2f4cff" }: PublicBottomNavProps) {
  const base = basePath ?? (slug ? `/shop/${slug}` : "/");
  const items = [
    { to: base, icon: "storefront", label: "Home", key: "home" as const },
    { to: `${base}#store-search`, icon: "search", label: "Search", key: "search" as const },
    { to: `${base}/cart`, icon: "shopping_cart", label: "Cart", key: "cart" as const },
    { to: "/account/profile", icon: "person", label: "Account", key: "account" as const },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 px-3 py-2 backdrop-blur-xl shadow-[0_-12px_30px_rgba(14,20,16,0.08)]">
      <div className="mx-auto grid w-full max-w-[430px] grid-cols-4 gap-2 lg:max-w-md">
        {items.map((item) => {
          const isActive = active === item.key;
          return (
            <Link
              key={item.key}
              to={item.to}
              className={`flex flex-col items-center justify-center rounded-2xl px-2 py-2 transition active:scale-[0.98] ${
                isActive ? "text-white shadow-md" : "text-black/55 hover:bg-black/5 hover:text-black"
              }`}
              style={isActive ? { background: accent } : undefined}
            >
              <span className="material-symbols-outlined text-[20px]" style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}>
                {item.icon}
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em]">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
