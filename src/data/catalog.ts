import liveNhangRaw from "./live-nhang-products.json";
import liveGallery from "./live-gallery.json";

export type ProductBrand = "du-jour" | "haute-atelier" | "nhang-store";

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  brand: ProductBrand;
  brandLabel: string;
  category: string;
  priceDisplay: string;
  priceNumeric?: number;
  sizes: string[];
  tag?: string;
  description: string;
  highlights: string[];
  images: string[];
  tryOnImage?: string;
}

export const BRAND_INFO = {
  name: "DU JOUR",
  fullTitle: "Du Jour Design — Luxury Womenswear",
  tagline: "Quiet Elegance · Thời Trang Thiết Kế Cao Cấp",
  showroom: "Showroom P106 – D2, Ngõ 215 Tô Hiệu, Cầu Giấy, Hà Nội",
  hotlines: ["0867.079.368", "0935.887.866", "0947.225.276"],
  email: "cskhdujour@gmail.com",
  facebook: "https://www.facebook.com/people/Du-Jour/100065198272330/",
  instagram: "https://www.instagram.com/dujour_design",
  tiktok: "https://www.tiktok.com/@theudu_jour",
  policy: "Ship toàn quốc · Xem hàng tại nhà · Đổi size trong 7 ngày",
};

export const NHANG_STORE_INFO = {
  name: "NHẮNG STORE",
  fullTitle: "NHẮNG STORE — Brand Nội Địa Cao Cấp",
  tagline: "11 Năm Tuyển Chọn Bốt, Giày, Mũ & Túi Nội Địa Cao Cấp FULLBOX",
  hotline: "0969 323 736",
  facebookGroup: "https://www.facebook.com/groups/858050331933278/",
  policy: "Hàng sẵn ship · Sỉ & Lẻ toàn quốc · Chuẩn phom FULLBOX",
};

const djHd = [
  "/media/hd/du-jour/hd-01.jpg",
  "/media/hd/du-jour/hd-02.jpg",
  "/media/hd/du-jour/hd-03.jpg",
  "/media/hd/du-jour/hd-04.jpg",
  "/media/hd/du-jour/hd-05.jpg",
  "/media/hd/du-jour/hd-06.jpg",
  "/media/hd/du-jour/hd-07.jpg",
  "/media/hd/du-jour/hd-08.jpg",
];
const lmHd = [
  "/media/hd/lumiere/hd-01.jpg",
  "/media/hd/lumiere/hd-02.jpg",
  "/media/hd/lumiere/hd-03.jpg",
  "/media/hd/lumiere/hd-04.jpg",
  "/media/hd/lumiere/hd-05.jpg",
  "/media/hd/lumiere/hd-06.jpg",
  "/media/hd/lumiere/hd-07.jpg",
  "/media/hd/lumiere/hd-08.jpg",
];
const djImgs = [...djHd, ...liveGallery.duJourHighRes.map((x) => x.src)];
const lmImgs = [...lmHd, ...liveGallery.lumiereHighRes.map((x) => x.src)];

const imgAt = (arr: string[], idx: number, fallback: string) =>
  arr[idx % arr.length] || fallback;

