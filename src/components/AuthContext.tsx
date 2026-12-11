"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface MemberUser {
  name: string;
  email: string;
  phone: string;
  creditsRemaining: number;
  maxCredits: number;
}

interface AuthContextValue {
  user: MemberUser | null;
  guestUsedProductIds: string[];
  userApiKey: string;
  setUserApiKey: (key: string) => void;
  registerMember: (name: string, email: string, phone: string) => void;
  logout: () => void;
  canTryProduct: (productId: string) => { allowed: boolean; reason?: string; usesOwnKey?: boolean };
  recordTryUsage: (productId: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_USER = "dujour_member_v1";
const STORAGE_GUEST = "dujour_guest_used_v1";
const STORAGE_APIKEY = "dujour_user_gemini_key_v1";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MemberUser | null>(null);
  const [guestUsedProductIds, setGuestUsedProductIds] = useState<string[]>([]);
  const [userApiKey, setUserApiKeyState] = useState<string>("");

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_USER);
      if (savedUser) setUser(JSON.parse(savedUser));
      const savedGuest = localStorage.getItem(STORAGE_GUEST);
      if (savedGuest) setGuestUsedProductIds(JSON.parse(savedGuest));
      const savedKey = localStorage.getItem(STORAGE_APIKEY);
      if (savedKey) setUserApiKeyState(savedKey);
    } catch {}
  }, []);

  const setUserApiKey = (key: string) => {
    const clean = key.trim();
    setUserApiKeyState(clean);
    try {
      if (clean) localStorage.setItem(STORAGE_APIKEY, clean);
      else localStorage.removeItem(STORAGE_APIKEY);
    } catch {}
  };

  const registerMember = (name: string, email: string, phone: string) => {
    const member: MemberUser = {
      name: name.trim() || "Thành viên Du Jour",
      email: email.trim(),
      phone: phone.trim(),
      creditsRemaining: 10,
      maxCredits: 10,
    };
    setUser(member);
    try {
      localStorage.setItem(STORAGE_USER, JSON.stringify(member));
    } catch {}
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_USER);
    } catch {}
  };

  const canTryProduct = (productId: string) => {
    // Nếu khách tự dùng API Key miễn phí của họ (BYOK) -> không giới hạn bởi quota shop, tự dừng khi hết free tier Google
    if (userApiKey.length > 10) {
      return { allowed: true, usesOwnKey: true };
    }
    if (user) {
      if (user.creditsRemaining > 0) return { allowed: true };
      return {
        allowed: false,
        reason:
          "Bạn đã dùng hết 10 lượt thử đồ miễn phí của thành viên. Bạn có thể dán Gemini API Key miễn phí cá nhân để tiếp tục (tự dừng khi hết quota Google).",
      };
    }
    // Khách vãng lai: tối đa 1 lần / mỗi sản phẩm
    if (productId === "custom-upload") {
      return {
        allowed: false,
        reason: "Vui lòng đăng ký thành viên miễn phí (được tặng 10 lượt) để tải lên trang phục riêng của bạn.",
      };
    }
    if (guestUsedProductIds.includes(productId)) {
      return {
        allowed: false,
        reason:
          "Khách chưa đăng nhập chỉ thử được 1 lần cho mỗi sản phẩm. Đăng ký thành viên ngay để nhận 10 lượt thử & tải trang phục riêng!",
      };
    }
    return { allowed: true };
  };

  const recordTryUsage = (productId: string) => {
    if (userApiKey.length > 10) return; // Dùng key cá nhân -> không trừ lượt shop
    if (user) {
      const updated = { ...user, creditsRemaining: Math.max(0, user.creditsRemaining - 1) };
      setUser(updated);
      try {
        localStorage.setItem(STORAGE_USER, JSON.stringify(updated));
      } catch {}
    } else {
      const next = Array.from(new Set([...guestUsedProductIds, productId]));
      setGuestUsedProductIds(next);
      try {
        localStorage.setItem(STORAGE_GUEST, JSON.stringify(next));
      } catch {}
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        guestUsedProductIds,
        userApiKey,
        setUserApiKey,
        registerMember,
        logout,
        canTryProduct,
        recordTryUsage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
