import type { ExperienceItem, HeritageSite, Lang, LocalizedText, PresetItinerary } from '../types/hue';

export const HUE_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrANccS1OI-amPuE-aNZ-9Hg4ZLyQalR5cL_vp_VXB5E521J79Kw0c6MDFcMHOYI68u1r1-HKUmOtNtbJJMJZNHaoWwADgtWji5m3nRuvhMmrgh7uIaaDa409LUCY5iRBBWi_JUluWA6j0knDD6yNbHEJy6QovvUurtQgyJv86wV3I8F8SLTppoG32g6sQSMTut2RQ_1qddWr2YVdcyH4P6PhHj3c5nKMwmhCjCBam4FRwHLvcft0fZMbRI';

export const IMAGES = {
  heroCitadel: '/src/assets/images/hero_hue_citadel_1796865714526.jpg',
  thienMu: '/src/assets/images/heritage_thien_mu_1796865714523.jpg',
  imperialTomb: '/src/assets/images/heritage_imperial_tomb_1796865714393.jpg',
  dragonBoat: '/src/assets/images/experience_dragon_boat_1796865714201.jpg',
  royalCuisine: '/src/assets/images/experience_royal_cuisine_1796865714511.jpg',
  gardenHouse: '/src/assets/images/experience_garden_house_1796865716451.jpg',
} as const;

export const UI_COPY = {
  vi: {
    brandName: 'HUE TRAVEL',
    brandTagline: 'Discover the Timeless Beauty',
    navHeritage: 'Di sản',
    navExperiences: 'Trải nghiệm',
    navItinerary: 'Lịch trình',
    navContact: 'Liên hệ',
    ctaBook: 'Đặt lịch',
    langLabel: 'VI / EN',
    footerBrand: 'HUE TRAVEL — Du lịch Huế',
    footerSubtitle: 'Discover the Timeless Beauty · Thành phố Huế, Việt Nam',
    contactEyebrow: 'LIÊN HỆ & TƯ VẤN HÀNH TRÌNH',
    contactTitle: 'Kết nối cùng Đội ngũ HUE TRAVEL',
    contactSubtitle:
      'Đội ngũ tư vấn bản địa tại Huế luôn sẵn sàng hỗ trợ thiết kế lịch trình riêng, đặt vé di tích, thuyền rồng sông Hương và hướng dẫn viên song ngữ.',
    formHeading: 'Gửi yêu cầu tư vấn',
    formSubheading: 'Phản hồi trong vòng 2 giờ làm việc qua email hoặc điện thoại.',
    formTopic: 'Chủ đề quan tâm',
    fieldName: 'Họ và tên',
    fieldNamePlaceholder: 'Nguyễn Minh Anh',
    fieldPhone: 'Số điện thoại / WhatsApp',
    fieldPhonePlaceholder: '+84 912 345 678',
    fieldEmail: 'Email',
    fieldEmailPlaceholder: 'minhanh@example.vn',
    fieldDate: 'Ngày dự kiến đến Huế',
    fieldMessage: 'Nội dung yêu cầu',
    fieldMessagePlaceholder: 'Chia sẻ số lượng khách, điểm đến mong muốn hoặc yêu cầu đặc biệt...',
    btnSend: 'Gửi yêu cầu',
    successTitle: 'Đã gửi yêu cầu thành công',
    officeEyebrow: 'VĂN PHÒNG TẠI HUẾ',
    officeHeading: 'Trung tâm Đón tiếp Khách hàng',
    officeAddressLabel: 'Địa chỉ',
    officeAddress: '24 Lê Lợi, Phường Vĩnh Ninh, Thành phố Huế',
    officeHotlineLabel: 'Hotline & WhatsApp',
    officeHotline: '+84 234 382 1993',
    officeEmailLabel: 'Email',
    officeEmail: 'hello@huetravel.vn',
    officeHoursLabel: 'Giờ mở cửa',
    officeHours: '07:30 – 20:00 hằng ngày',
    hubsEyebrow: 'ĐIỂM ĐÓN TRUNG TÂM',
    hubsHeading: 'Kết nối Thuận tiện tại Huế',
    faqHeading: 'Câu hỏi Thường gặp',
  },
  en: {
    brandName: 'HUE TRAVEL',
    brandTagline: 'Discover the Timeless Beauty',
    navHeritage: 'Heritage',
    navExperiences: 'Experiences',
    navItinerary: 'Itinerary',
    navContact: 'Contact',
    ctaBook: 'Book now',
    langLabel: 'EN / VI',
    footerBrand: 'HUE TRAVEL — Imperial City Journeys',
    footerSubtitle: 'Discover the Timeless Beauty · Hue City, Vietnam',
    contactEyebrow: 'CONTACT & CONCIERGE',
    contactTitle: 'Connect with HUE TRAVEL',
    contactSubtitle:
      'Our local Hue team is ready to tailor private itineraries, heritage passes, Perfume River dragon boats, and bilingual guides.',
    formHeading: 'Send an inquiry',
    formSubheading: 'We respond within 2 business hours by email or phone.',
    formTopic: 'Topic',
    fieldName: 'Full name',
    fieldNamePlaceholder: 'Nguyen Minh Anh',
    fieldPhone: 'Phone / WhatsApp',
    fieldPhonePlaceholder: '+84 912 345 678',
    fieldEmail: 'Email',
    fieldEmailPlaceholder: 'minhanh@example.vn',
    fieldDate: 'Planned arrival date',
    fieldMessage: 'Your message',
    fieldMessagePlaceholder: 'Share group size, preferred monuments, or dietary & accessibility notes...',
    btnSend: 'Send inquiry',
    successTitle: 'Inquiry received',
    officeEyebrow: 'HUE OFFICE',
    officeHeading: 'Guest Concierge Center',
    officeAddressLabel: 'Address',
    officeAddress: '24 Le Loi, Vinh Ninh Ward, Hue City',
    officeHotlineLabel: 'Hotline & WhatsApp',
    officeHotline: '+84 234 382 1993',
    officeEmailLabel: 'Email',
    officeEmail: 'hello@huetravel.vn',
    officeHoursLabel: 'Opening hours',
    officeHours: '07:30 – 20:00 daily',
    hubsEyebrow: 'CENTRAL PICKUP HUBS',
    hubsHeading: 'Seamless Connections in Hue',
    faqHeading: 'Frequently Asked Questions',
  },
} as const;

