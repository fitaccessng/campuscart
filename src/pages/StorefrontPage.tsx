import { useParams } from "react-router-dom";

import { EmptyState, ErrorState, LoadingState, StorefrontRenderer } from "@/components";
import { useProducts } from "@/features/products/hooks";
import { useVendorBySlug } from "@/features/vendors/hooks";

export default function StorefrontPage() {
  const { slug } = useParams();
  const { data: vendor, isLoading: vendorLoading, isError: vendorError } = useVendorBySlug(slug);
  const { data: products = [], isLoading: productsLoading } = useProducts(undefined, vendor?.id, !!vendor);

  if (vendorLoading || productsLoading) {
    return <LoadingState message="Loading storefront..." />;
  }

  if (vendorError) {
    return <ErrorState message="Unable to load this storefront." />;
  }

  if (!vendor) {
    return (
      <EmptyState
        title="Storefront not found"
        description="The requested vendor could not be loaded."
        action={slug ? { label: "Try shop link", to: `/shop/${slug}` } : undefined}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.92),_rgba(248,249,255,1)_44%,_rgba(241,245,249,1)_100%)] px-4 py-4 sm:px-6">
      <StorefrontRenderer store={vendor} products={products} />
    </div>
  );
}
