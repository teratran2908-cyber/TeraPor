export interface MediaItem {
  type: 'image' | 'video';
  driveId: string;
  localSrc?: string;
  src?: string;
  caption: string;
  alt: string;
  objectPosition?: string;
}

export type CollectionId =
  | 'fashion-editorial'
  | 'vietnamese-heritage'
  | 'dark-asian-editorial'
  | 'dreamy-portrait'
  | 'seasonal-editorial';

export type AlbumLayout =
  | 'cinematic-full'
  | 'magazine-spread'
  | 'diptych-story'
  | 'staggered-gallery'
  | 'horizontal-reel';

export interface Album {
  id: string;
  order: number;
  collectionId: CollectionId;
  issueNumber: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  layout: AlbumLayout;
  excerpt: string;
  description: string;
  concept: string;
  location: string;
  dateLabel: string;
  crew: {
    photographer: string;
    stylist: string;
    makeup: string;
  };
  cover: {
    driveId: string;
    alt: string;
    objectPosition: string;
  };
  media: MediaItem[];
}

export interface EditorialCollection {
  id: CollectionId;
  number: string;
  eyebrow: string;
  title: string;
  italicSubtitle: string;
  description: string;
  moodNote: string;
  sealLabel: string;
  atmosphere: 'obsidian' | 'heritage' | 'noir-asian' | 'alabaster' | 'burgundy-winter';
  albumIds: string[];
}

export interface HeroSlide {
  driveId: string;
  albumId: string;
  issue: string;
  title: string;
  caption: string;
  objectPosition: string;
}

export const MODEL_PROFILE = {
  fullName: 'Trần Hương Ly',
  stageName: 'TERA TRẦN',
  displayName: 'Tera Trần',
  profession: 'Người mẫu ảnh tự do',
  location: 'Hà Nội, Việt Nam',
  birthYear: '2006',
  estLabel: 'EST. 2006',
  tagline: 'Vượt ra khỏi khung hình, đi vào câu chuyện.',
  vietnameseTagline:
    'Mỗi khung hình là một vai diễn lặng thinh — nơi ánh sáng, chất liệu và cảm xúc cùng kể một câu chuyện riêng.',
  availability: 'Đang mở lịch Booking',
  contact: {
    email: 'TeraTran2908Tea00@gmail.com',
    facebookUrl: 'https://www.facebook.com/tera.tran.963/',
    facebookLabel: 'facebook.com/tera.tran.963',
    location: 'Hà Nội, Việt Nam',
  },
  aboutPortrait: {
    driveId: '1_5GdeKuOIaWN4qefPr7M-q0RI6aVg3IJ',
    alt: 'Chân dung người mẫu Tera Trần (Trần Hương Ly)',
    caption: 'Tera Trần · Thực hiện tại Hà Nội',
    objectPosition: '50% 18%',
  },
  secondaryPortrait: {
    driveId: '1DbwsyG-Sc42oNQ7_4gaKBUizJ9lyOVsB',
    alt: 'Chân dung nghiêng Tera Trần — Huyền Ảnh',
    caption: 'Chi tiết lưu trữ · Khung 01',
    objectPosition: '50% 20%',
  },
  heroSlides: [
    {
      driveId: '1IVcVwT-i-mG7IX_8kgr0eme3F5fKSav6',
      albumId: 'hong-nhan-giua-thac-ngan',
      issue: '07',
      title: 'Hồng Nhan Giữa Thác Ngàn',
      caption: 'Editorial Thời Trang · Sắc đỏ & thiên nhiên',
      objectPosition: '50% 22%',
    },
    {
      driveId: '1_xvS0iPLWcqIqkdK3KJI7in2f14SokQL',
      albumId: 'anh-den-sau-pho',
      issue: '01',
      title: 'Ánh Đèn Sau Phố',
      caption: 'Đêm phố · Editorial đường phố',
      objectPosition: '50% 18%',
    },
    {
      driveId: '14btH8bs_RqD7duXeAqkhN7o6X1hLWHXB',
      albumId: 'buom-dem',
      issue: '08',
      title: 'Bướm Đêm',
      caption: 'Á Đông Huyền Bí · Cổ điển ánh nến',
      objectPosition: '50% 20%',
    },
    {
      driveId: '1R43kq9Z23aLKaTcnw6AoldBQMKzM9pKb',
      albumId: 'mong-co',
      issue: '02',
      title: 'Mộng Cổ',
      caption: 'Di Sản Việt · Tà áo cổ phục',
      objectPosition: '50% 18%',
    },
  ] as HeroSlide[],
  stats: [
    { label: 'CHIỀU CAO', value: '170', unit: 'CM' },
    { label: 'VÒNG NGỰC', value: '85', unit: 'CM' },
    { label: 'VÒNG EO', value: '68', unit: 'CM' },
    { label: 'VÒNG HÔNG', value: '96', unit: 'CM' },
  ],
  secondaryStats: [
    { label: 'HỌ VÀ TÊN', value: 'Trần Hương Ly' },
    { label: 'NGHỆ DANH', value: 'Tera Trần' },
    { label: 'NĂM SINH', value: '2006' },
    { label: 'CÂN NẶNG', value: '57 kg' },
    { label: 'KHU VỰC', value: 'Hà Nội, Việt Nam' },
    { label: 'NGHỀ NGHIỆP', value: 'Người mẫu ảnh tự do' },
  ],
  about: {
    headline: 'Biến hóa qua từng khung hình, giữ nguyên bản sắc riêng.',
    paragraphs: [
      'Sinh năm 2006 và hiện hoạt động tại Hà Nội, Tera Trần bước vào nhiếp ảnh thời trang như một cuộc đối thoại giữa cơ thể, ánh sáng và tinh thần của từng bộ ảnh. Mỗi buổi chụp là một không gian mới để thử nghiệm biểu cảm, nhịp chuyển động và ngôn ngữ thị giác.',
      'Từ những bộ ảnh cổ phục trang nhã, váy cưới thanh lịch, ý niệm cổ tích mộng mơ cho đến thời trang đường phố về đêm và editorial đậm chất Á Đông — mục tiêu của tôi luôn là giúp ê-kíp, nhiếp ảnh gia và thương hiệu truyền tải trọn vẹn câu chuyện sáng tạo.',
    ],
    strengths: [
      {
        index: '01',
        title: 'Biến hóa đa dạng',
        description:
          'Dễ dàng thích nghi từ phong cách dịu dàng, truyền thống, đời thường đến sắc sảo, cổ điển và điện ảnh.',
      },
      {
        index: '02',
        title: 'Ngôn ngữ biểu cảm',
        description:
          'Kiểm soát tốt ánh mắt, thần thái và chuyển động tay/dáng để tạo chiều sâu cảm xúc cho từng góc máy.',
      },
      {
        index: '03',
        title: 'Tinh thần hợp tác',
        description:
          'Chủ động trao đổi concept cùng nhiếp ảnh gia, stylist và đội ngũ trang điểm để đạt hiệu quả hình ảnh cao nhất.',
      },
    ],
    fields: [
      'Editorial thời trang',
      'Lookbook thương hiệu',
      'Chân dung nghệ thuật',
      'Việt phục & Áo dài',
      'Thời trang đường phố',
      'Concept & kể chuyện',
      'Quảng cáo thương mại',
      'Hợp tác sáng tạo',
    ],
  },
  bookingTypes: [
    'Editorial thời trang / Lookbook thương hiệu',
    'Chân dung nghệ thuật / Studio',
    'Việt phục / Cổ phục / Áo dài',
    'Chiến dịch quảng cáo / Thương mại',
    'Hợp tác Concept sáng tạo',
    'Yêu cầu khác',
  ],
  audio: {
    trackTitle: 'Khúc dạo đầu tĩnh lặng',
  },
};

