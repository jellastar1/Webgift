import { CategoryId, GiftTemplate, ReviewItem } from "./types";

export interface CategoryMeta {
  id: CategoryId;
  labelVi: string;
  labelEn: string;
  emoji: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: "all", labelVi: "Tất cả danh mục", labelEn: "All categories", emoji: "⊞" },
  { id: "valentine", labelVi: "Valentine", labelEn: "Valentine", emoji: "💝" },
  { id: "birthday", labelVi: "Sinh nhật", labelEn: "Birthday", emoji: "🎂" },
  { id: "womens-day", labelVi: "Ngày Phụ Nữ", labelEn: "Women's Day", emoji: "🌹" },
  { id: "teachers-day", labelVi: "Ngày Nhà Giáo", labelEn: "Teachers' Day", emoji: "🎓" },
  { id: "festival", labelVi: "Lễ hội", labelEn: "Festivals", emoji: "🎉" },
  { id: "tet", labelVi: "Tết", labelEn: "Lunar New Year", emoji: "🌸" },
  { id: "3d", labelVi: "3D", labelEn: "3D", emoji: "✨" },
];

export const TEMPLATES: GiftTemplate[] = [
  {
    id: "phong-bi-thu-tinh",
    title: "Phong bì thư tình",
    titleEn: "Love Letter Envelope",
    description:
      "Mở phong bì niêm phong sáp đỏ, đọc lá thư tay cùng hiệu ứng tim bay và nhạc nền dịu dàng.",
    descriptionEn:
      "Break the wax seal, slide out a handwritten letter with floating hearts and soft piano.",
    category: "valentine",
    priceLabel: "Miễn phí",
    priceLabelEn: "Free",
    isFree: true,
    hasDemoButton: true,
    themeStyle: "envelope-blush",
    accentColor: "#ff2e79",
    envelopeColor: "#f43f5e",
    bgGradient: "from-[#fff0f6] via-[#ffe4ef] to-[#ffd6e7]",
    defaultHeadline: "Gửi người thương của anh ♥",
    defaultRecipient: "Em yêu",
    defaultSender: "Anh",
    defaultMessage:
      "Cảm ơn em đã đến và làm cho từng ngày trôi qua đều trở nên rực rỡ hơn.\n\nCó những điều anh ít khi nói thành lời, nhưng mong mỗi lần mở lá thư nhỏ này, em sẽ luôn cảm nhận được sự ấm áp và bình yên anh dành riêng cho em.\n\nYêu em rất nhiều, hôm nay và mãi mãi về sau.",
    defaultEffect: "hearts",
    defaultMusic: "romantic-piano",
    messageSuggestions: [
      "Cảm ơn em vì đã luôn ở bên, lắng nghe và mỉm cười cùng anh qua mọi khoảnh khắc.",
      "Thế giới ngoài kia rộng lớn lắm, nhưng bình yên nhất vẫn là khoảnh khắc có em kề bên.",
      "Chúc chúng ta mãi giữ được sự dịu dàng và ánh mắt lấp lánh như ngày đầu tiên gặp gỡ.",
    ],
    badgeText: "Hot",
  },
  {
    id: "giang-sinh-an-lanh",
    title: "Giáng sinh an lành",
    titleEn: "Peaceful Christmas",
    description:
      "Gửi ảnh kỷ niệm, lời chúc và lá thư nhung đỏ giữa trời tuyết đêm Noel lung linh.",
    descriptionEn:
      "Send memories, wishes, and a crimson velvet letter under gently falling Christmas snow.",
    category: "festival",
    priceLabel: "Miễn phí",
    priceLabelEn: "Free",
    isFree: true,
    hasDemoButton: true,
    themeStyle: "christmas-night",
    accentColor: "#e11d48",
    envelopeColor: "#991b1b",
    bgGradient: "from-[#1e1018] via-[#3b0d18] to-[#1a0b12]",
    defaultHeadline: "Merry Christmas ❄",
    defaultRecipient: "Người đặc biệt",
    defaultSender: "Ông già Noel bí mật",
    defaultMessage:
      "Giáng sinh lại về rồi! Chúc bạn một mùa lễ hội thật ấm áp, an lành và ngập tràn tiếng cười bên những người thương yêu.\n\nMong mọi ước nguyện nhỏ bé trong đêm đông này của bạn đều sẽ hóa thành hiện thực.",
    defaultEffect: "snow",
    defaultMusic: "christmas-bell",
    messageSuggestions: [
      "Chúc bạn một đêm Giáng sinh thật ấm áp, dù ngoài trời có lạnh thì trái tim vẫn luôn rực hồng.",
      "Món quà nhỏ này không gói bằng giấy, mà gói bằng tất cả sự trân trọng gửi đến bạn mùa Noel này.",
    ],
  },
  {
    id: "trai-tim-ky-uc-3d",
    title: "Trái tim ký ức 3D",
    titleEn: "3D Memory Heart",
    description:
      "Trái tim 3D phát sáng ở trung tâm cùng các khung ảnh kỷ niệm xoay quanh đầy cảm xúc.",
    descriptionEn:
      "Glowing 3D heart centerpiece surrounded by orbiting polaroid memories and romantic quotes.",
    category: "3d",
    priceLabel: "Miễn phí",
    priceLabelEn: "Free",
    isFree: true,
    hasDemoButton: true,
    themeStyle: "heart-orbit-3d",
    accentColor: "#ec4899",
    envelopeColor: "#db2777",
    bgGradient: "from-[#fff1f7] via-[#ffe4f2] to-[#fce7f3]",
    defaultHeadline: "Vũ trụ nhỏ của chúng mình",
    defaultRecipient: "Bạn nhỏ ơi",
    defaultSender: "Người luôn nhớ bạn",
    defaultMessage:
      "Mỗi bức ảnh là một mảnh ghép thời gian mà mình không bao giờ muốn quên.\n\nDù mai này bận rộn đến đâu, hãy luôn nhớ rằng có một người luôn trân trọng từng nụ cười của bạn.",
    defaultEffect: "sparkles",
    defaultMusic: "music-box",
    messageSuggestions: [
      "Trong quỹ đạo cuộc đời này, gặp được bạn là điều kỳ diệu nhất từng xảy ra với mình.",
      "Cảm ơn vì đã cùng mình viết nên những kỷ niệm đẹp đến thế.",
    ],
  },
  {
    id: "sinh-nhat-lung-linh",
    title: "Sinh nhật lung linh",
    titleEn: "Sparkling Birthday",
    description:
      "Thiệp chúc mừng sinh nhật rực rỡ ánh sao, hộp nhạc du dương và bức thư đầy bất ngờ.",
    descriptionEn:
      "Festive birthday card with sparkling confetti, music box melody, and heartfelt wishes.",
    category: "birthday",
    priceLabel: "Miễn phí",
    priceLabelEn: "Free",
    isFree: true,
    hasDemoButton: true,
    themeStyle: "birthday-sparkle",
    accentColor: "#f59e0b",
    envelopeColor: "#f43f5e",
    bgGradient: "from-[#fffbeb] via-[#fff1f2] to-[#ffe4e6]",
    defaultHeadline: "Happy Birthday to You 🎂",
    defaultRecipient: "Chủ nhân bữa tiệc",
    defaultSender: "Hội bạn thân",
    defaultMessage:
      "Chúc mừng sinh nhật! Bước sang tuổi mới chúc bạn luôn rạng rỡ, mạnh khỏe, công việc hanh thông và luôn giữ được ngọn lửa nhiệt huyết trong tim.\n\nHãy thổi nến và ước một điều thật đẹp nhé!",
    defaultEffect: "sparkles",
    defaultMusic: "music-box",
    messageSuggestions: [
      "Tuổi mới thật nhiều niềm vui, tiền đầy túi, tim đầy tình và lúc nào cũng cười tươi nhé!",
      "Cảm ơn vì đã là một người bạn tuyệt vời suốt những năm tháng qua. Sinh nhật thật vui nha!",
    ],
  },
  {
    id: "noel-yeu-thuong",
    title: "Noel Yêu Thương",
    titleEn: "Warm Noel Wishes",
    description:
      "Gửi lời chúc, ảnh kỷ niệm và lá thư trong không gian Giáng sinh ấm áp đầy tuyết rơi.",
    descriptionEn:
      "Share holiday photos and warm wishes in a cozy snow-filled Christmas card.",
    category: "festival",
    priceLabel: "19.000đ - 59.000đ",
    priceLabelEn: "Free Demo",
    isFree: false,
    hasDemoButton: true,
    themeStyle: "christmas-night",
    accentColor: "#dc2626",
    envelopeColor: "#b91c1c",
    bgGradient: "from-[#2a0a10] via-[#450a18] to-[#1f090e]",
    defaultHeadline: "Giáng Sinh Ngọt Ngào ♥",
    defaultRecipient: "Em",
    defaultSender: "Anh",
    defaultMessage:
      "Ngoài kia tuyết rơi lạnh giá nhưng chỉ cần nghĩ đến em là lòng anh lại thấy ấm áp lạ thường.\n\nChúc em một mùa Giáng sinh ngọt ngào và một năm mới bình an bên anh.",
    defaultEffect: "snow",
    defaultMusic: "christmas-bell",
    messageSuggestions: [
      "Mùa đông này không còn lạnh vì đã có cái nắm tay thật chặt của chúng mình.",
    ],
  },
  {
    id: "gui-ngan-yeu-thuong-8-3",
    title: "Gửi ngàn yêu thương 8/3",
    titleEn: "Flowers for Women's Day",
    description:
      "Cánh hoa hồng bay nhẹ nhàng cùng lời tri ân dịu dàng dành tặng mẹ, vợ hoặc người thương.",
    descriptionEn:
      "Floating rose petals with a heartfelt tribute for mom, partner, or someone special.",
    category: "womens-day",
    priceLabel: "Miễn phí",
    priceLabelEn: "Free",
    isFree: true,
    hasDemoButton: true,
    themeStyle: "envelope-blush",
    accentColor: "#e11d64",
    envelopeColor: "#ec4899",
    bgGradient: "from-[#fff5f7] via-[#ffe4e9] to-[#fbcfe8]",
    defaultHeadline: "Chúc mừng Ngày Phụ Nữ 🌹",
    defaultRecipient: "Người phụ nữ tuyệt vời",
    defaultSender: "Người luôn yêu quý bạn",
    defaultMessage:
      "Chúc bạn luôn xinh đẹp, rạng ngời như những đóa hoa và luôn được yêu thương trọn vẹn mỗi ngày — không chỉ riêng hôm nay mà suốt 365 ngày trong năm.",
    defaultEffect: "petals",
    defaultMusic: "gentle-lullaby",
    messageSuggestions: [
      "Cảm ơn mẹ vì những hy sinh thầm lặng suốt cả cuộc đời. Con yêu mẹ rất nhiều!",
      "Chúc cô gái của anh luôn hạnh phúc, tự tin và tỏa sáng theo cách riêng của mình.",
    ],
  },
  {
    id: "tri-an-thay-co",
    title: "Tri ân Thầy Cô 20/11",
    titleEn: "Teachers' Day Gratitude",
    description:
      "Lá thư trang nhã với cánh hoa rơi dịu nhẹ, gửi lời biết ơn sâu sắc đến người lái đò.",
    descriptionEn:
      "An elegant letter with gentle falling petals to express heartfelt gratitude to teachers.",
    category: "teachers-day",
    priceLabel: "Miễn phí",
    priceLabelEn: "Free",
    isFree: true,
    hasDemoButton: true,
    themeStyle: "envelope-velvet",
    accentColor: "#db2777",
    envelopeColor: "#be185d",
    bgGradient: "from-[#fdf2f8] via-[#fce7f3] to-[#fae8ff]",
    defaultHeadline: "Tri ân Ngày Nhà Giáo 🎓",
    defaultRecipient: "Thầy / Cô kính mến",
    defaultSender: "Học trò của Thầy/Cô",
    defaultMessage:
      "Nhân ngày Nhà giáo Việt Nam 20/11, em xin gửi đến Thầy/Cô lời cảm ơn chân thành nhất vì những bài học quý giá và sự tận tụy suốt thời gian qua.\n\nKính chúc Thầy/Cô luôn dồi dào sức khỏe và giữ mãi ngọn lửa yêu nghề.",
    defaultEffect: "petals",
    defaultMusic: "romantic-piano",
    messageSuggestions: [
      "Một chữ cũng là thầy, nửa chữ cũng là thầy. Em mãi biết ơn những điều Thầy/Cô đã dạy.",
    ],
  },
  {
    id: "tet-doan-vien",
    title: "Tết Đoàn Viên",
    titleEn: "Lunar New Year Blossom",
    description:
      "Thiệp chúc Tết sắc đỏ mai đào rơi nhẹ, gửi lời chúc bình an và thịnh vượng đầu xuân.",
    descriptionEn:
      "Festive Lunar New Year greeting card with falling cherry blossoms and prosperity wishes.",
    category: "tet",
    priceLabel: "Miễn phí",
    priceLabelEn: "Free",
    isFree: true,
    hasDemoButton: true,
    themeStyle: "tet-blossom",
    accentColor: "#dc2626",
    envelopeColor: "#dc2626",
    bgGradient: "from-[#fff1f2] via-[#ffe4e6] to-[#fef3c7]",
    defaultHeadline: "Chúc Mừng Năm Mới 🌸",
    defaultRecipient: "Gia đình & Bạn thân",
    defaultSender: "Từ trái tim",
    defaultMessage:
      "Xuân sang rộn ràng, kính chúc bạn và gia đình một năm mới An Khang - Thịnh Vượng - Vạn Sự Như Ý.\n\nMong năm mới mang đến thật nhiều sức khỏe, niềm vui và những hành trình rực rỡ.",
    defaultEffect: "petals",
    defaultMusic: "music-box",
    messageSuggestions: [
      "Chúc mừng năm mới! Tiền vô như nước, tình cảm đong đầy, cả năm bình an.",
    ],
  },
  {
    id: "ky-niem-ngay-yeu",
    title: "Kỷ niệm ngày yêu",
    titleEn: "Anniversary Keepsake",
    description:
      "Lưu giữ ảnh kỷ niệm, đếm từng khoảnh khắc bên nhau với trái tim 3D và thư tay ngọt ngào.",
    descriptionEn:
      "Preserve relationship milestones with orbiting polaroids and a heartfelt love note.",
    category: "valentine",
    priceLabel: "49.000đ - 99.000đ",
    priceLabelEn: "Free Demo",
    isFree: false,
    hasDemoButton: true,
    themeStyle: "heart-orbit-3d",
    accentColor: "#ff2e79",
    envelopeColor: "#f43f5e",
    bgGradient: "from-[#fff0f6] via-[#ffe4ef] to-[#fdf2f8]",
    defaultHeadline: "Happy Anniversary 💕",
    defaultRecipient: "Người thương",
    defaultSender: "Nửa kia của bạn",
    defaultMessage:
      "Thêm một chặng đường nữa chúng ta đã đi cùng nhau. Cảm ơn vì sự kiên nhẫn, bao dung và tất cả những tiếng cười đã chia sẻ.\n\nHẹn nhau ở rất nhiều kỷ niệm phía trước nữa nhé!",
    defaultEffect: "hearts",
    defaultMusic: "romantic-piano",
    messageSuggestions: [
      "Mỗi ngày bên em đều là một ngày đáng nhớ trong cuốn nhật ký thanh xuân của anh.",
    ],
  },
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Minh Anh",
    rating: 5,
    comment:
      "Mình tạo thiệp phong bì thư tình gửi bạn gái dịp kỷ niệm, mở ra có tim bay và nhạc piano nhẹ cực kỳ cảm động. Làm chưa tới 3 phút!",
    createdAt: "2 ngày trước",
    badge: "Phong bì thư tình",
  },
  {
    id: "rev-2",
    author: "Hoàng Nam",
    rating: 5,
    comment:
      "Quét mã QR hình trái tim nhìn rất xinh và xịn, người nhận mở trên điện thoại mượt mà lắm.",
    createdAt: "5 ngày trước",
    badge: "Trái tim ký ức 3D",
  },
  {
    id: "rev-3",
    author: "Thảo Vy",
    rating: 5,
    comment:
      "Thích nhất là mẫu Giáng sinh tuyết rơi, chèn được ảnh kỷ niệm và tự chọn bài nhạc nền. Rất đáng thử!",
    createdAt: "1 tuần trước",
    badge: "Giáng sinh an lành",
  },
];

export const SAMPLE_PHOTO_CARDS: { title: string; subtitle: string; gradient: string }[] = [
  {
    title: "Khoảnh khắc đầu tiên",
    subtitle: "Ngày mình gặp nhau",
    gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
  },
  {
    title: "Chiều hoàng hôn",
    subtitle: "Cùng đi dạo phố",
    gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
  },
  {
    title: "Nụ cười rạng rỡ",
    subtitle: "Mãi bên nhau nhé",
    gradient: "linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)",
  },
];
