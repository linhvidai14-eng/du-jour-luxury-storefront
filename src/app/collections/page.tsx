"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { APPAREL_PRODUCTS, type Product } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { useCart } from "@/components/CartContext";

const CATEGORIES = ["Tất Cả", "Đầm Thiết Kế", "Đầm Dự Tiệc", "Đầm Công Sở", "Set Thiết Kế", "May Đo Cao Cấp"];

export default function CollectionsPage() {
  const [cat, setCat] = useState("Tất Cả");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const { addItem } = useCart();

  const items =
    cat === "Tất Cả"
      ? APPAREL_PRODUCTS
      : APPAREL_PRODUCTS.filter((p) => p.category === cat);

  return (
    <div className="min-h-screen bg-[#f7f3ec] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <p className="text-[11px] tracking-[0.32em] uppercase text-[#a38152]">
            Du Jour Design &amp; Haute Atelier
          </p>
          <h1 className="font-editorial text-5xl sm:text-6xl mt-2">
            Bộ Sưu Tập Trang Phục
          </h1>
          <p className="text-sm text-[#5c534b] mt-4 leading-relaxed">
            Tổng hợp các thiết kế tinh tuyển từ dòng Quiet Luxury thường ngày của Du Jour đến những mẫu đầm cape đính kết thủ công, may đo riêng của Haute Atelier.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2.5 mt-10 pb-8 border-b border-[#1a1614]/10">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 text-[11px] tracking-[0.18em] uppercase transition cursor-pointer ${
                cat === c
                  ? "bg-[#1a1614] text-[#f7f3ec]"
                  : "border border-[#1a1614]/20 text-[#1a1614]/75 hover:border-[#1a1614]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12 mt-12">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickView}
              onQuickAdd={(p) => addItem(p, p.sizes[0])}
            />
          ))}
        </div>
      </div>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
