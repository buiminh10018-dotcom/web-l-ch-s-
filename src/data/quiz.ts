import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // 12 CÂU TRẮC NGHIỆM NHIỀU LỰA CHỌN
  {
    id: 'q-1',
    type: 'mcq',
    topic: 'tay-nam',
    level: 'Nhận biết',
    question: 'Ngay sau tháng 4/1975, lực lượng Khmer Đỏ đã đánh chiếm hai hòn đảo nào của Việt Nam?',
    options: [
      'Đảo Bạch Long Vĩ và đảo Cát Bà',
      'Đảo Phú Quốc và đảo Thổ Chu',
      'Đảo Cồn Cỏ và đảo Lý Sơn',
      'Đảo Phú Quý và Côn Đảo'
    ],
    correctIndex: 1,
    explanation:
      'Tháng 5/1975, lực lượng Pol Pot (Khmer Đỏ) liên tiếp đổ bộ đánh chiếm đảo Phú Quốc (3/5/1975) và đảo Thổ Chu (10/5/1975), mở đầu các hành động xâm phạm biên giới Tây Nam.'
  },
  {
    id: 'q-2',
    type: 'mcq',
    topic: 'tay-nam',
    level: 'Nhận biết',
    question: 'Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia được thành lập vào ngày nào?',
    options: ['22/12/1978', '02/12/1978', '07/01/1979', '17/02/1979'],
    correctIndex: 1,
    explanation:
      'Ngày 02/12/1978, những người yêu nước Campuchia đã thành lập Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia tại Kratié và kêu gọi sự giúp đỡ của Việt Nam.'
  },
  {
    id: 'q-3',
    type: 'mcq',
    topic: 'tay-nam',
    level: 'Thông hiểu',
    question: 'Sự kiện ngày 22/12/1978 tại Tây Ninh đánh dấu bước ngoặt nào trong cuộc đấu tranh bảo vệ biên giới Tây Nam?',
    options: [
      'Việt Nam và Campuchia ký hiệp ước phân giới cắm mốc',
      'Pol Pot mở cuộc tổng tiến công quy mô lớn, buộc Việt Nam thực hiện quyền tự vệ chính đáng tổng phản công',
      'Quân tình nguyện Việt Nam hoàn thành việc rút quân về nước',
      'Liên hợp quốc cử lực lượng gìn giữ hòa bình tới biên giới'
    ],
    correctIndex: 1,
    explanation:
      'Khi tập đoàn Pol Pot huy động nhiều sư đoàn tiến công quy mô lớn vào Tây Ninh ngày 22/12/1978, quân dân Việt Nam đã phát động tổng phản công để bảo vệ Tổ quốc.'
  },
  {
    id: 'q-4',
    type: 'mcq',
    topic: 'tay-nam',
    level: 'Vận dụng',
    question: 'Ý nghĩa quốc tế nổi bật nhất của chiến thắng ngày 07/01/1979 tại Thủ đô Phnôm Pênh là gì?',
    options: [
      'Chấm dứt hoàn toàn tình trạng chiến tranh lạnh tại châu Âu',
      'Cứu nhân dân Campuchia thoát khỏi thảm họa diệt chủng và mở ra kỷ nguyên hồi sinh cho đất nước bạn',
      'Thành lập Hiệp hội các quốc gia Đông Nam Á (ASEAN)',
      'Khẳng định chủ quyền của Việt Nam tại hai quần đảo Hoàng Sa và Trường Sa'
    ],
    correctIndex: 1,
    explanation:
      'Việc Quân tình nguyện Việt Nam phối hợp cùng lực lượng cách mạng Campuchia giải phóng Phnôm Pênh (07/01/1979) đã đánh đổ chế độ diệt chủng Pol Pot, cứu nhân dân Campuchia khỏi họa diệt vong.'
  },
  {
    id: 'q-5',
    type: 'mcq',
    topic: 'phia-bac',
    level: 'Nhận biết',
    question: 'Cuộc chiến đấu bảo vệ biên giới phía Bắc tháng 2/1979 bùng nổ đồng loạt trên tuyến 6 tỉnh nào?',
    options: [
      'Quảng Ninh, Lạng Sơn, Cao Bằng, Hà Tuyên, Hoàng Liên Sơn, Lai Châu',
      'Quảng Ninh, Hải Phòng, Thái Bình, Nam Định, Thanh Hóa, Nghệ An',
      'Hà Giang, Điện Biên, Sơn La, Hòa Bình, Phú Thọ, Vĩnh Phúc',
      'Lạng Sơn, Bắc Giang, Bắc Ninh, Hải Dương, Hưng Yên, Hà Nội'
    ],
    correctIndex: 0,
    explanation:
      'Sáng 17/02/1979, quân đội Trung Quốc tiến công đồng loạt dọc tuyến 6 tỉnh biên giới phía Bắc Việt Nam: Quảng Ninh, Lạng Sơn, Cao Bằng, Hà Tuyên, Hoàng Liên Sơn và Lai Châu.'
  },
  {
    id: 'q-6',
    type: 'mcq',
    topic: 'phia-bac',
    level: 'Nhận biết',
    question: 'Ai là người ký Sắc lệnh số 29-LCT công bố Lệnh Tổng động viên trong cả nước ngày 05/03/1979?',
    options: [
      'Chủ tịch Quốc hội Trường Chinh',
      'Chủ tịch nước Tôn Đức Thắng',
      'Thủ tướng Phạm Văn Đồng',
      'Tổng Bí thư Lê Duẩn'
    ],
    correctIndex: 1,
    explanation:
      'Ngày 05/03/1979, Chủ tịch nước Tôn Đức Thắng ký Sắc lệnh số 29-LCT công bố Lệnh Tổng động viên trong cả nước để bảo vệ Tổ quốc.'
  },
  {
    id: 'q-7',
    type: 'mcq',
    topic: 'phia-bac',
    level: 'Thông hiểu',
    question: 'Mặt trận Vị Xuyên (Hà Tuyên cũ, nay thuộc Hà Giang) trong giai đoạn 1984–1989 phản ánh điều gì về cuộc đấu tranh bảo vệ biên giới phía Bắc?',
    options: [
      'Chiến sự biên giới phía Bắc chỉ diễn ra trong đúng 1 tháng rồi chấm dứt hoàn toàn',
      'Xung đột và cuộc chiến đấu bảo vệ từng tấc đất biên cương vẫn tiếp diễn ác liệt nhiều năm sau năm 1979',
      'Vị Xuyên là nơi ký kết văn bản bình thường hóa quan hệ năm 1991',
      'Vị Xuyên thuộc khu vực biên giới Tây Nam'
    ],
    correctIndex: 1,
    explanation:
      'Dù quân đối phương rút về bên kia biên giới tháng 3/1979, xung đột cục bộ vẫn kéo dài nhiều năm, ác liệt nhất là tại mặt trận Vị Xuyên giai đoạn 1984–1989.'
  },
  {
    id: 'q-8',
    type: 'mcq',
    topic: 'bien-dao',
    level: 'Nhận biết',
    question: 'Tháng 12/1982, Nhà nước Việt Nam đã thành lập hai đơn vị hành chính cấp huyện nào ở Biển Đông?',
    options: [
      'Huyện đảo Phú Quốc và huyện đảo Côn Đảo',
      'Huyện đảo Hoàng Sa và huyện đảo Trường Sa',
      'Huyện đảo Lý Sơn và huyện đảo Phú Quý',
      'Huyện đảo Bạch Long Vĩ và huyện đảo Cô Tô'
    ],
    correctIndex: 1,
    explanation:
      'Tháng 12/1982, Hội đồng Bộ trưởng quyết định thành lập huyện đảo Hoàng Sa (thuộc tỉnh Quảng Nam – Đà Nẵng, nay là TP. Đà Nẵng) và huyện đảo Trường Sa (nay thuộc tỉnh Khánh Hòa).'
  },
  {
    id: 'q-9',
    type: 'mcq',
    topic: 'bien-dao',
    level: 'Thông hiểu',
    question: 'Điểm tương đồng về tinh thần của các chiến sĩ tại mặt trận Vị Xuyên (1984–1989) và trận chiến Gạc Ma (14/03/1988) là gì?',
    options: [
      'Chủ trương rút lui chiến lược để bảo toàn lực lượng',
      'Ý chí "không một tấc đất bị mất", sẵn sàng hy sinh để giữ vững chủ quyền thiêng liêng của Tổ quốc',
      'Chỉ sử dụng lực lượng dân quân tự vệ địa phương',
      'Đều diễn ra trước khi đất nước thống nhất năm 1975'
    ],
    correctIndex: 1,
    explanation:
      'Cả hai chiến trường đều ngời sáng ý chí quyết tử cho Tổ quốc quyết sinh: "Sống bám đá, chết hóa đá, thành bất tử" ở Vị Xuyên và "Không được lùi bước!" tại Gạc Ma.'
  },
  {
    id: 'q-10',
    type: 'mcq',
    topic: 'bien-dao',
    level: 'Vận dụng',
    question: 'Việt Nam kiên trì giải quyết các tranh chấp trên Biển Đông bằng biện pháp hòa bình dựa trên cơ sở pháp lý quốc tế trọng tâm nào?',
    options: [
      'Công ước Liên hợp quốc về Luật Biển năm 1982 (UNCLOS 1982)',
      'Hiệp ước Véc-xai năm 1919',
      'Tuyên bố I-an-ta năm 1945',
      'Hiệp định Sơ bộ năm 1946'
    ],
    correctIndex: 0,
    explanation:
      'Việt Nam nhất quán giải quyết tranh chấp bằng biện pháp hòa bình, thượng tôn luật pháp quốc tế, đặc biệt là Công ước Liên hợp quốc về Luật Biển năm 1982 (UNCLOS 1982).'
  },
  {
    id: 'q-11',
    type: 'mcq',
    topic: 'y-nghia',
    level: 'Thông hiểu',
    question: 'Công cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4/1975 có tác động trực tiếp như thế nào đối với sự nghiệp xây dựng đất nước?',
    options: [
      'Giữ vững độc lập, chủ quyền, toàn vẹn lãnh thổ và tạo môi trường hòa bình ổn định để tiến hành Đổi mới (1986)',
      'Khiến Việt Nam đóng cửa hoàn toàn với thế giới cho đến thế kỷ XXI',
      'Làm thay đổi hoàn toàn chế độ chính trị ở Việt Nam',
      'Chỉ có ý nghĩa về mặt ngoại giao, không liên quan đến an ninh quốc phòng'
    ],
    correctIndex: 0,
    explanation:
      'Nhờ giữ vững chủ quyền biên giới và biển đảo, Việt Nam có điều kiện ổn định để thực hiện công cuộc Đổi mới từ năm 1986 và hội nhập quốc tế.'
  },
  {
    id: 'q-12',
    type: 'mcq',
    topic: 'y-nghia',
    level: 'Vận dụng',
    question: 'Bài học "Kết hợp sức mạnh dân tộc với sức mạnh thời đại" trong bảo vệ Tổ quốc hiện nay được hiểu đúng nhất là gì?',
    options: [
      'Chỉ phát triển kinh tế, không cần đầu tư quốc phòng',
      'Phát huy nội lực đại đoàn kết toàn dân tộc, đồng thời tranh thủ sự ủng hộ quốc tế và thượng tôn luật pháp quốc tế',
      'Phó mặc hoàn toàn an ninh quốc gia cho các tổ chức quốc tế',
      'Tự cô lập để tránh mọi tác động từ bên ngoài'
    ],
    correctIndex: 1,
    explanation:
      'Nội lực dân tộc (đoàn kết, kinh tế, quốc phòng toàn dân) là quyết định, kết hợp với đối ngoại độc lập tự chủ và luật pháp quốc tế để tạo sức mạnh tổng hợp bảo vệ Tổ quốc từ sớm, từ xa.'
  },

  // 8 CÂU TRẮC NGHIỆM ĐÚNG / SAI
  {
    id: 'q-13',
    type: 'tf',
    topic: 'tay-nam',
    level: 'Nhận biết',
    question: 'Nhận định sau Đúng hay Sai: "Trước khi mở cuộc tổng phản công cuối năm 1978, Chính phủ Việt Nam đã nhiều lần kiên trì đề nghị đàm phán hòa bình với chính quyền Pol Pot nhưng đều bị khước từ."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. Từ năm 1975 đến 1978, Việt Nam liên tục gửi công hàm đề nghị giải quyết bất đồng bằng thương lượng hòa bình nhưng tập đoàn Pol Pot vẫn cố tình leo thang chiến tranh.'
  },
  {
    id: 'q-14',
    type: 'tf',
    topic: 'tay-nam',
    level: 'Thông hiểu',
    question: 'Nhận định sau Đúng hay Sai: "Quân tình nguyện Việt Nam đóng quân vĩnh viễn tại Campuchia sau khi giải phóng Phnôm Pênh năm 1979."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'SAI. Sau khi hoàn thành nghĩa vụ quốc tế, giúp bạn ổn định chính quyền và xây dựng lực lượng, đến tháng 9/1989 Việt Nam đã rút toàn bộ quân tình nguyện về nước.'
  },
  {
    id: 'q-15',
    type: 'tf',
    topic: 'phia-bac',
    level: 'Nhận biết',
    question: 'Nhận định sau Đúng hay Sai: "Cuộc chiến đấu bảo vệ biên giới phía Bắc bắt đầu vào rạng sáng ngày 17/02/1979 trên toàn tuyến 6 tỉnh biên giới."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. Rạng sáng 17/02/1979, cuộc tiến công đồng loạt diễn ra trên toàn tuyến 6 tỉnh: Quảng Ninh, Lạng Sơn, Cao Bằng, Hà Tuyên, Hoàng Liên Sơn và Lai Châu.'
  },
  {
    id: 'q-16',
    type: 'tf',
    topic: 'phia-bac',
    level: 'Thông hiểu',
    question: 'Nhận định sau Đúng hay Sai: "Trong cuộc chiến đấu tháng 2/1979, chỉ có các quân đoàn chủ lực từ miền Nam ra mới trực tiếp chiến đấu bảo vệ biên giới phía Bắc."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'SAI. Lực lượng chiến đấu ngay từ những giờ đầu là bộ đội địa phương, Công an nhân dân vũ trang (Bộ đội Biên phòng), dân quân tự vệ và đồng bào các dân tộc 6 tỉnh biên giới, sau đó có sự chi viện kịp thời của các quân đoàn chủ lực.'
  },
  {
    id: 'q-17',
    type: 'tf',
    topic: 'bien-dao',
    level: 'Nhận biết',
    question: 'Nhận định sau Đúng hay Sai: "Trong trận chiến bảo vệ đảo Gạc Ma ngày 14/03/1988, 64 cán bộ, chiến sĩ Hải quân nhân dân Việt Nam đã anh dũng hy sinh."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. 64 cán bộ, chiến sĩ Hải quân nhân dân Việt Nam đã anh dũng hy sinh tại đảo Gạc Ma ngày 14/03/1988, để lại biểu tượng "Vòng tròn bất tử".'
  },
  {
    id: 'q-18',
    type: 'tf',
    topic: 'bien-dao',
    level: 'Thông hiểu',
    question: 'Nhận định sau Đúng hay Sai: "Hệ thống Nhà giàn DK1 được xây dựng trên thềm lục địa phía Nam từ năm 1989 vừa mang ý nghĩa khẳng định chủ quyền, vừa là điểm tựa cho ngư dân vươn khơi."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. Cụm Kinh tế – Khoa học – Dịch vụ (Nhà giàn DK1) đóng vai trò cột mốc chủ quyền trên thềm lục địa phía Nam và hỗ trợ nghiên cứu khoa học, cứu hộ ngư dân.'
  },
  {
    id: 'q-19',
    type: 'tf',
    topic: 'bien-dao',
    level: 'Vận dụng',
    question: 'Nhận định sau Đúng hay Sai: "Luật Biển Việt Nam năm 2012 quy định Việt Nam từ chối áp dụng Công ước Liên hợp quốc về Luật Biển năm 1982 (UNCLOS 1982)."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'SAI. Khoản 3 Điều 4 Luật Biển Việt Nam 2012 khẳng định rõ Việt Nam giải quyết tranh chấp bằng biện pháp hòa bình, phù hợp với UNCLOS 1982.'
  },
  {
    id: 'q-20',
    type: 'tf',
    topic: 'y-nghia',
    level: 'Vận dụng',
    question: 'Nhận định sau Đúng hay Sai: "Trong thời bình hiện nay, việc học tập tốt, làm chủ khoa học công nghệ và tỉnh táo trước thông tin sai lệch trên mạng xã hội cũng là hành động thiết thực góp phần bảo vệ Tổ quốc của học sinh."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. Bảo vệ Tổ quốc trong tình hình mới đòi hỏi sức mạnh tổng hợp về kinh tế, tri thức, khoa học công nghệ và bản lĩnh chính trị – văn hóa của thế hệ trẻ.'
  },
  {
    id: 'q-21',
    type: 'tf',
    topic: 'tay-nam',
    level: 'Nhận biết',
    question:
      'Nhận định sau Đúng hay Sai: "Ngày 07/01/1979, với sự phối hợp giúp đỡ của Quân tình nguyện Việt Nam, lực lượng cách mạng Campuchia đã giải phóng Thủ đô Phnôm Pênh, đánh đổ chế độ diệt chủng Pol Pot."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. Chiến thắng ngày 07/01/1979 đã giải phóng Thủ đô Phnôm Pênh, cứu nhân dân Campuchia thoát khỏi thảm họa diệt chủng.'
  },
  {
    id: 'q-22',
    type: 'tf',
    topic: 'tay-nam',
    level: 'Thông hiểu',
    question:
      'Nhận định sau Đúng hay Sai: "Vụ thảm sát tại Ba Chúc (An Giang) tháng 4/1978 là bằng chứng về tội ác xâm phạm biên giới và sát hại thường dân Việt Nam của tập đoàn Khmer Đỏ."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. Tháng 4/1978, quân Pol Pot tràn sang Ba Chúc (Tri Tôn, An Giang) sát hại hơn 3.100 người dân vô tội, gây phẫn nộ sâu sắc trong dư luận.'
  },
  {
    id: 'q-23',
    type: 'tf',
    topic: 'phia-bac',
    level: 'Nhận biết',
    question:
      'Nhận định sau Đúng hay Sai: "Sắc lệnh số 29-LCT công bố Lệnh Tổng động viên trong cả nước ngày 05/03/1979 được ban hành căn cứ theo Hiến pháp năm 1959 và quyết định của Ủy ban Thường vụ Quốc hội."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. Sắc lệnh số 29-LCT do Chủ tịch nước Tôn Đức Thắng ký ngày 05/03/1979 nêu rõ hai căn cứ pháp lý này.'
  },
  {
    id: 'q-24',
    type: 'tf',
    topic: 'phia-bac',
    level: 'Thông hiểu',
    question:
      'Nhận định sau Đúng hay Sai: "Sau khi quân đối phương rút quân vào ngày 18/03/1979, toàn tuyến biên giới phía Bắc hoàn toàn yên bình ngay lập tức và không còn bất kỳ cuộc chiến đấu nào."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'SAI. Sau tháng 3/1979, xung đột cục bộ và pháo kích vẫn tiếp diễn nhiều năm, ác liệt nhất là tại mặt trận Vị Xuyên (Hà Giang) giai đoạn 1984–1989.'
  },
  {
    id: 'q-25',
    type: 'tf',
    topic: 'bien-dao',
    level: 'Nhận biết',
    question:
      'Nhận định sau Đúng hay Sai: "Thiếu úy Trần Văn Phương là người đã giương cao lá cờ Tổ quốc trên đảo Gạc Ma ngày 14/03/1988 với lời hô vang: Không được lùi bước!"',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. Anh hùng liệt sĩ Trần Văn Phương (Phó Chỉ huy trưởng đảo Gạc Ma) cùng 63 đồng đội đã anh dũng hy sinh ngày 14/03/1988 để bảo vệ cờ Tổ quốc.'
  },
  {
    id: 'q-26',
    type: 'tf',
    topic: 'bien-dao',
    level: 'Thông hiểu',
    question:
      'Nhận định sau Đúng hay Sai: "Quần đảo Hoàng Sa và quần đảo Trường Sa hiện nay đều là đơn vị hành chính cấp huyện trực thuộc thành phố Đà Nẵng."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'SAI. Huyện đảo Hoàng Sa trực thuộc thành phố Đà Nẵng, còn huyện đảo Trường Sa trực thuộc tỉnh Khánh Hòa.'
  },
  {
    id: 'q-27',
    type: 'tf',
    topic: 'y-nghia',
    level: 'Thông hiểu',
    question:
      'Nhận định sau Đúng hay Sai: "Thắng lợi của công cuộc bảo vệ Tổ quốc sau tháng 4/1975 đã góp phần giữ vững môi trường hòa bình, ổn định để Việt Nam thực hiện công cuộc Đổi mới từ năm 1986."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'ĐÚNG. Giữ vững độc lập, chủ quyền và toàn vẹn lãnh thổ là điều kiện tiên quyết để đất nước tiến hành Đổi mới (1986) và hội nhập quốc tế.'
  },
  {
    id: 'q-28',
    type: 'tf',
    topic: 'y-nghia',
    level: 'Vận dụng',
    question:
      'Nhận định sau Đúng hay Sai: "Bài học bảo vệ Tổ quốc từ sớm, từ xa có nghĩa là chỉ tập trung mua sắm vũ khí mà không cần chú trọng đối ngoại hòa bình và phát triển kinh tế."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'SAI. Bảo vệ Tổ quốc từ sớm, từ xa là kết hợp chặt chẽ giữa phát triển kinh tế – xã hội, củng cố quốc phòng toàn dân và chủ động đối ngoại hòa bình, thượng tôn luật pháp quốc tế.'
  }
];
