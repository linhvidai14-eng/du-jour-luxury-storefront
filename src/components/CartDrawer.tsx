"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Trash2, MessageCircle, PhoneCall } from "lucide-react";
import { useCart } from "./CartContext";
import { BRAND_INFO, NHANG_STORE_INFO } from "@/data/catalog";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs z-50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#f7f3ec] text-[#1a1614] z-50 shadow-2xl flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#1a1614]/10 flex items-center justify-between">
              <div>
                <h2 className="font-editorial text-2xl tracking-[0.14em] uppercase">
                  Túi Chọn Mẫu
                </h2>
                <p className="text-[11px] text-[#6f655c] mt-0.5">
                  Tư vấn 1:1 · Xem hàng tại nhà · Đổi size 7 ngày
                </p>
              </div>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-black/5 rounded-full transition cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="font-editorial text-2xl text-[#6f655c]">
                    Chưa có thiết kế nào được chọn
                  </p>
                  <p className="text-xs text-[#6f655c] mt-2 max-w-xs leading-relaxed">
                    Hãy chọn những mẫu váy Du Jour hoặc phụ kiện Nhắng Store bạn yêu thích để nhận báo giá & tư vấn phối đồ riêng.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 pb-4 border-b border-[#1a1614]/10"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-20 h-26 object-cover rounded-sm bg-[#ede4d6]"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] tracking-[0.2em] uppercase text-[#a38152]">
                        {item.product.brandLabel} · {item.product.sku}
                      </span>
                      <h3 className="font-editorial text-lg leading-snug mt-0.5 truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-[#6f655c] mt-1">
                        Size: <strong className="text-[#1a1614]">{item.size}</strong> · SL: {item.quantity}
                      </p>
                      <p className="text-xs text-[#1a1614] mt-1 font-medium">
                        {item.product.priceDisplay}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id, item.size)}
                      className="self-start p-1.5 text-[#6f655c] hover:text-red-700 cursor-pointer"
                      aria-label="Xóa"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-[#1a1614]/10 bg-[#ede4d6]/60 space-y-3">
              <a
                href={BRAND_INFO.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-5 bg-[#1a1614] text-[#f7f3ec] hover:bg-[#2d2622] transition flex items-center justify-center gap-2 text-xs tracking-[0.2em] uppercase"
              >
                <MessageCircle className="w-4 h-4" />
                Nhắn Inbox Du Jour Tư Vấn Ngay
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${BRAND_INFO.hotlines[0].replace(/\./g, "")}`}
                  className="py-2.5 px-3 border border-[#1a1614]/25 hover:border-[#1a1614] text-center text-[11px] tracking-[0.12em] uppercase flex items-center justify-center gap-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  Du Jour
                </a>
                <a
                  href={NHANG_STORE_INFO.facebookGroup}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 border border-[#a38152] text-[#7a5d35] hover:bg-[#c5a880]/15 text-center text-[11px] tracking-[0.12em] uppercase"
                >
                  Nhắng Store
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
