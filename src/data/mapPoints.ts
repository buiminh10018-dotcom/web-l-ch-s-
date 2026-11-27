import type { MapLocation } from '../types';

export const MAP_LOCATIONS: MapLocation[] = [
  // Biên giới Tây Nam
  {
    id: 'loc-phu-quoc',
    name: 'Đảo Phú Quốc (Kiên Giang)',
    lat: 10.227,
    lng: 103.957,
    topic: 'tay-nam',
    period: '03/05/1975',
    shortEvent: 'Lực lượng Khmer Đỏ đổ bộ đánh chiếm đảo Phú Quốc, bị quân ta kịp thời đánh bật.',
    geographyDetail: 'Hòn đảo lớn nhất Việt Nam, nằm trong vịnh Thái Lan, giữ vị trí tiền tiêu vùng biển Tây Nam.',
    strategicSignificance: 'Là điểm khởi đầu cho hàng loạt hành động khiêu khích, xâm phạm chủ quyền của tập đoàn Pol Pot ngay sau tháng 4/1975.'
  },
  {
    id: 'loc-tho-chu',
    name: 'Quần đảo Thổ Chu (Kiên Giang)',
    lat: 9.302,
    lng: 103.471,
    topic: 'tay-nam',
    period: '10/05/1975',
    shortEvent: 'Khmer Đỏ đánh chiếm đảo Thổ Chu và bắt hại hàng trăm người dân vô tội trước khi quân ta giải phóng lại đảo.',
    geographyDetail: 'Nằm ở cực Tây Nam vùng biển Việt Nam, gần ranh giới biển với Campuchia và vịnh Thái Lan.',
    strategicSignificance: 'Khẳng định quyết tâm bảo vệ từng hòn đảo tiền tiêu của Tổ quốc ngay trong những ngày đầu hòa bình.'
  },
  {
    id: 'loc-ba-chuc',
    name: 'Ba Chúc – Tri Tôn (An Giang)',
    lat: 10.498,
    lng: 104.904,
    topic: 'tay-nam',
    period: 'Tháng 4/1978',
    shortEvent: 'Nơi xảy ra vụ thảm sát dã man hơn 3.100 thường dân Việt Nam do quân Pol Pot gây ra.',
    geographyDetail: 'Vùng bán sơn địa sát biên giới Việt Nam – Campuchia thuộc tỉnh An Giang.',
    strategicSignificance: 'Chứng tích đau thương cho tội ác của tập đoàn diệt chủng Pol Pot, buộc Việt Nam phải kiên quyết tự vệ.'
  },
  {
    id: 'loc-tay-ninh',
    name: 'Biên giới Tây Ninh',
    lat: 11.335,
    lng: 106.109,
    topic: 'tay-nam',
    period: '22/12/1978',
    shortEvent: 'Hướng tiến công chủ yếu của tập đoàn Pol Pot với nhiều sư đoàn vào cuối tháng 12/1978, nơi quân ta mở cuộc tổng phản công.',
    geographyDetail: 'Cửa ngõ chiến lược trên tuyến biên giới Tây Nam nối liền miền Đông Nam Bộ với Campuchia.',
    strategicSignificance: 'Từ bàn đạp phản công này, Quân đội nhân dân Việt Nam đã bẻ gãy mũi nhọn xâm lược của đối phương.'
  },
  {
    id: 'loc-phnom-penh',
    name: 'Thủ đô Phnôm Pênh (Campuchia)',
    lat: 11.556,
    lng: 104.928,
    topic: 'tay-nam',
    period: '07/01/1979',
    shortEvent: 'Lực lượng vũ trang cách mạng Campuchia cùng Quân tình nguyện Việt Nam giải phóng Phnôm Pênh, lật đổ chế độ diệt chủng.',
    geographyDetail: 'Thủ đô của Campuchia nằm bên ngã ba sông Mê Kông và Tôn-lê Sáp.',
    strategicSignificance: 'Đánh dấu thắng lợi hoàn toàn của cuộc chiến tranh tự vệ và nghĩa vụ quốc tế cao cả của Việt Nam.'
  },

  // Biên giới phía Bắc
  {
    id: 'loc-dong-dang',
    name: 'Đồng Đăng – Lạng Sơn',
    lat: 21.951,
    lng: 106.697,
    topic: 'phia-bac',
    period: 'Tháng 2–3/1979',
    shortEvent: 'Pháo đài Đồng Đăng và thị xã Lạng Sơn là một trong những chiến trường ác liệt nhất tháng 2/1979.',
    geographyDetail: 'Cửa ngõ giao thông đường sắt và Quốc lộ 1A trọng yếu nối biên giới Việt – Trung về đồng bằng Bắc Bộ.',
    strategicSignificance: 'Tinh thần chiến đấu ngoan cường tại đây đã kìm chân, tiêu hao nặng nề lực lượng tiến công của đối phương.'
  },
  {
    id: 'loc-cao-bang',
    name: 'Cao Bằng',
    lat: 22.666,
    lng: 106.258,
    topic: 'phia-bac',
    period: 'Tháng 2–3/1979',
    shortEvent: 'Quân và dân các dân tộc tỉnh Cao Bằng kiên cường đánh trả nhiều mũi tiến công vượt biên giới.',
    geographyDetail: 'Tỉnh miền núi Đông Bắc có đường biên giới dài với địa hình núi đá hiểm trở.',
    strategicSignificance: 'Thể hiện rõ sức mạnh của thế trận chiến tranh nhân dân và sự đoàn kết các dân tộc vùng cao.'
  },
  {
    id: 'loc-lao-cai',
    name: 'Lào Cai (Hoàng Liên Sơn cũ)',
    lat: 22.485,
    lng: 103.975,
    topic: 'phia-bac',
    period: 'Tháng 2–3/1979',
    shortEvent: 'Hướng tiến công phía Tây Bắc dọc theo sông Hồng bị lực lượng vũ trang địa phương và chủ lực chặn đánh quyết liệt.',
    geographyDetail: 'Cửa khẩu biên giới quan trọng tại ngã ba sông Hồng và sông Nậm Thi.',
    strategicSignificance: 'Giữ vững tuyến phòng thủ chiến lược vùng Tây Bắc Tổ quốc.'
  },
  {
    id: 'loc-vi-xuyen',
    name: 'Mặt trận Vị Xuyên (Hà Giang)',
    lat: 22.927,
    lng: 104.883,
    topic: 'phia-bac',
    period: '1984 – 1989',
    shortEvent: 'Nơi diễn ra cuộc chiến đấu bảo vệ từng điểm cao biên giới kéo dài suốt 5 năm với tinh thần "Sống bám đá, chết hóa đá".',
    geographyDetail: 'Vùng núi đá vôi hiểm trở dọc sông Lô thuộc tỉnh Hà Tuyên cũ (nay là Hà Giang).',
    strategicSignificance: 'Biểu tượng bất khuất của hàng nghìn cán bộ, chiến sĩ quyết giữ vững từng tấc đất biên cương phía Bắc.'
  },

  // Biển, đảo Tổ quốc
  {
    id: 'loc-hoang-sa',
    name: 'Quần đảo Hoàng Sa (TP. Đà Nẵng)',
    lat: 16.5,
    lng: 112.0,
    topic: 'bien-dao',
    period: 'Chủ quyền lịch sử – nay',
    shortEvent: 'Tháng 12/1982, Việt Nam thành lập huyện đảo Hoàng Sa trực thuộc tỉnh Quảng Nam – Đà Nẵng (nay là TP. Đà Nẵng).',
    geographyDetail: 'Nằm ở phía Bắc Biển Đông, cách bờ biển Đà Nẵng khoảng 170 hải lý.',
    strategicSignificance: 'Việt Nam có đầy đủ bằng chứng lịch sử và cơ sở pháp lý khẳng định chủ quyền không thể tranh cãi, kiên trì đấu tranh bằng biện pháp hòa bình.'
  },
  {
    id: 'loc-truong-sa',
    name: 'Quần đảo Trường Sa (Khánh Hòa)',
    lat: 8.644,
    lng: 111.919,
    topic: 'bien-dao',
    period: 'Tháng 4/1975 – nay',
    shortEvent: 'Được Hải quân nhân dân Việt Nam giải phóng tháng 4/1975 và thành lập huyện đảo Trường Sa năm 1982.',
    geographyDetail: 'Trải rộng trên vùng biển phía Nam Biển Đông, gồm nhiều đảo nổi, bãi đá san hô và bãi ngầm.',
    strategicSignificance: 'Phên dậu phía Đông Nam của Tổ quốc, gắn với tuyến hàng hải quốc tế huyết mạch.'
  },
  {
    id: 'loc-gac-ma',
    name: 'Đảo Gạc Ma – Cụm Sinh Tồn (Trường Sa)',
    lat: 9.715,
    lng: 114.285,
    topic: 'bien-dao',
    period: '14/03/1988',
    shortEvent: '64 cán bộ, chiến sĩ Hải quân nhân dân Việt Nam anh dũng hy sinh để bảo vệ lá cờ Tổ quốc trên đảo Gạc Ma.',
    geographyDetail: 'Bãi đá san hô thuộc cụm Sinh Tồn, quần đảo Trường Sa của Việt Nam.',
    strategicSignificance: 'Khắc ghi tượng đài "Vòng tròn bất tử" và ý chí quyết tâm bảo vệ chủ quyền biển, đảo.'
  },
  {
    id: 'loc-dk1',
    name: 'Khu vực Nhà giàn DK1 (Thềm lục địa phía Nam)',
    lat: 8.0,
    lng: 110.6,
    topic: 'bien-dao',
    period: 'Từ tháng 7/1989 – nay',
    shortEvent: 'Hệ thống Cụm Kinh tế – Khoa học – Dịch vụ DK1 trên các bãi cạn Tư Chính, Phúc Nguyên, Ba Kè...',
    geographyDetail: 'Nằm trên vùng thềm lục địa phía Nam của Việt Nam, cách đất liền hàng trăm hải lý.',
    strategicSignificance: 'Những "cột mốc chủ quyền" thép giữa trùng khơi, bảo vệ thềm lục địa và điểm tựa cho ngư dân.'
  }
];
