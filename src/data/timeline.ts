import type { TimelineEvent } from '../types';

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-1',
    dateLabel: 'Tháng 5/1975',
    sortOrder: 1,
    title: 'Khmer Đỏ đánh chiếm Phú Quốc và Thổ Chu',
    topic: 'tay-nam',
    isMajor: false,
    shortDesc: 'Ngay sau khi miền Nam Việt Nam giải phóng, lực lượng Pol Pot đổ bộ xâm phạm đảo Phú Quốc (3/5) và Thổ Chu (10/5).',
    detailDesc:
      'Quân đội nhân dân Việt Nam kịp thời phản kích giải phóng hai đảo, giải thoát người dân và mở đầu giai đoạn đấu tranh kiên trì bảo vệ biên giới Tây Nam.',
    significance: 'Bộc lộ sớm dã tâm xâm lược và phá hoại quan hệ hữu nghị của tập đoàn Pol Pot – Ieng Sary.'
  },
  {
    id: 'tl-2',
    dateLabel: '02/12/1978',
    sortOrder: 2,
    title: 'Thành lập Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia',
    topic: 'tay-nam',
    isMajor: true,
    shortDesc: 'Những người yêu nước Campuchia thành lập Mặt trận tại vùng giải phóng Kratié, kêu gọi nhân dân đứng lên lật đổ Pol Pot.',
    detailDesc:
      'Mặt trận ra tuyên bố 11 điểm và chính thức đề nghị Việt Nam giúp đỡ nhân dân Campuchia thoát khỏi thảm họa diệt chủng.',
    significance: 'Tạo cơ sở chính trị và pháp lý quan trọng cho sự phối hợp giữa Quân tình nguyện Việt Nam và lực lượng cách mạng Campuchia.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/December_2_Memorial_Monument.jpg',
    imageCaption: 'Đài tưởng niệm ngày 2/12 tại Kratié, Campuchia.'
  },
  {
    id: 'tl-3',
    dateLabel: '22/12/1978',
    sortOrder: 3,
    title: 'Khmer Đỏ tổng tiến công biên giới Tây Nam',
    topic: 'tay-nam',
    isMajor: true,
    shortDesc: 'Tập đoàn Pol Pot huy động nhiều sư đoàn chủ lực tiến công quy mô lớn vào khu vực Tây Ninh.',
    detailDesc:
      'Thực hiện quyền tự vệ chính đáng, quân và dân Việt Nam mở cuộc tổng phản công chiến lược đánh bật quân xâm lược ra khỏi biên giới.',
    significance: 'Bước ngoặt chuyển từ phòng ngự kiềm chế sang tổng phản công tiêu diệt hoàn toàn nguy cơ xâm lược ở Tây Nam.'
  },
  {
    id: 'tl-4',
    dateLabel: '07/01/1979',
    sortOrder: 4,
    title: 'Giải phóng Phnôm Pênh, đánh đổ chế độ diệt chủng',
    topic: 'tay-nam',
    isMajor: true,
    shortDesc: 'Lực lượng vũ trang cách mạng Campuchia cùng Quân tình nguyện Việt Nam tiến vào giải phóng Thủ đô Phnôm Pênh.',
    detailDesc:
      'Chế độ diệt chủng Pol Pot – Ieng Sary sụp đổ, mở ra kỷ nguyên hồi sinh cho nhân dân Campuchia và khôi phục hòa bình biên giới Tây Nam.',
    significance: 'Thắng lợi trọn vẹn cả về nhiệm vụ bảo vệ Tổ quốc lẫn nghĩa vụ quốc tế nhân đạo.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Cambodian-Vietnamese_War_Memorial.jpg/1280px-Cambodian-Vietnamese_War_Memorial.jpg',
    imageCaption: 'Đài tưởng niệm Hữu nghị Việt Nam – Campuchia tại Phnôm Pênh.'
  },
  {
    id: 'tl-5',
    dateLabel: '17/02/1979',
    sortOrder: 5,
    title: 'Cuộc chiến đấu bảo vệ biên giới phía Bắc bùng nổ',
    topic: 'phia-bac',
    isMajor: true,
    shortDesc: 'Rạng sáng 17/02/1979, quân Trung Quốc đồng loạt tiến công trên toàn tuyến 6 tỉnh biên giới phía Bắc Việt Nam.',
    detailDesc:
      'Quân và dân các tỉnh Quảng Ninh, Lạng Sơn, Cao Bằng, Hà Tuyên, Hoàng Liên Sơn, Lai Châu anh dũng chặn đánh bước tiến của đối phương.',
    significance: 'Khẳng định bản lĩnh kiên cường và thế trận chiến tranh nhân dân bảo vệ từng tấc đất biên cương.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Facade_with_Damage_from_1979_Sino-Vietnamese_War_-_Lang_Son_-_Vietnam_%2848142922346%29.jpg/1280px-Facade_with_Damage_from_1979_Sino-Vietnamese_War_-_Lang_Son_-_Vietnam_%2848142922346%29.jpg',
    imageCaption: 'Dấu tích chiến tranh năm 1979 tại Lạng Sơn.'
  },
  {
    id: 'tl-6',
    dateLabel: '05/03/1979',
    sortOrder: 6,
    title: 'Chủ tịch nước Tôn Đức Thắng ký Lệnh Tổng động viên',
    topic: 'phia-bac',
    isMajor: true,
    shortDesc: 'Ban hành Sắc lệnh số 29-LCT công bố Lệnh Tổng động viên trong cả nước để bảo vệ Tổ quốc.',
    detailDesc:
      'Toàn dân tộc phát huy truyền thống Diên Hồng, dốc sức chi viện cho mặt trận biên giới phía Bắc. Cùng ngày, phía Trung Quốc tuyên bố rút quân.',
    significance: 'Biểu tượng của sức mạnh đại đoàn kết toàn dân tộc trước họa xâm lăng.'
  },
  {
    id: 'tl-7',
    dateLabel: '18/03/1979',
    sortOrder: 7,
    title: 'Quân đối phương cơ bản rút khỏi lãnh thổ Việt Nam',
    topic: 'phia-bac',
    isMajor: false,
    shortDesc: 'Trước sức chiến đấu quyết liệt của quân dân ta và áp lực dư luận quốc tế, đối phương rút về bên kia biên giới.',
    detailDesc:
      'Tuy nhiên, tình trạng đối đầu và xung đột cục bộ tại biên giới phía Bắc vẫn tiếp tục kéo dài nhiều năm sau đó.',
    significance: 'Đập tan âm mưu đánh nhanh thắng nhanh, giữ vững độc lập chủ quyền quốc gia.'
  },
  {
    id: 'tl-8',
    dateLabel: 'Tháng 12/1982',
    sortOrder: 8,
    title: 'Thành lập huyện đảo Hoàng Sa và Trường Sa; ký kết UNCLOS 1982',
    topic: 'bien-dao',
    isMajor: false,
    shortDesc: 'Việt Nam kiện toàn đơn vị hành chính hai huyện đảo Hoàng Sa và Trường Sa; cộng đồng quốc tế ký Công ước UNCLOS 1982.',
    detailDesc:
      'Hội đồng Bộ trưởng (nay là Chính phủ) quyết định thành lập huyện đảo Hoàng Sa (Đà Nẵng) và huyện đảo Trường Sa (Khánh Hòa), khẳng định quản lý hành chính liên tục.',
    significance: 'Củng cố vững chắc cơ sở hành chính nhà nước và hành lang pháp lý quốc tế cho chủ quyền biển, đảo.'
  },
  {
    id: 'tl-9',
    dateLabel: '1984 – 1989',
    sortOrder: 9,
    title: 'Cuộc chiến đấu giữ vững biên cương tại mặt trận Vị Xuyên',
    topic: 'phia-bac',
    isMajor: true,
    shortDesc: 'Quân và dân ta kiên cường bảo vệ từng điểm cao biên giới tại huyện Vị Xuyên, tỉnh Hà Tuyên (nay là Hà Giang).',
    detailDesc:
      'Đây là giai đoạn chiến đấu ác liệt kéo dài nhiều năm sau 1979 nhằm giữ vững đường biên giới phía Bắc của Tổ quốc.',
    significance: 'Khắc sâu tinh thần "Sống bám đá đánh giặc, chết hóa đá, thành bất tử" của bộ đội Việt Nam.'
  },
  {
    id: 'tl-10',
    dateLabel: '14/03/1988',
    sortOrder: 10,
    title: 'Trận chiến bảo vệ đảo Gạc Ma (Trường Sa)',
    topic: 'bien-dao',
    isMajor: true,
    shortDesc: '64 cán bộ, chiến sĩ Hải quân nhân dân Việt Nam anh dũng hy sinh để bảo vệ lá cờ Tổ quốc tại đảo Gạc Ma.',
    detailDesc:
      'Trước hỏa lực áp đảo của tàu chiến đối phương, Thiếu úy Trần Văn Phương và đồng đội đã kết thành "Vòng tròn bất tử" giữ vững chủ quyền tại các đảo Cô Lin, Len Đao.',
    significance: 'Tượng đài bất diệt về lòng quả cảm bảo vệ chủ quyền biển, đảo thiêng liêng.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Gac_Ma_Fallen_Soldiers_Memorial%2C_Front_01.jpg/1280px-Gac_Ma_Fallen_Soldiers_Memorial%2C_Front_01.jpg',
    imageCaption: 'Khu tưởng niệm chiến sĩ Gạc Ma tại Cam Lâm, Khánh Hòa.'
  },
  {
    id: 'tl-11',
    dateLabel: 'Tháng 7/1989',
    sortOrder: 11,
    title: 'Xây dựng Cụm Kinh tế – Khoa học – Dịch vụ (Nhà giàn DK1)',
    topic: 'bien-dao',
    isMajor: false,
    shortDesc: 'Chính phủ quyết định xây dựng hệ thống Nhà giàn DK1 trên thềm lục địa phía Nam Tổ quốc.',
    detailDesc:
      'Các nhà giàn trên bãi cạn Tư Chính, Phúc Nguyên, Phúc Tần, Ba Kè... trở thành cột mốc chủ quyền sống giữa Biển Đông.',
    significance: 'Khẳng định quyền chủ quyền trên thềm lục địa và hỗ trợ ngư dân vươn khơi bám biển.'
  },
  {
    id: 'tl-12',
    dateLabel: '21/06/2012',
    sortOrder: 12,
    title: 'Quốc hội thông qua Luật Biển Việt Nam',
    topic: 'bien-dao',
    isMajor: true,
    shortDesc: 'Quốc hội khóa XIII thông qua Luật Biển Việt Nam (Luật số 18/2012/QH13), có hiệu lực từ 01/01/2013.',
    detailDesc:
      'Luật khẳng định chủ quyền đối với Hoàng Sa, Trường Sa và nguyên tắc giải quyết tranh chấp bằng biện pháp hòa bình phù hợp với UNCLOS 1982.',
    significance: 'Hoàn thiện cơ sở pháp lý quốc gia, kết hợp sức mạnh chính nghĩa với luật pháp quốc tế.'
  }
];
