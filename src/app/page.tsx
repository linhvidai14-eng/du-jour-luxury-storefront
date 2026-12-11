"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import {
  APPAREL_PRODUCTS,
  NHANG_STORE_PRODUCTS,
  LOOKBOOK_GALLERY,
  BRAND_INFO,
  NHANG_STORE_INFO,
  type Product,
} from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { useCart } from "@/components/CartContext";

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const [filter, setFilter] = useState<"all" | "du-jour" | "haute-atelier">("all");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const { addItem } = useCart();

  const filteredApparel =
    filter === "all"
      ? APPAREL_PRODUCTS.slice(0, 8)
      : APPAREL_PRODUCTS.filter((p) => p.brand === filter);

  return (
    <div className="bg-[#f7f3ec] text-[#1a1614]">
      {/* 1. CINEMATIC PARALLAX HERO */}
      <section ref={heroRef} className="relative h-screen min-h-[680px] overflow-hidden bg-[#161311]">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
          <img
            src="/media/banners/hero-du-jour.jpg"
            alt="Du Jour Quiet Elegance Campaign"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120f0d]/80 via-[#120f0d]/40 to-transparent" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-xs tracking-[0.38em] uppercase text-[#e5cfa9] mb-4"
          >
            Hanoi Flagship Atelier · Quiet Luxury 2026
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-5xl sm:text-7xl md:text-8xl text-[#f7f3ec] leading-[0.98] max-w-3xl"
          >
            Quiet Elegance
            <span className="block italic font-normal text-[#e5cfa9] mt-1">
              In Every Silhouette
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.38 }}
            className="mt-6 text-sm sm:text-base text-[#e6ddd2]/90 max-w-lg leading-relaxed font-light"
          >
            Thiết kế cao cấp số lượng giới hạn từ <strong>Du Jour Design</strong> &amp; dòng may đo nghệ thuật <strong>Haute Atelier</strong> — phom dáng chuẩn chỉnh, tinh tế không phô trương.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link
              href="/collections"
              className="px-8 py-4 bg-[#f7f3ec] text-[#1a1614] hover:bg-[#c5a880] transition-colors text-xs tracking-[0.24em] uppercase flex items-center gap-2.5"
            >
              Khám Phá Bộ Sưu Tập
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/nhang-store"
              className="px-7 py-4 border border-[#e5cfa9]/50 text-[#f7f3ec] hover:bg-[#c5a880]/15 transition-colors text-xs tracking-[0.22em] uppercase"
            >
              Phụ Kiện · Nhắng Store
            </Link>
          </motion.div>
        </div>

        {/* Bottom subtle scroll indicator */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#e5cfa9]/80">
          <span className="text-[9px] tracking-[0.35em] uppercase">Cuộn Khám Phá</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="w-[1px] h-8 bg-gradient-to-b from-[#e5cfa9] to-transparent"
          />
        </div>
      </section>

      {/* 2. EDITORIAL MARQUEE TICKER */}
      <div className="bg-[#1a1614] text-[#e5cfa9] py-3.5 overflow-hidden border-y border-[#c5a880]/25">
        <div className="animate-marquee text-[11px] tracking-[0.32em] uppercase">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-12 pr-12">
              <span>DU JOUR DESIGN · HANOI</span>
              <span>✦</span>
              <span>THE SIGNATURE EDIT 2026</span>
              <span>✦</span>
              <span>HAUTE ATELIER · MAY ĐO CAO CẤP</span>
              <span>✦</span>
              <span>XEM HÀNG TẠI NHÀ · ĐỔI SIZE 7 NGÀY</span>
              <span>✦</span>
              <span>ĐỐI TÁC PHỤ KIỆN: NHẮNG STORE</span>
              <span>✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. THE SIGNATURE EDIT — UNIFIED APPAREL SHOWCASE */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#a38152] mb-2">
              The Signature Edit
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl">
              Tuyển Tập Trang Phục Thiết Kế
            </h2>
          </div>

          {/* Animated filter tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "Tất Cả" },
              { id: "du-jour", label: "Du Jour Signature" },
              { id: "haute-atelier", label: "Haute Atelier" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`relative px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase transition cursor-pointer ${
                  filter === tab.id ? "text-[#f7f3ec]" : "text-[#1a1614]/70 hover:text-[#1a1614]"
                }`}
              >
                {filter === tab.id && (
                  <motion.span
                    layoutId="home-filter-pill"
                    className="absolute inset-0 bg-[#1a1614] -z-0"
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
          {filteredApparel.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickView}
              onQuickAdd={(p) => addItem(p, p.sizes[0])}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/collections"
            className="inline-flex items-center gap-3 px-9 py-4 border border-[#1a1614] text-xs tracking-[0.24em] uppercase hover:bg-[#1a1614] hover:text-[#f7f3ec] transition-colors"
          >
            Xem Toàn Bộ Thiết Kế
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. HAUTE ATELIER EDITORIAL INTERLUDE */}
      <section className="relative py-28 bg-[#ede4d6] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-7 overflow-hidden shadow-xl"
          >
            <img
              src="/media/banners/editorial-atelier.jpg"
              alt="Haute Atelier Editorial"
              className="w-full h-[420px] sm:h-[520px] object-cover hover:scale-105 transition-transform duration-1000"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#8f6e40]">
              Haute Atelier · Tinh Hoa Thủ Công
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-tight">
              Mỗi Chiếc Đầm Là Một Dấu Ấn Riêng
            </h2>
            <p className="text-sm text-[#4a413a] leading-relaxed">
              Không cần quá cầu kỳ — chỉ cần chọn đúng phom, đúng chất liệu và đúng khí chất. Tại Du Jour, từng mẫu đầm được dựng rập tỉ mỉ, đính kết thủ công để tôn dáng gọn gàng và che khuyết điểm tinh tế cho phụ nữ Việt.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#1a1614]/15">
              <div className="space-y-1">
                <Truck className="w-4 h-4 text-[#8f6e40]" />
                <p className="text-xs font-medium">Ship Toàn Quốc</p>
                <p className="text-[11px] text-[#6f655c]">Đóng hộp sang trọng</p>
              </div>
              <div className="space-y-1">
                <ShieldCheck className="w-4 h-4 text-[#8f6e40]" />
                <p className="text-xs font-medium">Xem Hàng Tại Nhà</p>
                <p className="text-[11px] text-[#6f655c]">Kiểm tra phom & chất</p>
              </div>
              <div className="space-y-1">
                <RefreshCw className="w-4 h-4 text-[#8f6e40]" />
                <p className="text-xs font-medium">Đổi Size 7 Ngày</p>
                <p className="text-[11px] text-[#6f655c]">Tư vấn chỉnh sửa riêng</p>
              </div>
            </div>

            <a
              href={BRAND_INFO.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#1a1614] text-[#f7f3ec] hover:bg-[#322a25] transition text-xs tracking-[0.22em] uppercase"
            >
              Đặt Lịch Tư Vấn Riêng
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* 5. LOOKBOOK STRIP */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] tracking-[0.32em] uppercase text-[#a38152]">
            Visual Archive
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl mt-2">
            Khoảnh Khắc Tại Du Jour
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {LOOKBOOK_GALLERY.map((item, idx) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              className="group relative aspect-[3/4] overflow-hidden bg-[#ede4d6]"
            >
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[10px] tracking-[0.16em] uppercase text-[#f7f3ec]">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. PARTNER ACCESSORY SPOTLIGHT — NHẮNG STORE */}
      <section className="bg-[#18120f] text-[#f5efe6] py-24 border-t border-[#c5a880]/25">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#c5a880]/40 text-[#e6c896] text-[10px] tracking-[0.26em] uppercase mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Thương Hiệu Phụ Kiện Đồng Hành
              </div>
              <h2 className="font-editorial text-4xl sm:text-6xl text-[#f7f3ec]">
                NHẮNG STORE
                <span className="block text-2xl sm:text-3xl italic text-[#d9bc8c] mt-1">
                  Brand Nội Địa Cao Cấp · Bốt, Giày &amp; Túi FULLBOX
                </span>
              </h2>
              <p className="text-sm text-[#c7bbb0] mt-4 leading-relaxed">
                {NHANG_STORE_INFO.tagline}. Hoàn thiện trọn vẹn phong thái cùng trang phục Du Jour với những mẫu bốt da bò, cao gót mũi vuông bọc kim loại và túi xách nội địa tuyển chọn.
              </p>
            </div>

            <Link
              href="/nhang-store"
              className="self-start lg:self-end px-8 py-4 bg-[#c5a880] text-[#18120f] hover:bg-[#dec39b] transition-colors text-xs tracking-[0.22em] uppercase font-semibold flex items-center gap-2.5 shrink-0"
            >
              Vào Trang Riêng Nhắng Store
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {NHANG_STORE_PRODUCTS.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                dark
                onQuickView={setQuickView}
                onQuickAdd={(p) => addItem(p, p.sizes[0])}
              />
            ))}
          </div>
        </div>
      </section>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
