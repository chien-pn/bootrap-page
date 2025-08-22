class News {
  constructor(
    title,
    imageUrl,
    headerContent,
    content,
    type,
    createdAt,
    position,
    logoNewsAgency
  ) {
    this.title = title;
    this.imageUrl = imageUrl;
    this.headerContent = headerContent;
    this.content = content;
    this.type = type;
    this.createdAt = createdAt;
    this.position = position;
    this.logoNewsAgency = logoNewsAgency;
    this.mediaNews = [];
  }

  addMediaNews(mediaNews) {
    this.mediaNews.push(mediaNews);
  }
  // Phương thức thêm MediaNews vào list
  addMediaNews(mediaNews) {
    this.mediaNews.push(mediaNews);
  }

  // Phương thức xóa MediaNews khỏi list
  removeMediaNews(mediaNewsId) {
    this.mediaNews = this.mediaNews.filter((media) => media.id !== mediaNewsId);
  }

  // Phương thức lấy tất cả MediaNews
  getAllMediaNews() {
    return this.mediaNews;
  }

  // Phương thức lấy MediaNews theo position
  getMediaNewsByPosition(position) {
    return this.mediaNews.filter((media) => media.position === position);
  }
}

class MediaNews {
  constructor(id, idNews, title, position, imageUrl, createdAt) {
    this.id = id;
    this.idNews = idNews;
    this.title = title;
    this.imageUrl = imageUrl;
    this.createdAt = createdAt;
    this.position = position;
  }
}

