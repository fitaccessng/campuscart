import { Link } from "react-router-dom";

type StorefrontBottomNavProps = {
  slug?: string;
  basePath?: string;
  active?: "home" | "products" | "orders" | "settings";
  accent?: string;
};

export default function StorefrontBottomNav({
  slug,
  basePath,
  active = "home",
  accent = "#2f4cff",
}: StorefrontBottomNavProps) {
  const base = basePath ?? (slug ? `/store/${slug}` : "/store");

  const items = [
    { to: base, icon: "storefront", label: "Home", key: "home" as const },
    { to: `${base}/products`, icon: "apps", label: "Products", key: "products" as const },
    { to: `${base}/orders`, icon: "receipt_long", label: "Orders", key: "orders" as const },
    { to: `${base}/account`, icon: "settings", label: "Settings", key: "settings" as const },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/96 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-2xl shadow-[0_-14px_40px_rgba(14,20,16,0.08)]">
      <div className="mx-auto grid w-full max-w-[430px] grid-cols-4 gap-2 lg:max-w-md">
        {items.map((item) => {
          const isActive = active === item.key;
          return (
            <Link
              key={item.key}
              to={item.to}
              className={`flex flex-col items-center justify-center rounded-[20px] px-2 py-2 transition active:scale-[0.98] ${
                isActive ? "text-white shadow-lg" : "text-black/55 hover:bg-black/5 hover:text-black"
              }`}
              style={isActive ? { background: accent } : undefined}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="mt-1 text-[10px] font-black tracking-[0.18em]">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