export const CONTACT_TOPICS: { key: string; label: LocalizedText }[] = [
  { key: 'itinerary', label: { vi: 'Tư vấn lịch trình', en: 'Custom itinerary' } },
  { key: 'private-tour', label: { vi: 'Đặt tour riêng', en: 'Private tour booking' } },
  { key: 'heritage-pass', label: { vi: 'Hỗ trợ vé di tích', en: 'Heritage pass support' } },
  { key: 'partner', label: { vi: 'Hợp tác lữ hành', en: 'Travel trade partnership' } },
];

export const PICKUP_HUBS: { name: LocalizedText; time: LocalizedText }[] = [
  { name: { vi: 'Bến thuyền Tòa Khâm', en: 'Toa Kham Boat Pier' }, time: { vi: '3 phút', en: '3 min' } },
  { name: { vi: 'Ga Huế', en: 'Hue Railway Station' }, time: { vi: '5 phút', en: '5 min' } },
  { name: { vi: 'Sân bay Quốc tế Phú Bài', en: 'Phu Bai International Airport' }, time: { vi: '25 phút', en: '25 min' } },
];

export const CONTACT_FAQS: { q: LocalizedText; a: LocalizedText; defaultOpen?: boolean }[] = [
  {
    defaultOpen: true,
    q: {
      vi: 'HUE TRAVEL có hỗ trợ hướng dẫn viên tiếng Anh hoặc tiếng Pháp không?',
      en: 'Does HUE TRAVEL provide English or French-speaking guides?',
    },
    a: {
      vi: 'Có. Đội ngũ hướng dẫn viên của chúng tôi thông thạo tiếng Việt, tiếng Anh và tiếng Pháp, am hiểu sâu về lịch sử triều Nguyễn và văn hóa cố đô.',
      en: 'Yes. Our certified local guides are fluent in Vietnamese, English, and French, specializing in Nguyen Dynasty architecture and royal court history.',
    },
  },
  {
    q: {
      vi: 'Nên đặt du thuyền Sông Hương và bữa tối cung đình trước bao lâu?',
      en: 'How far in advance should we book a Perfume River dragon boat and royal dinner?',
    },
    a: {
      vi: 'Bạn nên đặt trước ít nhất 24–48 giờ (hoặc 5–7 ngày vào dịp Festival Huế và cuối tuần) để giữ thuyền rồng riêng và khung giờ hoàng hôn đẹp nhất.',
      en: 'We recommend booking 24–48 hours ahead (or 5–7 days during Hue Festival and weekends) to secure a private dragon boat at sunset.',
    },
  },
  {
    q: {
      vi: 'Chính sách đổi lịch như thế nào nếu thời tiết tại Huế có mưa?',
      en: 'What is the rescheduling policy in case of rain in Hue?',
    },
    a: {
      vi: 'HUE TRAVEL hỗ trợ đổi ngày tham quan miễn phí hoặc điều chỉnh sang các trải nghiệm trong nhà như nhà rường, thưởng trà và ẩm thực cung đình.',
      en: 'HUE TRAVEL offers complimentary date changes or seamless pivoting to indoor cultural experiences such as garden house tea ceremonies and royal court dining.',
    },
  },
];

