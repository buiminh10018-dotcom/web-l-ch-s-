export interface PhotoIdentifyItem {
  id: string;
  imageUrl: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DocumentDecodeTask {
  id: string;
  title: string;
  excerpt: string;
  targetKeywords: string[];
  distractorWords: string[];
  hint: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TimelineChallengeCard {
  id: string;
  title: string;
  correctOrder: number;
  dateLabel: string;
  explanation: string;
}

export interface MapMissionItem {
  id: string;
  targetLocationId: string;
  targetName: string;
  prompt: string;
  followUpQuestion: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MatchingSet {
  id: string;
  title: string;
  description: string;
  pairs: {
    id: string;
    left: string;
    right: string;
    explanation: string;
  }[];
}

export const PHOTO_IDENTIFY_TASKS: PhotoIdentifyItem[] = [
  {
    id: 'pi-1',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Gac_Ma_Fallen_Soldiers_Memorial%2C_Front_01.jpg/1280px-Gac_Ma_Fallen_Soldiers_Memorial%2C_Front_01.jpg',
    question: 'Tượng đài trong ảnh tưởng niệm sự kiện lịch sử nào của Hải quân nhân dân Việt Nam?',
    options: [
      'Chiến thắng giải phóng đảo Phú Quốc (05/1975)',
      'Trận chiến bảo vệ đảo Gạc Ma ngày 14/03/1988',
      'Xây dựng Nhà giàn DK1 đầu tiên (07/1989)',
      'Quốc hội thông qua Luật Biển Việt Nam (06/2012)'
    ],
    correctIndex: 1,
    explanation:
      'Đây là Khu tưởng niệm chiến sĩ Gạc Ma tại Cam Lâm (Khánh Hòa), tôn vinh 64 cán bộ, chiến sĩ Hải quân đã kết thành "Vòng tròn bất tử" bảo vệ cờ Tổ quốc ngày 14/03/1988.'
  },
  {
    id: 'pi-2',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Facade_with_Damage_from_1979_Sino-Vietnamese_War_-_Lang_Son_-_Vietnam_%2848142922346%29.jpg/1280px-Facade_with_Damage_from_1979_Sino-Vietnamese_War_-_Lang_Son_-_Vietnam_%2848142922346%29.jpg',
    question: 'Chứng tích vết đạn pháo trên bức tường này nằm tại địa phương nào – nơi diễn ra chiến sự ác liệt tháng 2–3/1979?',
    options: ['Tỉnh Tây Ninh', 'Tỉnh Lạng Sơn', 'Tỉnh An Giang', 'Huyện đảo Trường Sa'],
    correctIndex: 1,
    explanation:
      'Công trình tại thành phố Lạng Sơn vẫn lưu giữ dấu tích đạn pháo từ cuộc chiến đấu bảo vệ biên giới phía Bắc tháng 2–3/1979.'
  },
  {
    id: 'pi-3',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Cambodian-Vietnamese_War_Memorial.jpg/1280px-Cambodian-Vietnamese_War_Memorial.jpg',
    question: 'Đài tưởng niệm Hữu nghị Việt Nam – Campuchia tại Phnôm Pênh gắn liền với sự kiện trọng đại nào?',
    options: [
      'Giải phóng Phnôm Pênh ngày 07/01/1979, đánh đổ chế độ diệt chủng Pol Pot',
      'Ký kết Công ước Liên hợp quốc về Luật Biển 1982',
      'Ban hành Lệnh Tổng động viên ngày 05/03/1979',
      'Thành lập huyện đảo Hoàng Sa năm 1982'
    ],
    correctIndex: 0,
    explanation:
      'Đài tưởng niệm ghi dấu tình đoàn kết chiến đấu của Quân tình nguyện Việt Nam và lực lượng cách mạng Campuchia trong chiến dịch giải phóng Phnôm Pênh (07/01/1979).'
  },
  {
    id: 'pi-4',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/December_2_Memorial_Monument.jpg',
    question: 'Con số "2/12" trên đài tưởng niệm tại Kratié (Campuchia) kỷ niệm sự kiện nào năm 1978?',
    options: [
      'Khmer Đỏ tổng tiến công vào Tây Ninh',
      'Thành lập Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia',
      'Việt Nam rút toàn bộ quân tình nguyện về nước',
      'Chủ tịch Tôn Đức Thắng ký Lệnh Tổng động viên'
    ],
    correctIndex: 1,
    explanation:
      'Ngày 02/12/1978, Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia được thành lập tại Kratié, ra lời kêu gọi Việt Nam giúp đỡ lật đổ chế độ diệt chủng.'
  },
  {
    id: 'pi-5',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Qu%C3%A2n_%C4%91%E1%BB%99i_duy%E1%BB%87t_binh_%E1%BB%9F_Tr%C6%B0%E1%BB%9Dng_Sa.JPG/1280px-Qu%C3%A2n_%C4%91%E1%BB%99i_duy%E1%BB%87t_binh_%E1%BB%9F_Tr%C6%B0%E1%BB%9Dng_Sa.JPG',
    question: 'Hình ảnh duyệt đội ngũ này khẳng định sự hiện diện và bảo vệ chủ quyền của lực lượng nào tại quần đảo Trường Sa?',
    options: [
      'Bộ đội Biên phòng tuyến núi phía Bắc',
      'Hải quân nhân dân Việt Nam',
      'Quân tình nguyện tại mặt trận Tây Nam',
      'Lực lượng pháo binh Vị Xuyên'
    ],
    correctIndex: 1,
    explanation:
      'Cán bộ, chiến sĩ Hải quân nhân dân Việt Nam là lực lượng nòng cốt bảo vệ vững chắc chủ quyền tại quần đảo Trường Sa.'
  }
];

export const DOCUMENT_DECODE_TASKS: DocumentDecodeTask[] = [
  {
    id: 'dd-1',
    title: 'Giải mã Sắc lệnh số 29-LCT (05/03/1979)',
    excerpt:
      '"Căn cứ vào điều 63 của Hiến pháp năm 1959; Căn cứ vào quyết định ngày 05 tháng 03 năm 1979 của Ủy ban Thường vụ Quốc hội, NAY CÔNG BỐ LỆNH: Tổng động viên trong cả nước để bảo vệ Tổ quốc xã hội chủ nghĩa Việt Nam..."',
    targetKeywords: ['Hiến pháp năm 1959', 'Ủy ban Thường vụ Quốc hội', 'Tổng động viên', 'bảo vệ Tổ quốc'],
    distractorWords: ['UNCLOS 1982', 'Phnôm Pênh', 'Gạc Ma'],
    hint: 'Tìm các cụm từ chỉ cơ sở hiến định, cơ quan quyết định và mệnh lệnh huy động toàn dân ngày 5/3/1979.',
    question: 'Lệnh Tổng động viên ngày 05/03/1979 được ban hành trực tiếp nhằm ứng phó với tình huống lịch sử nào?',
    options: [
      'Cuộc tiến công toàn tuyến 6 tỉnh biên giới phía Bắc bắt đầu từ ngày 17/02/1979',
      'Sự kiện Khmer Đỏ đổ bộ lên đảo Thổ Chu tháng 5/1975',
      'Trận chiến bảo vệ đảo Gạc Ma ngày 14/03/1988',
      'Việc thành lập huyện đảo Hoàng Sa năm 1982'
    ],
    correctIndex: 0,
    explanation:
      'Sau khi chiến sự biên giới phía Bắc bùng nổ ngày 17/02/1979, ngày 05/03/1979 Chủ tịch nước Tôn Đức Thắng đã ký Lệnh Tổng động viên cả nước.'
  },
  {
    id: 'dd-2',
    title: 'Giải mã Luật Biển Việt Nam năm 2012',
    excerpt:
      '"Luật này quy định về đường cơ sở, nội thủy, lãnh hải... các đảo, quần đảo Hoàng Sa, quần đảo Trường Sa... Nhà nước giải quyết các tranh chấp liên quan đến biển, đảo với các nước khác bằng các biện pháp hòa bình, phù hợp với Công ước của Liên hợp quốc về Luật Biển năm 1982."',
    targetKeywords: [
      'quần đảo Hoàng Sa',
      'quần đảo Trường Sa',
      'biện pháp hòa bình',
      'Công ước của Liên hợp quốc về Luật Biển năm 1982'
    ],
    distractorWords: ['Sắc lệnh 29-LCT', 'Tây Ninh', 'Vị Xuyên'],
    hint: 'Chọn tên hai quần đảo thuộc chủ quyền Việt Nam, phương thức giải quyết tranh chấp và công ước quốc tế được nhắc tới.',
    question: 'Nguyên tắc cốt lõi trong chính sách giải quyết tranh chấp biển, đảo của Việt Nam được khẳng định ở văn bản trên là gì?',
    options: [
      'Chỉ giải quyết bằng biện pháp quân sự trên thực địa',
      'Giải quyết bằng các biện pháp hòa bình, thượng tôn luật pháp quốc tế (UNCLOS 1982)',
      'Từ bỏ quyền tài phán đối với vùng đặc quyền kinh tế 200 hải lý',
      'Không tham gia các điều ước quốc tế về biển'
    ],
    correctIndex: 1,
    explanation:
      'Luật Biển Việt Nam 2012 khẳng định chủ quyền đối với Hoàng Sa, Trường Sa và nguyên tắc giải quyết tranh chấp bằng biện pháp hòa bình theo UNCLOS 1982.'
  }
];

export const TIMELINE_CHALLENGE_INITIAL: TimelineChallengeCard[] = [
  {
    id: 'tc-4',
    title: 'Chủ tịch nước Tôn Đức Thắng ký Lệnh Tổng động viên cả nước',
    correctOrder: 4,
    dateLabel: '05/03/1979',
    explanation: 'Diễn ra hơn hai tuần sau khi chiến sự biên giới phía Bắc bùng nổ (17/02/1979).'
  },
  {
    id: 'tc-1',
    title: 'Khmer Đỏ đánh chiếm đảo Phú Quốc và đảo Thổ Chu',
    correctOrder: 1,
    dateLabel: 'Tháng 5/1975',
    explanation: 'Xảy ra ngay sau Đại thắng mùa Xuân 1975, mở đầu xung đột ở biên giới Tây Nam.'
  },
  {
    id: 'tc-5',
    title: '64 chiến sĩ Hải quân anh dũng hy sinh bảo vệ đảo Gạc Ma (Trường Sa)',
    correctOrder: 5,
    dateLabel: '14/03/1988',
    explanation: 'Sự kiện bi tráng trong quá trình bảo vệ chủ quyền quần đảo Trường Sa năm 1988.'
  },
  {
    id: 'tc-2',
    title: 'Giải phóng Thủ đô Phnôm Pênh, đánh đổ chế độ diệt chủng Pol Pot',
    correctOrder: 2,
    dateLabel: '07/01/1979',
    explanation: 'Kết quả cuộc tổng phản công tự vệ và nghĩa vụ quốc tế của Việt Nam cùng lực lượng cách mạng Campuchia.'
  },
  {
    id: 'tc-6',
    title: 'Quốc hội thông qua Luật Biển Việt Nam',
    correctOrder: 6,
    dateLabel: '21/06/2012',
    explanation: 'Đạo luật khung khẳng định chủ quyền Hoàng Sa, Trường Sa và nguyên tắc hòa bình theo UNCLOS 1982.'
  },
  {
    id: 'tc-3',
    title: 'Cuộc chiến đấu bảo vệ biên giới phía Bắc bùng nổ trên toàn tuyến 6 tỉnh',
    correctOrder: 3,
    dateLabel: '17/02/1979',
    explanation: 'Xảy ra khoảng 1 tháng sau ngày giải phóng Phnôm Pênh.'
  }
];

export const MAP_MISSIONS: MapMissionItem[] = [
  {
    id: 'mm-1',
    targetLocationId: 'loc-gac-ma',
    targetName: 'Đảo Gạc Ma – Cụm Sinh Tồn (Trường Sa)',
    prompt: 'Nhiệm vụ 1: Hãy tìm và nhấn vào điểm đánh dấu "Đảo Gạc Ma" trên bản đồ Biển Đông!',
    followUpQuestion: 'Ngày 14/03/1988 tại đảo Gạc Ma gắn liền với biểu tượng bất tử nào?',
    options: [
      '64 chiến sĩ Hải quân nắm tay thành "Vòng tròn bất tử" bảo vệ lá cờ Tổ quốc',
      'Lễ ký kết Hiệp định bình thường hóa quan hệ Việt – Trung',
      'Thành lập Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia',
      'Xây dựng tuyến phòng thủ Đồng Đăng'
    ],
    correctIndex: 0,
    explanation: 'Tại đảo Gạc Ma (14/03/1988), Thiếu úy Trần Văn Phương cùng 63 đồng đội đã anh dũng hy sinh để giữ vững cờ Tổ quốc.'
  },
  {
    id: 'mm-2',
    targetLocationId: 'loc-vi-xuyen',
    targetName: 'Mặt trận Vị Xuyên (Hà Giang)',
    prompt: 'Nhiệm vụ 2: Tìm và nhấn vào điểm đánh dấu "Mặt trận Vị Xuyên (Hà Giang)" ở vùng biên giới phía Bắc!',
    followUpQuestion: 'Giai đoạn chiến đấu ác liệt bảo vệ các điểm cao tại mặt trận Vị Xuyên diễn ra vào thời gian nào?',
    options: ['1975 – 1978', '1984 – 1989', '1991 – 1995', '2012 – 2014'],
    correctIndex: 1,
    explanation: 'Mặt trận Vị Xuyên (Hà Tuyên cũ, nay là Hà Giang) là nơi diễn ra cuộc chiến đấu bảo vệ biên cương ác liệt nhất giai đoạn 1984–1989.'
  },
  {
    id: 'mm-3',
    targetLocationId: 'loc-tay-ninh',
    targetName: 'Biên giới Tây Ninh',
    prompt: 'Nhiệm vụ 3: Hãy xác định và nhấn vào điểm đánh dấu "Biên giới Tây Ninh" trên tuyến biên giới Tây Nam!',
    followUpQuestion: 'Sự kiện nào diễn ra tại khu vực Tây Ninh vào ngày 22/12/1978?',
    options: [
      'Khmer Đỏ tiến công quy mô lớn bằng nhiều sư đoàn, buộc quân dân ta mở cuộc tổng phản công tự vệ',
      'Quốc hội thông qua Luật Biển Việt Nam',
      'Hải quân xây dựng Nhà giàn DK1 đầu tiên',
      'Thành lập huyện đảo Hoàng Sa'
    ],
    correctIndex: 0,
    explanation: 'Ngày 22/12/1978, Pol Pot mở cuộc tổng tiến công quy mô lớn vào Tây Ninh, đánh dấu thời điểm Việt Nam phát động tổng phản công bảo vệ Tổ quốc.'
  },
  {
    id: 'mm-4',
    targetLocationId: 'loc-hoang-sa',
    targetName: 'Quần đảo Hoàng Sa (TP. Đà Nẵng)',
    prompt: 'Nhiệm vụ 4: Hãy nhấn đúng vào vị trí "Quần đảo Hoàng Sa (TP. Đà Nẵng)" trên Biển Đông!',
    followUpQuestion: 'Quần đảo Hoàng Sa hiện nay là đơn vị hành chính cấp huyện trực thuộc địa phương nào của Việt Nam?',
    options: ['Tỉnh Khánh Hòa', 'Thành phố Đà Nẵng', 'Tỉnh Kiên Giang', 'Tỉnh Quảng Ninh'],
    correctIndex: 1,
    explanation: 'Tháng 12/1982, Việt Nam thành lập huyện đảo Hoàng Sa trực thuộc tỉnh Quảng Nam – Đà Nẵng (nay là thành phố Đà Nẵng).'
  }
];

export const MATCHING_SETS: MatchingSet[] = [
  {
    id: 'ms-1',
    title: 'Bộ 1: Sự kiện & Mốc thời gian',
    description: 'Ghép mỗi sự kiện lịch sử ở cột trái với mốc thời gian chính xác ở cột phải.',
    pairs: [
      {
        id: 'p1',
        left: 'Giải phóng Thủ đô Phnôm Pênh',
        right: '07/01/1979',
        explanation: 'Quân tình nguyện Việt Nam và lực lượng cách mạng Campuchia giải phóng Phnôm Pênh ngày 07/01/1979.'
      },
      {
        id: 'p2',
        left: 'Chiến sự biên giới phía Bắc bùng nổ trên 6 tỉnh',
        right: '17/02/1979',
        explanation: 'Rạng sáng 17/02/1979, cuộc chiến đấu bảo vệ biên giới phía Bắc bắt đầu.'
      },
      {
        id: 'p3',
        left: 'Chủ tịch nước ký Lệnh Tổng động viên',
        right: '05/03/1979',
        explanation: 'Sắc lệnh số 29-LCT được Chủ tịch nước Tôn Đức Thắng ký ngày 05/03/1979.'
      },
      {
        id: 'p4',
        left: 'Trận chiến bảo vệ đảo Gạc Ma (Trường Sa)',
        right: '14/03/1988',
        explanation: '64 chiến sĩ Hải quân đã anh dũng hy sinh ngày 14/03/1988 tại Gạc Ma.'
      }
    ]
  },
  {
    id: 'ms-2',
    title: 'Bộ 2: Nhân vật, Địa danh & Ý nghĩa lịch sử',
    description: 'Ghép mỗi nhân vật hoặc địa danh tiêu biểu với vai trò / dấu ấn lịch sử tương ứng.',
    pairs: [
      {
        id: 'p5',
        left: 'Chủ tịch nước Tôn Đức Thắng',
        right: 'Ký Sắc lệnh 29-LCT Tổng động viên toàn quốc (1979)',
        explanation: 'Chủ tịch nước Tôn Đức Thắng đã ký Lệnh Tổng động viên ngày 05/03/1979.'
      },
      {
        id: 'p6',
        left: 'Thiếu úy Trần Văn Phương',
        right: 'Giương cao cờ Tổ quốc tại Gạc Ma: "Không được lùi bước!"',
        explanation: 'Anh hùng liệt sĩ Trần Văn Phương là Phó Chỉ huy trưởng đảo Gạc Ma ngày 14/03/1988.'
      },
      {
        id: 'p7',
        left: 'Mặt trận Vị Xuyên (Hà Giang)',
        right: 'Nơi giữ vững từng điểm cao biên giới phía Bắc (1984–1989)',
        explanation: 'Vị Xuyên ghi dấu tinh thần "Sống bám đá đánh giặc, chết hóa đá bất tử".'
      },
      {
        id: 'p8',
        left: 'UNCLOS 1982 & Luật Biển Việt Nam 2012',
        right: 'Cơ sở pháp lý giải quyết tranh chấp biển, đảo bằng hòa bình',
        explanation: 'Việt Nam kiên trì đấu tranh bảo vệ chủ quyền biển, đảo dựa trên luật pháp quốc tế.'
      }
    ]
  }
];