export const COLLECTIONS: EditorialCollection[] = [
  {
    id: 'fashion-editorial',
    number: '01',
    eyebrow: 'BỘ SƯU TẬP I · ĐƯƠNG ĐẠI & ĐIỆN ẢNH',
    title: 'Editorial Thời Trang',
    italicSubtitle: 'Ánh đèn đô thị, tương phản sắc sảo và dáng hình giàu kịch tính.',
    description:
      'Những lát cắt thời trang đương đại kết nối nhịp sống phố đêm với cấu trúc trang phục nổi bật giữa thiên nhiên hùng vĩ.',
    moodNote: 'Đen than · Champagne ánh kim · Điểm đỏ rượu',
    sealLabel: 'THỜI TRANG 01',
    atmosphere: 'obsidian',
    albumIds: ['anh-den-sau-pho', 'hong-nhan-giua-thac-ngan'],
  },
  {
    id: 'vietnamese-heritage',
    number: '02',
    eyebrow: 'BỘ SƯU TẬP II · TIẾP NỐI VĂN HÓA',
    title: 'Di Sản Việt',
    italicSubtitle: 'Nét đẹp truyền thống được kể lại bằng ngôn ngữ thị giác đương đại.',
    description:
      'Cuộc đối thoại đầy tinh tế cùng trang phục truyền thống Việt Nam — từ sắc xanh cổ phục, tà áo dài hồng phấn đến không khí lễ hội phố xưa.',
    moodNote: 'Giấy cổ ivory · Xanh ngọc trầm · Đỏ son',
    sealLabel: 'DI SẢN VIỆT',
    atmosphere: 'heritage',
    albumIds: ['mong-co', 'ngay-xuan', 'dau-xua-pho-hoi'],
  },
  {
    id: 'dark-asian-editorial',
    number: '03',
    eyebrow: 'BỘ SƯU TẬP III · ĐIỆN ẢNH ĐÊM',
    title: 'Editorial Á Đông Huyền Bí',
    italicSubtitle: 'Ánh nến mơ hồ, bóng đổ sâu thẳm và khí chất lặng thầm.',
    description:
      'Hai chương ảnh đồng điệu trong sắc tối chiaroscuro: tinh thần Kimono Nhật Bản đen – đỏ đặt cạnh nét ren champagne cổ điển dưới ánh nến.',
    moodNote: 'Đen mực · Rượu vang trầm · Vàng ánh nến',
    sealLabel: 'Á ĐÔNG HUYỀN BÍ',
    atmosphere: 'noir-asian',
    albumIds: ['huyen-anh', 'buom-dem'],
  },
  {
    id: 'dreamy-portrait',
    number: '04',
    eyebrow: 'BỘ SƯU TẬP IV · ÁNH SÁNG & MỘNG MƠ',
    title: 'Chân Dung Mộng Mơ',
    italicSubtitle: 'Lớp voan bay bổng, khu vườn ban mai và sự tĩnh lặng giàu chất thơ.',
    description:
      'Những khung hình chân dung trong trẻo kết hợp vẻ thanh lịch của váy trắng, sắp đặt hoa cỏ nghệ thuật và trang nhật ký nắng sớm tự nhiên.',
    moodNote: 'Trắng ngà · Xanh khói · Xanh lá trầm',
    sealLabel: 'MỘNG MƠ NGHỆ THUẬT',
    atmosphere: 'alabaster',
    albumIds: ['giac-mo-trang', 'em-xinh', 'ngay-em'],
  },
  {
    id: 'seasonal-editorial',
    number: '05',
    eyebrow: 'BỘ SƯU TẬP V · ẤN PHẨM MÙA ĐÔNG',
    title: 'Editorial Mùa Lễ Hội',
    italicSubtitle: 'Sắc đỏ nhung trầm, chất len ấm áp và ánh đèn cuối năm.',
    description:
      'Những câu chuyện thời trang mùa đông được chắt lọc trong bảng màu burgundy sang trọng, sắc trắng tuyết dịu mắt và không khí ấm cúng.',
    moodNote: 'Đỏ burgundy · Trắng tuyết · Bạc mờ',
    sealLabel: 'MÙA LỄ HỘI',
    atmosphere: 'burgundy-winter',
    albumIds: ['giang-sinh-do', 'tho-noel'],
  },
];