export const HERITAGE_SITES: HeritageSite[] = [
  {
    id: 'imperial-citadel',
    category: 'citadel',
    name: { vi: 'Đại Nội Huế & Tử Cấm Thành', en: 'Hue Imperial Citadel & Forbidden City' },
    era: { vi: 'Triều Nguyễn · 1804', en: 'Nguyen Dynasty · 1804' },
    location: { vi: 'Đường 23 Tháng 8, Thuận Hòa', en: '23 Thang 8 St., Thuan Hoa' },
    openHours: '07:00 – 17:30',
    durationHours: 3,
    priceVnd: 200000,
    summary: {
      vi: 'Quần thể kiến trúc cung đình được UNESCO công nhận, nổi bật với Ngọ Môn, Điện Thái Hòa và Duyệt Thị Đường.',
      en: 'UNESCO-listed imperial complex featuring Ngo Mon Gate, Thai Hoa Palace, and the historic Duyet Thi Duong Royal Theatre.',
    },
    highlights: {
      vi: ['Ngọ Môn & Kỳ Đài lúc bình minh', 'Điện Thái Hòa và hệ thống mái ngói thanh lưu ly', 'Không gian Nhã nhạc cung đình tại Duyệt Thị Đường'],
      en: ['Ngo Mon Gate & Flag Tower at sunrise', 'Thai Hoa Palace glazed yellow roof architecture', 'Royal Court Music heritage at Duyet Thi Duong'],
    },
    image: IMAGES.heroCitadel,
    icon: 'account_balance',
  },
  {
    id: 'thien-mu-pagoda',
    category: 'pagoda',
    name: { vi: 'Chùa Thiên Mụ', en: 'Thien Mu Pagoda' },
    era: { vi: 'Chúa Nguyễn Hoàng · 1601', en: 'Lord Nguyen Hoang · 1601' },
    location: { vi: 'Đồi Hà Khê, Hương Long', en: 'Ha Khe Hill, Huong Long' },
    openHours: '06:00 – 18:00',
    durationHours: 1.5,
    priceVnd: 0,
    summary: {
      vi: 'Ngôi cổ tự lâu đời nhất bên bờ bắc sông Hương với tháp Phước Duyên bảy tầng soi bóng xuống dòng nước tĩnh lặng.',
      en: 'Hue’s oldest riverside pagoda perched above the Perfume River, anchored by the seven-tiered Phuoc Duyen octagonal tower.',
    },
    highlights: {
      vi: ['Tháp Phước Duyên 7 tầng xây năm 1844', 'Đại Hồng Chung và bia đá khắc ngự chế', 'Bến thuyền ngắm hoàng hôn trên sông Hương'],
      en: ['Seven-story Phuoc Duyen Tower built in 1844', 'Ancient bronze bell & imperial stone stele', 'Quiet river landing overlooking sunset mist'],
    },
    image: IMAGES.thienMu,
    icon: 'temple_buddhist',
  },
  {
    id: 'minh-mang-tomb',
    category: 'tomb',
    name: { vi: 'Lăng Minh Mạng (Hiếu Lăng)', en: 'Tomb of Emperor Minh Mang' },
    era: { vi: '1840 – 1843', en: '1840 – 1843' },
    location: { vi: 'Núi Cẩm Kê, Hương Thọ', en: 'Cam Ke Hill, Huong Tho' },
    openHours: '07:00 – 17:30',
    durationHours: 2,
    priceVnd: 150000,
    summary: {
      vi: 'Tuyệt tác quy hoạch đối xứng giữa kiến trúc cung điện, hồ Tân Nguyệt và đồi thông tĩnh mịch phía tây nam kinh thành.',
      en: 'A masterpiece of symmetrical royal landscape architecture surrounded by lotus lakes and ancient pine hills.',
    },
    highlights: {
      vi: ['Trục Thần Đạo đối xứng dài 700m', 'Minh Lâu và cầu Thông Minh Chính Trực', 'Hồ Tân Nguyệt ôm trọn khu Bảo Thành'],
      en: ['700-meter axial Spirit Way', 'Minh Lau Pavilion & Crescent Moon Lake', 'Stone dragon stairways & quiet pine groves'],
    },
    image: IMAGES.imperialTomb,
    icon: 'castle',
  },
  {
    id: 'tu-duc-tomb',
    category: 'tomb',
    name: { vi: 'Lăng Tự Đức (Khiêm Lăng)', en: 'Tomb of Emperor Tu Duc' },
    era: { vi: '1864 – 1867', en: '1864 – 1867' },
    location: { vi: 'Thôn Thượng Ba, Thủy Xuân', en: 'Thuong Ba, Thuy Xuan' },
    openHours: '07:00 – 17:30',
    durationHours: 2,
    priceVnd: 150000,
    summary: {
      vi: 'Khu vườn thượng uyển thơ mộng nơi hoàng đế thi sĩ từng làm thơ và thưởng trà bên hồ Lưu Khiêm đầy hoa sen.',
      en: 'A poetic imperial retreat where the scholar-emperor composed verse beside lotus-filled Luu Khiem Lake.',
    },
    highlights: {
      vi: ['Xung Khiêm Tạ và Dũ Khiêm Tạ bên mặt hồ', 'Điện Hòa Khiêm mang đậm dấu ấn văn chương', 'Rừng thông cổ thụ và không gian tĩnh lặng'],
      en: ['Xung Khiem Pavilion over lotus waters', 'Hoa Khiem Palace wooden galleries', 'Shaded frangipani and pine courtyard'],
    },
    image: IMAGES.gardenHouse,
    icon: 'park',
  },
  {
    id: 'tu-hieu-pagoda',
    category: 'pagoda',
    name: { vi: 'Chùa Từ Hiếu', en: 'Tu Hieu Root Temple' },
    era: { vi: '1843', en: '1843' },
    location: { vi: 'Rừng thông Dương Xuân, Thủy Xuân', en: 'Duong Xuan Pine Forest, Thuy Xuan' },
    openHours: '06:00 – 17:30',
    durationHours: 1.5,
    priceVnd: 0,
    summary: {
      vi: 'Tổ đình thanh tịnh ẩn mình giữa rừng thông Dương Xuân, nổi tiếng với hồ bán nguyệt và truyền thống thiền tập.',
      en: 'A serene Zen root temple nestled inside fragrant pine woods, centered around a half-moon lotus pond.',
    },
    highlights: {
      vi: ['Lối đi lát đá xuyên rừng thông mát rượi', 'Kiến trúc gỗ truyền thống mộc mạc', 'Không gian thiền hành thanh bình vào sáng sớm'],
      en: ['Stone footpath through tranquil pine forest', 'Authentic unadorned timber sanctuary', 'Peaceful morning walking meditation grounds'],
    },
    image: IMAGES.thienMu,
    icon: 'spa',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'dragon-boat-sunset',
    tag: { vi: 'SÔNG HƯƠNG · HOÀNG HÔN', en: 'PERFUME RIVER · SUNSET' },
    title: { vi: 'Du thuyền Rồng Riêng & Ca Huế Sông Hương', en: 'Private Royal Dragon Boat & Hue Folk Music' },
    schedule: { vi: '16:30 – 19:00 hằng ngày', en: '16:30 – 19:00 daily' },
    durationHours: 2.5,
    priceVnd: 1450000,
    maxGuests: 8,
    summary: {
      vi: 'Xuôi dòng Hương Giang trên thuyền rồng gỗ chạm khắc thủ công, thưởng trà sen và lắng nghe Ca Huế thính phòng khi đèn lồng lên ánh.',
      en: 'Glide down the Perfume River aboard a hand-carved wooden dragon boat with lotus tea and intimate Ca Hue chamber music at dusk.',
    },
    includes: {
      vi: ['Thuyền rồng riêng đón tại bến Tòa Khâm', 'Trà sen Tịnh Tâm & mứt gừng Huế', 'Nghệ sĩ đàn tranh, đàn bầu biểu diễn trực tiếp'],
      en: ['Private dragon boat from Toa Kham Pier', 'Tinh Tam lotus tea & ginger confections', 'Live traditional zither & monochord performance'],
    },
    image: IMAGES.dragonBoat,
    icon: 'sailing',
  },
  {
    id: 'royal-banquet',
    tag: { vi: 'ẨM THỰC CUNG ĐÌNH', en: 'ROYAL GASTRONOMY' },
    title: { vi: 'Bữa tối Cung đình Phủ đệ & Nghệ thuật Chạm tỉa', en: 'Imperial Court Banquet in an Ancestral Residence' },
    schedule: { vi: '18:30 – 21:00 hằng ngày', en: '18:30 – 21:00 daily' },
    durationHours: 2.5,
    priceVnd: 1200000,
    maxGuests: 12,
    summary: {
      vi: 'Thực đơn 7 món cung đình được chế biến theo công thức gia truyền của nghệ nhân Huế, bài trí tinh tế trên gốm men ngọc.',
      en: 'A seven-course imperial tasting menu prepared by Hue culinary artisans and served on handcrafted celadon porcelain.',
    },
    includes: {
      vi: ['Thực đơn 7 món cung đình truyền thống', 'Giới thiệu lịch sử ẩm thực triều Nguyễn', 'Không gian phủ đệ cổ thắp đèn lồng'],
      en: ['Seven-course Nguyen Dynasty tasting menu', 'Culinary historian storytelling', 'Candlelit ancestral wooden residence setting'],
    },
    image: IMAGES.royalCuisine,
    icon: 'restaurant',
  },
  {
    id: 'nha-ruong-tea',
    tag: { vi: 'KIẾN TRÚC NHÀ VƯỜN', en: 'GARDEN HOUSE HERITAGE' },
    title: { vi: 'Thưởng trà & Đàm đạo Kiến trúc Nhà rường Kim Long', en: 'Tea Ceremony & Kim Long Garden House Walk' },
    schedule: { vi: '09:00 – 11:30 hoặc 14:30 – 17:00', en: '09:00 – 11:30 or 14:30 – 17:00' },
    durationHours: 2.5,
    priceVnd: 780000,
    maxGuests: 6,
    summary: {
      vi: 'Gặp gỡ hậu duệ phủ đệ cổ tại làng Kim Long, tìm hiểu nghệ thuật mộng gỗ không đinh và thưởng thức trà hoa sen ướp thủ công.',
      en: 'Meet third-generation custodians of a historic Kim Long garden house, study joinery craft, and savor artisan lotus-scented tea.',
    },
    includes: {
      vi: ['Đón tiếp riêng tại nhà rường hơn 150 năm tuổi', 'Hướng dẫn viên kiến trúc song ngữ', 'Thưởng trà sen và bánh cung đình Huế'],
      en: ['Private welcome at a 150-year-old nha ruong', 'Bilingual architectural host', 'Artisan lotus tea & traditional Hue pastries'],
    },
    image: IMAGES.gardenHouse,
    icon: 'local_cafe',
  },
];