export const APPAREL_PRODUCTS: Product[] = [
  {
    id: "dj-moravella",
    sku: "DJ-2811",
    name: "MORAVELLA DRESS",
    subtitle: "28/11/2026 · Vải Ruby Hàn cao cấp · Cổ cape tương phản & cài hoa vàng",
    brand: "du-jour",
    brandLabel: "Du Jour Signature",
    category: "Đầm Dự Tiệc",
    priceDisplay: "Liên hệ tư vấn riêng",
    sizes: ["S", "M", "L", "May đo"],
    tag: "Mới Nhất · 28/11",
    description:
      "MORAVELLA DRESS – Vẻ đẹp của sự tinh tế. Sử dụng chất liệu Ruby Hàn đứng phom mềm mượt, thiết kế hai tông kem – đen sang trọng kết hợp cổ cape mềm rủ và brooch hoa mạ vàng tinh xảo.",
    highlights: [
      "Chất liệu: Vải Ruby Hàn cao cấp ít nhăn, lên dáng chuẩn",
      "Thiết kế cổ cape tương phản + cài hoa vàng thủ công",
      "Ship toàn quốc · Xem hàng tại nhà · Đổi size 7 ngày",
    ],
    images: [imgAt(djImgs, 0, "/media/du-jour/item-01.jpg"), imgAt(djImgs, 1, "/media/du-jour/item-02.jpg")],
    tryOnImage: "/media/garments/moravella.jpg",
  },
  {
    id: "dj-jolina",
    sku: "DJ-1311",
    name: "JOLINA DRESS",
    subtitle: "13/11/2026 · Chất liệu Tapta Chanel · Hồng Pastel thanh lịch",
    brand: "du-jour",
    brandLabel: "Du Jour Signature",
    category: "Đầm Dự Tiệc",
    priceDisplay: "Liên hệ tư vấn riêng",
    sizes: ["S", "M", "L"],
    tag: "Mới · 13/11",
    description:
      "JOLINA DRESS – Dấu ấn thanh lịch trong từng chuyển động. Thiết kế đầm cape hồng pastel ngọt ngào trên nền vải Tapta Chanel cao cấp giúp tôn da và tạo khí chất dịu dàng, trang nhã.",
    highlights: [
      "Chất liệu Tapta Chanel đứng phom sang trọng",
      "Sắc hồng pastel tôn da, che khuyết điểm bắp tay tinh tế",
      "Sản phẩm chính hãng tại dujour.vn & Showroom Tô Hiệu",
    ],
    images: [imgAt(djImgs, 2, "/media/du-jour/item-03.jpg"), imgAt(djImgs, 3, "/media/du-jour/item-04.jpg")],
    tryOnImage: "/media/garments/jolina.jpg",
  },
  {
    id: "dj-gift-2010",
    sku: "DJ-1910",
    name: "A GIFT OF ELEGANCE · KHĂN LỤA 20.10",
    subtitle: "19/10/2026 · Bộ sưu tập quà tặng khăn lụa thiết kế",
    brand: "du-jour",
    brandLabel: "Du Jour Signature",
    category: "Set Thiết Kế",
    priceDisplay: "Quà tặng & Đặt riêng",
    sizes: ["Freesize"],
    tag: "Special Edition · 19/10",
    description:
      "A little gift, a lot of love — bộ sưu tập khăn lụa thiết kế tinh tế từ Du Jour dành riêng cho phái đẹp, điểm nhấn hoàn hảo khi phối cùng đầm trơn hoặc áo vest công sở.",
    highlights: [
      "Chất lụa mềm mịn, họa tiết thiết kế độc quyền Du Jour",
      "Đóng hộp quà tặng cao cấp chuẩn boutique",
      "Phối hoàn hảo với các dòng đầm Quiet Luxury",
    ],
    images: [imgAt(djImgs, 4, "/media/du-jour/item-05.jpg"), imgAt(djImgs, 5, "/media/du-jour/item-06.jpg")],
  },
  {
    id: "dj-elfleda",
    sku: "DJ-2601",
    name: "ELFLEDA DRESS",
    subtitle: "Quiet Elegance · Phom dáng chuẩn chỉnh vượt thời gian",
    brand: "du-jour",
    brandLabel: "Du Jour Signature",
    category: "Đầm Thiết Kế",
    priceDisplay: "Liên hệ tư vấn riêng",
    sizes: ["S", "M", "L", "May đo"],
    tag: "Limited Edition",
    description:
      "ELFLEDA DRESS mang tinh thần thanh lịch vượt thời gian — nơi vẻ đẹp được tạo nên từ đường cắt chuẩn chỉnh, tôn dáng gọn gàng và các chi tiết xử lý tinh tế không phô trương.",
    highlights: [
      "Form chuẩn thiết kế cao cấp — che khuyết điểm tinh tế",
      "Chất liệu đứng phom nhưng vẫn mềm mại, thoáng nhẹ",
      "Sản xuất số lượng giới hạn tại xưởng Du Jour Hà Nội",
    ],
    images: [imgAt(djImgs, 6, "/media/du-jour/item-07.jpg"), imgAt(djImgs, 7, "/media/du-jour/item-08.jpg")],
  },
  {
    id: "dj-valentina",
    sku: "DJ-2604",
    name: "VALENTINA SET",
    subtitle: "The Signature Edit · Khí chất hiện đại & có gu",
    brand: "du-jour",
    brandLabel: "Du Jour Signature",
    category: "Set Thiết Kế",
    priceDisplay: "Liên hệ tư vấn riêng",
    sizes: ["S", "M", "L"],
    tag: "Signature Edit",
    description:
      "Set thiết kế chuẩn mực cho quý cô công sở hiện đại: không cần cầu kỳ nhưng chỉ cần khoác lên là thấy ngay sự chỉn chu, đẳng cấp và khác biệt.",
    highlights: [
      "Phối linh hoạt mặc nguyên set hoặc tách lẻ",
      "Đường may thủ công chuẩn nhà may thiết kế",
      "Tư vấn phối đồ kèm phụ kiện Nhắng Store",
    ],
    images: [imgAt(djImgs, 8, "/media/du-jour/item-09.jpg"), imgAt(djImgs, 9, "/media/du-jour/item-10.jpg")],
  },
  {
    id: "dj-cerise",
    sku: "DJ-2605",
    name: "CERISE DRESS",
    subtitle: "Nét dịu dàng sang trọng cho mùa lễ hội",
    brand: "du-jour",
    brandLabel: "Du Jour Signature",
    category: "Đầm Dự Tiệc",
    priceDisplay: "Liên hệ tư vấn riêng",
    sizes: ["S", "M", "L"],
    description:
      "Phom dáng cổ điển hòa quyện chi tiết đính kết tinh tế, mang lại ánh nhìn rạng rỡ và tự tin trong mọi khoảnh khắc quan trọng.",
    highlights: [
      "Chi tiết thủ công xử lý tỉ mỉ từng mũi kim",
      "Tôn da và tạo hiệu ứng kéo dài vóc dáng",
      "Có sẵn tại Showroom Tô Hiệu, Hà Nội",
    ],
    images: [imgAt(djImgs, 10, "/media/du-jour/item-11.jpg"), imgAt(djImgs, 11, "/media/du-jour/item-12.jpg")],
  },
  {
    id: "dj-annelies",
    sku: "DJ-2606",
    name: "ANNELIES DRESS",
    subtitle: "Tối giản nhưng đầy khí chất",
    brand: "du-jour",
    brandLabel: "Du Jour Signature",
    category: "Đầm Công Sở",
    priceDisplay: "Liên hệ tư vấn riêng",
    sizes: ["S", "M", "L"],
    description:
      "Dành cho những người phụ nữ yêu vẻ đẹp tối giản: đường cắt sắc nét, chất vải cao cấp ôm nhẹ mà vẫn thoải mái suốt ngày dài.",
    highlights: [
      "Thiết kế tinh gọn, dễ phối cùng bốt hoặc cao gót",
      "Giữ phom đứng dáng trong mọi hoạt động",
      "Hỗ trợ chỉnh sửa số đo miễn phí tại showroom",
    ],
    images: [imgAt(djImgs, 12, "/media/du-jour/item-13.jpg"), imgAt(djImgs, 13, "/media/du-jour/item-14.jpg")],
  },
  {
    id: "dj-atelier-suit",
    sku: "DJ-2607",
    name: "HANOI TAILORED MIDI",
    subtitle: "Du Jour Archive · Thanh lịch chốn công sở & gặp đối tác",
    brand: "du-jour",
    brandLabel: "Du Jour Signature",
    category: "Đầm Công Sở",
    priceDisplay: "Liên hệ tư vấn riêng",
    sizes: ["S", "M", "L"],
    description:
      "Thiết kế tôn eo gọn gàng với đường cắt vai chuẩn mực, mang lại vẻ ngoài tự tin và quyền lực nhẹ nhàng cho quý cô thành đạt.",
    highlights: [
      "Đường may chuẩn rập nhà may thiết kế",
      "Xem hàng tại nhà · Đổi size linh hoạt 7 ngày",
    ],
    images: [imgAt(djImgs, 14, "/media/du-jour/item-15.jpg"), imgAt(djImgs, 15, "/media/du-jour/item-16.jpg")],
  },
  // HAUTE ATELIER (từ Lumière des Liin — 5 bài Nov–Dec 2026 + tuyển tập Editorial High-Res)
  {
    id: "ha-dec-01",
    sku: "HA-0712",
    name: "WINTER ATELIER SILHOUETTE",
    subtitle: "07/12/2026 · Haute Atelier · Tuyệt tác mùa lễ hội cuối năm",
    brand: "haute-atelier",
    brandLabel: "Haute Atelier",
    category: "May Đo Cao Cấp",
    priceDisplay: "Đặt lịch may đo",
    sizes: ["S", "M", "May đo riêng"],
    tag: "Mới Nhất · 07/12",
    description:
      "Thiết kế mới nhất đầu tháng 12 mang tinh thần quý phái cổ điển, phom dáng điêu khắc tinh xảo tôn trọn vẻ đẹp thanh lịch trong những bữa tiệc cuối năm.",
    highlights: [
      "Nhận may đo chuẩn xác theo số đo cá nhân",
      "Hoàn thiện thủ công chuẩn Haute Atelier",
    ],
    images: [imgAt(lmImgs, 0, "/media/lumiere/item-01.png"), imgAt(lmImgs, 1, "/media/lumiere/item-02.png")],
  },
  {
    id: "ha-nov-02",
    sku: "HA-2311",
    name: "LUMIÈRE NOIR COUTURE",
    subtitle: "23/11/2026 · Haute Atelier · Đầm tiệc tối đính kết thủ công",
    brand: "haute-atelier",
    brandLabel: "Haute Atelier",
    category: "Đầm Dự Tiệc",
    priceDisplay: "Đặt lịch may đo",
    sizes: ["S", "M", "May đo riêng"],
    tag: "Mới · 23/11",
    description:
      "Sắc đen huyền bí kết hợp kỹ thuật đính kết thủ công tỉ mỉ giúp nàng nổi bật đầy tinh tế dưới ánh đèn sự kiện.",
    highlights: [
      "Kỹ thuật đính kết thủ công chuẩn Couture",
      "Tư vấn 1:1 chọn chất liệu & phom dáng",
    ],
    images: [imgAt(lmImgs, 2, "/media/lumiere/item-03.png"), imgAt(lmImgs, 3, "/media/lumiere/item-04.png")],
  },
  {
    id: "ha-nov-03",
    sku: "HA-2211",
    name: "VELVET & PEARL EVENING",
    subtitle: "22/11/2026 · Haute Atelier · Mỹ học tân cổ điển",
    brand: "haute-atelier",
    brandLabel: "Haute Atelier",
    category: "May Đo Cao Cấp",
    priceDisplay: "Đặt lịch may đo",
    sizes: ["S", "M", "L", "May đo riêng"],
    tag: "Mới · 22/11",
    description:
      "Sự giao thoa giữa nét mềm mại Á Đông và tinh thần Haute Couture châu Âu, mang lại diện mạo sang trọng vượt thời gian.",
    highlights: [
      "Chất liệu cao cấp tuyển chọn riêng",
      "Phom dáng tôn eo & kéo dài tỷ lệ cơ thể",
    ],
    images: [imgAt(lmImgs, 4, "/media/lumiere/item-05.png"), imgAt(lmImgs, 5, "/media/lumiere/item-06.png")],
  },
  {
    id: "ha-giardino",
    sku: "HA-2601",
    name: "GIARDINO SEGRETO GOWN",
    subtitle: "Haute Atelier · Đầm cape thêu hoa & đính kết thủ công",
    brand: "haute-atelier",
    brandLabel: "Haute Atelier",
    category: "May Đo Cao Cấp",
    priceDisplay: "Đặt lịch may đo",
    sizes: ["S", "M", "May đo riêng"],
    tag: "Haute Couture",
    description:
      "Tuyệt tác lấy cảm hứng từ khu vườn bí mật tân cổ điển: tay cape bay bổng kết hợp họa tiết hoa đính kết thủ công trên nền đen huyền bí.",
    highlights: [
      "Đính kết thủ công hoàn toàn theo kỹ thuật Haute Couture",
      "Nhận may đo chuẩn xác theo số đo cá nhân",
    ],
    images: [imgAt(lmImgs, 6, "/media/lumiere/item-07.jpg"), imgAt(lmImgs, 7, "/media/lumiere/item-08.png")],
    tryOnImage: "/media/garments/giardino.jpg",
  },
  {
    id: "ha-desert-ivory",
    sku: "HA-2602",
    name: "SOLSTICE IVORY CAPE",
    subtitle: "Haute Atelier · Tuyên ngôn vẻ đẹp phi thời gian",
    brand: "haute-atelier",
    brandLabel: "Haute Atelier",
    category: "May Đo Cao Cấp",
    priceDisplay: "Đặt lịch may đo",
    sizes: ["S", "M", "May đo riêng"],
    tag: "Atelier Exclusive",
    description:
      "Thiết kế đầm trắng ivory tay cape với phần cổ đính kết lấp lánh tinh xảo — giao thoa giữa Haute Couture và mỹ học tân cổ điển đương đại.",
    highlights: [
      "Cổ đính hạt pha lê bắt sáng tinh tế dưới ánh đèn",
      "Chất lụa crepe cao cấp tạo độ rủ hoàn hảo",
    ],
    images: [imgAt(lmImgs, 8, "/media/lumiere/item-09.png"), imgAt(lmImgs, 9, "/media/lumiere/item-10.png")],
    tryOnImage: "/media/garments/solstice.jpg",
  },
  {
    id: "ha-the-art",
    sku: "HA-2603",
    name: "THE ART COUTURE MIDI",
    subtitle: "Haute Atelier · Nghệ thuật cắt rập kiến trúc",
    brand: "haute-atelier",
    brandLabel: "Haute Atelier",
    category: "Đầm Dự Tiệc",
    priceDisplay: "Đặt lịch may đo",
    sizes: ["S", "M", "L", "May đo riêng"],
    description:
      "Khai thác phom dáng điêu khắc tôn vinh đường cong tự nhiên của người phụ nữ hiện đại, mang hơi thở thanh lịch của thời trang cao cấp châu Âu.",
    highlights: [
      "Phom dáng dựng gọng tinh tế, tôn vòng eo",
      "Chất liệu nhập khẩu chọn lọc",
    ],
    images: [imgAt(lmImgs, 10, "/media/lumiere/item-11.png"), imgAt(lmImgs, 11, "/media/lumiere/item-12.png")],
  },
  {
    id: "ha-dior-homage",
    sku: "HA-2604",
    name: "CLASSIQUE ATELIER GOWN",
    subtitle: "Haute Atelier · Cảm hứng Couture 1998",
    brand: "haute-atelier",
    brandLabel: "Haute Atelier",
    category: "Đầm Thiết Kế",
    priceDisplay: "Đặt lịch may đo",
    sizes: ["S", "M", "L"],
    description:
      "Thiết kế tôn vinh tinh thần cổ điển vượt thời gian với cấu trúc thân trên ôm gọn và tùng váy rủ thanh thoát.",
    highlights: [
      "Phối hoàn hảo với giày cao gót & túi Nhắng Store",
      "May đo chuẩn dáng tại Hà Nội",
    ],
    images: [imgAt(lmImgs, 12, "/media/lumiere/item-13.jpg"), imgAt(lmImgs, 13, "/media/lumiere/item-14.jpg")],
  },
  {
    id: "ha-gala-silk",
    sku: "HA-2605",
    name: "SILK OPERA EVENING",
    subtitle: "Haute Atelier · Lụa cao cấp cho tiệc tối sang trọng",
    brand: "haute-atelier",
    brandLabel: "Haute Atelier",
    category: "Đầm Dự Tiệc",
    priceDisplay: "Đặt lịch may đo",
    sizes: ["S", "M", "L"],
    description:
      "Ánh lụa mềm rủ kết hợp đường cắt cổ điển giúp người mặc tỏa sáng nhẹ nhàng trong mọi sự kiện quan trọng.",
    highlights: [
      "Chất lụa cao cấp mềm mượt, không gây kích ứng",
      "Đặt may riêng theo chiều cao & số đo",
    ],
    images: [imgAt(lmImgs, 14, "/media/lumiere/item-15.jpg"), imgAt(lmImgs, 15, "/media/lumiere/item-16.jpg")],
  },
];

