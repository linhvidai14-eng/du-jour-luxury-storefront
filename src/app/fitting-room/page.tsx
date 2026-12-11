"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Sparkles,
  Upload,
  UserCheck,
  KeyRound,
  Lock,
  Download,
  ShoppingBag,
  Loader2,
  AlertCircle,
  CheckCircle2,
  LogOut,
  ExternalLink,
  Wand2,
  Cloud,
} from "lucide-react";
import { APPAREL_PRODUCTS, NHANG_STORE_PRODUCTS, type Product } from "@/data/catalog";
import { Mannequin3D, type Mannequin3DHandle, type PoseAngleState } from "@/components/Mannequin3D";
import { useAuth } from "@/components/AuthContext";
import { useCart } from "@/components/CartContext";

const VIRTUAL_MODELS = [
  { id: "vm-1", name: "Phòng Thử Đồ Luxury · Mẫu 1", src: "/media/models/fitting-room-1.jpg" },
  { id: "vm-2", name: "Phòng Thử Đồ Luxury · Mẫu 2", src: "/media/models/fitting-room-2.jpg" },
];

async function urlToBase64(url: string): Promise<string> {
  if (url.startsWith("data:")) return url;
  const res = await fetch(url);
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function FittingRoomContent() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product");
  const allProducts = useMemo(() => [...APPAREL_PRODUCTS, ...NHANG_STORE_PRODUCTS.slice(0, 24)], []);

  const initialProduct = useMemo(() => {
    if (productParam) {
      const found = allProducts.find((p) => p.id === productParam);
      if (found) return found;
    }
    return APPAREL_PRODUCTS[0];
  }, [productParam, allProducts]);

  const { user, guestUsedProductIds, userApiKey, setUserApiKey, registerMember, logout, canTryProduct, recordTryUsage } =
    useAuth();
  const { addItem } = useCart();

  const mannequinRef = useRef<Mannequin3DHandle>(null);

  // Mặc định dùng AI Diffusion Thật Miễn Phí (OOTDiffusion — 0 cần API Key!)
  const [engineMode, setEngineMode] = useState<"free-ai" | "gemini">("free-ai");
  const [garmentCategory, setGarmentCategory] = useState<"Dress" | "Upper-body" | "Lower-body">("Dress");
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialProduct);
  const [customGarmentDataUrl, setCustomGarmentDataUrl] = useState<string | null>(null);
  const [selectedModelUrl, setSelectedModelUrl] = useState<string>(VIRTUAL_MODELS[0].src);
  const [poseState, setPoseState] = useState<PoseAngleState>({
    yawDeg: 0,
    pitchDeg: 0,
    zoom: 1,
    label: "Chính diện (Mặt trước) · 0°",
    promptHint: "straight front-facing view, full-body studio portrait framing, eye-level studio camera",
  });

  const [loading, setLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const [showRegister, setShowRegister] = useState(false);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [keyInput, setKeyInput] = useState("");

  useEffect(() => {
    setSelectedProduct(initialProduct);
    setCustomGarmentDataUrl(null);
  }, [initialProduct]);

  useEffect(() => {
    setKeyInput(userApiKey);
  }, [userApiKey]);

  const handleUploadUserPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedModelUrl(String(reader.result));
      setResultImage(null);
    };
    reader.readAsDataURL(file);
  };

  const handleUploadCustomGarment = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user && !userApiKey) {
      setShowRegister(true);
      setErrorMsg("Vui lòng đăng ký thành viên miễn phí (tặng 10 lượt) để tải lên trang phục riêng của bạn.");
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomGarmentDataUrl(String(reader.result));
      setResultImage(null);
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmTryOn = async () => {
    setErrorMsg(null);
    setStatusNote(null);

    const activeProductId = customGarmentDataUrl ? "custom-upload" : selectedProduct.id;
    const perm = canTryProduct(activeProductId);
    if (!perm.allowed) {
      setErrorMsg(perm.reason || "Bạn đã hết lượt thử đồ miễn phí.");
      if (!user) setShowRegister(true);
      return;
    }

    setLoading(true);
    try {
      const garmentSourceUrl = customGarmentDataUrl || selectedProduct.tryOnImage || selectedProduct.images[0];
      const [modelB64, garmentB64] = await Promise.all([
        urlToBase64(selectedModelUrl),
        urlToBase64(garmentSourceUrl),
      ]);
      const poseSnap = mannequinRef.current?.captureSnapshot() || undefined;
      const currentPose = mannequinRef.current?.getPoseState() || poseState;

      const res = await fetch("/api/try-on", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: engineMode,
          modelImageBase64: modelB64,
          garmentImageBase64: garmentB64,
          poseSnapshotBase64: poseSnap,
          garmentCategory,
          anglePromptHint: currentPose.promptHint,
          angleLabel: currentPose.label,
          garmentName: customGarmentDataUrl ? "Trang phục khách tải lên" : selectedProduct.name,
          userApiKey: engineMode === "gemini" ? userApiKey || undefined : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.message || "Không thể tạo ảnh thử đồ AI.");
        return;
      }

      setResultImage(data.imageDataUrl);
      recordTryUsage(activeProductId);
      setStatusNote(`Hoàn tất bằng ${data.engine} · Giữ nguyên khuôn mặt & bối cảnh phòng thử đồ`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Lỗi kết nối khi gọi AI thử đồ.");
    } finally {
      setLoading(false);
    }
  };

  const activeGarmentPreview = customGarmentDataUrl || selectedProduct.images[0];

  return (
    <div className="min-h-screen bg-[#f7f3ec] text-[#1a1614] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1a1614]/15">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#a38152] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Du Jour Virtual Boutique · AI Try-On Thật (0 Cần Key)
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl mt-2">
              Phòng Thay Đồ Ảo AI
            </h1>
            <p className="text-sm text-[#5c534b] mt-2 max-w-2xl">
              Giữ nguyên <strong>khuôn mặt mẫu / ảnh của bạn</strong> trong <strong>bối cảnh phòng thử đồ Luxury Du Jour</strong> và dùng <strong>AI Diffusion (OOTDiffusion — Miễn phí, 0 cần Key)</strong> để mặc trang phục thật với nếp vải tự nhiên.
            </p>
          </div>

          {/* Account / Quota Status Badge */}
          <div className="bg-[#ede4d6] border border-[#1a1614]/15 px-5 py-4 min-w-[280px]">
            {user ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold flex items-center gap-1.5 text-[#1a1614]">
                    <UserCheck className="w-4 h-4 text-[#8f6e40]" />
                    {user.name}
                  </span>
                  <button
                    onClick={logout}
                    className="text-[11px] text-[#6f655c] hover:text-red-700 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" /> Thoát
                  </button>
                </div>
                <p className="text-xs text-[#4a413a]">
                  Thành viên: còn <strong className="text-[#8f6e40]">{user.creditsRemaining}/{user.maxCredits}</strong> lượt thử · Đã mở khóa tải đồ riêng
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-[#4a413a]">
                  Khách vãng lai: <strong>1 lượt / mỗi sản phẩm</strong> (đã thử {guestUsedProductIds.length} SP)
                </p>
                <button
                  onClick={() => setShowRegister((v) => !v)}
                  className="w-full py-2 bg-[#1a1614] text-[#f7f3ec] hover:bg-[#312925] text-[11px] tracking-[0.18em] uppercase cursor-pointer"
                >
                  Đăng Ký Thành Viên (Tặng 10 Lượt + Tải Đồ Riêng)
                </button>
              </div>
            )}
          </div>
        </div>

        {/* AI ENGINE SWITCHER */}
        <div className="mt-6 grid sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setEngineMode("free-ai");
              setErrorMsg(null);
            }}
            className={`p-4 border text-left transition cursor-pointer flex items-start gap-3.5 ${
              engineMode === "free-ai"
                ? "bg-[#1a1614] text-[#f7f3ec] border-[#1a1614]"
                : "bg-white/60 text-[#1a1614] border-[#1a1614]/20 hover:border-[#1a1614]"
            }`}
          >
            <Wand2 className={`w-5 h-5 shrink-0 mt-0.5 ${engineMode === "free-ai" ? "text-[#e5cfa9]" : "text-[#8f6e40]"}`} />
            <div>
              <p className="text-xs tracking-[0.18em] uppercase font-semibold">
                AI Thử Đồ Miễn Phí (OOTDiffusion · 0 Cần Key)
              </p>
              <p className={`text-[11px] mt-1 ${engineMode === "free-ai" ? "text-[#d4cabf]" : "text-[#5c534b]"}`}>
                AI Latent Diffusion mã nguồn mở — mặc thật chiếc váy lên người mẫu trong bối cảnh phòng thử đồ, giữ nguyên khuôn mặt, không cần nhập Key (mất ~20–35 giây/ảnh).
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setEngineMode("gemini");
              setErrorMsg(null);
            }}
            className={`p-4 border text-left transition cursor-pointer flex items-start gap-3.5 ${
              engineMode === "gemini"
                ? "bg-[#1a1614] text-[#f7f3ec] border-[#1a1614]"
                : "bg-white/60 text-[#1a1614] border-[#1a1614]/20 hover:border-[#1a1614]"
            }`}
          >
            <Cloud className={`w-5 h-5 shrink-0 mt-0.5 ${engineMode === "gemini" ? "text-[#e5cfa9]" : "text-[#8f6e40]"}`} />
            <div>
              <p className="text-xs tracking-[0.18em] uppercase font-semibold">
                AI Cloud Gemini (Hỗ Trợ Xoay Góc 3D · Dùng Key Riêng)
              </p>
              <p className={`text-[11px] mt-1 ${engineMode === "gemini" ? "text-[#d4cabf]" : "text-[#5c534b]"}`}>
                Dùng khi bạn có Gemini API Key đã bật tạo ảnh để xoay cả góc nghiêng 3/4 và mặt sau theo mô hình 3D.
              </p>
            </div>
          </button>
        </div>

        {/* Inline Quick Member Registration */}
        {showRegister && !user && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-[#181513] text-[#f7f3ec] p-6 border border-[#c5a880]/40"
          >
            <h2 className="font-editorial text-2xl text-[#e5cfa9]">
              Đăng Ký Thành Viên Du Jour — Nhận Ngay 10 Lượt Thử Đồ AI
            </h2>
            <div className="grid sm:grid-cols-4 gap-3 mt-4">
              <input
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Họ và tên *"
                className="px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#c5a880]"
              />
              <input
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                placeholder="Số điện thoại *"
                className="px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#c5a880]"
              />
              <input
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="Email"
                className="px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#c5a880]"
              />
              <button
                onClick={() => {
                  if (!regName.trim() || !regPhone.trim()) {
                    setErrorMsg("Vui lòng nhập Họ tên và Số điện thoại để kích hoạt 10 lượt thành viên.");
                    return;
                  }
                  registerMember(regName, regEmail, regPhone);
                  setShowRegister(false);
                  setErrorMsg(null);
                }}
                className="py-2.5 bg-[#c5a880] text-[#181513] font-semibold text-xs tracking-[0.18em] uppercase hover:bg-[#dfc49b] cursor-pointer"
              >
                Kích Hoạt 10 Lượt
              </button>
            </div>
          </motion.div>
        )}

        {/* Main 3-Column Virtual Fitting Workspace */}
        <div className="grid lg:grid-cols-12 gap-8 mt-8">
          {/* COLUMN 1: Model in Luxury Fitting Room + 3D Pose Controller */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-[#1a1614]/15 bg-white/60 p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs tracking-[0.22em] uppercase font-semibold">
                  1. Mẫu Trong Phòng Thử Đồ / Ảnh Bạn
                </h2>
                <label className="text-[11px] text-[#8f6e40] hover:underline cursor-pointer inline-flex items-center gap-1 font-medium">
                  <Upload className="w-3.5 h-3.5" />
                  Tải Ảnh Lên
                  <input type="file" accept="image/*" onChange={handleUploadUserPhoto} className="hidden" />
                </label>
              </div>

              <div className="aspect-[3/4] overflow-hidden bg-[#ede4d6] relative">
                <img src={selectedModelUrl} alt="Người mẫu trong phòng thử đồ" className="w-full h-full object-cover" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {VIRTUAL_MODELS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSelectedModelUrl(m.src);
                      setResultImage(null);
                    }}
                    className={`p-2 border text-left transition cursor-pointer flex items-center gap-2 ${
                      selectedModelUrl === m.src
                        ? "border-[#1a1614] bg-[#ede4d6]"
                        : "border-[#1a1614]/15 hover:border-[#1a1614]/50"
                    }`}
                  >
                    <img src={m.src} alt="" className="w-8 h-10 object-cover shrink-0" />
                    <span className="text-[10px] leading-tight line-clamp-2">{m.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive 3D Mannequin */}
            <Mannequin3D ref={mannequinRef} onChange={setPoseState} />
          </div>

          {/* COLUMN 2: Garment Selection + Category + Confirm Action */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-[#1a1614]/15 bg-white/60 p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs tracking-[0.22em] uppercase font-semibold">
                  2. Trang Phục Đang Thử
                </h2>
                <label className="text-[11px] text-[#8f6e40] hover:underline inline-flex items-center gap-1 font-medium cursor-pointer">
                  {user || userApiKey ? <Upload className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  Tải Đồ Riêng
                  <input type="file" accept="image/*" onChange={handleUploadCustomGarment} className="hidden" />
                </label>
              </div>

              <div className="aspect-[3/4] overflow-hidden bg-[#ede4d6] relative">
                <img src={activeGarmentPreview} alt="Trang phục đang thử" className="w-full h-full object-cover" />
                {!customGarmentDataUrl && selectedProduct.tryOnImage && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-emerald-900/85 text-emerald-100 text-[10px] tracking-[0.14em] uppercase backdrop-blur-md">
                    ✓ Đã Tách Nền Chuẩn AI
                  </span>
                )}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 to-transparent p-4 text-white">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#e5cfa9]">
                    {customGarmentDataUrl ? "Trang phục khách tải lên" : `${selectedProduct.brandLabel} · ${selectedProduct.sku}`}
                  </p>
                  <p className="font-editorial text-xl">
                    {customGarmentDataUrl ? "Thiết kế cá nhân" : selectedProduct.name}
                  </p>
                </div>
              </div>

              {/* Garment Type selector for OOTDiffusion accuracy */}
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#6f655c] mb-2">
                  Kiểu trang phục (giúp AI mặc chuẩn dáng):
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: "Dress", label: "Đầm / Váy" },
                    { id: "Upper-body", label: "Áo / Vest" },
                    { id: "Lower-body", label: "Chân Váy / Quần" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGarmentCategory(item.id as typeof garmentCategory)}
                      className={`py-2 text-[10px] tracking-[0.12em] uppercase border transition cursor-pointer ${
                        garmentCategory === item.id
                          ? "bg-[#1a1614] text-[#f7f3ec] border-[#1a1614]"
                          : "border-[#1a1614]/20 hover:border-[#1a1614]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Garment Switcher */}
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#6f655c] mb-2">
                  Đổi nhanh mẫu khác từ bộ sưu tập:
                </p>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {APPAREL_PRODUCTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSelectedProduct(p);
                        setCustomGarmentDataUrl(null);
                        setResultImage(null);
                      }}
                      className={`w-14 h-18 shrink-0 overflow-hidden border-2 cursor-pointer ${
                        !customGarmentDataUrl && selectedProduct.id === p.id
                          ? "border-[#1a1614]"
                          : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                      title={p.name}
                    >
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary CTA */}
              <button
                type="button"
                disabled={loading}
                onClick={handleConfirmTryOn}
                className="w-full py-4 bg-[#1a1614] text-[#f7f3ec] hover:bg-[#c5a880] hover:text-[#1a1614] disabled:opacity-60 transition-colors text-xs tracking-[0.22em] uppercase font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    AI Đang Mặc Thử (Chờ ~20–35s)...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    Xác Nhận Thử Đồ AI Ngay
                  </>
                )}
              </button>

              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2 leading-relaxed">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>

            {/* Gemini Key Box (only shown when Gemini mode selected) */}
            {engineMode === "gemini" && (
              <div className="border border-[#c5a880]/50 bg-[#ede4d6]/70 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] tracking-[0.18em] uppercase font-semibold text-[#1a1614] flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-[#8f6e40]" />
                    Gemini API Key Cá Nhân
                  </p>
                  <a
                    href="https://aistudio.google.com/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] text-[#8f6e40] hover:underline inline-flex items-center gap-1"
                  >
                    Lấy Key <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={keyInput}
                    onChange={(e) => setKeyInput(e.target.value)}
                    placeholder="AIzaSy..."
                    className="flex-1 px-3 py-2 bg-white border border-[#1a1614]/20 text-xs focus:outline-none focus:border-[#1a1614]"
                  />
                  <button
                    type="button"
                    onClick={() => setUserApiKey(keyInput)}
                    className="px-4 py-2 bg-[#1a1614] text-[#f7f3ec] text-[10px] tracking-[0.16em] uppercase hover:bg-[#312925] cursor-pointer"
                  >
                    Lưu Key
                  </button>
                </div>
                {userApiKey && (
                  <p className="text-[11px] text-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Đang lưu Key cá nhân trên trình duyệt
                  </p>
                )}
              </div>
            )}
          </div>

          {/* COLUMN 3: AI Result Output */}
          <div className="lg:col-span-4">
            <div className="border border-[#1a1614]/15 bg-white/75 p-4 space-y-4 sticky top-24">
              <div className="flex items-center justify-between">
                <h2 className="text-xs tracking-[0.22em] uppercase font-semibold">
                  3. Kết Quả Trong Phòng Thử Đồ
                </h2>
                <span className="text-[10px] tracking-[0.14em] uppercase text-[#8f6e40]">
                  {engineMode === "free-ai" ? "OOTDiffusion AI" : poseState.label}
                </span>
              </div>

              <div className="aspect-[3/4] bg-[#ede4d6] overflow-hidden flex items-center justify-center relative border border-[#1a1614]/10">
                {loading ? (
                  <div className="text-center px-6 space-y-3">
                    <Loader2 className="w-8 h-8 animate-spin text-[#8f6e40] mx-auto" />
                    <p className="font-editorial text-2xl">AI Đang May Đo &amp; Thử Đồ…</p>
                    <p className="text-xs text-[#6f655c]">
                      Đang giữ nguyên khuôn mặt &amp; bối cảnh phòng thử đồ Du Jour, mặc trang phục {selectedProduct.name} (~20–35 giây)…
                    </p>
                  </div>
                ) : resultImage ? (
                  <img src={resultImage} alt="Kết quả thử đồ AI" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center px-6 space-y-3">
                    <Wand2 className="w-7 h-7 text-[#a38152] mx-auto opacity-80" />
                    <p className="font-editorial text-2xl text-[#3f3833]">
                      AI Thử Đồ Thật (0 Cần Key)
                    </p>
                    <p className="text-xs text-[#6f655c] leading-relaxed">
                      Nhấn <strong>Xác Nhận Thử Đồ AI Ngay</strong> để AI mặc thật chiếc váy lên người mẫu ngay trong bối cảnh phòng thử đồ luxury.
                    </p>
                  </div>
                )}
              </div>

              {statusNote && (
                <p className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2">
                  {statusNote}
                </p>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={resultImage || "#"}
                  download={`du-jour-tryon-${selectedProduct.sku}.png`}
                  aria-disabled={!resultImage}
                  className={`py-3 border text-center text-[11px] tracking-[0.16em] uppercase flex items-center justify-center gap-1.5 ${
                    resultImage
                      ? "border-[#1a1614] text-[#1a1614] hover:bg-[#1a1614] hover:text-white"
                      : "border-[#1a1614]/15 text-[#1a1614]/35 pointer-events-none"
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  Lưu Ảnh
                </a>
                <button
                  type="button"
                  onClick={() => addItem(selectedProduct, selectedProduct.sizes[0])}
                  className="py-3 bg-[#c5a880] text-[#1a1614] hover:bg-[#d8bc93] text-[11px] tracking-[0.16em] uppercase font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Đặt Mẫu Này
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FittingRoomPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f7f3ec] pt-32 text-center">Đang mở Phòng Thay Đồ AI…</div>}>
      <FittingRoomContent />
    </Suspense>
  );
}