export const PRESET_ITINERARIES: PresetItinerary[] = [
  {
    id: '1-day',
    title: { vi: '1 Ngày Tinh hoa Cố đô', en: '1-Day Imperial Essence' },
    subtitle: {
      vi: 'Trọng tâm Đại Nội buổi sáng, thưởng trà nhà rường và du thuyền Sông Hương lúc hoàng hôn.',
      en: 'Morning Imperial Citadel, afternoon Kim Long garden house tea, and sunset Perfume River dragon boat.',
    },
    days: 1,
    items: [
      { id: 'imperial-citadel', kind: 'heritage', day: 1 },
      { id: 'nha-ruong-tea', kind: 'experience', day: 1 },
      { id: 'dragon-boat-sunset', kind: 'experience', day: 1 },
    ],
  },
  {
    id: '2-day',
    title: { vi: '2 Ngày Di sản & Ẩm thực', en: '2-Day Heritage & Court Gastronomy' },
    subtitle: {
      vi: 'Cân bằng hoàn hảo giữa Hoàng thành, chùa Thiên Mụ, Lăng Minh Mạng và bữa tối cung đình.',
      en: 'Balanced pacing across the Citadel, Thien Mu Pagoda, Minh Mang Tomb, and an ancestral royal banquet.',
    },
    days: 2,
    items: [
      { id: 'imperial-citadel', kind: 'heritage', day: 1 },
      { id: 'thien-mu-pagoda', kind: 'heritage', day: 1 },
      { id: 'dragon-boat-sunset', kind: 'experience', day: 1 },
      { id: 'minh-mang-tomb', kind: 'heritage', day: 2 },
      { id: 'royal-banquet', kind: 'experience', day: 2 },
    ],
  },
  {
    id: '3-day',
    title: { vi: '3 Ngày Khám phá Chuyên sâu', en: '3-Day Deep Cultural Immersion' },
    subtitle: {
      vi: 'Hành trình thong dong qua đầy đủ Hoàng thành, các lăng tẩm, tổ đình Từ Hiếu và nghệ thuật cố đô.',
      en: 'Unrushed 3-day immersion spanning the Citadel, royal tombs, Tu Hieu Zen temple, and culinary ateliers.',
    },
    days: 3,
    items: [
      { id: 'imperial-citadel', kind: 'heritage', day: 1 },
      { id: 'nha-ruong-tea', kind: 'experience', day: 1 },
      { id: 'thien-mu-pagoda', kind: 'heritage', day: 2 },
      { id: 'minh-mang-tomb', kind: 'heritage', day: 2 },
      { id: 'dragon-boat-sunset', kind: 'experience', day: 2 },
      { id: 'tu-duc-tomb', kind: 'heritage', day: 3 },
      { id: 'tu-hieu-pagoda', kind: 'heritage', day: 3 },
      { id: 'royal-banquet', kind: 'experience', day: 3 },
    ],
  },
];

export function formatVnd(amount: number, lang: Lang): string {
  if (amount === 0) {
    return lang === 'vi' ? 'Miễn phí vào cổng' : 'Complimentary entry';
  }
  return new Intl.NumberFormat('vi-VN').format(amount) + (lang === 'vi' ? ' ₫' : ' VND');
}

export function tText(item: LocalizedText, lang: Lang): string {
  return item[lang];
}