// Toàn bộ 132 sản phẩm thật trong 2 tháng gần nhất (10–12/2026) từ NHẮNG STORE (ưu tiên ảnh HD 960px ở đầu)
const nsHd = [
  "/media/hd/nhang-store/hd-04.jpg",
  "/media/hd/nhang-store/hd-06.jpg",
  "/media/hd/nhang-store/hd-03.jpg",
  "/media/hd/nhang-store/hd-05.jpg",
  "/media/hd/nhang-store/hd-02.jpg",
  "/media/hd/nhang-store/hd-07.jpg",
  "/media/hd/nhang-store/hd-01.jpg",
  "/media/hd/nhang-store/hd-08.jpg",
];
export const NHANG_STORE_PRODUCTS: Product[] = (liveNhangRaw as Product[]).map((p, idx) =>
  idx < nsHd.length ? { ...p, images: [nsHd[idx], ...p.images] } : p
);

export const DATA_STATS = {
  dateRange: liveGallery.dateRange,
  duJourHighResCount: liveGallery.stats.duJourImages,
  lumiereHighResCount: liveGallery.stats.lumiereImages,
  nhangLiveProductsCount: liveGallery.stats.nhangProducts,
};

export const LOOKBOOK_GALLERY = [
  ...djImgs.slice(0, 6).map((src, i) => ({ src, caption: `Du Jour · Look ${i + 1}` })),
  ...lmImgs.slice(0, 6).map((src, i) => ({ src, caption: `Haute Atelier · Look ${i + 1}` })),
];
