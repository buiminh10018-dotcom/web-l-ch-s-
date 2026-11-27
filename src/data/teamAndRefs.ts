import type { TeamMember, ReferenceItem } from '../types';

export const DEFAULT_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: '[Họ và tên thành viên 1]',
    role: 'Điều phối, quản lý tiến độ và kiểm duyệt sản phẩm',
    deliverables: 'Kế hoạch dự án, rà soát tính chính xác lịch sử & cấu trúc tổng thể',
    progress: 100
  },
  {
    id: 2,
    name: '[Họ và tên thành viên 2]',
    role: 'Nghiên cứu, biên soạn kiến thức lịch sử',
    deliverables: 'Nội dung 4 chương kiến thức trọng tâm, khung ghi nhớ & mở rộng',
    progress: 100
  },
  {
    id: 3,
    name: '[Họ và tên thành viên 3]',
    role: 'Tìm kiếm, kiểm chứng và xử lý tư liệu số',
    deliverables: 'Thư viện ảnh thực tế, Phòng chiếu 4 phim tài liệu, 3 đoạn trích tư liệu gốc',
    progress: 100
  },
  {
    id: 4,
    name: '[Họ và tên thành viên 4]',
    role: 'Thiết kế sơ đồ tư duy, infographic và dòng thời gian',
    deliverables: '2 Infographic trực quan, Dòng thời gian 12 mốc & Bản đồ 13 địa danh',
    progress: 100
  },
  {
    id: 5,
    name: '[Họ và tên thành viên 5]',
    role: 'Thiết kế trải nghiệm và câu hỏi ôn tập',
    deliverables: '5 hoạt động tương tác & Ngân hàng 20 câu hỏi (12 MCQ + 8 Đúng/Sai)',
    progress: 100
  },
  {
    id: 6,
    name: '[Họ và tên thành viên 6]',
    role: 'Xây dựng website, tích hợp và kiểm tra kỹ thuật',
    deliverables: 'Giao diện Bảo tàng số, tính năng tương tác, responsive & triển khai Vercel',
    progress: 100
  }
];