export const ALBUMS: Album[] = [
  {
    id: 'anh-den-sau-pho',
    order: 1,
    collectionId: 'fashion-editorial',
    issueNumber: '01',
    title: 'Ánh Đèn Sau Phố',
    subtitle: 'Nhịp sáng đêm đô thị',
    category: 'Phong cách đường phố',
    year: '2025',
    layout: 'cinematic-full',
    excerpt:
      'Thành phố về đêm mang theo những gam màu ánh sáng đầy mê hoặc giữa nhịp sống đô thị.',
    description:
      'Thành phố về đêm mang theo những gam màu ánh sáng đầy mê hoặc. Giữa không gian phố thị lung linh tạo nên những khoảnh khắc vừa trẻ trung, vừa cuốn hút. Một chút dịu dàng, một chút cá tính, lưu giữ vẻ đẹp tự nhiên giữa nhịp sống đô thị.',
    concept:
      'Thời trang đường phố về đêm, trang phục trắng hiện đại, ánh đèn đô thị, hiệu ứng bokeh, phong cách điện ảnh.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1_xvS0iPLWcqIqkdK3KJI7in2f14SokQL',
      alt: 'Ảnh bìa bộ ảnh Ánh Đèn Sau Phố — Tera Trần',
      objectPosition: '50% 20%',
    },
    media: [
      {
        type: 'image',
        driveId: '1_xvS0iPLWcqIqkdK3KJI7in2f14SokQL',
        caption: 'Ánh đèn đô thị và sắc trắng hiện đại trong khoảnh khắc mở màn.',
        alt: 'Ánh Đèn Sau Phố — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1JKx_bnQJAKlviaE2jXw653fdDm-tyieN',
        caption: 'Nhịp thở đêm phố qua ánh nhìn tự nhiên.',
        alt: 'Ánh Đèn Sau Phố — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1mNexCioyP4zmznMWWAE0KhIJ1inhZABK',
        caption: 'Hiệu ứng bokeh mềm mại ôm lấy đường nét gương mặt.',
        alt: 'Ánh Đèn Sau Phố — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1SEg43ntAV9ZtTMYIvZQ2zfnsL2kq1_o7',
        caption: 'Một chút dịu dàng xen lẫn cá tính giữa lòng phố.',
        alt: 'Ánh Đèn Sau Phố — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1Wk2Q3ylmpAmPiSBIGHH2rT2z3Ms97oEL',
        caption: 'Dư âm ánh sáng sau khi phố xá chậm lại.',
        alt: 'Ánh Đèn Sau Phố — khung hình 5',
      },
    ],
  },
  {
    id: 'mong-co',
    order: 2,
    collectionId: 'vietnamese-heritage',
    issueNumber: '02',
    title: 'Mộng Cổ',
    subtitle: 'Dư âm tà áo Việt xưa',
    category: 'Thời trang truyền thống',
    year: '2025',
    layout: 'magazine-spread',
    excerpt:
      'Nét xưa còn đọng trên tà áo, chút dịu dàng nằm lại giữa không gian cổ kính.',
    description:
      'Nét xưa còn đọng trên tà áo, chút dịu dàng nằm lại giữa không gian cổ kính. Từng cử chỉ, ánh nhìn và dáng hình gợi lên vẻ đẹp nền nã, thanh tao của trang phục truyền thống Việt Nam.',
    concept: 'Việt phục xanh, quạt giấy, hoa cài tóc, kiến trúc cổ.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1R43kq9Z23aLKaTcnw6AoldBQMKzM9pKb',
      alt: 'Ảnh bìa bộ ảnh Mộng Cổ — Tera Trần',
      objectPosition: '50% 22%',
    },
    media: [
      {
        type: 'image',
        driveId: '1R43kq9Z23aLKaTcnw6AoldBQMKzM9pKb',
        caption: 'Sắc xanh cổ phục hòa cùng nhịp tĩnh lặng của kiến trúc xưa.',
        alt: 'Mộng Cổ — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1-C5NzVLRbBxXfYU9r2N5I3yU0iIwe-SM',
        caption: 'Dáng hình nền nã trong từng chuyển động khẽ.',
        alt: 'Mộng Cổ — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1IG8OITrUsuZFAJ3jMPUldnwNCVULFZ_N',
        caption: 'Chiếc quạt giấy điểm xuyết cho ánh nhìn thanh tao.',
        alt: 'Mộng Cổ — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1_5odmJfzbGWn-t2vNqly5GzwV2P5EUK4',
        caption: 'Chút dịu dàng lắng lại nơi hiên gỗ cổ.',
        alt: 'Mộng Cổ — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1gKtVx063YvGwctbytFlh-d91tQBU-oaV',
        caption: 'Nốt trầm thanh lịch khép lại giấc mộng xưa.',
        alt: 'Mộng Cổ — khung hình 5',
      },
    ],
  },
  {
    id: 'giac-mo-trang',
    order: 3,
    collectionId: 'dreamy-portrait',
    issueNumber: '03',
    title: 'Giấc Mơ Trắng',
    subtitle: 'Nắng sớm và lớp voan trắng',
    category: 'Váy cưới & Thanh lịch',
    year: '2025',
    layout: 'diptych-story',
    excerpt:
      'Một giấc mơ được dệt bằng nắng, gió và những lớp váy trắng mềm mại.',
    description:
      'Như một giấc mơ được dệt bằng nắng, gió và những lớp váy trắng mềm mại. Giữa khu vườn xanh mát và kiến trúc thanh lịch, vẻ đẹp tinh khôi được thể hiện qua những chuyển động nhẹ nhàng và đầy nữ tính.',
    concept:
      'Váy trắng dài, khu vườn, kiến trúc cổ điển, phong cách thời trang váy cưới thanh lịch.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1C0gK688HZH2u_-2n5yULCO7xuzrwPnY9',
      alt: 'Ảnh bìa bộ ảnh Giấc Mơ Trắng — Tera Trần',
      objectPosition: '50% 22%',
    },
    media: [
      {
        type: 'image',
        driveId: '1C0gK688HZH2u_-2n5yULCO7xuzrwPnY9',
        caption: 'Những lớp vải trắng đón ánh nắng nhẹ giữa khu vườn.',
        alt: 'Giấc Mơ Trắng — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1me1q3pE8pR6M6QaaoAr_Y282ACfl-hld',
        caption: 'Khoảnh khắc tinh khôi bên đường nét kiến trúc cổ điển.',
        alt: 'Giấc Mơ Trắng — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1KVITMFaMQOHoo_ecBFpD8bUcxZe0VPzZ',
        caption: 'Chuyển động thanh thoát và đầy chất nữ tính.',
        alt: 'Giấc Mơ Trắng — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1sn76bNbq0wCdrk21PKTJVrVHgaPAG_OP',
        caption: 'Nắng xuyên qua tán lá, giữ trọn vẻ mềm mại.',
        alt: 'Giấc Mơ Trắng — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1YUPWZ04uOnkUjsqET3guB-qblFygHiI5',
        caption: 'Khung hình khép lại nhẹ tựa hơi thở mùa sớm.',
        alt: 'Giấc Mơ Trắng — khung hình 5',
      },
    ],
  },
  {
    id: 'em-xinh',
    order: 4,
    collectionId: 'dreamy-portrait',
    issueNumber: '04',
    title: 'Em Xinh',
    subtitle: 'Nàng thơ giữa đóa hoa trắng',
    category: 'Ý niệm & Cổ tích',
    year: '2025',
    layout: 'staggered-gallery',
    excerpt:
      'Nàng thơ bước ra từ miền cổ tích giữa sắc xanh dịu nhẹ và đóa hoa trắng khổng lồ.',
    description:
      'Giữa khu vườn xanh, một nàng thơ khẽ bước ra từ miền cổ tích. Sắc xanh dịu nhẹ hòa cùng những đóa hoa trắng khổng lồ, tạo nên một thế giới mộng mơ, trong trẻo và đầy chất thơ.',
    concept:
      'Váy xanh pastel, hoa trắng khổng lồ, khu vườn, phong cách cổ tích mộng mơ.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1MPRzK72f1qzgEhLiQ2KmV-E-saUTzaiK',
      alt: 'Ảnh bìa bộ ảnh Em Xinh — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '1MPRzK72f1qzgEhLiQ2KmV-E-saUTzaiK',
        caption: 'Sắc xanh dịu nhẹ giữa những đóa hoa trắng khổng lồ.',
        alt: 'Em Xinh — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1B6A7jNYSTzxoJyWmw5wIfehCc8Cf2qiM',
        caption: 'Vẻ trong trẻo như trang mở đầu của một truyện cổ.',
        alt: 'Em Xinh — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1Qh7MMuKXaR3SMR6QJyjC0xgh-efEbjey',
        caption: 'Ánh sáng nhẹ phủ lên từng cánh hoa.',
        alt: 'Em Xinh — khung hình 3',
      },
      {
        type: 'image',
        driveId: '17b_NnDwm-sntXhuSiDUVD1NzO7fahwJl',
        caption: 'Nét mộng mơ tự nhiên không cần phô trương.',
        alt: 'Em Xinh — khung hình 4',
      },
      {
        type: 'image',
        driveId: '14r8la8RO0N89ImyqG64sTk0rDjiCWqV2',
        caption: 'Vệt nắng khẽ chạm cuối buổi chiều trong vườn.',
        alt: 'Em Xinh — khung hình 5',
      },
    ],
  },
  {
    id: 'ngay-em',
    order: 5,
    collectionId: 'dreamy-portrait',
    issueNumber: '05',
    title: 'Ngày Êm',
    subtitle: 'Nhật ký nắng nhẹ chiều xanh',
    category: 'Đời thường & Chân dung',
    year: '2025',
    layout: 'horizontal-reel',
    excerpt:
      'Chỉ cần nắng nhẹ, thảm cỏ xanh và một chút bình yên như trang nhật ký tuổi trẻ.',
    description:
      'Một ngày chẳng cần điều gì đặc biệt, chỉ cần nắng nhẹ, thảm cỏ xanh và một chút bình yên. Những khoảnh khắc hồn nhiên, đáng yêu được lưu lại như một trang nhật ký nhỏ của tuổi trẻ.',
    concept:
      'Dã ngoại ngoài trời, váy trắng, gấu bông, thiên nhiên và ánh sáng tự nhiên.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1cmnHd6yb0bM9ccW7EJO01rzzhz7Iomnm',
      alt: 'Ảnh bìa bộ ảnh Ngày Êm — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '1cmnHd6yb0bM9ccW7EJO01rzzhz7Iomnm',
        caption: 'Một buổi chiều nắng êm trên thảm cỏ xanh.',
        alt: 'Ngày Êm — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1K8LLSZT8HV6YFHnBY1F0kOJ2R_4kALDS',
        caption: 'Ánh cười hồn nhiên lưu giữ như trang nhật ký.',
        alt: 'Ngày Êm — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1omX7L2CApqwebhj7W9DpYpKHZTPH7RTy',
        caption: 'Khoảnh khắc bình yên cùng ánh sáng tự nhiên.',
        alt: 'Ngày Êm — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1jJ0HMZQpfRSMF07tM17-0yW75HSb7E2L',
        caption: 'Sự trong trẻo của những điều nhỏ bé.',
        alt: 'Ngày Êm — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1tcsD1DGMfwklv1xn2J846v6iB5FZtvLL',
        caption: 'Nốt lặng ấm áp khép lại ngày xanh.',
        alt: 'Ngày Êm — khung hình 5',
      },
    ],
  },
  {
    id: 'giang-sinh-do',
    order: 6,
    collectionId: 'seasonal-editorial',
    issueNumber: '06',
    title: 'Giáng Sinh Đỏ',
    subtitle: 'Sắc đỏ trầm mùa lễ hội',
    category: 'Lễ hội Giáng sinh',
    year: '2025',
    layout: 'magazine-spread',
    excerpt:
      'Mùa đông được gói ghém trong sắc đỏ ấm áp, những món quà nhỏ và ánh nhìn tinh nghịch.',
    description:
      'Mùa đông được gói ghém trong sắc đỏ, những món quà nhỏ và chút ngọt ngào của mùa lễ hội. Không gian ấm áp cùng ánh nhìn tinh nghịch tạo nên những khung hình mang đậm tinh thần Giáng sinh.',
    concept: 'Không gian Giáng sinh đỏ, áo len lông trắng, gấu bông, ánh sáng ấm.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1XQHLWhOXyh4O_U89lBijQbXUKUrD1t2g',
      alt: 'Ảnh bìa bộ ảnh Giáng Sinh Đỏ — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '1XQHLWhOXyh4O_U89lBijQbXUKUrD1t2g',
        caption: 'Sắc đỏ nồng ấm đặc trưng của mùa lễ hội cuối năm.',
        alt: 'Giáng Sinh Đỏ — khung hình 1',
      },
      {
        type: 'image',
        driveId: '19c8Wa6y7rkmTKq-GyFtDfybJkvjHQdvq',
        caption: 'Không khí Giáng sinh dịu ngọt dưới ánh đèn vàng.',
        alt: 'Giáng Sinh Đỏ — khung hình 2',
      },
      {
        type: 'image',
        driveId: '14OyJgi1O54zqPOqMmvLLR478GtwSQv_w',
        caption: 'Sự tương phản giữa lớp len trắng mềm và sắc đỏ trầm.',
        alt: 'Giáng Sinh Đỏ — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1-2-K8t2k1oWmkjWjiN-03a5zOUDoMFPD',
        caption: 'Ánh nhìn tinh nghịch giữa những hộp quà nhỏ.',
        alt: 'Giáng Sinh Đỏ — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1_dvmSz-P9JUSX32Y14ZfGvKVHOK045x8',
        caption: 'Dư vị ấm áp đọng lại sau khung hình lễ hội.',
        alt: 'Giáng Sinh Đỏ — khung hình 5',
      },
    ],
  },
  {
    id: 'hong-nhan-giua-thac-ngan',
    order: 7,
    collectionId: 'fashion-editorial',
    issueNumber: '07',
    title: 'Hồng Nhan Giữa Thác Ngàn',
    subtitle: 'Sắc đỏ kiêu hãnh bên dòng thác trắng',
    category: 'Thời trang nghệ thuật',
    year: '2025',
    layout: 'cinematic-full',
    excerpt:
      'Sắc đỏ nổi bật giữa dòng thác trắng — mạnh mẽ, bí ẩn và đầy tính nghệ thuật.',
    description:
      'Sắc đỏ nổi bật giữa dòng thác trắng, một vẻ đẹp mạnh mẽ, bí ẩn và đầy cuốn hút. Sự tương phản giữa trang phục cầu kỳ và thiên nhiên hùng vĩ tạo nên những khung hình giàu tính nghệ thuật.',
    concept:
      'Trang phục đỏ đen cách điệu, quạt giấy, thác nước, phong cách thời trang giả tưởng.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1IVcVwT-i-mG7IX_8kgr0eme3F5fKSav6',
      alt: 'Ảnh bìa bộ ảnh Hồng Nhan Giữa Thác Ngàn — Tera Trần',
      objectPosition: '50% 25%',
    },
    media: [
      {
        type: 'image',
        driveId: '1IVcVwT-i-mG7IX_8kgr0eme3F5fKSav6',
        caption: 'Vẻ kiêu hãnh trong sắc đỏ rực giữa dòng thác trắng.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1Mous-1qiCRgoVrW7jWYgFp9iJfxQUZOi',
        caption: 'Đối lập mạnh mẽ giữa thiên nhiên hùng vĩ và đường nét trang phục.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1uHKi9pEKvfz4Rn4s_kJnndOqhg-Qq5yy',
        caption: 'Cử chỉ uyển chuyển cùng chiếc quạt giấy đầy mê hoặc.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1J0D7IZlJAWHpCtWf066j7mA2H7izrV_R',
        caption: 'Thần thái sắc lạnh và chiều sâu điện ảnh.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 4',
      },
      {
        type: 'image',
        driveId: '18ERqlGjQ0De8SdWN5mtEqLduYloD_Kc_',
        caption: 'Khoảnh khắc giao thoa giữa huyền thoại và thời trang.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 5',
      },
    ],
  },
  {
    id: 'buom-dem',
    order: 8,
    collectionId: 'dark-asian-editorial',
    issueNumber: '08',
    title: 'Bướm Đêm',
    subtitle: 'Ren cổ điển dưới ánh nến champagne',
    category: 'Cổ điển & Mỹ thuật',
    year: '2025',
    layout: 'diptych-story',
    excerpt:
      'Vẻ đẹp cổ điển trong ánh vàng nến dịu nhẹ như một thước phim cũ còn vương mộng mơ.',
    description:
      'Trong ánh vàng dịu nhẹ, vẻ đẹp cổ điển hiện lên như một thước phim cũ còn vương chút mộng mơ. Những chi tiết ren, ánh nến và sắc champagne hòa quyện, tạo nên không gian vừa lãng mạn vừa huyền ảo.',
    concept:
      'Trang phục sắc champagne, ren, phụ kiện cổ điển, nến và ánh sáng vàng ấm.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '14btH8bs_RqD7duXeAqkhN7o6X1hLWHXB',
      alt: 'Ảnh bìa bộ ảnh Bướm Đêm — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '14btH8bs_RqD7duXeAqkhN7o6X1hLWHXB',
        caption: 'Ánh nến và sắc champagne tạo nên khí chất cổ điển.',
        alt: 'Bướm Đêm — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1epgOHsIwvLU_-oYR5RVYOC11VZ0UMM3P',
        caption: 'Chất liệu ren mảnh trong vùng sáng trầm ấm.',
        alt: 'Bướm Đêm — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1G-MPQgh6p3fbNvvhqvO020SJ8B2ZCwzh',
        caption: 'Ánh nhìn mơ màng tựa một khung hình phim cũ.',
        alt: 'Bướm Đêm — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1d962JKkfOPzWRKovAuoY8vBF6OWc8q4K',
        caption: 'Sự lãng mạn pha chút huyền ảo của màn đêm.',
        alt: 'Bướm Đêm — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1FJgyCO5bQNG05leuMzmb4SQOt78_0-SB',
        caption: 'Vẻ đẹp lắng đọng trong ánh vàng nhẹ.',
        alt: 'Bướm Đêm — khung hình 5',
      },
    ],
  },
  {
    id: 'ngay-xuan',
    order: 9,
    collectionId: 'vietnamese-heritage',
    issueNumber: '09',
    title: 'Ngày Xuân',
    subtitle: 'Tà áo dài hồng phấn giữa mùa xanh',
    category: 'Áo dài',
    year: '2025',
    layout: 'staggered-gallery',
    excerpt:
      'Tà áo hồng khẽ chạm mùa xanh, giữ lại chút dịu dàng của một thời thanh xuân.',
    description:
      'Tà áo hồng khẽ chạm mùa xanh, giữ lại chút dịu dàng của một thời thanh xuân. Giữa bóng cây và sắc lá, vẻ đẹp truyền thống được kể lại bằng một góc nhìn trẻ trung, trong trẻo và đầy nữ tính.',
    concept: 'Áo dài hồng pastel, tóc tết dài, cây cổ thụ và không gian thiên nhiên.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1_5GdeKuOIaWN4qefPr7M-q0RI6aVg3IJ',
      alt: 'Ảnh bìa bộ ảnh Ngày Xuân — Tera Trần',
      objectPosition: '50% 20%',
    },
    media: [
      {
        type: 'image',
        driveId: '1_5GdeKuOIaWN4qefPr7M-q0RI6aVg3IJ',
        caption: 'Áo dài hồng pastel nổi bật giữa bóng cây xanh mát.',
        alt: 'Ngày Xuân — khung hình 1',
      },
      {
        type: 'image',
        driveId: '13SGtgJZGQGxdltI1JL3IDJPZHhKyio7_',
        caption: 'Góc nhìn trẻ trung dành cho nét đẹp truyền thống.',
        alt: 'Ngày Xuân — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1ICsn8WhCIJaVuboyj1YsKGd9ayNW0jFH',
        caption: 'Dịu dàng theo từng nhịp gió dưới tán cổ thụ.',
        alt: 'Ngày Xuân — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1YpVn40OAId9Tjab1-QIsa-05DZuqeHU5',
        caption: 'Dáng hình trong trẻo của tuổi thanh xuân.',
        alt: 'Ngày Xuân — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1xrnQt4_wHz7BGlRdIb8VJtwv-iQV6_I6',
        caption: 'Sắc xuân còn vương lại trên từng nếp áo.',
        alt: 'Ngày Xuân — khung hình 5',
      },
    ],
  },
  {
    id: 'dau-xua-pho-hoi',
    order: 10,
    collectionId: 'vietnamese-heritage',
    issueNumber: '10',
    title: 'Dấu Xưa Phố Hội',
    subtitle: 'Giao thoa giữa di sản và phố thị',
    category: 'Văn hóa truyền thống',
    year: '2025',
    layout: 'horizontal-reel',
    excerpt:
      'Những tà áo, sắc ô đỏ và khoảnh khắc giao thoa giữa văn hóa cùng đời sống hiện đại.',
    description:
      'Giữa dòng người và sắc màu lễ hội, vẻ đẹp truyền thống hiện lên trong một nhịp sống rất đỗi thân quen. Những tà áo, sắc ô và khoảnh khắc giao thoa giữa văn hóa cùng đời sống hiện đại tạo nên một bức tranh đầy sức sống.',
    concept:
      'Trang phục truyền thống Việt Nam, hoạt động diễu hành, đường phố và ô đỏ.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '124h7a5YaAaIiOeVQ41tCNcccYzh8Zbgi',
      alt: 'Ảnh bìa bộ ảnh Dấu Xưa Phố Hội — Tera Trần',
      objectPosition: '50% 22%',
    },
    media: [
      {
        type: 'image',
        driveId: '124h7a5YaAaIiOeVQ41tCNcccYzh8Zbgi',
        caption: 'Sắc ô đỏ điểm sáng giữa không gian lễ hội truyền thống.',
        alt: 'Dấu Xưa Phố Hội — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1ZM-DY4yytFsTLIdjvXPvEmIXNMHh7KrJ',
        caption: 'Nhịp sống hiện đại hòa quyện cùng bản sắc Việt.',
        alt: 'Dấu Xưa Phố Hội — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1sm1eLwgwJiR5SkclmuvRwdjJeJVKBE85',
        caption: 'Màu sắc rực rỡ trong khoảnh khắc xuống phố.',
        alt: 'Dấu Xưa Phố Hội — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1iIDDECqUyRwFX9tVjWWrogSeBc5njvCb',
        caption: 'Nét duyên truyền thống giữa dòng người tấp nập.',
        alt: 'Dấu Xưa Phố Hội — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1-w1VE63SV4EQUqSYqaqiUVp37lb5uHz2',
        caption: 'Dấu ấn phố hội còn đọng lại qua từng bước chân.',
        alt: 'Dấu Xưa Phố Hội — khung hình 5',
      },
    ],
  },
  {
    id: 'tho-noel',
    order: 11,
    collectionId: 'seasonal-editorial',
    issueNumber: '11',
    title: 'Thỏ Noel',
    subtitle: 'Dư vị mềm mại của mùa đông',
    category: 'Mùa đông & Dễ thương',
    year: '2025',
    layout: 'staggered-gallery',
    excerpt:
      'Một mùa đông mềm mại và ngọt ngào như một món quà nhỏ giữa mùa lễ hội.',
    description:
      'Một mùa đông mềm mại, nơi những điều đáng yêu trở thành kỷ niệm đẹp. Sắc trắng của lớp lông ấm áp, những món đồ trang trí và không khí lễ hội mang đến cảm giác ngọt ngào như một món quà nhỏ giữa mùa đông.',
    concept: 'Mũ lông trắng, trang phục mùa đông, gấu bông, bối cảnh Giáng sinh.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1k-cszN2ShXyEpFn2ugb8Q32cq8a7TGmF',
      alt: 'Ảnh bìa bộ ảnh Thỏ Noel — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '1k-cszN2ShXyEpFn2ugb8Q32cq8a7TGmF',
        caption: 'Sắc trắng ấm áp hòa cùng không khí Giáng sinh ngọt ngào.',
        alt: 'Thỏ Noel — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1yUo1b2DABpbeQHOxVl8r8NrQZXO_0E1C',
        caption: 'Nét đáng yêu tự nhiên dưới ánh đèn lễ hội.',
        alt: 'Thỏ Noel — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1dFLU3UxZPnwzHdCFQvBYbI8GKFLGk1kZ',
        caption: 'Lớp lông mềm mại gợi cảm giác mùa đông ấm áp.',
        alt: 'Thỏ Noel — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1LKOBrmXcWH1wcJtTJleOlRXHZ7c2-Vje',
        caption: 'Khoảnh khắc hồn nhiên như một món quà nhỏ.',
        alt: 'Thỏ Noel — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1H8lrtGqKi4B9f0TrXQIuC5w2XOslFiyA',
        caption: 'Khung hình lưu giữ dư vị dịu dàng cuối năm.',
        alt: 'Thỏ Noel — khung hình 5',
      },
    ],
  },
  {
    id: 'huyen-anh',
    order: 12,
    collectionId: 'dark-asian-editorial',
    issueNumber: '12',
    title: 'Huyền Ảnh',
    subtitle: 'Kimono đen – đỏ mang tinh thần Á Đông',
    category: 'Cảm hứng Nhật Bản',
    year: '2025',
    layout: 'cinematic-full',
    excerpt:
      'Sắc đen trầm mặc, họa tiết Á Đông và vẻ đẹp thanh tao, bí ẩn như thước phim điện ảnh.',
    description:
      'Giữa sắc đen trầm mặc và những họa tiết mang đậm tinh thần Nhật Bản, vẻ đẹp thanh tao, bí ẩn hiện lên như một thước phim điện ảnh. Từng ánh nhìn và chuyển động được đặt trong không gian đậm chất Á Đông, tạo nên sự giao thoa giữa nét truyền thống và cảm hứng nghệ thuật đương đại.',
    concept:
      'Kimono Nhật Bản, họa tiết hoa, tông màu đen – đỏ, phong cách điện ảnh Á Đông.',
    dateLabel: 'Lưu trữ 2025',
    location: 'Hà Nội, Việt Nam',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
    },
    cover: {
      driveId: '1DbwsyG-Sc42oNQ7_4gaKBUizJ9lyOVsB',
      alt: 'Ảnh chân dung nghiêng trong bộ Kimono đen — bộ ảnh Huyền Ảnh',
      objectPosition: '50% 22%',
    },
    media: [
      {
        type: 'image',
        driveId: '1DbwsyG-Sc42oNQ7_4gaKBUizJ9lyOVsB',
        caption: 'Góc chân dung nghiêng thanh tao trong bộ Kimono đen họa tiết hoa.',
        alt: 'Huyền Ảnh — khung hình 1 (chân dung nghiêng)',
      },
      {
        type: 'image',
        driveId: '1marXHgXI4BDxSKHbRZOUo30Afv7vS2Ox',
        caption: 'Ánh nhìn ngoái lại đầy bí ẩn qua làn khói nhẹ.',
        alt: 'Huyền Ảnh — khung hình 2',
      },
      {
        type: 'image',
        driveId: '15hjS_IcdplTBFHkY66NLJ-rj8Zfm-aSx',
        caption: 'Cận cảnh cảm xúc với sắc thái trầm lắng, điện ảnh.',
        alt: 'Huyền Ảnh — khung hình 3',
      },
      {
        type: 'image',
        driveId: '14mQ2iyyvw9NWx54qKlWCq-62Z1ZHhK9T',
        caption: 'Đường nét sắc sảo hòa cùng tinh thần Á Đông đương đại.',
        alt: 'Huyền Ảnh — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1ottly68R-bdsax1CkyIVkDl1mTqUIW-z',
        caption: 'Tông đen – đỏ khép lại triển lãm đầy chiều sâu.',
        alt: 'Huyền Ảnh — khung hình 5',
      },
    ],
  },
];

export const getDriveImageUrls = (driveId: string, size = 1400): string[] => [
  `https://drive.google.com/thumbnail?id=${driveId}&sz=w${Math.min(size, 1200)}`,
  `https://lh3.googleusercontent.com/d/${driveId}=w${size}`,
  `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`,
  `https://drive.google.com/uc?export=view&id=${driveId}`,
];

export const getAlbumById = (id: string): Album | undefined =>
  ALBUMS.find((album) => album.id === id);

export const getAlbumsForCollection = (collectionId: CollectionId): Album[] => {
  const collection = COLLECTIONS.find((c) => c.id === collectionId);
  if (!collection) return [];
  return collection.albumIds
    .map((id) => ALBUMS.find((a) => a.id === id))
    .filter((a): a is Album => Boolean(a));
};
