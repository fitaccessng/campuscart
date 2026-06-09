import { Suspense, useMemo } from "react";

import { StorefrontProvider } from "@/components";
import { getThemeById, storeThemes } from "@/data/mvp";
import { useOrders } from "@/features/orders/hooks";
import { useStoreCart } from "@/pages/storefront/shared";
import { resolveTemplateId, templateRegistry } from "@/templates";

type StorefrontRendererProps = {
  store: any;
  products: any[];
};

const defaultTemplateId = "marketplace";
const defaultThemeId = storeThemes[0]?.id ?? "minimal-grid";

export default function StorefrontRenderer({ store, products }: StorefrontRendererProps) {
  const templateId = resolveTemplateId(store?.selectedTemplate ?? store?.template_id ?? defaultTemplateId);
  const themeId = store?.theme_id ?? defaultThemeId;
  const theme = getThemeById(themeId);
  const { storeCart } = useStoreCart(store?.slug ?? store?.store_name);
  const ordersQuery = useOrders();
  const categories = useMemo(() => {
    const values = new Set<string>();
    (products ?? []).forEach((product) => {
      const category = (product as any).category;
      if (typeof category === "string" && category.trim()) {
        values.add(category);
      }
    });
    return Array.from(values);
  }, [products]);
  const wishlist = useMemo(() => (products ?? []).filter((product) => Boolean((product as any).is_wishlisted)), [products]);

  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6">
          <div
            className={`flex w-full flex-col gap-4 overflow-hidden ${theme.shellClass}`}
            style={{ backgroundColor: theme.background, color: theme.text, borderColor: theme.border, fontFamily: theme.bodyFontFamily }}
          >
            <div className="flex items-center justify-between border-b px-4 pb-4 pt-5" style={{ borderColor: theme.border }}>
              <div className="h-10 w-32 rounded-2xl bg-black/5" />
              <div className="h-10 w-20 rounded-2xl bg-black/5" />
            </div>
            <div className="space-y-3 px-3 pb-6">
              <div className="h-32 rounded-[24px] bg-black/5" />
              <div className="h-20 rounded-[24px] bg-black/5" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-40 rounded-[24px] bg-black/5" />
                <div className="h-40 rounded-[24px] bg-black/5" />
              </div>
            </div>
          </div>
        </div>
      }
    >
      <StorefrontProvider
        value={{
          store,
          vendor: store,
          products: products ?? [],
          categories,
          cart: storeCart,
          orders: ordersQuery.data ?? [],
          wishlist,
          theme,
        }}
      >
        {(() => {
          const templateModule = templateRegistry[templateId as keyof typeof templateRegistry] ?? templateRegistry[resolveTemplateId(defaultTemplateId)];
          const Template = templateModule.default;
          return <Template store={store} products={products} theme={theme} />;
        })()}
      </StorefrontProvider>
    </Suspense>
  );
}