export const REFERENCES_LIST: ReferenceItem[] = [
  {
    category: 'SGK',
    title: 'Sách giáo khoa Lịch sử 12 (Chương trình Giáo dục phổ thông 2018)',
    detail:
      'Chủ đề 4: Công cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4 năm 1975 đến nay (các bộ sách Kết nối tri thức với cuộc sống, Chân trời sáng tạo, Cánh Diều).'
  },
  {
    category: 'Văn kiện & Tài liệu',
    title: 'Lệnh Công bố Lệnh Tổng động viên trong cả nước (Sắc lệnh số 29-LCT, 05/03/1979)',
    detail: 'Chủ tịch nước CHXHCN Việt Nam Tôn Đức Thắng ký ban hành ngày 05/03/1979. Lưu trữ văn bản pháp luật Việt Nam.',
    url: 'https://thuvienphapluat.vn/'
  },
  {
    category: 'Văn kiện & Tài liệu',
    title: 'Luật Biển Việt Nam số 18/2012/QH13',
    detail: 'Quốc hội nước CHXHCN Việt Nam khóa XIII thông qua ngày 21/06/2012 (Điều 1, Điều 4). Cổng Thông tin điện tử Chính phủ.',
    url: 'https://chinhphu.vn/'
  },
  {
    category: 'Văn kiện & Tài liệu',
    title: 'Công ước của Liên hợp quốc về Luật Biển năm 1982 (UNCLOS 1982) & Hiến chương Liên hợp quốc (Điều 51)',
    detail: 'Cơ sở pháp lý quốc tế về quyền tự vệ chính đáng và giải quyết tranh chấp biển, đảo bằng biện pháp hòa bình.'
  },
  {
    category: 'Văn kiện & Tài liệu',
    title: 'Tư liệu báo chí chính thống: Báo Nhân Dân, Báo Quân đội nhân dân, Thông tấn xã Việt Nam (TTXVN)',
    detail: 'Các tuyến bài tư liệu lịch sử kỷ niệm chiến thắng biên giới Tây Nam (07/01/1979), bảo vệ biên giới phía Bắc (17/02/1979) và sự kiện Gạc Ma (14/03/1988).',
    url: 'https://nhandan.vn/'
  },
  {
    category: 'Hình ảnh',
    title: 'Wikimedia Commons – Ảnh di tích Lạng Sơn 1979 (Tác giả: Adam Jones, CC BY-SA 2.0)',
    detail: 'Facade with Damage from 1979 Sino-Vietnamese War - Lang Son - Vietnam.',
    url: 'https://commons.wikimedia.org/wiki/File:Facade_with_Damage_from_1979_Sino-Vietnamese_War_-_Lang_Son_-_Vietnam_(48142922346).jpg'
  },
  {
    category: 'Hình ảnh',
    title: 'Wikimedia Commons – Khu tưởng niệm chiến sĩ Gạc Ma (Tác giả: Vinhtantran, CC BY 4.0)',
    detail: 'Gac Ma Fallen Soldiers Memorial, Cam Lâm, Khánh Hòa.',
    url: 'https://commons.wikimedia.org/wiki/File:Gac_Ma_Fallen_Soldiers_Memorial,_Front_01.jpg'
  },
  {
    category: 'Hình ảnh',
    title: 'Wikimedia Commons – Lễ tưởng niệm & Duyệt đội ngũ tại Trường Sa (Edragon1912 / Ha petit)',
    detail: 'Lễ Tưởng Niệm (Trường Sa) [CC BY-SA 3.0] và Quân đội duyệt binh ở Trường Sa [Public Domain].',
    url: 'https://commons.wikimedia.org/wiki/Category:Vietnam_People%27s_Navy'
  },
  {
    category: 'Hình ảnh',
    title: 'Wikimedia Commons – Đài tưởng niệm Hữu nghị Việt Nam – Campuchia & Đài 2/12 (Christophe95 / PhotAsia)',
    detail: 'Cambodian-Vietnamese War Memorial (CC BY-SA 4.0) và December 2 Memorial Monument (CC BY 2.0).',
    url: 'https://commons.wikimedia.org/wiki/Category:Cambodian%E2%80%93Vietnamese_War_(1978%E2%80%931989)'
  },
  {
    category: 'Hình ảnh',
    title: 'Wikimedia Commons – Lược đồ chiến sự biên giới phía Bắc 1979 (Tác giả: Axuanwei, CC BY-SA 3.0)',
    detail: 'Sino Vietnamese War 1979 map.',
    url: 'https://commons.wikimedia.org/wiki/File:Sino_Vietnamese_War_1979_map_english.svg'
  },
  {
    category: 'Video',
    title: 'VTC1 – Hơn 40 năm chiến tranh biên giới Tây Nam: Hành trình chạm tay vào ký ức',
    detail: 'Phim tài liệu phát sóng trên kênh VTC1 – Tin tức.',
    url: 'https://www.youtube.com/watch?v=xXYlLrjphmY'
  },
  {
    category: 'Video',
    title: 'VTC1 – Cuộc chiến bảo vệ biên giới phía Bắc 1979: Cuốn nhật ký trở về',
    detail: 'Phim tài liệu phát sóng trên kênh VTC1 – Tin tức.',
    url: 'https://www.youtube.com/watch?v=XAzOgkEnefk'
  },
  {
    category: 'Video',
    title: 'VTV8 – Phim tài liệu: Hải quân Nhân dân Việt Nam – Hành trình giữ biển',
    detail: 'Đài Truyền hình Việt Nam (VTV8).',
    url: 'https://www.youtube.com/watch?v=mJerJ4FRuQg'
  },
  {
    category: 'Video',
    title: 'Điện ảnh Quân đội nhân dân (DAQD) – Phim tài liệu: Khát vọng Hoàng Sa – Trường Sa',
    detail: 'Kênh Điện ảnh Quân đội nhân dân.',
    url: 'https://www.youtube.com/watch?v=U8SxMs4IC2E'
  },
  {
    category: 'Bản đồ',
    title: 'OpenStreetMap & CartoDB Voyager Basemap (qua thư viện Leaflet)',
    detail: 'Dữ liệu tọa độ WGS84 chuẩn hóa và lớp nhãn chủ quyền tiếng Việt đối với Hoàng Sa (Đà Nẵng), Trường Sa (Khánh Hòa).',
    url: 'https://www.openstreetmap.org/'
  }
];
