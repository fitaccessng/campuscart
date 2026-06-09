import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { useProduct, useUpdateProduct } from "@/features/products/hooks";
import { ErrorState, LoadingState, EmptyState } from "@/components";

export default function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const productQuery = useProduct(id);
  const updateProduct = useUpdateProduct();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("0");
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [stock, setStock] = useState("0");
  const [status, setStatus] = useState("draft");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productQuery.data) return;
    setTitle(productQuery.data.title);
    setDescription(productQuery.data.description ?? "");
    setPrice(String(productQuery.data.price));
    setExistingImages(productQuery.data.images ?? []);
    setImageFiles([]);
    setStock(String(productQuery.data.stock));
    setStatus(productQuery.data.status);
  }, [productQuery.data]);

  const submit = () => {
    if (!productQuery.data) return;
    setError(null);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", String(Number(price) || 0));
    formData.append("stock", String(Number(stock) || 0));
    formData.append("status", status);
    if (imageFiles.length > 0) {
      imageFiles.forEach((file) => formData.append("images", file));
    } else {
      formData.append("images", JSON.stringify(existingImages));
    }

    updateProduct.mutate(
      {
        productId: productQuery.data.id,
        payload: formData,
      },
      {
        onSuccess: () => navigate("/dashboard/products"),
        onError: (mutationError: unknown) => {
          setError(mutationError instanceof Error ? mutationError.message : "Unable to save changes");
        },
      },
    );
  };

  const isSaving = updateProduct.isPending;

  if (productQuery.isLoading) return <LoadingState message="Loading existing product..." />;
  if (productQuery.isError) {
    return (
      <ErrorState
        title="Unable to load product"
        message="Please retry or return to the product list."
        retry={() => productQuery.refetch()}
      />
    );
  }
  if (!productQuery.data) {
    return (
      <EmptyState
        title="Product not found"
        description="The requested product could not be loaded or has been deleted."
        action={{ label: "Back to products", to: "/dashboard/products" }}
      />
    );
  }

  const previewImages = imageFiles.length > 0 ? imageFiles.map((file) => URL.createObjectURL(file)) : existingImages;

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/20 min-h-screen pb-32 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=swap');

        * {
          font-family: 'Inter', sans-serif;
        }

        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }

        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
      `}</style>

      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-6 w-full max-w-7xl mx-auto h-14 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={() => navigate("/dashboard/products")}
              className="p-1.5 sm:p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 active:scale-95 text-gray-600 flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-outlined text-xl sm:text-2xl">arrow_back</span>
            </button>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold text-gray-900 truncate">Edit {productQuery.data.title}</h1>
              <p className="text-[10px] sm:text-xs text-gray-400 font-medium truncate">Update information records across search indexes</p>
            </div>
          </div>

          <button
            onClick={submit}
            disabled={isSaving}
            className="px-3.5 sm:px-5 py-1.5 sm:py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white shadow-xs transition-all disabled:opacity-40 active:scale-98 flex items-center gap-1.5 shrink-0"
          >
            {isSaving ? (
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span className="material-symbols-outlined text-sm">cloud_upload</span>
            )}
            <span>{isSaving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </header>

      <main className="px-4 sm:px-6 py-4 sm:py-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 items-start">
          <div className="lg:col-span-3 space-y-4 sm:space-y-6">
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <ErrorState title="Could not save changes" message={error} />
                </motion.div>
              )}
            </AnimatePresence>

            <section className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-100 shadow-xs space-y-4">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">info</span>
                  Essential Details
                </h2>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-600">Product Name <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Nike Air Max Campus Edition"
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl font-medium focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600">Price <span className="text-rose-500">*</span></label>
                    <div className="relative flex items-center">
                      <span className="absolute left-3.5 text-xs font-bold text-gray-400">₦</span>
                      <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="0.00"
                        className="w-full text-sm pl-7 pr-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl font-medium focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600">Stock Availability <span className="text-rose-500">*</span></label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-3.5 text-gray-400 text-lg">inventory_2</span>
                      <input
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        placeholder="0"
                        className="w-full text-sm pl-10 pr-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl font-medium focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-600">Product Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe size metrics, item conditions, or delivery meet-up options..."
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl font-medium focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all min-h-[120px] resize-y leading-relaxed"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-100 shadow-xs space-y-4">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">image</span>
                  Media & Asset Uploads
                </h2>
                <p className="text-[11px] text-gray-400 mt-0.5">Upload up to 5 product images. Leaving this field unchanged keeps the current gallery.</p>
              </div>

              <div className="space-y-1.5">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => setImageFiles(Array.from(e.target.files ?? []).slice(0, 5))}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl font-mono text-gray-600 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>

              {previewImages.length > 0 && (
                <div className="flex gap-2 overflow-x-auto hide-scrollbar pt-1">
                  {previewImages.map((url, idx) => (
                    <div key={idx} className="w-14 h-14 rounded-lg bg-slate-100 border border-gray-200 shrink-0 overflow-hidden">
                      <img src={url} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <div className="lg:col-span-2 space-y-4 sm:space-y-6 lg:sticky lg:top-24">
            <section className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-xs space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Visibility Status</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "draft", icon: "gesture", label: "Draft", color: "peer-checked:bg-slate-100 peer-checked:text-slate-800 peer-checked:border-slate-300" },
                  { id: "published", icon: "check_circle", label: "Live", color: "peer-checked:bg-emerald-50 peer-checked:text-emerald-700 peer-checked:border-emerald-200" },
                  { id: "archived", icon: "archive", label: "Archived", color: "peer-checked:bg-amber-50 peer-checked:text-amber-700 peer-checked:border-amber-200" },
                ].map((state) => (
                  <label key={state.id} className="cursor-pointer group">
                    <input
                      type="radio"
                      name="status-selection"
                      value={state.id}
                      checked={status === state.id}
                      onChange={() => setStatus(state.id)}
                      className="sr-only peer"
                    />
                    <div className={`p-2.5 flex flex-col items-center justify-center border border-gray-100 bg-slate-50/50 rounded-xl text-center transition-all group-hover:bg-slate-50 ${state.color}`}>
                      <span className="material-symbols-outlined text-lg mb-0.5">{state.icon}</span>
                      <span className="text-xs font-bold tracking-tight block">{state.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-xl sm:rounded-2xl p-4 border border-gray-100 shadow-xs space-y-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Live Gallery Review ({previewImages.length})</span>
              {previewImages.length > 0 ? (
                <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto hide-scrollbar p-0.5">
                  {previewImages.map((url, index) => (
                    <div key={index} className="aspect-square w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-100 relative group">
                      <img
                        src={url}
                        alt={`Preview panel index ${index}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80";
                        }}
                      />
                      <div className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur-xs text-white text-[9px] font-black px-1.5 py-0.5 rounded-md">
                        Slot #{index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="aspect-[4/3] w-full border border-dashed border-gray-200 rounded-xl bg-slate-50/50 flex flex-col items-center justify-center p-4 text-center">
                  <span className="material-symbols-outlined text-gray-300 text-3xl mb-1.5">broken_image</span>
                  <p className="text-xs text-gray-400 font-semibold">No assets found</p>
                  <p className="text-[10px] text-gray-400 max-w-[180px] mt-0.5 leading-relaxed">Upload product images to populate the live gallery preview.</p>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
