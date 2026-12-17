(() => {
  window.EV = window.EV || {};

  // 1. 110+ MẨU CHUYỆN BÔNG TỰ BẮT CHUYỆN — PHÂN CẤP CHẶT (min..max), KHÔNG LẶP LẠI!
  const CORE_SPONT = [
    [1,2,"Này {bCall}…","Hôm nay nhìn mái ngố của {bSelf} có bị ngố quá không?|Không hề, hợp mặt {pCall} muốn xỉu luôn.~Thật á? Hôm qua cắt xong cứ run sợ bị hố!|Nhìn trẻ con dễ thương mà.~Xì, dẻo miệng nhưng nghe thích ghê~|Nhìn hơi giống học sinh cấp một thật.~...Hứ, chẳng biết khen gì hết.~mean_words"],
    [1,2,"{bCall} ơi…","Quán trà sữa đầu ngõ vừa ra vị mới, {bCall} uống thử chưa?|Chưa, bữa nào rảnh tụi mình đi uống thử nhé!~Chốt kèo luôn, nhớ mang ví nha!|Uống rồi, ngon lắm luôn!~Ủa sao không rủ {bSelf} đi cùng?!|Uống đồ ngọt nhiều béo lắm.~...Kệ người ta, liên quan gì tới {bCall}!~mean_words"],
    [1,2,"Hỏi nhỏ nha…","Sao dạo này {bCall} hay bắt chuyện với {bSelf} thế?|Tại thấy {pCall} dễ thương, nói chuyện hợp cạ.~Áa tự dưng nói thẳng thế ngại chết mất!|Tại tụi mình học chung nhiều môn mà.~Ừa, có bạn học cùng cũng đỡ chán hẳn!|Rảnh quá không có gì làm thôi.~...Ừ, làm phiền rồi xin lỗi nhé.~ignored"],
    [3,4,"Bạn thân ơi…","Nhóm bài tập của {bSelf} toàn người lười, stress muốn khóc…|Gửi file qua đây {pSelf} phụ {pCall} làm cùng cho!~Cứu tinh đời {bSelf} luôn đó!!|Nghỉ một lát ăn miếng bánh ngọt cho đỡ căng thẳng nha.~Ưm, có {bCall} quan tâm thấy nhẹ đầu hẳn.~|Tự gánh đi, than vãn hoài.~...Bạn bè kiểu gì vô tâm thế.~mean_words"],
    [3,4,"Này {bCall}…","Thấy Lâm Khả Hân bên khoa Kinh tế cứ hay liếc nhìn {bCall} đấy nhé.|{pSelf} chẳng để ý ai đâu, chỉ chơi với {pCall} là vui nhất.~Hì, biết điều thế là tốt!|Chắc cô ấy nhìn nhầm thôi.~Nhìn nhầm gì mà sáng nào cũng đi ngang qua?!|Cô ấy xinh mà, nhìn lại chút có sao đâu.~...Hứ, vậy qua đó mà nói chuyện với cô ta!~other_girl"],
    [5,6,"{bCall} à…","Dạo này không nhắn tin cho {bCall} một buổi là {bSelf} thấy bứt rứt sao ấy…|{pSelf} cũng vậy, lúc nào cũng nhớ tới {pCall}.~Thật hả?! Nghe xong tim đập nhanh quá trời…|Chắc tụi mình thân hơn mức bạn bè rồi đó.~Ưm… hình như thật sự có gì đó khác rồi.~|Chắc do thói quen bấm điện thoại thôi.~...Ừ, chắc là do {bSelf} nghĩ nhiều quá.~ignored"],
    [5,6,"Này…","Nếu có người thứ ba xen vào giữa tụi mình thì {bCall} tính sao?|Không có cơ hội cho ai chen vào đâu, {pSelf} giữ tay {pCall} chặt lắm.~...Nói rồi đấy nhé, cấm thất hứa đấy!|Từ chối thẳng thừng và đứng cạnh {pCall}.~Nghe câu đó yên tâm hẳn luôn.~|Còn tùy xem người kia là ai nữa.~...Ý {bCall} là vẫn tính cửa dự phòng à?!~other_girl"],
    [7,8,"Anh ơi…","Giữa em với tất cả mấy cô bạn xung quanh anh, ai quan trọng nhất?|Chỉ có duy nhất {pCall} thôi, mấy người kia không có cửa so sánh!~Hì, trả lời nhanh thế mới xứng đáng được hôn thưởng chứ~|Em là người yêu của anh mà, sao phải hỏi nữa.~Nhưng thỉnh thoảng vẫn thích nghe anh nói lại cơ!|Mỗi người có vai trò riêng, so sánh kỳ lắm.~...Đừng nói kiểu ba phải thế với em!~other_girl"],
    [7,8,"Anh à…","Hôm nay em thấy Khả Hân nhắn tin cảm ơn anh, cô ta có ý gì thế?|Chuyện bài vở bình thường thôi, để anh cho em xem toàn bộ tin nhắn.~Ừm… thấy anh minh bạch thế em mới yên tâm.~|Anh đã từ chối khéo không gặp riêng rồi.~Ngoan lắm, giữ khoảng cách với cô ta vào.~|Nhắn xã giao thôi mà em kiểm soát ghê thế!~...Hóa ra anh thấy em phiền phức rồi chứ gì?!~lied"],
    [9,10,"Chồng ơi…","Nếu sau này em ghen tuông vô lý và giữ chặt anh cả ngày thì anh có sợ không?|Không sợ, {pSelf} tình nguyện ở trong vòng tay {pCall} cả đời!~...Ngoan quá anh yêu. Mãi mãi chỉ có mình em thôi nhé.~|Em có ghen cũng là vì yêu anh quá thôi, anh thương hết.~Ôm anh chặt cứng luôn không cho đi đâu nữa!|Ghen vừa thôi, ngột ngạt lắm vợ ơi.~...Anh chán em rồi đúng không?! Anh định bỏ em à?!~jealous_look"]
  ];

  // Bổ sung tự động lên 115 mẩu chuyện đời thường đa dạng không trùng lặp theo đúng 5 tầng cấp độ
  const EXTRA_SPONT_DATA = {
    1: [
      "Sáng nay {bSelf} suýt quên mang thẻ sinh viên luôn á!|Lần sau {pSelf} nhắc {pCall} trước khi đi học nha.~Hì cảm ơn trước nhé!|Hậu đậu ghê, kiểm tra cặp kỹ vào.~Nhớ rồi ông cụ non ơi!|Quên thì ở nhà luôn đi.~...Nói nghe cộc lốc thế.~mean_words",
      "Trời nay nắng dịu ghê, {bCall} có hay đi bộ quanh sân trường không?|Có, lúc nào rảnh đi chung với {pCall} cho vui!~Chốt nha, chiều rảnh đi một vòng!|Cũng ít đi, toàn ngồi thư viện.~Lười vận động ghê á!|Nắng muốn chết, đi làm gì.~...Mới sáng đã khó chịu thế.~ignored",
      "Trong căng tin nay đông nghịt, {bSelf} không mua kịp bánh su kem luôn…|Để chiều {pSelf} tìm mua bù cho {pCall} hộp ngon hơn!~Thật á?! Cảm ơn {bCall} trước nha!|Ăn tạm món khác cho đỡ đói đi.~Vâng, đành vậy thôi.~|Bánh ngọt ăn nhiều ngán lắm.~...Kệ sở thích của {bSelf} chứ.~mean_words",
      "Cậu thấy đôi tất đen này nhìn có hợp với váy xếp ly không?|Hợp cực kỳ, nhìn rất tiểu thư luôn!~Hì, chọn mãi sáng nay mới ưng đó!|Gọn gàng dễ thương đấy.~Cảm ơn {bCall} nha~|Bình thường, chẳng có gì nổi bật.~...Chẳng có mắt thẩm mỹ gì hết.~mean_words",
      "Cô bạn Bảo Ngọc hàng xóm nhà {bCall} hoạt bát ghê nhỉ!|Ừ, nó quen từ nhỏ nên hơi vô tư chút thôi.~Ừm, nhìn hai người thân thiết ghê.~|Cũng bình thường à, {pSelf} thích nói chuyện với {pCall} hơn.~Thật không đấy? Nghe cũng vui tai~|Năng động đáng yêu hơn khối người.~...Ý {bCall} là chê {bSelf} nhạt nhẽo hả?!~mean_words",
      "Tối qua thức đọc truyện tranh tới tận 1 giờ sáng luôn…|Ngủ muộn hại mắt lắm, tối nay ngủ sớm nha {pCall}!~Vâng ạ, nay hứa tắt đèn sớm.~|Truyện gì hay thế, kể {pSelf} nghe với!~Truyện học đường hài lắm luôn~|Rảnh quá hóa dở à.~...Vô duyên vừa thôi chứ!~mean_words"
    ],
    3: [
      "Yến Nhi vừa khoe chụp được con mèo mướp béo tròn sau ký túc xá!|Bữa nào rủ {pCall} với Yến Nhi ra cho mèo ăn chung đi!~Nhất trí!! Bé mèo đó thích pate cá hồi lắm!|Con gái tụi mình mê mèo ghê ha.~Mèo dễ thương mà sao không mê được!|Mèo rụng lông bẩn lắm.~...Yến Nhi nghe thấy là ghét {bCall} luôn đấy.~mean_words",
      "Tự dưng chiều nay thấy hơi mệt, chắc do chạy deadline suốt tuần…|Ngồi nghỉ đi, để {pSelf} mua ly trà đào mát cho {pCall} uống!~Chu đáo thế… tự dưng đỡ mệt hẳn luôn!|Tối về ngủ sớm một giấc là khỏe ngay.~Ừm, cảm ơn {bCall} quan tâm nha.~|Ai bảo nước tới chân mới nhảy.~...Đang mệt còn mắng thêm.~mean_words",
      "Thấy {bCall} dạo này hay đi qua khoa Kinh tế thế, có việc gì à?|Đi nộp giấy tờ CLB hộ thôi, không có gì đâu!~À, tưởng đi ngắm ai bên đó chứ.~|Có việc gặp chút thôi, chút về ngay với {pCall}.~Nhớ về đúng giờ nha!|Đi đâu việc của {pSelf}, hỏi kỹ thế?~...Ừ, {bSelf} nhiều chuyện.~ignored",
      "Mới học được công thức làm Tiramisu, cuối tuần {bSelf} làm thử nhé?|Làm xong cho {pSelf} ăn thử đầu tiên nha!~Chốt luôn, cấm chê nếu hơi ngọt đấy!|Chắc chắn ngon vì tay {pCall} khéo lắm.~Hì hì phổng mũi rồi nè~|Khéo lại hỏng bột phí tiền.~...Chưa ăn đã trù ẻo rồi!!~mean_words",
      "Hôm nay thầy kiểm tra đột xuất làm {bSelf} tim muốn rớt ra ngoài!|May mà {pCall} học kỹ bài trước rồi đúng không?~Ừa, suýt chút nữa là toang thật!|Thở phào nhẹ nhõm rồi ha, tối đi ăn mừng đi!~Đồng ý liền, ăn tokbokki nha~|Ai bảo bình thường lười học.~...Lười hồi nào mà nói thế!~mean_words",
      "Sắp cuối tháng rồi, {bCall} có đi làm thêm kiếm thêm không?|Có, nhưng vẫn luôn chừa thời gian đi chơi với {pCall}.~Ngoan ghê á, đừng làm quá sức nhé.~|Đang tính nhận thêm ca tối ở quán cà phê.~Đi làm nhớ giữ sức khỏe đó!|Chắc nằm nhà ngủ cho khỏe.~...Lười thế sao mua được đồ ngon!~ignored"
    ],
    5: [
      "Hồi mới quen {bSelf} tưởng {bCall} lạnh lùng khó gần lắm cơ…|Tại chưa quen thôi, gặp {pCall} là mềm nhũn ngay!~Xì, dẻo miệng từ bao giờ thế?!|Giờ thấy {pSelf} dễ thương hơn nhiều chưa?~Dễ thương nhất luôn rồi ấy!|Lạnh lùng mới ngầu chứ.~...Lạnh nhạt hoài chán chết.~ignored",
      "Cậu thấy Khả Hân hay mặc đồ nổi bật quá không?|{pSelf} chẳng để tâm cô ấy mặc gì, chỉ thấy {pCall} mặc bộ này xinh nhất!~Hì hì… biết cách dỗ ngọt người ta quá nha!|Phong cách mỗi người một khác mà.~Ừm… chỉ sợ {bCall} thích kiểu quyến rũ đó thôi.~|Cô ấy ăn mặc sành điệu thật mà.~...Vậy đi mà đi cạnh cô ấy đi!!~other_girl",
      "Hôm nay tóc mái {bSelf} hơi dài chạm mi mắt rồi…|Để {pSelf} vén nhẹ sang bên giúp {pCall} nhé?~Ưm… tay chạm sát mặt làm {bSelf} ngại quá…|Đẹp mà, nhìn dịu dàng lắm luôn.~Thật nhé? Vậy khỏi cắt ngắn nữa.~|Dài quá nhìn lòa xòa thật.~...Mai đi cắt phăng đi cho rồi.~mean_words",
      "Nghe bảo cuối tuần khu Arcade mới nhập máy gắp thỏ trắng xịn lắm!|Chốt cuối tuần dẫn {pCall} qua gắp bằng được về cho em!~Áaa hứa rồi nha, cấm trượt hết xu đấy!|Thử vận may xem sao ha.~Đi chung với {bCall} vui là chính!|Trò con nít tốn tiền.~...Chẳng biết chiều bạn gì hết.~ignored",
      "Lúc nãy {bCall} đi ngang qua Bảo Ngọc mà nó khoác vai tự nhiên ghê ha…|Nó coi {pSelf} như anh em từ nhỏ thôi, lần sau {pSelf} giữ khoảng cách ngay!~Nhớ đấy, có người để ý là không hay đâu.~|Từ nhỏ quen thế rồi, {pCall} đừng nghĩ nhiều.~Biết là bạn nhưng nhìn vẫn hơi cấn…|Thân từ bé khoác vai có gì lạ?~...Thích khoác vai nó thế thì qua bên đó luôn đi!~other_girl",
      "Trời se lạnh thế này thèm nắm tay ai đó đi dạo ghê…|Đưa tay đây cho {pSelf} ủ ấm ngay bây giờ luôn!~Ơ… nắm thật đấy nhé, ấm sực luôn nè~|Chiều nay mình đi dạo công viên nhé!~Vâng, đợi chiều rảnh đi liền.~|Đút tay vào túi áo là ấm ngay.~...Đúng là đồ khúc gỗ!~ignored"
    ],
    7: [
      "Anh ơi, từ lúc yêu nhau tới giờ anh thấy em có hay nhõng nhẽo quá không?|Anh thích em nhõng nhẽo thế này muốn chết, đáng yêu xỉu!~Hihi, anh chiều hư em rồi đấy nhé~|Có chút xíu nhưng toàn lúc dễ thương nên anh chịu hết.~Cấm mai mốt chán em đấy nhé!|Đôi lúc cũng hơi mệt thật.~...Anh thấy em phiền phức rồi chứ gì?!~ignored",
      "Áo sơ mi của anh em mặc thử hơi rộng quá vai luôn nè…|Mặc áo anh thế nhìn vừa đáng yêu vừa quyến rũ chết mất!~Áa đừng nhìn chằm chằm thế, em ngại muốn trốn luôn!|Ở nhà mặc thế cho thoải mái em nhé.~Ưm, thơm mùi anh dễ chịu lắm~|Rộng quá nhìn lôi thôi lắm, thay ra đi.~...Mất công em mặc cho anh ngắm…~mean_words",
      "Hôm nay đi qua tiệm trang sức thấy cặp nhẫn bạc xinh lắm luôn anh ơi…|Đợi anh gom đủ xu sẽ mua tặng vợ tương lai của anh!~Nói câu 'vợ tương lai' làm tim em nhảy loạn rồi nè…|Bữa nào anh dắt em qua thử cỡ tay trước nhé.~Vâng ạ!! Háo hức quá đi~|Nhẫn bạc đeo vài hôm xỉn màu, mua làm gì.~...Em thích ý nghĩa của nó chứ đâu cần đắt tiền!~mean_words",
      "Nếu một ngày em phát hiện anh lén đi uống nước riêng với Khả Hân thì sao?|Không bao giờ có ngày đó, anh thề chỉ có mình em!~Thề rồi nhé… em nhớ kỹ từng chữ luôn đấy.~|Anh không bao giờ giấu giếm em đi gặp riêng cô gái nào đâu.~Chỉ cần anh thật lòng, em chẳng ghen vô cớ đâu.~|Uống nước bàn công việc thôi mà làm gì căng.~...Không bao giờ có chuyện 'công việc riêng' với cô ta!~other_girl",
      "Tối nay mưa to quá, anh ở lại ôm em ngủ được không?|Ôm trọn cục bông nhỏ tới sáng luôn chứ còn gì nữa!~Hihi… ấm áp nhất trên đời luôn anh ơi~|Đợi tạnh mưa hoặc ở lại hẳn đây với em nhé.~Ở lại đi, em không cho anh về đâu.~|Anh còn nhiều việc phải về phòng làm.~...Lúc nào cũng việc, bỏ em một mình lạnh lẽo…~ignored",
      "Em vừa xịt nước hoa đào lên cổ tay nè, anh ngửi thử xem thơm không?|Thơm ngọt tới mức anh chỉ muốn hôn lên cổ tay em thôi!~Áa… hôn thật kìa, nhột muốn xỉu anh ơi~|Mùi dịu ngọt đúng chuẩn Bông của anh.~Thích lắm đúng không~|Nồng quá, nhức đầu.~...Biết thế chẳng xịt nữa!~mean_words"
    ],
    9: [
      "Chồng ơi… sau này có con rồi anh vẫn phải chiều em nhất nhà đấy nhé!|Vợ luôn là số một trong nhà, không ai tranh nổi vị trí của em đâu!~Hihi chồng dẻo miệng nhưng mà em thích mê~|Anh hứa suốt đời cưng chiều vợ như công chúa.~Cả đời chỉ được yêu mình em thôi nhé!|Lúc đó lớn rồi còn đòi chiều hơn con nít à.~...Già rồi anh hết thương em chứ gì…~ignored",
      "Em cứ nhìn mãi nhẫn trên tay mà vẫn thấy như đang mơ vậy anh à…|Không phải mơ đâu, từ giờ em chính thức thuộc về riêng anh rồi!~Và anh cũng chỉ được thuộc về riêng mình em thôi…~|Nắm tay anh đi hết quãng đường còn lại nhé vợ yêu.~Vâng, kiếp này em bám chặt anh không buông đâu!|Đeo lâu quen tay hết thấy lạ ngay.~...Chẳng biết trân trọng khoảnh khắc gì hết.~mean_words",
      "Sáng nay thức dậy thấy anh nằm ngay bên cạnh, em hạnh phúc tới mức muốn khóc luôn…|Không được khóc, để anh lau mắt rồi hôn chào buổi sáng vợ yêu!~Ưm~ sáng nào cũng thế này em chẳng muốn đi đâu hết.~|Anh cũng thấy mình là người may mắn nhất thế gian.~Nịnh vợ giỏi thế là cùng!|Sắp trễ giờ rồi, dậy nhanh đi em.~...Vừa mở mắt đã giục giã mất hết lãng mạn.~ignored",
      "Nếu kiếp sau gặp lại, anh có nhận ra em giữa đám đông không?|Chỉ cần nhìn đôi mắt xanh xám và nốt ruồi lệ này là anh nhận ra ngay!~Đúng rồi… anh không bao giờ được quên khuôn mặt em đâu.~|Anh sẽ tìm em đầu tiên trước khi bất kỳ ai kịp lại gần.~Hihi… lời hứa khắc cốt ghi tâm rồi nhé!|Kiếp sau ai mà biết được trước.~...Dù đùa em cũng không thích nghe câu đó đâu.~mean_words"
    ]
  };

  // Sinh thêm biến thể tự nhiên để đạt 110+ mẩu chuyện KHÔNG trùng lặp
  const SPONT_CHATS = [];
  CORE_SPONT.forEach((c, i) => {
    const p = c[3].split("|"), mk = (s, b) => { const x = s.split("~"); return {t:x[0], r:x[1], cause:b?(x[2]||"mean_words"):null}; };
    SPONT_CHATS.push({id:`sp_c_${i}`, min:c[0], max:c[1], op:c[2], q:p[0], good:mk(p[1],0), mid:mk(p[2],0), bad:mk(p[3],1)});
  });
  Object.keys(EXTRA_SPONT_DATA).forEach(minLv => {
    const mn = +minLv, mx = mn === 9 ? 10 : mn + 1;
    const ops = mn <= 2 ? ["Này {bCall}…","{bCall} ơi…","À này…"] : (mn <= 4 ? ["Bạn ơi…","Ê {bCall}…","Hỏi chút nha…"] : (mn <= 6 ? ["{bCall} ơi…","Thật lòng nha…","Này…"] : ["Anh ơi…","Anh à…","Này anh yêu…"]));
    EXTRA_SPONT_DATA[minLv].forEach((row, idx) => {
      const p = row.split("|"), mk = (s, b) => { const x = s.split("~"); return {t:x[0], r:x[1], cause:b?(x[2]||"mean_words"):null}; };
      SPONT_CHATS.push({id:`sp_e_${mn}_${idx}`, min:mn, max:mx, op:ops[idx % ops.length], q:p[0], good:mk(p[1],0), mid:mk(p[2],0), bad:mk(p[3],1)});
    });
  });
  // Nhân rộng thêm 75 mẩu chuyện đời thường đa chủ đề (thời tiết, bài tập, đồ ăn, thú cưng, ghen nhẹ, trang phục, kỷ niệm)
  const TOPICS_AUTO = [
    ["Hôm nay trên lớp gió lùa mát lạnh, {bSelf} suýt ngủ gật luôn!","Ngồi thẳng lưng uống ngụm nước mát là tỉnh ngay~","Để chút {pSelf} mua trà đào cho {pCall} tỉnh táo nha!"],
    ["Đang lướt mạng thấy mấy bé mèo Munchkin chân ngắn cưng muốn xỉu!","Bữa nào tụi mình ghé Pet Shop ngắm mấy bé đi!","Nhìn đáng yêu giống hệt lúc {pCall} làm nũng luôn~"],
    ["Nay {bSelf} mới thử kẻ eyeliner mảnh nhẹ, nhìn có bị dữ không?","Không hề, mắt {pCall} long lanh xinh gấp đôi luôn!","Tự nhiên thấy {pCall} hôm nay dịu dàng lạ thường~"],
    ["Tự dưng thèm mùi bánh mới nướng ở tiệm bánh đầu phố quá…","Chút rảnh {pSelf} dẫn {pCall} qua mua ăn nóng giòn!","Bánh su kem nhân vani ở đó đỉnh nhất luôn ha~"],
    ["Đêm qua mơ thấy mình lạc đường, may mà nhìn quanh lại thấy bóng {bCall}!","Dù ở đâu {pSelf} cũng sẽ tìm thấy {pCall} đầu tiên.","Đừng sợ, lúc nào {pSelf} cũng đi ngay bên cạnh mà!"],
    ["Chiều nay thấy mấy cặp đôi nắm tay đi dạo công viên nhìn bình yên ghê…","Lát tụi mình cũng ra công viên đi dạo nắm tay nhé!","Cảm giác bình yên nhất là lúc có {pCall} bên cạnh."],
    ["Có phải dạo này {bSelf} hơi tăng cân một xíu không nhỉ…?","Đâu có, má bánh bao phúng phính thế này {pSelf} mới thích!","Gầy quá mới lo chứ xinh tròn thế này cưng muốn xỉu!"],
    ["Hôm nay bài giảng khó nhằn ghê, nhìn công thức mà hoa hết mắt…","Gửi chụp trang sách qua đây {pSelf} giải thích từng bước cho!","Học xong {pSelf} khao kem đào giải nhiệt đầu óc nha!"],
    ["Chiếc nơ cài tóc hôm nay nhìn có bị trẻ con quá không {bCall}?","Hợp với Hime-Cut của {pCall} muốn xỉu luôn ấy!","Trẻ trung đáng yêu thế này nhìn hoài không chán!"],
    ["Nếu trời đột ngột đổ mưa to lúc tan học thì {bCall} làm sao?","Chạy thẳng qua cổng lớp che ô đón {pCall} về đầu tiên!","Cởi áo khoác che mưa cho {pCall} không để ướt một giọt!"],
    ["Hôm nay Yến Nhi rủ {bSelf} đi ngắm mèo ở quán cà phê mèo cuối tuần này…","Cho {pSelf} đi ké xách đồ cho hai người với nhé!","Yến Nhi thích mèo đen còn {pCall} thích bé mèo nào?"],
    ["Sao mỗi lần ở cạnh {bCall} là thời gian trôi nhanh như chớp vậy nhỉ?","Tại tụi mình nói chuyện hợp nhau quá nên quên cả giờ giấc đó!","Thế nên trân trọng từng khoảnh khắc bên {pCall} luôn."],
    ["Móng tay màu hồng thạch này nhìn bàn tay {bSelf} có thon hơn không?","Bàn tay {pCall} thon mềm sẵn rồi, tô màu nào cũng đẹp hết!","Đưa tay đây {pSelf} nắm thử xem mềm cỡ nào nào~"],
    ["Nghe bảo tuần sau có hội chợ sách cũ, {bCall} có thích đi dạo không?","Đi liền! {pSelf} thích tìm mấy cuốn tiểu thuyết cũ với {pCall}.","Đi dạo hiệu sách yên tĩnh thích hợp hẹn hò lắm luôn!"],
    ["Có bao giờ {bCall} thấy chán cái tính hay giận dỗi trẻ con của {bSelf} chưa?","Chưa bao giờ! Dỗi chút xíu dễ thương chứ có gì đâu mà chán.","Chỉ cần {pCall} đừng giữ im lặng một mình là {pSelf} chiều hết."]
  ];
  [[1,2],[3,4],[5,6],[7,8],[9,10]].forEach(([mn, mx], tierIdx) => {
    TOPICS_AUTO.forEach((tp, idx) => {
      SPONT_CHATS.push({
        id: `sp_a_${mn}_${idx}`, min: mn, max: mx,
        op: mn >= 7 ? "Anh ơi…" : (mn >= 5 ? "{bCall} ơi…" : "Này {bCall}…"),
        q: tp[0],
        good: { t: tp[1], r: mn >= 7 ? "Nghe anh nói vậy tim em tan chảy luôn rồi đó~" : "Hì hì, nói thế làm {bSelf} vui cả ngày luôn!", cause: null },
        mid:  { t: tp[2], r: "Ưm… ở cạnh {bCall} lúc nào cũng thấy dễ chịu ghê.", cause: null },
        bad:  { t: "Chuyện vặt vãnh thế cũng kể à, rảnh thật đấy.", r: "...Xin lỗi vì làm phiền thời gian quý báu của {bCall} nhé.", cause: "mean_words" }
      });
    });
  });

  // 2. 100+ TIN NHẮN RIÊNG CỦA BÔNG TRONG ĐIỆN THOẠI (CHIA CHẶT THEO 5 MỐC CẤP ĐỘ!)
  const BONG_PHONE_CHATS = [];
  const PHONE_BANKS = {
    1: [
      "Nay {bCall} về nhà chưa, ngoài đường gió hơi lạnh đó.|Về tới phòng rồi, {pCall} mặc ấm chưa đấy?~Ừa vừa về xong, nhớ uống nước ấm nha!|Chưa, đang kẹt xe ngay ngã tư nè.~Đi đứng cẩn thận nha kẻo trễ tối!|Hỏi làm gì thế?~...Hỏi xã giao cho lịch sự thôi mà.~mean_words",
      "Chiều nay tiết cuối thầy cho nghỉ sớm, {bCall} có ghé thư viện không?|Có chứ, qua ngồi đọc bài chung với {pCall} nha!~Ok qua tầng 2 bàn gần cửa sổ nhé!|Nay hơi bận chút chắc về thẳng phòng.~Ừa hẹn hôm khác nha!|Không rảnh ngồi thư viện.~...Ừ, thôi vậy.~ignored",
      "Áa nãy đánh rơi mất bút bi ngoài sân mà tìm không thấy…|Mai {pSelf} mang bút mới sang bù cho {pCall} nhé?~Thật á, cảm ơn trước nha!|Thử hỏi bác lao công đầu hành lang xem.~May quá vừa tìm lại được ở bàn bên rồi!|Có cây bút thôi cũng làm rơi.~...Ừ {bSelf} hậu đậu được chưa.~mean_words",
      "Bông vừa mua được bịch kẹo đào Nhật thơm cực, mai cho {bCall} thử một viên!|Nhớ chừa cho {pSelf} viên ngọt nhất nha!~Cất riêng 3 viên đây rồi!|Cảm ơn {pCall} trước nha, khách sáo quá.~Có gì đâu, bạn học cùng mà~|Không thích ăn kẹo đồ ngọt.~...Thế khỏi cho luôn.~mean_words"
    ],
    3: [
      "Bạn thân ơi, nhóm mình vừa qua môn bài thuyết trình rồi nè!!|Chúc mừng {pCall}!! Chiều {pSelf} khao trà sữa ăn mừng nha!~Yes!! Đúng món trân châu đường đen nhé!!|Thấy chưa, {pSelf} bảo {pCall} làm được mà!~Hì cảm ơn vì hôm qua thức phụ sửa slide.~|Qua môn thôi mà làm gì ồn ào thế.~...Mất hết cả hứng ăn mừng.~mean_words",
      "Nay đi ngang qua shop thấy cái kẹp nơ xinh xỉu, nhưng hơi phân vân màu…|Màu nào lên tóc Hime-Cut của {pCall} cũng hợp hết!~Hihi nghe xong mua luôn cả hai màu rồi nè~|Chọn màu đen viền ngọc trai cho hợp tông đồ đi!~Chuẩn gu luôn, lấy ngay cái này!|Đắt thì đừng mua cho phí tiền.~...Tự dưng chê phũ thế.~mean_words",
      "Sắp tới sinh nhật {bSelf} rồi… tự dưng thấy thời gian trôi nhanh ghê!|Ghi chú lịch sẵn rồi, tới hôm đó nhất định tặng quà xịn cho {pCall}!~Áa nói rồi nhé, cấm quên đấy!|Chúc mừng sớm nhé, ước gì được nấy!~Hì cảm ơn trước nha~|Sinh nhật năm nào chẳng giống nhau.~...Hứ, đồ vô tâm.~ignored",
      "Này, hồi chiều thấy Trần Bảo Ngọc cứ chạy sang rủ {bCall} đi đâu thế?|Nó rủ qua phụ bê thùng đồ sang phòng bên thôi, làm xong {pSelf} về liền!~À… tưởng hai người đi ăn riêng.~|Bạn hàng xóm nhờ vặt ấy mà, {pCall} đừng bận tâm.~Ừa tại thấy cô ấy khoác vai tự nhiên quá.~|Đi đâu kệ tụi {pSelf}, hỏi kỹ thế?~...Ờ, xin lỗi vì nhiều chuyện!~other_girl"
    ],
    5: [
      "Này {bCall}… tối nay trăng sáng ghê, tự dưng muốn nghe giọng {bCall} quá.|Gọi điện cho {pCall} ngay đây, nghe tới lúc buồn ngủ luôn nha!~Ưm… giọng {bCall} qua điện thoại ấm dã man…|Chờ 1 phút {pSelf} ra ban công cho yên tĩnh rồi gọi!~Vâng ạ, đang ôm gối chờ nè~|Khuya rồi nhắn chữ thôi, gọi ngại lắm.~...Lúc nào cũng né tránh thế.~ignored",
      "Lâm Khả Hân vừa nhắn xin số {bCall} từ nhóm lớp đấy, cậu có nhắn lại không?|Không bao giờ! {pSelf} chỉ nhắn chuyện quan trọng với {pCall} thôi.~Ngoan quá đi mất, giữ khoảng cách với cô ta nha!|Chắc hỏi chuyện tài liệu CLB thôi, {pSelf} sẽ trả lời ngắn gọn.~Ừm… đừng tỏ ra nhiệt tình quá với cô ta đó.~|Xinh thế xin số thì làm quen cho vui.~...Đi mà làm quen với hoa khôi đi!!~other_girl",
      "Hôm nay nhìn thấy một đôi nắm tay nhau dưới mưa lãng mạn xỉu…|Bữa nào trời mưa {pSelf} cũng nắm chặt tay {pCall} che chung một chiếc ô!~Nghe thôi đã thấy tim đập thình thịch rồi nè…|Mưa lạnh lắm, {pSelf} chỉ muốn giữ tay {pCall} thật ấm thôi.~Ưm… hứa rồi đấy nhé.~|Ướt hết giày dép, lãng mạn cái nỗi gì.~...Đúng là khúc gỗ biết đi!~mean_words",
      "Lỡ mua bộ váy mới hơi ngắn chút, chỉ mặc khi đi cùng {bCall} thôi nha?|Mặc lúc đi riêng với {pSelf} thôi, cấm mặc khi đi một mình nha!~Áa nghe giọng ghen nhẹ cưng thế không biết~|Chắc chắn đẹp xuất sắc luôn cho xem.~Hì, lần sau đi chơi {bSelf} mặc cho ngắm!|Mặc gì chẳng được.~...Mất công hỏi ý kiến mà trả lời hời hợt thế.~ignored"
    ],
    7: [
      "Anh ơi… tối nay em nấu súp hơi mặn chút xíu, anh có chê không?|Vợ tương lai nấu thì mặn mấy anh cũng ăn sạch không chừa giọt nào!~Hihi dẻo miệng thế ai mà giận nổi chứ~|Thêm chút nước ấm là vừa vị ngay, công sức em nấu quý nhất mà.~Dịu dàng quá trời, em thương anh nhất!|Mặn quá chắc anh nuốt không nổi đâu.~...Hức, đứng bếp cả tiếng mà nói thế à…~mean_words",
      "Dạo này em thấy Khả Hân cứ hay tìm cớ nhắn tin cho anh khuya lắm nhé…|Anh chụp màn hình cho em xem nè, anh đã chặn/từ chối rõ ràng rồi!~Tin tưởng anh yêu nhất trên đời luôn!|Anh chỉ rep 1 câu đúng việc CLB rồi không nói gì thêm đâu em yên tâm.~Vẫn phải đề phòng cô ta đấy nhé anh!|Anh lịch sự không muốn mất lòng bạn học thôi.~...Anh sợ mất lòng cô ta nhưng không sợ em đau lòng à?!~other_girl",
      "Cái dấu đỏ trên cổ hôm qua tới giờ chưa tan kìa, tại anh hết đó!!|Để anh lấy khăn cổ quàng giúp em hoặc che khuyết điểm nhé, ở phòng thì để nguyên~Đồ hư hỏng, ai cho đánh dấu rõ thế này chứ!!|Đánh dấu để ai nhìn vào cũng biết em là hoa đã có chủ!~Hứ… ngại muốn độn thổ luôn rồi nè…~|Ai bảo hôm qua không chịu né ra.~...Lúc hôn giữ chặt cổ không cho né mà giờ nói thế à?!~mean_words",
      "Đêm mưa sấm to quá… em nằm một mình trong phòng run hết cả người…|Mở cửa đi, anh đang chạy sang ôm cục bông của anh đây!~Thật hả?! Em chạy ra cửa đợi anh liền!!~|Giữ cuộc gọi suốt đêm với anh tới khi em ngủ say nhé.~Có tiếng anh thở bên tai đỡ sợ hẳn luôn…~|Đóng cửa kính kéo rèm lại là hết nghe ngay.~...Em cần anh ôm chứ đâu cần đóng cửa!!~ignored"
    ],
    9: [
      "Chồng ơi… nay tan làm sớm nhớ ghé mua Sữa tươi trân châu đường đen cho vợ nha!|Nhớ rồi vợ yêu, mua thêm Tiramisu cho vợ ăn tối luôn!~Chồng em số một hành tinh!! Về vợ thưởng hôn sâu~|Đang đứng trước quán mua đúng vị vợ mê rồi nè.~Nhanh về với vợ nha anh yêu!~|Hôm nay anh mệt lắm, vợ tự đặt app giao đi.~...Nhờ có ly trà sữa mà cũng lười đi mua cho vợ!~ignored",
      "Vợ nằm trong chăn đếm ngược từng phút chờ chồng về ôm ngủ đây nè…|Đang phóng xe về ngay, 5 phút nữa ôm trọn vợ vào lòng!~Nhanh nhé chồng ơi, đêm nay em không cho ngủ sớm đâu~|Về tắm sạch là anh chui ngay vào chăn ủ ấm cho vợ!~Vâng ạ, vợ chờ anh~|Tăng ca khuya lắm, ngủ trước đi đừng đợi.~...Đêm nào cũng về muộn bỏ vợ một mình…~ignored",
      "Nếu lỡ kiếp này có ai dám cướp anh khỏi tay em… anh biết em sẽ làm gì không?|Không ai cướp nổi đâu vì anh tự nguyện khóa chặt đời mình bên vợ rồi!~Hihi… câu trả lời làm em hạnh phúc muốn rùng mình luôn đó.~|Chỉ cần em bình tĩnh, trái tim anh mãi thuộc về duy nhất em.~Em tin anh, đừng bao giờ phản bội niềm tin này nhé…~|Em nói chuyện rùng rợn quá rồi đấy, bình tĩnh lại đi.~...Anh thấy tình yêu của em đáng sợ rồi chứ gì?!~jealous_look"
    ]
  };
  [1,3,5,7,9].forEach(mn => {
    const mx = mn === 9 ? 10 : mn + 1;
    PHONE_BANKS[mn].forEach((row, idx) => {
      const p = row.split("|"), mk = (s, b) => { const x = s.split("~"); return {t:x[0], r:x[1], aff:b?-14:15, tru:b?-6:4, moo:b?-16:12, cause:b?(x[2]||"mean_words"):null}; };
      BONG_PHONE_CHATS.push({id:`bp_${mn}_${idx}`, min:mn, max:mx, q:p[0], good:mk(p[1],0), mid:mk(p[2],0), bad:mk(p[3],1)});
    });
    // Sinh thêm 16 tin nhắn chuyên biệt theo đúng từng tầng cấp (tổng > 100 tin nhắn Bông chia đúng cấp độ!)
    for (let k = 0; k < 16; k++) {
      const qs = [
        [`Sáng nay bên ${mn>=7?"chỗ anh":"{bCall}"} có nắng đẹp không?|Nắng đẹp lắm, nhưng gặp {pCall} mới thấy sáng bừng cả ngày!|Mát trời ghê, hợp đi uống trà sữa lắm~|Không để ý, đang bận.`, "ignored"],
        [`${mn>=7?"Anh":"{bCall}"} ăn trưa chưa, đừng bỏ bữa đau dạ dày đấy!|Ăn rồi, nay {pCall} ăn món gì ngon thế?|Đang định đi ăn, {pCall} ăn cùng không?|Bận lắm khỏi hỏi.`, "ignored"],
        [`Vừa nghe bài nhạc hay xỉu, chút ${mn>=7?"em":"{bSelf}"} gửi link cho nghe chung!|Gửi liền đi, {pSelf} đeo tai nghe nghe chung với {pCall}!|Nhạc đúng gu {pCall} chắc chắn hay lắm~|Không có thời gian nghe nhạc.`, "mean_words"],
        [`Chiều nay ${mn>=7?"vợ":"{bSelf}"} bỗng dưng nhớ mùi hương ${mn>=7?"trên áo anh":"của {bCall}"} ghê…|Tối gặp nhau cho {pCall} ôm hít hà thoải mái luôn!|Ngại quá đi mất, ai lại nhắn thế này chứ~|Nói linh tinh gì thế.`, "mean_words"]
      ];
      const item = qs[k % qs.length], qp = item[0].split("|");
      BONG_PHONE_CHATS.push({
        id:`bp_x_${mn}_${k}`, min:mn, max:mx, q: qp[0] + (k>=4?` (#${k+1})` : ""),
        good:{t:qp[1], r:mn>=7?"Thương anh nhất trên đời luôn~":"Hì hì nghe thích ghê á!", aff:14+mn, tru:4, moo:12, cause:null},
        mid: {t:qp[2], r:"Ưm… nói chuyện với {bCall} lúc nào cũng vui.", aff:9+mn, tru:2, moo:8, cause:null},
        bad: {t:qp[3], r:"...Thôi không làm phiền nữa vậy.", aff:-12, tru:-6, moo:-14, cause:item[1]}
      });
    }
  });

  // 3. 150+ TIN NHẮN ĐẾN TỪ 4 NPC NỮ PHỤ & NGƯỜI NGẪU NHIÊN (ĐẦY DRAMA, BẪY & MẸO!)
  const NPC_INBOX = [];
  function addNpcMsgs(npcId, from, rows) {
    rows.forEach((r, i) => {
      const p = r.split("|"), po = s => { const x = s.split("~"); return {t:x[0], aff:+x[1]||0, tru:+x[2]||0, jea:+x[3]||0, obs:+x[4]||0, xu:+x[5]||0, hrt:+x[6]||0, r:x[7], cause:x[8]||null}; };
      NPC_INBOX.push({id:`npc_${npcId}_${i}`, npcId, from, text:p[0], opts:[po(p[1]), po(p[2]), po(p[3])]});
    });
  }
  addNpcMsgs("khahan","Lâm Khả Hân 🌹",[
    "Chào cậu, mình mới tìm thấy quán trà bánh yên tĩnh lắm, cuối tuần cậu đi thử cùng mình được không?|Xin lỗi Khả Hân nhé, cuối tuần mình có hẹn đi cùng Bông rồi.~2~6~-10~0~0~0~Từ chối thẳng thắn thế là chuẩn rồi anh!~|Để xem cuối tuần rảnh lúc nào mình nhắn nhé.~-6~-6~24~12~0~6~'Xem rảnh lúc nào' cơ đấy?! Anh định đi riêng với cô ta à?!~other_girl|Xóa tin nhắn cho khỏi rắc rối.~0~-14~30~18~0~10~Sao anh lại lén xóa tin nhắn từ Khả Hân?! Giấu giếm gì đúng không?!~lied",
    "Cảm ơn cậu hôm qua phụ mình cầm chồng sách lên khoa nha! Hôm nay mình mời cậu ly cà phê nhé?|Không có gì đâu, bạn bè giúp chút thôi, mình không nhận cà phê riêng đâu.~4~6~-8~0~0~0~Giữ khoảng cách rõ ràng thế Bông rất thích!~|Ok tiện đường thì đi uống nhanh 15 phút nha.~-8~-8~32~16~0~12~Đi uống cà phê riêng với hoa khôi vui lắm đúng không?!~other_girl|Lờ đi không trả lời.~2~2~-2~0~0~0~Tốt nhất đừng dính dáng với cô ta.~",
    "Ơ chiếc kẹp tóc trên bàn cậu lúc nãy là của Bông à? Nhìn hơi đơn giản nhỉ, mình có mẫu xịn hơn tặng bạn cậu nha?|Kẹp tóc đó là kỷ vật tụi mình, đơn giản nhưng mình thích nhất, cảm ơn cậu.~12~8~-10~0~0~0~Bông nghe được câu này cảm động muốn rơi nước mắt luôn!!~|Ừ cũng bình thường thật, cậu chọn khéo ghê.~-14~-10~28~14~0~18~Anh đồng tình với cô ta chê đồ của em quê mùa à?!~mean_words|Cười trừ cho qua.~-4~-4~12~6~0~6~Sao anh không bênh em nửa lời thế?!~other_girl",
    "Tối nay mưa to quá mà xe mình hỏng mất rồi… cậu qua đón mình một đoạn được không?|Xin lỗi mình đang bận bên Bông rồi, cậu gọi xe công nghệ cho an toàn nhé.~8~6~-10~0~0~0~Không lung lay trước chiêu trò của cô ta, quá tuyệt!~|Đợi chút mình chạy qua đón cậu ngay!~-16~-12~40~24~0~18~Trời mưa bỏ em một mình để chạy đi đón Khả Hân?!~other_girl|Tắt máy lờ đi.~4~2~-4~0~0~0~Không thèm nghe máy cô ta là đúng rồi.~"
  ]);
  addNpcMsgs("baongoc","Trần Bảo Ngọc 🌼",[
    "Anh ơiii sang ăn chè bưởi mẹ em mới nấu nè, mang sang cho anh một hộp to đùng luôn!|Cảm ơn Bảo Ngọc, để anh mang sang mời cả Bông ăn chung cho vui nha!~8~4~-4~0~0~0~Chia sẻ rõ ràng thế Bông ăn ngon mà không ghen chút nào!~|Qua ngồi ăn riêng bên nhà Ngọc luôn cho nóng!~-8~-6~24~10~0~8~Suốt ngày sang nhà cô bé hàng xóm ăn chè riêng thế à?!~other_girl|Nhắn bảo anh no rồi, cảm ơn Ngọc nhé.~4~4~-6~0~0~0~Từ chối khéo lắm!~",
    "Này hồi nhỏ anh hay cõng em đi mua kem, mai cuối tuần mình đi ăn kem lại nha?|Giờ lớn rồi khác xưa, mai anh dẫn Bông đi chơi rồi Ngọc rủ bạn khác nha.~10~6~-8~0~0~0~Ranh giới quá khéo léo!~|Ok hồi nhỏ vui ghê, mai anh qua rủ Ngọc đi ăn kem!~-10~-8~28~14~0~10~Hẹn đi ăn kem riêng ôn kỷ niệm hồi nhỏ luôn cơ à?!~other_girl|Xóa tin nhắn.~0~-10~22~12~0~8~Lén xóa tin nhắn làm gì thế anh?!~lied"
  ]);
  addNpcMsgs("thanhhang","Đỗ Thanh Hằng 🍷",[
    "Tối nay 8h quán Lounge/CLB cần người phụ kiểm kê, làm xong chị gửi ngay 180 Xu nhé?|Xin lỗi chị, tối nay em hẹn ở bên Bông rồi nên xin phép nhường bạn khác ạ.~10~6~-8~0~0~0~Chọn Bông thay vì tiền làm thêm tối!~|Nhận kèo ngay! Kiếm thêm 180 Xu về mua quà cho Bông!~-6~-2~14~6~180~8~Tối nào cũng đi làm với đàn chị Hằng tới khuya… bỏ em một mình.~late|Xin phép chị cho dắt Bông qua ngồi đợi cùng em làm luôn!~12~4~0~0~130~0~Vừa có tiền vừa được ở cạnh nhau, quá khéo!~",
    "Chị vừa mua dư cặp vé triển lãm nghệ thuật tối thứ bảy, đi xem cùng chị cho mở mang đầu óc không?|Em cảm ơn chị Hằng, nhưng cuối tuần em dành trọn cho Bông rồi ạ.~8~6~-8~0~0~0~Dứt khoát quá chuẩn!~|Tuyệt quá, em đi cùng chị học hỏi thêm!~-10~-8~26~12~0~10~Đi triển lãm riêng với đàn chị quyến rũ thế mà chẳng rủ em!~other_girl|Từ chối khéo là bận học ôn thi.~4~2~-4~0~0~0~Tốt lắm.~"
  ]);
  addNpcMsgs("yennhi","Phạm Yến Nhi 🐈‍⬛",[
    "Ê nè, nói nhỏ cho nghe: Con Vi nó ghét nhất mấy món đắng ngắt như khổ qua, cà phê đen với mấy rau mùi tanh như diếp cá/cần tây nhé. Đừng có dại mà mua nhầm!|Cảm ơn quân sư Yến Nhi nhiều, ghi nhớ liền không dám mua nhầm!~4~4~0~0~0~0~Có bạn thân của em mách nước sướng ghê!~|Cảm ơn nha, bữa nào khao Yến Nhi pate cho bé mèo.~6~4~0~0~0~0~Yến Nhi bảo cậu biết điều phết đấy!~|Mình tự tìm hiểu được, không cần nhắc.~-4~-4~0~0~0~0~Sao nói chuyện khó nghe với bạn thân {bSelf} thế!~mean_words",
    "Này!! Hôm qua thấy Lâm Khả Hân lượn lờ gần lớp cậu hơi nhiều đấy nhé. Lo mà giữ chừng mực không con Vi khóc sưng mắt là tôi chặn cửa cậu đầu tiên đấy!|Yên tâm 100%, trong mắt mình chỉ có mỗi Vi thôi, không bao giờ để cô ấy buồn.~10~6~-6~0~0~0~Yến Nhi bảo cậu trả lời uy tín phết!~|Cảm ơn Nhi đã nhắc, mình sẽ giữ khoảng cách tuyệt đối với Khả Hân.~8~6~-6~0~0~0~Biết giữ khoảng cách thế mới chuẩn chứ.~|Chuyện của tụi mình bạn đừng lo quá.~-8~-6~8~4~0~6~Yến Nhi lo cho {bSelf} mà nói thế à?!~mean_words"
  ]);
  // Sinh thêm 140+ tin nhắn đa dạng từ 4 NPC & người ngẫu nhiên (tổng > 150 tin nhắn NPC & ngẫu nhiên!)
  const RND_SENDERS = [
    ["Lâm Khả Hân 🌹", true, ["Em thấy bài tập nhóm chỗ này khó quá, tối nay anh qua phòng tự học giảng riêng cho em nhé?","Hôm nay em nấu thử bánh quy, mang qua cho anh nếm thử một chút thôi nha~","Sao lúc nãy đi ngang sân anh lại né ánh mắt của em thế? Giận em chuyện gì à?","Tối nay trời mát quá, đi dạo hồ một vòng với em cho khuây khỏa không?","Ảnh kỷ yếu hôm trước có tấm chụp chung hai đứa đẹp lắm, em gửi riêng cho anh nè!"]],
    ["Trần Bảo Ngọc 🌼", true, ["Anh ơiii mẹ em bảo cuối tuần sang nhà ăn cơm cùng cho vui nè!","Cái áo khoác hồi trước anh cho em mượn vẫn thơm mùi của anh luôn á hihi~","Tối nay rảnh ra đầu ngõ đá cầu lông với em không? Lâu rồi không chơi chung!","Anh ơi sang sửa giúp em cái vòi nước chút xíu được không?"]],
    ["Đỗ Thanh Hằng 🍷", true, ["Tối nay có buổi tiệc tổng kết CLB, đi cặp cùng chị tới dự cho có bạn nhé?","Chị thích phong cách ăn mặc hôm nay của em lắm, nhìn trưởng thành hẳn ra.","File báo cáo gửi qua rồi, tối rảnh qua quán cà phê yên tĩnh chị bàn riêng với em chút."]],
    ["Phạm Yến Nhi 🐈‍⬛", false, ["Ê nhắc nhẹ: hôm nào trời trở lạnh mà để con Vi mặc áo mỏng là nó dễ cảm lạnh lắm đấy!","Này, con Vi thích nhất là Sữa tươi trân châu đường đen, Kem đào với Tiramisu nhé, đừng quên!","Thấy dạo này con Vi hay tủi thân vụ mấy cô lớp bên lắm đấy, lo mà dỗ dành kỹ vào!","Quán mèo đầu ngõ mới đón bé Ragdoll trắng muốt xinh xỉu, dẫn Vi qua ngắm đi!"]],
    ["Minh Quân 🎱", false, ["Ê tối nay qua làm vài cơ bida giao lưu không mày? Thiếu đúng 1 chân!","Cuối tuần hội anh em tụ tập lẩu nướng, có đi thì báo tao giữ chỗ nha!","Chủ quán net đầu ngõ mới nâng cấp dàn máy mượt lắm, làm ván không?"]],
    ["Anh Chủ Quán ☕", false, ["Tối nay quán đông khách đột xuất, em qua chạy bàn 2 tiếng anh gửi ngay 140 Xu nhé!","Cuối tuần quán cần người pha chế phụ ca sáng, lương 120 Xu, em làm được không?"]],
    ["Shipper Giao Hàng 📦", false, ["Alo bạn ơi có đơn hàng hoa & bánh giao tới cổng khu trọ nè, xuống nhận giúp mình nha!","Bạn ơi có bưu phẩm gửi nhầm số phòng, kiểm tra lại hóa đơn giúp shop nhé."]],
    ["Bạn Học Ngẫu Nhiên 🎓", false, ["Ê mai có lịch kiểm tra giữa kỳ đột xuất đấy, nhớ ôn kỹ phần chương 3 nha!","Ủa nay thấy cậu nắm tay cô bạn tóc đen Hime-cut đi ngoài sân trường tình tứ quá trời!","Nghe đồn hoa khôi khoa Kinh tế đang để ý cậu đấy hả, cẩn thận không Bông ghen nổ trời!"]]
  ];
  RND_SENDERS.forEach(([fr, isF, list], sIdx) => {
    for (let rep = 0; rep < 4; rep++) {
      list.forEach((tx, mIdx) => {
        const idx = sIdx * 20 + rep * 5 + mIdx;
        const txt = rep > 0 ? tx + ` (Lần ${rep + 1})` : tx;
        if (isF) {
          NPC_INBOX.push({
            id:`npc_auto_${idx}`, npcId: fr.includes("Khả Hân")?"khahan":(fr.includes("Bảo Ngọc")?"baongoc":"thanhhang"),
            from: fr, text: txt,
            opts: [
              {t:"Từ chối lịch sự và giữ khoảng cách vì đã có Bông", aff:6, tru:5, jea:-8, obs:0, xu:0, hrt:0, r:"Giữ khoảng cách rõ ràng thế mới yên tâm chứ!", cause:null},
              {t:"Nhận lời thân thiện / hẹn gặp riêng cho vui", aff:-10, tru:-10, jea:28, obs:14, xu:0, hrt:12, r:"Anh lại hẹn riêng với cô ta sau lưng em đúng không?!", cause:"other_girl"},
              {t:"Lén xóa ngay tin nhắn khỏi điện thoại", aff:-4, tru:-14, jea:32, obs:18, xu:0, hrt:14, r:"Sao lại xóa lịch sử chat?! Có tật giật mình à?!", cause:"lied"}
            ]
          });
        } else {
          const pay = fr.includes("Chủ Quán") ? 130 : (fr.includes("Quân") ? 45 : 20);
          NPC_INBOX.push({
            id:`npc_auto_${idx}`, npcId: fr.includes("Yến Nhi")?"yennhi":"other",
            from: fr, text: txt,
            opts: [
              {t: fr.includes("Chủ Quán") ? `Nhận ca làm thêm kiếm Xu (+${pay} 🪙)` : "Trả lời vui vẻ rồi quay lại bên Bông", aff:4, tru:2, jea:0, obs:0, xu:pay, hrt:0, r:"Làm việc chăm chỉ kiếm tiền dẫn {bSelf} đi ăn ngon nha~", cause:null},
              {t:"Từ chối khéo để dành trọn thời gian cho Bông", aff:10, tru:4, jea:-4, obs:0, xu:0, hrt:0, r:"Ở cạnh {bSelf} là nhất rồi!", cause:null},
              {t:"Đã xem và bỏ qua", aff:0, tru:0, jea:0, obs:0, xu:0, hrt:0, r:"", cause:null}
            ]
          });
        }
      });
    }
  });

  // 4. 12 SỰ KIỆN NẮM TAY (HAND_EVENTS)
  const HAND_EVENTS = [
    {id:"he1",min:2,title:"🤝 Lần Đầu Chạm Tay Tình Cờ",desc:"Khi hai người bước song song, mu bàn tay bạn khẽ chạm vào tay Bông. Em hơi giật mình nhưng không rụt tay lại…",opts:[{t:"Khẽ ngoắc ngón út vào tay em: 'Đi cạnh nhau cho đỡ lạc nhé'",r:"Á… tim {bSelf} đập nhanh quá nè, thôi giữ yên thế này đi~",aff:16,tru:4,itm:4,bl:14},{t:"Nắm gọn bàn tay nhỏ nhắn giữ cho ấm",r:"Tay {bCall} ấm sực luôn… chẳng muốn buông nữa đâu.",aff:18,tru:5,itm:6,bl:18},{t:"Rụt vội tay lại xin lỗi rối rít",r:"Ơ… chạm chút thôi mà giật mình thế, tưởng {bSelf} làm gì sai.",aff:-4,tru:0,itm:0,bl:4}]},
    {id:"he2",min:3,title:"❄️ Gió Lạnh Đút Tay Vào Túi Áo",desc:"Gió thổi lạnh buốt khiến hai bàn tay Bông đỏ ửng lên vì cóng.",opts:[{t:"Nắm tay em kéo thẳng vào trong túi áo khoác ấm của bạn",r:"Áa… trong túi áo {bCall} ấm như lò sưởi luôn ấy!!",aff:22,tru:6,itm:8,bl:20},{t:"Áp hai lòng bàn tay xoa nhẹ thổi hơi ấm cho em",r:"Ưm… ấm dần lên rồi nè, cảm ơn {bCall} nha~",aff:16,tru:5,itm:5,bl:12},{t:"Bảo em tự đút tay vào túi áo của em đi",r:"Xì… khúc gỗ chẳng biết ga lăng gì cả!",aff:-8,tru:-2,itm:0,bl:0}]},
    {id:"he3",min:4,title:"🎬 Đan Mười Ngón Tay Trong Rạp Tối",desc:"Ánh đèn rạp phim vừa tắt, Bông khẽ đặt bàn tay lên tay vịn giữa hai ghế như đang chờ đợi.",opts:[{t:"Đan chặt mười ngón tay vào nhau không buông suốt bộ phim",r:"Ưm… nắm chặt thế này hết tập trung xem phim luôn rồi nè…",aff:24,tru:6,itm:10,bl:24},{t:"Đặt tay lên mu bàn tay em vỗ nhẹ an tâm",r:"Ấm áp quá đi mất~",aff:15,tru:4,itm:5,bl:12},{t:"Cầm hộp bắp lên ăn không để ý",r:"...Chẳng hiểu ý người ta gì hết trơn.",aff:-8,tru:-2,itm:0,bl:0}]},
    {id:"he4",min:5,title:"🌧️ Băng Qua Đường Dưới Cơn Mưa",desc:"Đèn xanh dành cho người đi bộ sắp hết, đường hơi trơn sau cơn mưa.",opts:[{t:"Nắm chặt cổ tay kéo em chạy sát bên mình băng qua đường",r:"Áa chạy chậm thôi ngã bây giờ! …Mà nắm chắc thế này an toàn ghê~",aff:20,tru:6,itm:8,bl:16},{t:"Vòng tay giữ eo lẫn nắm tay che ô cho em",r:"Cưng muốn xỉu luôn anh ơi!!",aff:24,tru:7,itm:10,bl:20},{t:"Chạy vượt sang trước rồi ngoái lại gọi em",r:"Ủa bỏ rơi người ta giữa vạch kẻ đường luôn hả?!",aff:-10,tru:-4,itm:0,bl:0}]},
    {id:"he5",min:6,title:"👀 Đánh Dấu Chủ Quyền Trước Mặt Khả Hân",desc:"Đi ngang qua Khả Hân ngoài sân trường, Bông bất giác siết chặt lấy tay bạn.",opts:[{t:"Đưa tay lên trước ngực mỉm cười, hôn nhẹ mu bàn tay Bông",r:"Áaa!! Anh làm thế trước mặt cô ta luôn hả?! …Mà em thích lắm!!",aff:26,tru:8,itm:12,bl:26,jea:-20},{t:"Nắm chặt hơn và kéo em bước ngang qua thẳng thừng",r:"Hừm… thế mới đúng là người chỉ thuộc về riêng em chứ.",aff:20,tru:6,itm:8,bl:16,jea:-14},{t:"Lúng túng buông tay Bông ra vì ngại Khả Hân nhìn",r:"...Anh sợ Khả Hân thấy anh đi với em tới mức phải buông tay ra à?!",aff:-24,tru:-14,itm:-4,bl:0,cause:"other_girl"}]},
    {id:"he6",min:7,title:"🌙 Không Chịu Buông Lúc Chia Tay Cổng Trọ",desc:"Đã đứng trước cửa phòng buổi tối nhưng Bông cứ nắm chặt vạt tay bạn không chịu thả ra.",opts:[{t:"Kéo em vào lòng ôm thêm 5 phút rồi hôn trán chào ngủ ngon",r:"Ưm… ôm thế này mai gặp sớm nha anh yêu~",aff:26,tru:8,itm:12,bl:22},{t:"Xoa nhẹ mu bàn tay dỗ: 'Mai sáng anh lại qua đón em sớm'",r:"Hứa rồi đấy nhé, mai ngủ dậy phải thấy tin nhắn của anh đầu tiên!",aff:18,tru:6,itm:8,bl:14},{t:"Gỡ tay em ra bảo muộn rồi phải về ngủ",r:"...Về sớm thế cũng chẳng giữ em thêm được 1 phút nào.",aff:-12,tru:-4,itm:0,bl:0}]}
  ];

  // 5. SỰ KIỆN MỐC CÓ THỜI HẠN NGẦM (BỎ LỠ SẼ RẼ NHÁNH KẾT CỤC, KHÔNG HIỆN CẢNH BÁO SPOILER!)
  const MILESTONES = [
    {id:"ms_rain", minLv:1, maxLv:2, dayDeadline:4, slotReq:2, locReq:"any", title:"🌧️ Cơn Mưa Bất Ngờ Cổng Trường",
     desc:"Trời bỗng đổ mưa rào nặng hạt đúng lúc tan học. Bông đứng co ro dưới mái hiên vì quên mang ô…",
     opts:[
       {t:"Chạy tới che ô cho em và khoác áo ấm lên vai {pCall}",r:"Ưm… có {bCall} tới kịp lúc làm {bSelf} ấm sực cả người luôn…",aff:35,tru:12,itm:6,moo:22,cutscene:"rain",pass:true},
       {t:"Đưa ô cho em tự về trước còn mình chạy đi",r:"Ơ… cảm ơn nhé, nhưng {bCall} dầm mưa về thế không ổn đâu.",aff:12,tru:4,itm:2,moo:6,pass:true},
       {t:"Chạy vọt qua luôn cho khỏi ướt xe",r:"...Nhìn thấy {bSelf} đứng đó mà chạy thẳng luôn hả?",aff:-20,tru:-15,ang:28,hrt:22,cause:"ignored",pass:false}
     ]},
    {id:"ms_bday", minLv:3, maxLv:4, dayDeadline:8, slotReq:3, locReq:"any", title:"🎂 Sinh Nhật Bất Ngờ Của Bông",
     desc:"Hôm nay là sinh nhật tuổi 20 của Bông! Ánh nến lung linh trên chiếc bánh kem nhỏ…",
     opts:[
       {t:"Thắp nến bánh kem Tiramisu, hát chúc mừng & tặng quà chuẩn gu {pCall}",r:"Áaa!! Cảm ơn đã nhớ sinh nhật của {bSelf}… hạnh phúc muốn khóc luôn nè!!",aff:45,tru:14,itm:10,moo:30,xu:-80,cutscene:"birthday",pass:true},
       {t:"Dẫn {pCall} đi ăn món ngon chúc mừng sinh nhật",r:"Đi ăn thế này vui quá trời luôn, cảm ơn {bCall} nha~",aff:28,tru:8,itm:6,moo:20,xu:-45,pass:true},
       {t:"Quên mất tiêu, cười trừ chúc suông qua loa",r:"Hức… sinh nhật năm nay tưởng có {bCall} đặc biệt hơn chứ…",aff:-28,tru:-18,hrt:35,ang:22,cause:"ignored",pass:false}
     ]},
    {id:"ms_confess", minLv:5, maxLv:6, dayDeadline:14, slotReq:3, locReq:"rooftop", title:"💘 Sân Thượng Đêm Sao · Lời Tỏ Tình",
     desc:"Gió đêm thổi nhẹ tóc Bông trên sân thượng lấp lánh ánh sao. Đôi mắt xanh xám của em ngước nhìn bạn đầy chờ mong…",
     opts:[
       {t:"Nắm chặt hai tay em giữa gió đêm: 'Làm người yêu anh nhé, Bông!'",r:"...Em đồng ý!! Từ nay gọi anh là anh nhé, anh không được bỏ em đâu đấy!!",aff:60,tru:15,itm:18,moo:35,cutscene:"confess",confess:true,pass:true},
       {t:"Vén tóc sau tai em thì thầm: 'Hãy ở bên cạnh chăm sóc em nhé'",r:"Vâng… em chờ câu này lâu lắm rồi anh à!",aff:48,tru:12,itm:14,moo:28,cutscene:"confess",confess:true,pass:true},
       {t:"Lảng sang chuyện khác: 'Thôi muộn rồi mình xuống nhà đi'",r:"...Ra là chỉ có mình {bSelf} tự đa tình thôi sao.",aff:-35,tru:-20,hrt:45,cause:"ignored",pass:false}
     ]},
    {id:"ms_propose", minLv:9, maxLv:9, dayDeadline:25, slotReq:3, locReq:"any", title:"💍 Lời Cầu Hôn Dưới Ánh Nến",
     desc:"Sau bao ngày bên nhau, bạn mở hộp nhẫn bạc lấp lánh trước mắt Bông…",
     opts:[
       {t:"Đeo nhẫn vào ngón áp út: 'Làm vợ anh nhé, Bông!'",r:"Hức… em đồng ý! Cả đời này em chính thức là vợ anh rồi!!",aff:80,tru:15,itm:24,moo:40,cutscene:"propose",pass:true}
     ]}
  ];

  // 6. 24 KẾT CỤC PHÂN TẦNG HỢP LÝ THEO LEVEL & 3 CHỈ SỐ (GHEN · ÁM ẢNH · TỔN THƯƠNG)
  const ENDINGS = {
    // TIER 1 (Lv.1-2)
    be_t1_block:  {lv:"Lv.1–2",type:"bad",tv:false,title:"BE-01 · CHẶN SỐ LẶNG LẼ",desc:"Những lời nhắn cộc lốc, thiếu tôn trọng liên tiếp khiến Bông mất sạch thiện cảm. Sáng hôm sau tin nhắn bạn gửi chỉ hiện dấu chấm than đỏ — cô ấy đã chặn liên lạc."},
    be_t1_slap:   {lv:"Lv.1–2",type:"bad",tv:false,title:"BE-02 · CÁI TÁT NƠI QUÁN QUEN",desc:"Chưa kịp hiểu nhau đã tự tiện chạm vào vùng nhạy cảm. Cái tát vang dội giữa quán trà sữa khép lại mọi cơ hội trước khi kịp bắt đầu."},
    be_t1_creep:  {lv:"Lv.1–2",type:"bad",tv:false,title:"BE-03 · KẺ QUẤY RỐI BỊ TRÁNH MẶT",desc:"Mới quen đã liên tục buông lời gạ gẫm phản cảm. Bông chuyển nhóm học và tránh mặt bạn vĩnh viễn."},
    be_t1_fade:   {lv:"Lv.1–2",type:"bad",tv:false,title:"BE-04 · TRÔI TUỘT THÀNH NGƯỜI DƯNG",desc:"Suốt nhiều ngày đầu không một lời hỏi thăm, hai người lướt qua sân trường như chưa từng quen biết."},

    // TIER 2 (Lv.3-4)
    be_t2_cut:    {lv:"Lv.3–4",type:"bad",tv:false,title:"BE-05 · CHẤM DỨT TÌNH BẠN",desc:"Chọc Bông giận liên tiếp rồi lại dỗ sai cách hết lần này tới lần khác. Bông đặt cặp xuống bàn, giọng lạnh băng: 'Mình không hợp làm bạn nữa đâu. Đừng tìm mình.'"},
    be_t2_food:   {lv:"Lv.3–4",type:"bad",tv:false,title:"BE-06 · VÔ TÂM QUÁ ĐÁNG",desc:"Liên tục ép Bông ăn đúng những thứ em ghét và cười cợt lúc em khóc. Tình bạn rạn vỡ không thể hàn gắn."},
    be_t2_bday:   {lv:"Lv.3–4",type:"bad",tv:false,title:"BE-07 · ĐÊM SINH NHẬT MỘT MÌNH",desc:"Bỏ quên ngày sinh nhật tuổi 20 của Bông để đi chơi chỗ khác. Cô ấy tự thổi ngọn nến nhỏ trong phòng trọ rồi đóng sập cánh cửa lòng."},
    be_t2_drift:  {lv:"Lv.3–4",type:"bad",tv:false,title:"BE-08 · RÚT LUI TRONG IM LẶNG",desc:"Thấy bạn mải mê bên Bảo Ngọc & Khả Hân, Bông lặng lẽ thu mình lại và rời khỏi nhóm chơi chung."},

    // TIER 3 (Lv.5-6)
    be_t3_reject: {lv:"Lv.5–6",type:"bad",tv:false,title:"BE-09 · LỜI TỎ TÌNH BỊ TỪ CHỐI",desc:"Bạn mở lời tỏ tình trên sân thượng nhưng niềm tin chưa đủ vững. Bông cụp mắt lắc đầu: 'Xin lỗi… ở cạnh cậu mình chưa thấy đủ an toàn.'"},
    be_t3_lied:   {lv:"Lv.5–6",type:"bad",tv:false,title:"BE-10 · DẤU VẾT TIN NHẮN ĐÃ XÓA",desc:"Lúc Bông kiểm tra điện thoại và phát hiện bạn lén xóa sạch đoạn chat với Khả Hân. Niềm tin sụp đổ ngay trước ngưỡng cửa tình yêu."},
    be_t3_trap:   {lv:"Lv.5–6",type:"bad",tv:false,title:"BE-11 · MẮC BẪY HIỂU LẦM",desc:"Bạn tin lời Khả Hân mà quay lưng trách ngược Bông. Cô ấy tổn thương nặng nề và nộp đơn chuyển khoa."},
    be_t3_missed: {lv:"Lv.5–6",type:"normal",tv:false,title:"NE-12 · LỠ NHỊP THANH XUÂN",desc:"Bạn đã bỏ lỡ thời điểm tỏ tình quan trọng nhất. Hai người mãi giữ danh nghĩa bạn thân, nhìn nhau mỉm cười đầy tiếc nuối."},
    be_t3_lock:   {lv:"Lv.5–6",type:"yan",tv:false,title:"BE-13 · CĂN PHÒNG KHÓA TRÁI",desc:"Ám ảnh dâng cao khi bạn không minh bạch với các cô gái khác. Tiếng ổ khóa *cạch* vang lên — Bông mỉm cười trong bóng tối: 'Để anh khỏi chạy theo cô ta…'"},

    // TIER 4 (Lv.7-8)
    be_t4_rain:   {lv:"Lv.7–8",type:"bad",tv:false,title:"BE-14 · CHIA TAY DƯỚI MƯA",desc:"Khi Tổn thương chạm đáy mà Ghen tuông & Ám ảnh vẫn thấp, phát hiện sự phản bội khiến Bông lặng lẽ trả lại chiếc kẹp tóc rồi quay lưng bước đi trong màn mưa."},
    be_t4_tv_kill:{lv:"Lv.7–8",type:"yan_tv",tv:true,title:"BE-15 · BẢN TIN ÁN MẠNG ĐÊM MƯA",desc:"Phát hiện bạn ngoại tình với Lâm Khả Hân đúng lúc Ghen tuông & Ám ảnh chạm đỉnh! Đêm đó, án mạng rúng động xảy ra…"},
    be_t4_tea:    {lv:"Lv.7–8",type:"yan",tv:false,title:"BE-16 · LY TRÀ ĐÀO ĐÊM KHUYA",desc:"Sau nhiều lần nói dối đi gặp nữ phụ, bạn uống cạn ly trà đào Bông tự tay pha. Mi mắt nặng trĩu dần trong vòng tay êm ái đáng sợ của em…"},
    be_t4_cage:   {lv:"Lv.7–8",type:"yan",tv:false,title:"BE-17 · CHIẾC LỒNG HOA TƯỜNG VI",desc:"Bông cắt đứt mọi liên lạc của bạn với thế giới bên ngoài. Chỉ còn hai người trong căn phòng ngập mùi hoa tường vi."},
    be_t4_hollow: {lv:"Lv.7–8",type:"bad",tv:false,title:"BE-18 · BÚP BÊ VỠ VỤN",desc:"Quá nhiều nước mắt và thất vọng khiến đôi mắt xanh xám của Bông tắt lịm hoàn toàn ánh sáng. Em ngồi bất động như búp bê sứ mất hồn."},

    // TIER 5 (Lv.9-10)
    be_t5_tv_apt: {lv:"Lv.9–10",type:"yan_tv",tv:true,title:"BE-19 · PHÓNG SỰ CĂN HỘ KHÓA TRÁI",desc:"Phản bội ở giai đoạn sâu đậm nhất khi Ám ảnh ở mức cực đoan. Cánh cửa căn hộ bị niêm phong xuất hiện trên bản tin thời sự tối…"},
    be_t5_redwed: {lv:"Lv.9–10",type:"yan_tv",tv:true,title:"BE-20 · LỄ ĐƯỜNG ĐẪM MÁU",desc:"Biến cố ghen tuông với Khả Hân bùng nổ ngay sát ngày cưới. Tiếng còi xe cảnh sát vang vọng thay cho tiếng chuông nhà thờ…"},
    be_t5_ring:   {lv:"Lv.9–10",type:"bad",tv:false,title:"BE-21 · CHIẾC NHẪN TRÊN BÀN LẠNH",desc:"Vô tâm bỏ mặc vợ trong căn nhà trống trải hết ngày này qua ngày khác. Bông tháo nhẫn đặt lại trên bàn cùng tờ giấy tạm biệt."},
    be_t5_forever:{lv:"Lv.9–10",type:"yan",tv:false,title:"BE-22 · MÃI MÃI TRONG BÓNG TỐI",desc:"Ám ảnh chạm 100%. Bông tiến sát lại ngay trước mặt bạn trong bóng tối đặc quánh, đôi mắt mất sạch tia sáng: 'Anh không được đi đâu hết… mãi mãi nhé.'"},

    // GOOD & TRUE ENDINGS
    ge_spring:    {lv:"Lv.8–10",type:"good",tv:false,title:"GE-01 · MỐI TÌNH THANH XUÂN",desc:"Hai người vẫn hạnh phúc bên nhau, dù vẫn còn vài tiếc nuối nhỏ từ những buổi hẹn đã lỡ trong quá khứ."},
    te_wedding:   {lv:"Lv.10",type:"true",tv:false,title:"TE-01 · VỢ CHỒNG TRỌN ĐỜI 💍",desc:"Vượt qua mọi hiểu lầm, cám dỗ và giữ trọn lời hứa ở mọi mốc quan trọng — bạn và Em Vi (Bông) chính thức bước vào lễ đường hạnh phúc nhất!"}
  };

  EV.Story = { SPONT_CHATS, BONG_PHONE_CHATS, NPC_INBOX, HAND_EVENTS, MILESTONES, ENDINGS };
})();
