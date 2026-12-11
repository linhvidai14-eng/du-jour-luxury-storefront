"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, PhoneCall, ExternalLink, Search } from "lucide-react";
import { NHANG_STORE_PRODUCTS, NHANG_STORE_INFO, DATA_STATS, type Product } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { useCart } from "@/components/CartContext";

const PAGE_SIZE = 24;

export default function NhangStorePage() {
  const [cat, setCat] = useState("Tất Cả");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const { addItem } = useCart();

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of NHANG_STORE_PRODUCTS) {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    }
    return [
      { name: "Tất Cả", count: NHANG_STORE_PRODUCTS.length },
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NHANG_STORE_PRODUCTS.filter((p) => {
      if (cat !== "Tất Cả" && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  const shown = filtered.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-[#15100d] text-[#f5efe6] pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#c5a880] hover:text-white transition mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Quay Lại Du Jour
        </Link>

        <div className="grid lg:grid-cols-12 gap-10 items-center pb-14 border-b border-[#c5a880]/20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#c5a880]/40 text-[#e6c896] text-[10px] tracking-[0.25em] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Cập Nhật 2 Tháng Gần Nhất ({DATA_STATS.dateRange}) · {NHANG_STORE_PRODUCTS.length} Mẫu Thật
            </div>
            <h1 className="font-editorial text-5xl sm:text-7xl leading-none">
              NHẮNG STORE
              <span className="block text-2xl sm:text-3xl italic text-[#d9bc8c] mt-2">
                Brand Nội Địa Cao Cấp
              </span>
            </h1>
            <p className="text-sm text-[#c7bbb0] max-w-xl leading-relaxed">
              {NHANG_STORE_INFO.tagline}. Toàn bộ {NHANG_STORE_PRODUCTS.length} mẫu bốt Thu Đông 2026, đợt Sale 790K da thật (29/11), giày cao gót, mũ dạ ép và túi xách QCCC FULLBOX vừa cập nhật từ Group chính thức.
            </p>
            <p className="text-xs tracking-[0.16em] uppercase text-[#c5a880]">
              {NHANG_STORE_INFO.policy}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${NHANG_STORE_INFO.hotline.replace(/\s+/g, "")}`}
                className="px-7 py-3.5 bg-[#c5a880] text-[#15100d] hover:bg-[#e0c49a] transition text-xs tracking-[0.2em] uppercase font-semibold inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                Hotline: {NHANG_STORE_INFO.hotline}
              </a>
              <a
                href={NHANG_STORE_INFO.facebookGroup}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 border border-[#c5a880]/45 text-[#f5efe6] hover:bg-[#c5a880]/15 transition text-xs tracking-[0.2em] uppercase inline-flex items-center gap-2"
              >
                Vào Group Facebook
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/3] overflow-hidden border border-[#c5a880]/30 bg-[#221a16]">
              <img
                src={NHANG_STORE_PRODUCTS[0]?.images[0] || "/media/nhang-store/item-01.jpg"}
                alt="Nhắng Store BST Thu Đông 2026"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Search & Category Filter */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.name}
                onClick={() => {
                  setCat(c.name);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition cursor-pointer ${
                  cat === c.name
                    ? "bg-[#c5a880] text-[#15100d] font-semibold"
                    : "border border-[#c5a880]/30 text-[#d8cdc2] hover:border-[#c5a880]"
                }`}
              >
                {c.name} ({c.count})
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#c5a880] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Tìm mã SKU, bốt, 790k, mũ..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#211915] border border-[#c5a880]/30 text-xs text-[#f5efe6] placeholder:text-[#8f8074] focus:outline-none focus:border-[#c5a880]"
            />
          </div>
        </div>

        <p className="text-xs text-[#a99b8f] mt-6">
          Đang hiển thị <strong className="text-[#e6c896]">{shown.length}</strong> / {filtered.length} mẫu thực tế
        </p>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12 mt-8">
          {shown.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              dark
              onQuickView={setQuickView}
              onQuickAdd={(p) => addItem(p, p.sizes[0])}
            />
          ))}
        </div>

        {visibleCount < filtered.length && (
          <div className="mt-14 text-center">
            <button
              onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
              className="px-9 py-4 border border-[#c5a880] text-[#e6c896] hover:bg-[#c5a880] hover:text-[#15100d] transition text-xs tracking-[0.24em] uppercase font-semibold cursor-pointer"
            >
              Xem Thêm Mẫu ({filtered.length - visibleCount} mẫu còn lại)
            </button>
          </div>
        )}
      </section>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
