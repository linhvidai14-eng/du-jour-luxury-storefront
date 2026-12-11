"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, MessageCircle, Sparkles } from "lucide-react";
import type { Product } from "@/data/catalog";
import { BRAND_INFO, NHANG_STORE_INFO } from "@/data/catalog";
import { useCart } from "./CartContext";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: Props) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [activeImg, setActiveImg] = useState(0);

  if (!product) return null;
  const currentSize = selectedSize || product.sizes[0];
  const isNhang = product.brand === "nhang-store";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#f7f3ec] text-[#1a1614] max-w-4xl w-full max-h-[90vh] overflow-y-auto grid md:grid-cols-2 shadow-2xl relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#f7f3ec]/90 flex items-center justify-center hover:bg-white cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="bg-[#ede4d6] p-4 flex flex-col gap-3">
            <div className="aspect-[3/4] overflow-hidden bg-white">
              <img
                src={product.images[activeImg] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setActiveImg(i)}
                    className={`w-16 h-20 overflow-hidden border-2 cursor-pointer ${
                      activeImg === i ? "border-[#1a1614]" : "border-transparent opacity-60"
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-7 md:p-9 flex flex-col justify-between">
            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#a38152]">
                {product.brandLabel} · {product.sku}
              </p>
              <h2 className="font-editorial text-3xl md:text-4xl mt-2">{product.name}</h2>
              <p className="text-sm text-[#6f655c] mt-1">{product.subtitle}</p>
              <p className="mt-4 text-sm font-medium tracking-[0.14em] uppercase text-[#1a1614]">
                {product.priceDisplay}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#3f3833]">{product.description}</p>

              <ul className="mt-5 space-y-2">
                {product.highlights.map((h) => (
                  <li key={h} className="text-xs text-[#4f463f] flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#a38152] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#6f655c] mb-2.5">
                  Chọn Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 text-xs border transition cursor-pointer ${
                        currentSize === sz
                          ? "bg-[#1a1614] text-[#f7f3ec] border-[#1a1614]"
                          : "border-[#1a1614]/25 hover:border-[#1a1614]"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-2.5">
              <Link
                href={`/fitting-room?product=${product.id}`}
                onClick={onClose}
                className="w-full py-3.5 bg-[#c5a880] text-[#1a1614] hover:bg-[#dec39b] transition text-xs tracking-[0.22em] uppercase font-semibold flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Thử Đồ Trong Phòng 3D Ngay
              </Link>
              <button
                onClick={() => {
                  addItem(product, currentSize);
                  onClose();
                }}
                className="w-full py-3.5 bg-[#1a1614] text-[#f7f3ec] hover:bg-[#312925] transition text-xs tracking-[0.22em] uppercase cursor-pointer"
              >
                Thêm Vào Túi Chọn Mẫu ({currentSize})
              </button>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={`/product/${product.id}`}
                  onClick={onClose}
                  className="py-2.5 border border-[#1a1614]/25 hover:border-[#1a1614] transition text-[11px] tracking-[0.14em] uppercase text-center"
                >
                  Chi Tiết &amp; Bảng Size
                </Link>
                <a
                  href={isNhang ? NHANG_STORE_INFO.facebookGroup : BRAND_INFO.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 border border-[#1a1614]/25 hover:border-[#1a1614] transition text-[11px] tracking-[0.14em] uppercase flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Inbox Tư Vấn
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