const sampleData = () => {
  const news1 = new News(
    "Trường đại học Trà Vinh thực hiện nhiều chính sách hỗ trợ sinh viên",
    "css/image/image_tansinh.jpg",
    "Ngày 22/8, thông tin từ Trường đại học Trà Vinh, tỉnh Vĩnh Long cho biết, nhà trường sẽ triển khai nhiều chính sách hỗ trợ tân sinh viên năm học 2025-2026 nhằm giảm gánh nặng tài chính, khích lệ các em nỗ lực trong học tập.",
    "Theo đó, tân sinh viên đạt thành tích xuất sắc trong kỳ tuyển sinh năm nay được nhà trường xét cấp tiền thưởng từ 7-10 triệu đồng. Miễn 100% học phí cho sinh viên ngành biểu diễn nhạc cụ truyền thống và cấp sinh hoạt phí 450.000 đồng/tháng; giảm 30% học phí toàn khóa học cho sinh viên ngành văn hóa học, ngành âm nhạc học và ngành ngôn ngữ Khmer.\nĐồng thời, nhà trường còn cấp học bổng tương đương 50% học phí toàn khóa học dành cho sinh viên nữ theo học các nhóm ngành kỹ thuật công nghệ: Kỹ thuật xây dựng công trình giao thông, Công nghệ kỹ thuật công trình xây dựng, Công nghệ kỹ thuật cơ khí, Công nghệ kỹ thuật điện-điện tử, Công nghệ kỹ thuật điều khiển và tự động hóa, Công nghệ kỹ thuật ô-tô… Cấp học bổng tương đương 30% học phí toàn khóa học dành cho sinh viên nữ theo học ngành hóa học ứng dụng.\nTừ khóa tuyển sinh hệ chính quy năm 2025, nhà trường thực hiện cấp học bổng 100% học phí năm nhất cho sinh viên các ngành: Bảo vệ thực vật; Công nghệ kỹ thuật hóa học; Công tác xã hội; Hóa dược; Kỹ thuật xây dựng công trình giao thông; Y tế công cộng; Công nghệ sinh học; Chính trị học; Trí tuệ nhân tạo; Cơ điện tử và Kỹ thuật môi trường.\nCấp học bổng tương đương 50% học phí cho sinh viên tham gia học chương trình đào tạo ngành quản trị kinh doanh và công nghệ thông tin (Chương trình tích hợp tiếng Anh). Thời gian cấp học bổng tính từ thời điểm vào học chương trình này từ đầu học kỳ II (không tính học kỳ đầu học tiếng Anh) của khóa học.\nTừ năm 2021 đến nay, Trường đại học Trà Vinh thực hiện chính sách miễn giảm học phí, hỗ trợ kinh phí mua sắm phương tiện, đồ dùng học tập, trợ cấp xã hội, học bổng khuyến khích học tập cho trên 13.110 lượt sinh viên, với tổng trị giá hơn 60,7 tỷ đồng. Ngoài ra, cùng nhiều suất học bổng tài trợ từ các tổ chức, cá nhân, doanh nghiệp dành cho sinh viên vượt khó trong học tập.",
    "1",
    "19/8/2025 11:00:00",
    4,
    "css/image/logo_nhandan.webp"
  );

  const news2 = new News(
    "Bị 2 thanh niên tông trực diện, sức khỏe Đại úy Lê Đình Công hiện ra sao?",
    "css/image/image_giao_thong_1.jpg",
    "GDP quý 3 tăng 7.4% so với cùn(VTC News) - Đại úy Lê Đình Công bị hai thanh niên tông xe trực diện khi làm nhiệm vụ, dẫn đến chấn thương sọ não, gãy xương hàm, mũi và tay.",
    "Sáng 22/8, Công an TP Hà Nội thông tin về vụ việc hai thanh niên lái xe máy tốc độ cao, không chấp hành hiệu lệnh dừng xe và lao thẳng vào cán bộ cảnh sát cơ động đang làm nhiệm vụ bảo vệ buổi hợp luyện kỷ niệm 80 năm Cách mạng Tháng Tám và Quốc khánh 2/9.\nKhoảng 20h10 ngày 21/8, Nguyễn Bá Hoài Nam và Nguyễn Văn Quân (cùng sinh năm 2007, trú tại huyện Phúc Thọ, Hà Nội) điều khiển xe máy trên đường Nghi Tàm hướng về Âu Cơ, bất chấp tuyến đường đang bị cấm để phục vụ công tác diễu binh.\nKhi đến khu vực trước số nhà 336A Nghi Tàm, tổ công tác của Công an TP Hà Nội phát hiện hai thanh niên có dấu hiệu gây nguy hiểm cho đội hình diễu hành và người dân xung quanh nên ra hiệu lệnh dừng xe. Tuy nhiên, cả hai không chấp hành mà tăng tốc, tông trực diện vào Đại úy Lê Đình Công – cán bộ Phòng Cảnh sát cơ động.\nCú đâm mạnh khiến Đại úy Công và hai thanh niên ngã xuống đường, được đưa đi cấp cứu ngay sau đó. Đại úy Công được chẩn đoán chấn thương sọ não, gãy xương mũi, hàm và tay trái. Hiện sức khỏe của Đại úy Công đã ổn định, có thể nói chuyện nhẹ nhàng.\nCông an TP Hà Nội nhận định hành vi của hai thanh niên là đặc biệt nguy hiểm, thể hiện sự manh động, coi thường pháp luật và đe dọa trực tiếp đến tính mạng cán bộ đang làm nhiệm vụ trong thời điểm diễn ra sự kiện chính trị trọng đại của đất nước.\nGiám đốc Công an thành phố đã chỉ đạo các đơn vị liên quan nhanh chóng thực hiện chế độ, chính sách với cán bộ bị thương, đồng thời khẩn trương điều tra, xử lý nghiêm vụ việc để răn đe và phòng ngừa hành vi tương tự.",
    "2",
    "22/8/2025 11:00:00",
    1,
    "css/image/logo_vtcnew.png"
  );

  const news3 = new News(
    "Xe buýt va chạm xe máy, nữ sinh đại học tử vong thương tâm",
    "css/image/image_giao_thong_2.jpg",
    "(CAO) Đến trưa 22-8, lực lượng nghiệp vụ Công an TPHCM đã khám nghiệm xong hiện trường vụ tai nạn giao thông giữa xe buýt và xe máy làm một nữ sinh tử vong.",
    "Hơn 6 giờ cùng ngày, cô gái điều khiển xe máy biển số 63B3-334.19 trên đường Đỗ Mười, theo hướng ngã tư An Sương đi Thủ Đức.\nKhi gần đến giao lộ Tô Ngọc Vân, phường Thới An, TPHCM đã xảy ra va chạm với xe buýt tuyến 32 (BX Miền Tây – BX ngã tư Ga) chạy cùng chiều.\nVa chạm làm cô gái ngã xuống đường, bị xe buýt cán tử vong tại chỗ.\nNhận tin báo, Công an đến điều tiết giao thông, khám nghiệm hiện trường.\nNạn nhân tên T, là sinh viên năm 3 một trường Đại học tại TPHCM.\nẢnh hưởng vụ tai nạn làm giao thông qua khu vực gặp khó khăn. Nguyên nhân đang được điều tra.",
    "2",
    "22/8/2025 11:00:00",
    1,
    "css/image/logo_congan.png"
  );
  const news4 = new News(
    "Cao điểm lễ 2/9: Sân bay Tân Sơn Nhất 'căng mình' phục vụ 730 chuyến/ngày",
    "css/image/image_giao_thong_3.jpg",
    "Trong bốn ngày lễ 2/9, sân bay Tân Sơn Nhất dự kiến phục vụ hơn 125.000 khách/ngày, cao điểm đạt 130.000. Các chuyến nội địa được phân bổ sang ga T3 để giảm tải.",
    "Theo thông tin từ Cảng Hàng không Quốc tế Tân Sơn Nhất, từ ngày 30/8 đến 2/9, sân bay dự kiến có khoảng 730 chuyến bay đi và đến mỗi ngày, tăng khoảng 6% so với hiện tại.\nTrong đó, các chặng bay nội địa chiếm phần lớn với 430 chuyến. Lượng khách dự kiến đạt 125.000 lượt mỗi ngày, bao gồm 75.000 khách nội địa và 50.000 khách quốc tế. Đặc biệt, hai ngày cao điểm nhất là 30/8 (khách đi nội địa) và 2/9 (khách đến nội địa), sân bay có thể phục vụ tới 130.000 hành khách, mức kỷ lục trong đợt lễ này.Để chuẩn bị cho tình trạng quá tải, Cảng hàng không Tân Sơn Nhất đã hoàn tất việc chuyển đổi các chuyến bay nội địa của các hãng Vietnam Airlines, Pacific Airlines, Vasco, Bamboo Airways và Vietravel Airlines sang khai thác tại Nhà ga T3. Việc phân bổ này nhằm giảm áp lực cho nhà ga T1, vốn đang phục vụ các chuyến bay của Vietjet Air.\nCảng hàng không Tân Sơn Nhất khuyến cáo hành khách nên chủ động đến sân bay sớm ít nhất hai giờ đối với chuyến bay nội địa và ba giờ đối với chuyến bay quốc tế. Hành khách nên kiểm tra kỹ thông tin nhà ga trên vé để di chuyển đúng, đồng thời tận dụng các dịch vụ check-in trực tuyến, kiosk tự động để tiết kiệm thời gian. Sân bay cũng khuyến khích người dân hạn chế đưa tiễn đông người nhằm giảm áp lực giao thông.Với sự chuẩn bị kỹ lưỡng này, Cảng hàng không Quốc tế Tân Sơn Nhất cam kết phối hợp chặt chẽ với các đơn vị liên quan để đảm bảo hoạt động khai thác an toàn, liên tục và thông suốt, phục vụ hành khách một cách chu đáo và thuận tiện nhất trong dịp lễ.",
    "2",
    "22/8/2025 11:00:00",
    3,
    "css/image/logo_dulich.png"
  );
  const news5 = new News(
    "Đi tuyến xe buýt nào để đi xem diễu binh, diễu hành A80?",
    "css/image/image_giao_thong_4.jpg",
    "(VTC News) - Hệ thống xe buýt Hà Nội có nhiều tuyến đi qua các đường phố gần khu vực diễn ra sự kiện A80 - lễ diễu binh, diễu hành kỷ niệm 80 năm Quốc khánh 2/9.",
    "Lễ diễu binh, diễu hành kỷ niệm 80 năm Quốc khánh 2/9 sẽ bắt đầu từ 6h30 ngày 2/9 (trước đó là sự kiện Tổng hợp luyện lần 1 từ 20h ngày 21/8 và Tổng hợp luyện lần 2 từ 20h ngày 24/8; Sơ duyệt từ 20h ngày 27/8 và Tổng duyệt từ 6h30 ngày 30/8).\nTrung tâm Quản lý và Điều hành giao thông TP Hà Nội (Tramoc) vừa có văn bản hỏa tốc gửi các đơn vị vận tải hành khách như xe buýt, đường sắt đô thị về việc dừng, điều chỉnh nhiều tuyến buýt để phục vụ tổng hợp luyện và sơ duyệt cho sự kiện diễu binh diễu hành A80. Hệ thống xe buýt Hà Nội có nhiều tuyến đi qua các đường phố gần khu vực diễu binh diễu hành A80:\n- Phố Nguyễn Thái Học: Có tới 13 tuyến xe buýt đi qua, bao gồm 02, 22A, 23, 32, 38, 50, 99, BRT01...\n- Đường Hoàng Diệu: Có 5 tuyến buýt, xuống tại điểm dừng Tượng đài Bắc Sơn.\n- Phố Liễu Giai và đường Văn Cao: Có các tuyến 09A, E05, 144.\nDo phân luồng giao thông, lộ trình một số tuyến xe buýt có thể sẽ được tạm thời điều chỉnh và không được phép đi vào các tuyến phố trung tâm nơi có đoàn diễu binh diễu hành đi qua trong thời gian diễn ra đại lễ.\nTrong sự kiện tổng hợp luyện diễn ra ngày 21/8, Trung tâm Quản lý và Điều hành giao thông TP Hà Nội ra thông báo, từ 11h ngày 21/8/2025, dừng hoạt động 19 tuyến xe buýt kể từ thời điểm phân luồng giao thông phục vụ buổi tổng hợp luyện lần 1. Các tuyến buýt dừng hoạt động bao gồm các tuyến có số hiệu: 24, 23, 31, 38, Citytour 01, 09B, 34, 55, 41, 146, Citytour 03, 159, 144, E05, E07, E08, 43TC, Eli, Citytour 02.\nTrung tâm thực hiện điều chỉnh lộ trình đối với 56 tuyến buýt, kể cả tuyến buýt nhanh BRT trong thời gian phân luồng giao thông phục vụ buổi tổng hợp luyện lần thứ nhất. Điều chỉnh điểm đầu cuối kết hợp điều chỉnh lộ trình với trên 20 tuyến buýt khác theo phương án phân luồng giao thông.\nĐối với hai tuyến đường sắt đô thị là Cát Linh - Hà Đông, Nhổn - ga Hà Nội, Trung tâm quản lý và điều hành giao thông thành phố Hà Nội đề nghị Công ty TNHH MTV đường sắt Hà Nội tổ chức kéo dài thời gian hoạt động cả hai tuyến đến 24h, nghĩa là kéo dài hoạt động thêm 2 giờ so với thông thường, với giãn cách 10 phút/lượt theo phương án chạy tàu đã thống nhất. Riêng ngày 1/9 hoạt động xuyên đêm.\nĐể có thể theo dõi sự kiện A80 một cách thuận tiện nhất, hãy thường xuyên cập nhật thông tin, thông báo mới nhất từ Trung tâm Quản lý và Điều hành giao thông TP Hà Nội, Tổng Công ty Vận tải Hà Nội (Transerco), kênh FM90 và trang web của Đài Phát thanh và Truyền hình Hà Nội.",
    "2",
    new Date(),
    3,
    "css/image/logo_vtcnew.png"
  );
  const news16 = new News(
    "TP.HCM mở rộng vạch mắt võng tại 12 giao lộ: Giải pháp giảm kẹt xe, tăng hiệu quả rẽ phải",
    "css/image/image_giaothong_5.webp",
    "",
    "Việc kẻ vạch mắt võng cho làn rẽ phải liên tục tại các giao lộ lớn ở TP.HCM bước đầu phát huy hiệu quả, giúp giảm ùn tắc và cải thiện ý thức lưu thông. Hiện thành phố đã triển khai tại 12 điểm và sẽ tiếp tục mở rộng.\nNhiều tháng qua, người dân tại TP.HCM khi di chuyển trên đường đã dần quen thuộc với hình ảnh vạch mắt võng được kẻ bài bản ở nhiều giao lộ, cho phép phương tiện rẽ phải liên tục. Ngoài các giao lộ đã thí điểm trước đó như: Điện Biên Phủ - Cách Mạng Tháng Tám, Lê Duẩn - Tôn Đức Thắng, những ngày gần đây, loạt giao lộ khác như 3/2 - Thành Thái, Trương Định - Nguyễn Thị Minh Khai... cũng đã được kẻ vạch này.\nTheo ghi nhận của PV Báo Xây dựng, tại các khu vực có kẻ vạch mắt võng, tình hình giao thông trở nên thông suốt và ổn định hơn. Người dân dần chủ động điều chỉnh hướng di chuyển, nhường lối cho phương tiện rẽ phải liên tục. Hình ảnh dòng xe xếp hàng gọn gàng bên trái, để lại khoảng trống thông thoáng cho xe rẽ phải đã dần thay thế tình trạng lộn xộn, chen chúc trước kia.\mAnh Nguyễn Văn Khải (ngụ phường Hoà Hưng, quận 10 cũ) chia sẻ, thông thường vào giờ cao điểm, nhiều tuyến đường luôn chật cứng phương tiện, không ít người dừng đèn đỏ đã chắn luôn lối rẽ phải khiến những người có nhu cầu phải chờ đợi lâu, phương tiện dồn lại, càng gây kẹt xe hơn.\n\"Tôi để ý một số giao lộ có lối cho xe rẽ phải liên tục khá hiệu quả. Thời gian đầu còn nhiều người lúng túng, chưa biết quy định của vạch này nhưng sau đó đã cải thiện. Hầu hết người dân đều chủ động tránh vạch này, những ai dừng xe trên vạch cũng sẽ được người khác nhắc nhở để xe phía sau có thể rẽ phải\", anh Khải nói.\nCùng chung ý kiến, chị Thu Hằng (phường Vườn Lài, quận 3 cũ) nhận xét: \"Tôi thấy việc kẻ vạch mắt võng rất hợp lý, vừa giúp người đi rẽ phải không bị kẹt, vừa khiến dòng xe thẳng ổn định hơn. Người dân nhìn vào vạch cũng dễ dàng biết được mình nên đứng đâu, nhường như thế nào. Giờ đi ngang những giao lộ này, tôi thấy ít còn cảnh cự cãi hay bóp còi inh ỏi như trước\".\nThực tế cho thấy, biện pháp tổ chức giao thông này không chỉ giải quyết được tình trạng ùn ứ cục bộ mà còn góp phần hình thành thói quen giao thông văn minh, kỷ luật hơn cho người dân TP.HCM. Việc triển khai đồng bộ ở nhiều giao lộ giúp thành phố tạo thêm những \"điểm sáng\" trong quản lý, điều tiết hạ tầng giao thông đô thị.\n",
    "2",
    new Date(),
    3,
    "css/image/logo_xaydung.png"
  );
  const news6 = new News(
    "Tổng Bí thư trực tiếp trao huy hiệu đảng và những thẻ đảng mẫu mới đầu tiên",
    "css/image/image_content_1.webp",
    "(Dân trí) - Cùng với việc trao các huy hiệu Đảng cho 15 đảng viên, Tổng Bí thư cũng trao thẻ đảng mẫu mới cho 42 đảng viên nguyên là lãnh đạo Đảng, Nhà nước, MTTQ Việt Nam, các tổ chức chính trị - xã hội.",
    "Dân trí",
    "4",
    "19/8/2025 11:00:00",
    0,
    "css/image/logo_danchi.webp"
  );
  const news7 = new News(
    "Tổng Bí thư: “Diễu binh 2/9 sẽ giới thiệu sức mạnh của lực lượng vũ trang”",
    "css/image/image_content_2.webp",
    "(Dân trí) - Tổng Bí thư Tô Lâm cho biết cả quân đội và công an đều được tổ chức lại theo hướng tinh, gọn, mạnh. Và cuộc diễu binh ngày 2/9 tới sẽ giới thiệu một phần sức mạnh của lực lượng vũ trang nhân dân.",
    "Dân trí",
    "4",
    "19/8/2025 11:00:00",
    0,
    "css/image/logo_danchi.webp"
  );
  const news8 = new News(
    "Người đàn ông chạy bộ xuyên Việt từ TPHCM ra Hà Nội mừng 2/9",
    "css/image/image_content_3.webp",
    "(Dân trí) - Để chào mừng kỷ niệm 80 năm ngày Quốc Khánh 2/9, anh Nguyễn Văn Long (TPHCM) bắt đầu một hành trình đặc biệt: Chạy bộ một mình từ TPHCM ra Hà Nội.",
    "Dân trí",
    "4",
    "19/8/2025 11:00:00",
    2,
    "css/image/logo_danchi.webp"
  );
  const news9 = new News(
    "Gắn biển ngôi nhà nơi Chủ tịch Hồ Chí Minh viết Bản Tuyên ngôn độc lập",
    "css/image/image_content_4.webp",
    '(Dân trí) - Ngôi nhà 48 Hàng Ngang là "địa chỉ đỏ" giữa lòng Hà Nội. Tại căn phòng nhỏ tầng hai của ngôi nhà, Chủ tịch Hồ Chí Minh đã viết Bản Tuyên ngôn độc lập khai sinh ra nước Việt Nam Dân chủ Cộng hòa.',
    "Dân trí",
    "4",
    "19/8/2025 11:00:00",
    1,
    "css/image/logo_danchi.webp"
  );
  const news10 = new News(
    "Công an nhân dân Việt Nam - 80 năm xây dựng, chiến đấu và trưởng thành",
    "css/image/image_content_5.webp",
    "Lực lượng Công an nhân dân đã đề xuất với Đảng, Quốc hội, Chính phủ nhiều giải pháp hoàn thiện thể chế, chính sách, pháp luật quan trọng về bảo vệ an ninh quốc gia, bảo đảm trật tự an toàn xã hội...",
    "Chính trị",
    "5",
    "19/8/2025 11:00:00",
    0,
    "css/image/logo_danchi.webp"
  );
  const news11 = new News(
    "Phát huy bài học của Cách mạng Tháng Tám - Vững bước vào Kỷ nguyên mới",
    "css/image/image_content_6.webp",
    "Kỷ niệm Ngày Quốc khánh là dịp nhìn lại và phát huy những bài học của cuộc Cách mạng Tháng Tám, vững bước vào Kỷ nguyên mới - Kỷ nguyên vươn mình của dân tộc.",
    "Chính trị",
    "5",
    "19/8/2025 11:00:00",
    1,
    "css/image/logo_danchi.webp"
  );
  const news12 = new News(
    '"Sau thành quả sắp xếp bộ máy là những bữa cơm lùa vội, bao đêm không ngủ"',
    "css/image/image_content_7.webp",
    'Phó Thủ tướng Thường trực Nguyễn Hòa Bình khẳng định thành quả của cuộc cách mạng sắp xếp bộ máy thể hiện nỗ lực vượt bậc của "người Nội vụ" với bao trăn trở, những bữa cơm vội và bao đêm thức trắng.',
    '(Dân trí) - Phó Thủ tướng Thường trực Nguyễn Hòa Bình khẳng định thành quả của cuộc cách mạng sắp xếp bộ máy thể hiện nỗ lực vượt bậc của "người Nội vụ" với bao trăn trở, những bữa cơm vội và bao đêm thức trắng.\nỦy viên Bộ Chính trị, Phó Bí thư Thường trực Đảng ủy, Phó Thủ tướng Thường trực Chính phủ Nguyễn Hòa Bình nêu nhận định này tại Đại hội đại biểu Đảng bộ Bộ Nội vụ lần thứ I, nhiệm kỳ 2025-2030, diễn ra chiều 18/8.\n\nNhiệm kỳ mang dấu ấn lịch sử, kiến tạo lại giang sơn',
    "5",
    "19/8/2025 11:00:00",
    2,
    "css/image/logo_danchi.webp"
  );
  const news13 = new News(
    "Bộ Công an khai trương Trung tâm dữ liệu quốc gia lớn hàng đầu Đông Nam Á",
    "css/image/image_content_8.webp",
    "Trung tâm dữ liệu quốc gia số 1 được xây dựng trên khu đất rộng 20ha, nằm trong Khu Công nghệ cao Hòa Lạc (Hà Nội). Đây là một trong những trung tâm dữ liệu lớn nhất Đông Nam Á.",
    '(Dân trí) - Trung tâm dữ liệu quốc gia số 1 được xây dựng trên khu đất rộng 20ha, nằm trong Khu Công nghệ cao Hòa Lạc (Hà Nội). Đây là một trong những trung tâm dữ liệu lớn nhất Đông Nam Á.\n"Trái tim" của chuyển đổi số, "bộ não" của kỷ nguyên vươn mình\nChiều 18/8, Bộ Công an tổ chức khai trương trụ sở Trung tâm dữ liệu quốc gia số 1 và đưa vào vận hành chính thức hệ thống Cơ sở dữ liệu tại Trung tâm dữ liệu quốc gia.\nTheo Bộ Công an, Trung tâm dữ liệu quốc gia được coi là "trái tim" của chuyển đổi số, "bộ não" của kỷ nguyên vươn mình, thịnh vượng. Các công trình của Trung tâm dữ liệu quốc gia số 1 được xây dựng đảm bảo các tiêu chuẩn trong nước và quốc tế, an ninh an toàn mức độ cao nhất; tiêu chuẩn về bảo vệ môi trường, năng lượng xanh...',
    "5",
    "19/8/2025 11:00:00",
    2,
    "css/image/logo_danchi.webp"
  );
  const news14 = new News(
    "Quốc vương Bhutan và Hoàng hậu đến Hà Nội, bắt đầu chuyến thăm Việt Nam",
    "css/image/image_content_9.webp",
    "Chiều 18/8, Quốc vương Bhutan Jigme Khesar Namgyel Wangchuck và Hoàng hậu Jetsun Pema Wangchuck đã đến Hà Nội, bắt đầu thăm cấp Nhà nước tới Việt Nam.",
    "Chính trị",
    "5",
    "19/8/2025 11:00:00",
    2,
    "css/image/logo_danchi.webp"
  );
  const news15 = new News(
    "Kỳ Đại hội Đảng mở ra chặng đường phát triển mới của Bộ Nội vụ",
    "css/image/image_content_10.webp",
    "Đại hội đại biểu Đảng bộ Bộ Nội vụ lần thứ I, nhiệm kỳ 2025-2030 mở ra chặng đường phát triển mới, đóng góp vào quá trình thực hiện các mục tiêu phát triển đất nước đến năm 2030.",
    "Chính trị",
    "5",
    "19/8/2025 11:00:00",
    0,
    "css/image/logo_danchi.webp"
  );

  return [
    news1,
    news2,
    news3,
    news4,
    news5,
    news6,
    news7,
    news8,
    news9,
    news10,
    news11,
    news12,
    news13,
    news14,
    news15,
    news16
  ];
};
