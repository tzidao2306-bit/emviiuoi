(() => {
  window.EV = window.EV || {};

  // 1. KHO THOẠI CHẠM / XOA 17 VÙNG PHÂN CẤP KHÔNG TRÙNG LẶP
  const TOUCH_LINES = {
    crown:{
      low:["Ơ kìa, đừng tự tiện vò đầu {bSelf} thế!","Rối hết tóc Hime-cut rồi nè, bỏ tay ra đi!","Chưa thân tới mức xoa đầu nhau đâu nhé.","Này, đừng chạm sợi tóc ngố trên đỉnh đầu {bSelf} chứ!"],
      mid:["Hì, sao {bCall} cứ nghiện xoa đầu {bSelf} mãi thế?","Coi {bSelf} như con mèo hay sao mà vuốt hoài vậy~","Tay {bCall} ấm ghê, xoa nhẹ thôi kẻo rối mái ngố nha.","Ưm… được xoa đầu kiểu này thấy buồn ngủ ngang luôn á."],
      high:["Ưm~ tay anh ấm quá, em chỉ muốn dụi vào mãi thôi.","Chỉ duy nhất mình anh được xoa đầu em thôi đấy nhé.","Hôm nào không được anh xoa đầu là em cứ thấy thiếu thiếu sao ấy.","Xoa nữa đi anh… cảm giác bình yên muốn xỉu luôn~"]
    },
    cheek:{
      low:["Ơ… đừng véo má {bSelf} thế, kỳ lắm!","Má người ta không phải bánh bao đâu nha!","Này, đỏ mặt người ta rồi đó, bỏ tay ra!"],
      mid:["Ưm… tay {bCall} áp lên má ấm dễ chịu ghê.","Đừng nắn hai má {bSelf} phồng ra nữa mà~","Má mềm lắm đúng không, nhưng cấm cấu đau đấy!","Cứ chọc má hoài làm người ta ngại chết đi được~"],
      high:["Má em mềm lắm đúng không? Cho anh nựng thoải mái luôn~","Ưm… áp cả hai lòng bàn tay lên má em đi, ấm sực luôn.","Hì hì, dụi vào tay anh thích cực kỳ luôn anh ơi.","Nựng nhẹ thôi không phúng phính hơn nữa là em bắt đền anh đấy!"]
    },
    ear:{
      low:["Á—đừng đụng vào tai {bSelf}! Giật cả mình!","Tai người ta nhạy cảm lắm, tránh ra đi!"],
      mid:["Ưm… đừng sờ vành tai mà, nhột rùng cả mình…","Nóng bừng hết cả mang tai lên rồi kìa {bCall} ơi!"],
      high:["Áa~ đừng miết vành tai em thế, chân em muốn nhũn ra rồi…","Tai em đỏ ửng hết rồi đúng không? Anh cố tình trêu em mà!","Hơi tay anh gần tai làm tim em đập loạn cả lên rồi nè…"]
    },
    neck:{
      low:["Á!! Nhột cổ quá, bỏ tay ra ngay!","Đừng có chạm vào cổ {bSelf} bất ngờ thế chứ!"],
      mid:["Hihi nhột cổ quá đi!! Đừng cù lét cổ {bSelf} mà!","Áa~ cổ nhạy cảm lắm đó {bCall} ơi, rùng cả sống lưng!"],
      high:["Ha~ đừng vuốt dọc cần cổ em chậm thế… nhột chết mất…","Tay anh ấm quá, chạm cổ làm tim em đập thình thịch luôn.","Anh đang định để lại dấu hickey mới đúng không hả?!"]
    },
    lips:{
      low:["Này!! Sao tự dưng chạm vào môi {bSelf}?!","Bỏ tay ra đi, lem hết son bây giờ!"],
      mid:["Ưm… đừng chạm nhẹ lên môi {bSelf} thế, ngại chết mất…","Đừng miết môi dưới kiểu đó, tim hẫng một nhịp rồi nè…"],
      high:["Ha~ anh dùng tay chạm môi em thế… là muốn hôn hay muốn gì đây?","Cứ miết môi em hoài làm em không thở nổi đâu anh…","Ưm… em cắn nhẹ ngón tay anh một cái bây giờ đấy nhé!"]
    },
    shoulder:{
      low:["Hử? Gọi {bSelf} có chuyện gì à?","Đừng vỗ vai bất ngờ làm giật mình chứ."],
      mid:["Ơ, bóp vai giúp {bSelf} hả? Dễ chịu ghê~","Áo trễ vai đó, đừng có nhìn chằm chằm vào vai {bSelf}!"],
      high:["Vai em hôm nay hơi mỏi thật, anh bóp thêm xíu nữa đi~","Thích nhất lúc anh vòng tay qua vai kéo em sát vào ngực."]
    },
    hand:{
      low:["Ơ… tự dưng chạm tay {bSelf} làm gì thế?","Đừng nghịch ngón tay người ta chứ."],
      mid:["Tay {bCall} ấm ghê, chạm vào thích thật đấy.","Móng tay hôm nay {bSelf} sơn nhìn xinh không?"],
      high:["Lòng bàn tay anh ấm sực luôn… em nắm chặt không buông đâu.","Cấm để tay cô gái nào khác chạm vào tay anh nhé!"]
    },
    nose:{low:["Hắt xì~ Đừng bẹo mũi {bSelf}!"],mid:["Đỏ hết đầu mũi lên rồi kìa!"],high:["Búng mũi em hoài, tẹt mũi là em bắt đền cả đời đấy!"]},
    eye:{low:["Á đừng chọc mắt, cay mắt đấy!"],mid:["Nhẹ tay kẻo lem hàng mi cong của {bSelf}!"],high:["Anh đang ngắm nốt ruồi lệ dưới mắt em đúng không~"]},
    bangs:{low:["Hỏng hết mái ngố rồi!"],mid:["Chỉnh mái hộ {bSelf} đấy à? Chu đáo ghê~"],high:["Vuốt mái nhẹ nhàng quá đi, cưng anh nhất~"]},
    brow:{low:["Chạm chân mày làm gì thế?"],mid:["Chân mày {bSelf} đang nhíu hả?"],high:["Đừng miết chân mày em nữa mà, nhột lắm~"]},
    chin:{low:["Đừng cù cằm như mèo thế!"],mid:["Nâng cằm lên thế làm {bSelf} ngại muốn xỉu!"],high:["Nâng cằm em thế này là định hôn đúng không anh hư~"]},
    arm:{low:["Đừng kéo tay áo {bSelf} chứ!"],mid:["Tay lạnh quá, ủ ấm cho {bSelf} đi~"],high:["Em thích ôm chặt cánh tay anh không rời nửa bước luôn."]},
    waist:{high:["Áa~ eo em nhột lắm anh ơi, đừng ôm bất ngờ thế!","Eo em nhỏ xíu nằm gọn trong một vòng tay anh luôn nè~","Kéo sát thế này em nghe rõ tiếng tim anh đập luôn rồi…"]},
    chest:{high:["Á!! Anh hư quá đi… sao lại chạm vào chỗ đó thế!!","Ưm… tim em đập nhanh lắm đúng không? Anh đặt tay thấy luôn kìa…","Đừng nghịch nữa… mặt em đỏ bừng hết lên rồi nè…"]},
    thigh:{high:["Áa~ tay anh lạnh quá, chạm vào đùi làm em giật bắn mình!","Váy ngắn đấy nhé, đừng trượt tay lên cao hơn nữa nha anh!!","Ưm… chỗ đó nhạy cảm lắm, anh xoa nhẹ thôi không em nhột…"]},
    leg:{low:["Ơ tự dưng chạm chân {bSelf} làm gì?!"],mid:["Chân hôm nay đi nhiều hơi mỏi thật đó."],high:["Anh bóp chân cho em đỡ mỏi hả? Cưng anh nhất trên đời~"]}
  };

  // 2. MẨU CHUYỆN BÔNG TỰ BẮT CHUYỆN (ĐA DẠNG THEO CẤP ĐỘ, KHÔNG TRÙNG LẶP)
  function mkSp(id, min, max, op, q, g, m, b) {
    const p = (s, isB) => { const x = s.split("~"); return {t:x[0], r:x[1], cause:isB?(x[2]||"mean_words"):null}; };
    return {id, min, max, op, q, good:p(g,0), mid:p(m,0), bad:p(b,1)};
  }
  const SPONT_CHATS = [
    mkSp("sp1",1,2,"Này {bCall}…","Tóc Hime-cut mới cắt này nhìn {bSelf} có hợp không?","Hợp muốn xỉu luôn, tôn mặt {pCall} nhỏ nhắn hẳn!~Thật á? Hôm qua cắt xong cứ lo bị quê cơ!","Trông tiểu thư dịu dàng lắm.~Hì, nghe vậy yên tâm hẳn!","Nhìn hơi rối mắt, để thẳng đẹp hơn.~...Mất công đi cắt cả buổi sáng.~mean_words"),
    mkSp("sp2",1,2,"{bCall} ơi…","Quán trà sữa đầu ngõ mới ra vị mới, {bCall} thử chưa?","Chưa, bữa nào rảnh tụi mình đi thử chung nha!~Chốt kèo luôn, nhớ mang ví đó!","Uống rồi, ngọt dịu ngon lắm.~Ủa đi một mình chẳng rủ ai hết!","Đồ ngọt uống nhiều béo lắm.~...Kệ sở thích của {bSelf} chứ.~mean_words"),
    mkSp("sp3",1,2,"Hỏi nhỏ nha…","Sao dạo này {bCall} hay qua nói chuyện với {bSelf} thế?","Tại thấy {pCall} dễ thương, nói chuyện rất hợp cạ.~Áa nói thẳng thế làm {bSelf} ngại nha!","Tại tụi mình học chung mấy môn nên tiện hỏi bài.~Ừa, có bạn học cùng cũng đỡ chán!","Rảnh rỗi không có việc gì làm thôi.~...Xin lỗi vì tốn thời gian của {bCall} nhé.~ignored"),
    mkSp("sp4",1,2,"Này…","Sáng nay {bSelf} suýt quên thẻ sinh viên ở nhà luôn á!","Lần sau {pSelf} nhắn nhắc {pCall} trước khi đi học nha.~Hì cảm ơn trước nhé, chu đáo ghê!","Hậu đậu quá, tối soạn cặp sẵn đi nhé.~Biết rồi ông cụ non ơi!","Quên thì nghỉ học ở nhà luôn đi.~...Nói chuyện cộc lốc phát ghét.~mean_words"),
    mkSp("sp5",1,2,"À này…","Cô bé Bảo Ngọc hàng xóm nhà {bCall} vui tính ghê nhỉ?","Ừ, nó quen từ nhỏ nên hơi vô tư chút thôi.~Ừm, nhìn hai người cũng thân ghê ha.","Bình thường à, {pSelf} thích nói chuyện với {pCall} hơn.~Thật không đấy? Nghe cũng vui tai~","Đáng yêu hoạt bát hơn khối người.~...Ý là chê {bSelf} nhạt nhẽo à?!~mean_words"),
    mkSp("sp6",1,2,"{bCall} ơi…","Trưa nay căng tin đông quá, {bSelf} chẳng mua kịp bánh su kem…","Chiều {pSelf} ghé tiệm bánh mua bù cho {pCall} hộp ngon hơn!~Thật á?! Cảm ơn {bCall} trước nha!!","Ăn tạm món khác kẻo đói bụng đấy.~Vâng, đành mua bánh mì tạm vậy.","Bánh ngọt ăn nhiều ngán chết.~...Chẳng hiểu gu ăn uống gì hết.~mean_words"),
    mkSp("sp7",3,4,"Bạn thân ơi…","Nhóm bài tập toàn người lười, mình {bSelf} gánh hết phần slide…","Gửi file qua đây {pSelf} thức phụ {pCall} chỉnh nốt cho!~Cứu tinh đời {bSelf} luôn đó!!","Làm xong {pSelf} khao kem đào xả stress nhé!~Chốt đơn!! Có động lực làm liền nè~","Ai bảo hiền để tụi nó đè đầu.~...Đang bực còn mắng thêm nữa.~mean_words"),
    mkSp("sp8",3,4,"Này {bCall}…","Thấy Lâm Khả Hân bên khoa Kinh tế cứ hay liếc nhìn {bCall} đấy nhé.","{pSelf} chẳng để ý cô ấy đâu, chơi với {pCall} là vui nhất!~Hì, biết điều thế mới ngoan!","Chắc cô ấy nhìn nhầm người thôi.~Nhìn nhầm gì mà sáng nào cũng đi ngang qua?!","Hoa khôi khoa người ta mà, nhìn lại chút có sao.~...Vậy qua đó mà nói chuyện với cô ta!~other_girl"),
    mkSp("sp9",3,4,"Ê {bCall}…","Yến Nhi vừa khoe chụp được con mèo mướp béo tròn sau ký túc xá!","Bữa nào rủ {pCall} với Yến Nhi mang pate ra cho bé ăn chung!~Nhất trí!! Yến Nhi nghe chắc khoái lắm!","Con gái tụi mình mê mèo ghê ha.~Mèo mềm mịn đáng yêu mà sao không mê được!","Mèo hoang rụng lông bẩn lắm.~...Yến Nhi nghe thấy là ghim {bCall} luôn đấy.~mean_words"),
    mkSp("sp10",3,4,"Hỏi thật nhé…","{bCall} có ghét kiểu người hay nói dối giấu giếm không?","Ghét cực kỳ, có chuyện gì {pSelf} cũng nói thẳng với {pCall}.~Nghe câu đó {bSelf} thấy yên tâm hơn hẳn đấy.","Chỉ giấu lúc định tạo bất ngờ tặng quà thôi.~Bất ngờ vui thì tạm duyệt nha~","Đôi lúc nói dối cho êm chuyện cũng bình thường.~...Ra là {bCall} cũng hay giấu giếm à.~lied"),
    mkSp("sp11",3,4,"Này…","Mới học công thức làm Tiramisu, cuối tuần {bSelf} làm thử nha?","Làm xong nhớ cho {pSelf} làm giám khảo nếm đầu tiên nhé!~Chốt luôn, cấm chê nếu hơi ngọt đấy!","Tay {pCall} khéo sẵn chắc chắn ngon xuất sắc!~Hì hì phổng mũi rồi nè~","Khéo lại làm hỏng bột phí tiền.~...Chưa ăn đã trù ẻo rồi!!~mean_words"),
    mkSp("sp12",3,4,"{bCall} ơi…","Sắp tới sinh nhật {bSelf} rồi, tự dưng thấy thời gian trôi nhanh ghê…","{pSelf} nhớ kỹ rồi, tới ngày đó nhất định sẽ thật đặc biệt!~Áa nói rồi nhé, cấm quên đấy!","Chúc mừng sớm tuổi 20 thật rực rỡ nha!~Hì cảm ơn trước nhé~","Sinh nhật năm nào chẳng giống nhau.~...Đồ vô tâm.~ignored"),
    mkSp("sp13",5,6,"{bCall} à…","Dạo này một buổi không nhắn tin cho {bCall} là {bSelf} thấy bứt rứt sao ấy…","{pSelf} cũng vậy, lúc nào trong đầu cũng nghĩ tới {pCall}.~Thật hả?! Nói làm tim đập nhanh quá trời…","Hình như tụi mình thân hơn mức bạn bè nhiều rồi đó.~Ưm… chắc là thật sự có gì đó khác rồi.~","Chắc do thói quen cầm điện thoại thôi.~...Ừ, chắc {bSelf} tự đa tình quá.~ignored"),
    mkSp("sp14",5,6,"Này…","Nếu có người thứ ba cố xen vào giữa tụi mình thì {bCall} tính sao?","Không có cửa cho ai chen vào đâu, {pSelf} chỉ chọn mỗi {pCall}!~...Hứa rồi đấy nhé, cấm đổi ý đấy!","Từ chối thẳng thừng và đứng sát bên {pCall}.~Nghe câu đó thấy an toàn hẳn luôn.","Còn tùy xem người kia là ai nữa.~...Ý là vẫn giữ cửa dự phòng à?!~other_girl"),
    mkSp("sp15",5,6,"{bCall} ơi…","Trời trở gió lạnh thế này thèm nắm tay ai đó đi dạo ghê…","Đưa tay đây cho {pSelf} ủ ấm ngay bây giờ luôn!~Ơ… nắm thật đấy nhé, ấm sực luôn nè~","Chiều nay tụi mình ra công viên đi dạo hóng gió nhé!~Vâng, đợi chiều rảnh đi liền.~","Đút tay vào túi áo là hết lạnh ngay.~...Đúng là khúc gỗ biết đi!~ignored"),
    mkSp("sp16",5,6,"Hỏi thật…","Lúc nãy thấy Bảo Ngọc khoác vai {bCall} ngoài sân tự nhiên ghê ha…","Nó quen từ nhỏ nên hơi vô tư, lần sau {pSelf} giữ khoảng cách ngay!~Nhớ đấy, {bSelf} không thích thấy cảnh đó đâu.","Bạn hàng xóm từ bé ấy mà, {pCall} đừng nghĩ nhiều.~Biết thế nhưng nhìn vẫn khó chịu lắm…","Thân từ bé khoác vai có gì lạ?~...Thích khoác vai nó thế thì qua bên đó luôn đi!~other_girl"),
    mkSp("sp17",7,8,"Anh ơi…","Giữa em với tất cả mấy cô gái xung quanh anh, ai là duy nhất?","Chỉ có duy nhất {pCall} thôi, mấy người kia không có cửa so sánh!~Hì, trả lời nhanh thế mới xứng đáng được hôn thưởng~","Em là người yêu của anh mà, hỏi gì nữa cô ngốc.~Nhưng em vẫn thích nghe anh khẳng định lại cơ!","Mỗi người có vai trò riêng, so sánh kỳ lắm.~...Đừng nói kiểu ba phải thế với em!~other_girl"),
    mkSp("sp18",7,8,"Anh à…","Hôm nay em thấy Khả Hân nhắn tin cảm ơn anh, cô ta có ý gì thế?","Chuyện bài vở bình thường, để anh đưa điện thoại em xem hết luôn.~Ừm… anh minh bạch thế em mới yên tâm.~","Anh đã từ chối khéo không gặp riêng rồi em đừng lo.~Ngoan lắm, giữ khoảng cách tuyệt đối với cô ta vào.","Nhắn xã giao thôi mà em kiểm soát ghê thế!~...Hóa ra anh thấy em phiền phức rồi chứ gì?!~lied"),
    mkSp("sp19",7,8,"Anh yêu…","Tối nay mưa to sấm chớp quá, anh ở lại ôm em ngủ được không?","Ôm trọn cục bông nhỏ tới sáng luôn chứ còn gì nữa!~Hihi… ấm áp nhất trên đời luôn anh ơi~","Đợi tạnh mưa hoặc ở hẳn lại đây canh giấc cho em nhé.~Ở lại đi, em không cho anh bước ra cửa đâu.","Anh còn nhiều việc phải về phòng làm.~...Lúc nào cũng việc, bỏ em một mình lạnh lẽo…~ignored"),
    mkSp("sp20",9,10,"Chồng ơi…","Nếu sau này em ghen tuông và giữ chặt anh cả ngày thì anh có sợ không?","Không sợ, {pSelf} tình nguyện ở trong vòng tay {pCall} cả đời!~...Ngoan quá anh yêu. Mãi mãi chỉ có mình em thôi nhé.~","Em có ghen cũng là vì yêu anh quá thôi, anh chiều vợ hết.~Ôm anh chặt cứng luôn không cho đi đâu nữa!","Ghen vừa thôi, ngột ngạt lắm vợ ơi.~...Anh chán em rồi đúng không?! Anh định bỏ em à?!~jealous_look"),
    mkSp("sp21",9,10,"Anh à…","Em cứ nhìn mãi chiếc nhẫn trên tay mà vẫn thấy như đang mơ vậy…","Không phải mơ đâu, từ giờ em chính thức thuộc về riêng anh rồi!~Và anh cũng chỉ được thuộc về riêng mình em thôi…","Nắm tay nhau đi hết quãng đường còn lại nhé vợ yêu.~Vâng, kiếp này em bám chặt anh không buông đâu!","Đeo lâu quen tay là hết thấy lạ ngay.~...Chẳng biết trân trọng khoảnh khắc gì hết.~mean_words")
  ];

  // 3. TIN NHẮN RIÊNG CỦA BÔNG (100% ĐỘC LẬP, CHIA ĐÚNG CẤP ĐỘ, KHÔNG CÓ DẤU # HAY LẦN!)
  function mkPh(id, min, max, q, g, m, b) {
    const p = (s, isB) => { const x = s.split("~"); return {t:x[0], r:x[1], aff:isB?-14:15, tru:isB?-6:4, moo:isB?-16:12, cause:isB?(x[2]||"mean_words"):null}; };
    return {id, min, max, q, good:p(g,0), mid:p(m,0), bad:p(b,1)};
  }
  const BONG_PHONE_CHATS = [
    // Lv.1-2
    mkPh("ph1",1,2,"Nay {bCall} về tới nhà chưa, ngoài đường gió hơi lạnh đó.","Về tới phòng rồi, {pCall} mặc áo ấm chưa đấy?~Ừa vừa về xong, nhớ uống nước ấm nha!","Chưa, đang kẹt xe ngay đầu ngõ nè.~Đi đứng cẩn thận nha kẻo trễ tối!","Hỏi làm gì thế?~...Hỏi xã giao cho lịch sự thôi mà.~mean_words"),
    mkPh("ph2",1,2,"Chiều nay tiết cuối thầy cho nghỉ sớm, {bCall} có ghé thư viện không?","Có chứ, qua ngồi đọc bài chung với {pCall} nha!~Ok qua tầng 2 bàn gần cửa sổ nhé!","Nay hơi bận chút chắc về thẳng phòng.~Ừa hẹn hôm khác nha!","Không rảnh ngồi thư viện.~...Ừ, thôi vậy.~ignored"),
    mkPh("ph3",1,2,"Áa nãy đánh rơi mất cây bút đẹp ngoài sân mà tìm không thấy…","Mai {pSelf} mang cây bút mới sang bù cho {pCall} nhé?~Thật á, cảm ơn trước nha!","Thử hỏi bác bảo vệ đầu hành lang xem.~May quá vừa tìm thấy ở bàn bên rồi!","Có cây bút thôi cũng làm rơi.~...Ừ {bSelf} hậu đậu được chưa.~mean_words"),
    mkPh("ph4",1,2,"Bông mới mua được bịch kẹo đào Nhật thơm lắm, mai cho {bCall} thử nha!","Nhớ chừa cho {pSelf} viên ngọt nhất nha!~Cất riêng 3 viên phần {bCall} rồi!","Cảm ơn {pCall} trước nhé, khách sáo quá.~Có gì đâu, bạn học cùng mà~","Không thích ăn kẹo đồ ngọt.~...Thế khỏi cho luôn.~mean_words"),
    mkPh("ph5",1,2,"Hôm nay giảng đường mở điều hòa lạnh như tủ đá, run cầm cập luôn…","Mặc thêm áo khoác vào {pCall}, lát {pSelf} mang cacao nóng qua!~Áa chu đáo thế, cảm ơn trước nha!","Xoa hai tay cho ấm rồi chút ra nắng đi bộ chút.~Vâng, vừa ra hành lang sưởi nắng rồi~","Ai bảo không mang áo khoác.~...Sáng thấy nắng to ai ngờ đâu.~mean_words"),
    mkPh("ph6",1,2,"Thấy con mèo mướp béo tròn lăn ngoài cổng trường nè, cưng xỉu!","Chụp tấm ảnh gửi {pSelf} xem với, chắc mập lắm nhỉ!~Gửi liền đây, nhìn cái bụng tròn vo của nó kìa!","Lần sau tụi mình mang ít hạt ra cho bé ăn nha.~Ưm, {bCall} tốt bụng ghê á~","Mèo hoang cắn bậy đấy, tránh xa ra.~Nó hiền queo à, chẳng cắn ai đâu.~mean_words"),
    // Lv.3-4
    mkPh("ph7",3,4,"Bạn thân ơi, nhóm mình vừa qua môn bài thuyết trình rồi nè!!","Chúc mừng {pCall}!! Chiều {pSelf} khao trà sữa ăn mừng nha!~Yes!! Đúng món trân châu đường đen nhé!!","Thấy chưa, {pSelf} bảo {pCall} làm được mà!~Hì cảm ơn vì hôm qua thức phụ sửa slide.~","Qua môn thôi mà làm gì ồn ào thế.~...Mất hết cả hứng ăn mừng.~mean_words"),
    mkPh("ph8",3,4,"Nay đi ngang qua shop thấy cái kẹp nơ xinh xỉu, nhưng phân vân màu quá…","Màu nào lên tóc Hime-cut của {pCall} cũng xinh hết!~Hihi nghe xong mua luôn cả hai màu rồi nè~","Chọn màu đen viền ngọc trai cho hợp tông đồ đi!~Chuẩn gu luôn, lấy ngay cái này!","Đắt thì đừng mua cho phí tiền.~...Tự dưng chê phũ thế.~mean_words"),
    mkPh("ph9",3,4,"Đang đi bộ gặp con gián to đùng bò ngay cửa phòng trọ huhu…","Đứng yên trên ghế đi, {pSelf} chạy qua xử lý trong 5 giây!~Nhanh lên cứu mạng!! Nổi hết da gà rồi nè!!","Lấy cái chổi đẩy nhẹ nó ra hành lang đi {pCall}.~Run muốn rớt điện thoại luôn rồi…","Con gián thôi mà la lối gì.~...Nó biết bay đấy đồ vô tâm!!~scared_her"),
    mkPh("ph10",3,4,"Hồi chiều thấy Trần Bảo Ngọc chạy sang rủ {bCall} đi đâu thế?","Nó nhờ qua phụ bê thùng sách thôi, làm xong {pSelf} về liền!~À… tưởng hai người đi ăn riêng.~","Bạn hàng xóm nhờ vặt ấy mà, {pCall} đừng bận tâm.~Ừa tại thấy cô ấy khoác vai tự nhiên quá.","Đi đâu kệ tụi {pSelf}, hỏi kỹ thế?~...Ờ, xin lỗi vì nhiều chuyện!~other_girl"),
    mkPh("ph11",3,4,"Tự dưng tối nay thèm tokbokki phô mai kéo sợi dã man luôn!","Qua rủ {pCall} đi quán Hàn cổng sau ăn thả ga nhé!~Yes!! Đợi 10 phút {bSelf} thay đồ liền!","Đặt giao tận phòng ăn nóng hổi luôn nhé?~Đỉnh quá trời ơi, cảm ơn trước nha~","Tối ăn tinh bột béo lắm, nhịn đi.~...Chẳng biết chiều người ta chút nào.~mean_words"),
    // Lv.5-6
    mkPh("ph12",5,6,"Tối nay trăng sáng ghê, tự dưng muốn nghe giọng {bCall} quá…","Gọi điện cho {pCall} ngay đây, nói tới lúc buồn ngủ luôn nha!~Ưm… giọng {bCall} qua điện thoại ấm dã man…","Chờ 1 phút {pSelf} ra ban công cho yên tĩnh rồi gọi!~Vâng ạ, đang ôm gối chờ nè~","Khuya rồi nhắn chữ thôi, gọi ngại lắm.~...Lúc nào cũng né tránh thế.~ignored"),
    mkPh("ph13",5,6,"Lâm Khả Hân vừa nhắn xin số {bCall} từ nhóm lớp đấy, cậu có nhắn lại không?","Không bao giờ! {pSelf} chỉ nhắn chuyện quan trọng với {pCall} thôi.~Ngoan quá đi mất, giữ khoảng cách với cô ta nha!","Chắc hỏi tài liệu CLB thôi, {pSelf} sẽ trả lời ngắn gọn.~Ừm… đừng tỏ ra nhiệt tình quá với cô ta đó.","Xinh thế xin số thì làm quen cho vui.~...Đi mà làm quen với hoa khôi đi!!~other_girl"),
    mkPh("ph14",5,6,"Lỡ mua bộ váy mới hơi ngắn chút, chỉ mặc khi đi cùng {bCall} thôi nha?","Mặc lúc đi riêng với {pSelf} thôi, cấm mặc khi đi một mình nha!~Áa nghe giọng ghen nhẹ cưng thế không biết~","Chắc chắn đẹp xuất sắc luôn cho xem.~Hì, lần sau đi chơi {bSelf} mặc cho ngắm!","Mặc gì chẳng được.~...Mất công hỏi ý kiến mà trả lời hời hợt thế.~ignored"),
    mkPh("ph15",5,6,"Qua mơ thấy {bCall} đi chơi với cô gái khác làm {bSelf} khóc luôn á…","Chỉ là mơ thôi, tỉnh dậy thấy {pSelf} vẫn chỉ hướng về {pCall} mà!~Hức… mơ thôi mà cảm giác thật kinh khủng, đừng bỏ {bSelf} nhé.","Chạy qua ôm {pCall} chứng minh giấc mơ toàn ngược lại nha!~Ưm… qua nhanh đi, muốn ôm thật chặt…","Mơ nhảm thế cũng tin rồi khóc được.~...Tâm lý yếu ớt thế làm {bCall} mệt lắm đúng không.~ignored"),
    // Lv.7-8
    mkPh("ph16",7,8,"Anh ơi… tối nay em nấu súp hơi mặn chút xíu, anh có chê không?","Vợ tương lai nấu thì mặn mấy anh cũng ăn sạch không chừa giọt nào!~Hihi dẻo miệng thế ai mà giận nổi chứ~","Thêm chút nước ấm là vừa vị ngay, công sức em nấu quý nhất mà.~Dịu dàng quá trời, em thương anh nhất!","Mặn quá chắc anh nuốt không nổi đâu.~...Hức, đứng bếp cả tiếng mà nói thế à…~mean_words"),
    mkPh("ph17",7,8,"Dạo này em thấy Khả Hân cứ hay tìm cớ nhắn tin cho anh khuya lắm nhé…","Anh chụp màn hình cho em xem nè, anh đã từ chối rõ ràng rồi!~Tin tưởng anh yêu nhất trên đời luôn!","Anh chỉ rep 1 câu đúng việc CLB rồi không nói gì thêm đâu em yên tâm.~Vẫn phải đề phòng cô ta đấy nhé anh!","Anh lịch sự không muốn mất lòng bạn học thôi.~...Anh sợ mất lòng cô ta nhưng không sợ em đau lòng à?!~other_girl"),
    mkPh("ph18",7,8,"Cái dấu đỏ trên cổ hôm qua tới giờ chưa tan kìa, tại anh hết đó!!","Để anh lấy khăn cổ quàng giúp em hoặc che khuyết điểm nhé, ở phòng cứ để nguyên~Đồ hư hỏng, ai cho đánh dấu rõ thế này chứ!!","Đánh dấu để ai nhìn vào cũng biết em là hoa đã có chủ!~Hứ… ngại muốn độn thổ luôn rồi nè…~","Ai bảo hôm qua không chịu né ra.~...Lúc hôn giữ chặt cổ không cho né mà giờ nói thế à?!~mean_words"),
    mkPh("ph19",7,8,"Anh ơi, điện thoại anh chưa cài hình nền ảnh em nha!","Đợi 3 giây, cài ngay tấm {pCall} cười tít mắt lên màn hình khóa!~Chụp màn hình gửi em kiểm chứng ngay đi nha anh~","Cài ngay ảnh hai đứa nắm tay lên đây rồi nè!~Ngọt thế làm tim em nhảy ra ngoài mất!","Quên mất tiêu, dùng hình mặc định cho đỡ rối.~...Hứ, anh chẳng chịu đánh dấu chủ quyền gì hết.~ignored"),
    // Lv.9-10
    mkPh("ph20",9,10,"Chồng ơi… nay tan làm sớm nhớ ghé mua Sữa tươi trân châu đường đen cho vợ nha!","Nhớ rồi vợ yêu, mua thêm Tiramisu cho vợ ăn tối luôn!~Chồng em số một hành tinh!! Về vợ thưởng hôn sâu~","Đang đứng trước quán mua đúng vị vợ mê rồi nè.~Nhanh về với vợ nha anh yêu!","Hôm nay anh mệt lắm, vợ tự đặt app giao đi.~...Nhờ có ly trà sữa mà cũng lười đi mua cho vợ!~ignored"),
    mkPh("ph21",9,10,"Vợ nằm trong chăn đếm ngược từng phút chờ chồng về ôm ngủ đây nè…","Đang phóng xe về ngay, 5 phút nữa ôm trọn vợ vào lòng!~Nhanh nhé chồng ơi, đêm nay em không cho ngủ sớm đâu~","Về tắm sạch là anh chui ngay vào chăn ủ ấm cho vợ!~Vâng ạ, vợ chờ anh~","Tăng ca khuya lắm, ngủ trước đi đừng đợi.~...Đêm nào cũng về muộn bỏ vợ một mình…~ignored"),
    mkPh("ph22",9,10,"Nếu lỡ kiếp này có ai dám cướp anh khỏi tay em… anh biết em sẽ làm gì không?","Không ai cướp nổi đâu vì anh tự nguyện khóa chặt đời mình bên vợ rồi!~...Câu trả lời làm em hạnh phúc muốn rùng mình luôn đó.~","Chỉ cần em bình tĩnh, trái tim anh mãi thuộc về duy nhất em.~Em tin anh, đừng bao giờ phản bội niềm tin này nhé…","Em nói chuyện rùng rợn quá rồi đấy, bình tĩnh lại đi.~...Anh thấy tình yêu của em đáng sợ rồi chứ gì?!~jealous_look")
  ];

  // 4. HỘP THƯ NGOÀI & 4 NPC NỮ PHỤ — 100% CÂU TRẢ LỜI ĐÚNG NGỮ CẢNH, KHÔNG CÒN LẦN 2/LẦN 3 HAY TRẢ LỜI VÔ LÝ!
  function mkNpc(id, npcId, from, text, o1, o2, o3) {
    const po = s => { const x = s.split("~"); return {t:x[0], aff:+x[1]||0, tru:+x[2]||0, jea:+x[3]||0, obs:+x[4]||0, xu:+x[5]||0, hrt:+x[6]||0, r:x[7]||"", cause:x[8]||null}; };
    return {id, npcId, from, text, opts:[po(o1), po(o2), po(o3)]};
  }
  const NPC_INBOX = [
    // LÂM KHẢ HÂN (Nữ phụ chính - trà xanh)
    mkNpc("n_kh1","khahan","Lâm Khả Hân 🌹","Chào cậu, mình mới tìm thấy quán trà bánh yên tĩnh lắm, cuối tuần cậu đi thử cùng mình nhé?",
      "Xin lỗi Khả Hân, cuối tuần mình có hẹn đi cùng Bông rồi.~4~6~-10~0~0~0~Từ chối thẳng thắn thế Bông yên tâm lắm!",
      "Để xem cuối tuần rảnh lúc nào mình nhắn lại nhé.~-6~-6~24~12~0~8~'Xem rảnh lúc nào' cơ đấy?! Anh định đi riêng với cô ta à?!~other_girl",
      "Xóa ngay đoạn chat cho đỡ phiền.~0~-14~30~18~0~12~Sao anh lại lén xóa tin nhắn từ Khả Hân?! Giấu giếm gì đúng không?!~lied"),
    mkNpc("n_kh2","khahan","Lâm Khả Hân 🌹","Cảm ơn cậu hôm qua phụ mình cầm chồng sách lên khoa nha! Hôm nay mình mời cậu ly cà phê nhé?",
      "Chuyện nhỏ thôi, bạn học giúp nhau bình thường, mình không nhận cà phê riêng đâu.~4~6~-8~0~0~0~Giữ khoảng cách rõ ràng thế Bông rất thích!",
      "Ok tiện đường thì đi uống nhanh 15 phút nha.~-8~-8~32~16~0~12~Đi uống cà phê riêng với hoa khôi vui lắm đúng không?!~other_girl",
      "Đã xem và không trả lời thêm.~2~2~-2~0~0~0~Không dây dưa với cô ta là đúng rồi."),
    mkNpc("n_kh3","khahan","Lâm Khả Hân 🌹","Ơ chiếc kẹp tóc trên bàn cậu lúc nãy là của Bông à? Nhìn hơi đơn giản nhỉ, mình có mẫu xịn hơn tặng bạn cậu nha?",
      "Kẹp tóc đó là kỷ vật tụi mình, mình thích nhất kiểu đó, cảm ơn cậu.~12~8~-10~0~0~0~Bông nghe được câu này cảm động muốn rơi nước mắt luôn!!",
      "Ừ nhìn cũng đơn giản thật, cậu có mắt thẩm mỹ ghê.~-14~-10~28~14~0~18~Anh đồng tình với cô ta chê đồ của em quê mùa à?!~mean_words",
      "Cười trừ cho qua không bình luận.~-4~-4~12~6~0~6~Sao anh không bênh em nửa lời thế?!~other_girl"),
    mkNpc("n_kh4","khahan","Lâm Khả Hân 🌹","Tối nay mưa to quá mà xe mình hỏng mất rồi… cậu qua đón mình một đoạn được không?",
      "Xin lỗi mình đang bận bên Bông rồi, cậu gọi xe công nghệ cho an toàn nhé.~8~6~-10~0~0~0~Không lung lay trước chiêu trò của cô ta, quá tuyệt!",
      "Đợi chút mình chạy qua đón cậu ngay!~-16~-12~40~24~0~18~Trời mưa bỏ em một mình để chạy đi đón Khả Hân?!~other_girl",
      "Gửi số tiệm sửa xe gần đó cho cô ấy tự gọi.~6~4~-6~0~0~0~Xử lý vừa lịch sự vừa chuẩn mực!"),
    mkNpc("n_kh5","khahan","Lâm Khả Hân 🌹","Bài tập nhóm chỗ này khó quá, tối nay cậu qua phòng tự học giảng riêng cho mình chút nhé?",
      "Cậu chụp câu hỏi gửi lên nhóm lớp đi, mình giải thích chung luôn cho tiện.~6~6~-8~0~0~0~Không gặp riêng phòng tối, quá tỉnh táo!",
      "Ok 8h mình qua phòng tự học ngồi chỉ cho cậu.~-10~-10~34~16~0~14~Tối muộn vào phòng tự học riêng với cô ta làm gì?!~other_girl",
      "Xin lỗi tối nay mình bận ôn bài cùng Bông rồi.~10~6~-10~0~0~0~Ôn bài với Bông thích hơn nhiều!"),
    // TRẦN BẢO NGỌC (Cô bé hàng xóm)
    mkNpc("n_bn1","baongoc","Trần Bảo Ngọc 🌼","Anh ơiii sang ăn chè bưởi mẹ em mới nấu nè, múc riêng cho anh một tô to đùng luôn!",
      "Cảm ơn hai bác với Ngọc, để anh mang sang mời cả Bông ăn chung cho vui nha!~8~4~-4~0~0~0~Chia sẻ rõ ràng thế Bông ăn ngon mà không ghen chút nào!",
      "Qua ngồi ăn riêng bên nhà Ngọc luôn cho nóng!~-8~-6~24~10~0~8~Suốt ngày sang nhà cô bé hàng xóm ăn chè riêng thế à?!~other_girl",
      "Nhắn bảo anh vừa ăn no rồi, gửi lời cảm ơn bác gái nhé.~4~4~-6~0~0~0~Từ chối khéo lắm!"),
    mkNpc("n_bn2","baongoc","Trần Bảo Ngọc 🌼","Hồi nhỏ anh hay cõng em đi mua kem, cuối tuần này hai anh em mình đi ăn kem lại nha?",
      "Giờ lớn rồi khác xưa, cuối tuần anh dẫn Bông đi chơi rồi Ngọc rủ bạn khác nha.~10~6~-8~0~0~0~Ranh giới quá khéo léo!",
      "Ok hồi nhỏ vui ghê, cuối tuần anh qua rủ Ngọc đi ăn kem!~-10~-8~28~14~0~10~Hẹn đi ăn kem riêng ôn kỷ niệm hồi nhỏ luôn cơ à?!~other_girl",
      "Rủ cả Bông đi ăn kem chung 3 người cho vui!~2~2~8~4~0~2~Đi chung cũng được, nhưng cấm cô ấy khoác tay anh đấy!"),
    mkNpc("n_bn3","baongoc","Trần Bảo Ngọc 🌼","Anh ơi vòi nước ngoài sân nhà em bị lỏng, anh rảnh qua siết hộ em 2 phút được không?",
      "Bảo Ngọc gọi chú thợ điện nước đầu ngõ qua sửa cho chắc chắn nhé, anh đang bận.~6~4~-6~0~0~0~Xử lý gọn gàng!",
      "Nhắn báo Bông một tiếng rồi chạy sang siết đúng 2 phút là về ngay.~4~4~6~2~0~0~Biết báo trước cho em yên tâm là tạm chấp nhận đó.",
      "Chạy sang sửa xong ở lại nói chuyện cả tiếng không nhắn Bông.~-12~-10~30~16~0~12~Sửa vòi nước gì mà mất cả buổi tối không thèm rep tin nhắn?!~other_girl"),
    // ĐỖ THANH HẰNG (Đàn chị Bob Cut)
    mkNpc("n_th1","thanhhang","Đỗ Thanh Hằng 🍷","Tối nay 8h CLB cần người phụ kiểm kê gấp, làm xong chị gửi ngay 180 Xu bồi dưỡng nhé?",
      "Xin lỗi chị, tối nay em hẹn ở bên Bông rồi nên xin phép nhường bạn khác ạ.~10~6~-8~0~0~0~Chọn Bông thay vì tiền làm thêm tối!",
      "Nhận kèo ngay! Kiếm thêm 180 Xu về mua quà cho Bông!~-6~-2~14~6~180~8~Tối nào cũng đi làm với đàn chị Hằng tới khuya… bỏ em một mình.~late",
      "Xin phép chị cho dắt Bông qua ngồi đợi cùng em làm luôn!~12~4~0~0~130~0~Vừa có tiền vừa được ở cạnh nhau, quá khéo!"),
    mkNpc("n_th2","thanhhang","Đỗ Thanh Hằng 🍷","Chị vừa có dư cặp vé triển lãm nghệ thuật tối thứ bảy, đi xem cùng chị cho mở mang đầu óc không?",
      "Em cảm ơn chị Hằng, nhưng cuối tuần em dành trọn cho Bông rồi ạ.~8~6~-8~0~0~0~Dứt khoát quá chuẩn!",
      "Tuyệt quá, em đi cùng chị học hỏi thêm!~-10~-8~26~12~0~10~Đi triển lãm riêng với đàn chị quyến rũ thế mà chẳng rủ em!~other_girl",
      "Hỏi mua lại cặp vé đó để dẫn Bông đi xem chung!~14~6~-6~0~-40~0~Áa dẫn em đi triển lãm nghệ thuật thích quá anh ơi!!"),
    // PHẠM YẾN NHI (Bạn thân Bông - Quân sư)
    mkNpc("n_yn1","yennhi","Phạm Yến Nhi 🐈‍⬛","Nói nhỏ cho nghe: Con Vi nó ghét nhất mấy món đắng ngắt như khổ qua, cà phê đen với rau mùi tanh như cần tây/diếp cá nhé. Đừng có dại mà mua nhầm!",
      "Cảm ơn quân sư Yến Nhi nhiều, ghi sổ liền không dám mua nhầm!~6~4~0~0~0~0~Có bạn thân của em mách nước sướng ghê!",
      "Cảm ơn Nhi, lát gửi tặng bé mèo nhà Nhi gói súp thưởng Churu nha!~10~6~0~0~-20~0~Yến Nhi khen cậu biết điều nhất hệ mặt trời luôn!",
      "Mình tự tìm hiểu được, không cần nhắc đâu.~-6~-4~0~0~0~0~Sao nói chuyện khó nghe với bạn thân {bSelf} thế!~mean_words"),
    mkNpc("n_yn2","yennhi","Phạm Yến Nhi 🐈‍⬛","Này!! Hôm qua thấy Lâm Khả Hân lượn lờ gần lớp cậu hơi nhiều đấy nhé. Lo mà giữ chừng mực không con Vi khóc là tôi chặn cửa cậu đầu tiên đấy!",
      "Yên tâm 100%, trong mắt mình chỉ có mỗi Vi thôi, không bao giờ để cô ấy buồn.~10~6~-6~0~0~0~Yến Nhi bảo cậu trả lời uy tín phết!",
      "Cảm ơn Nhi đã nhắc, mình sẽ giữ khoảng cách tuyệt đối với Khả Hân.~8~6~-6~0~0~0~Biết giữ khoảng cách thế mới chuẩn chứ.",
      "Chuyện của tụi mình bạn đừng lo quá.~-8~-6~8~4~0~6~Yến Nhi lo cho {bSelf} mà nói thế à?!~mean_words"),
    mkNpc("n_yn3","yennhi","Phạm Yến Nhi 🐈‍⬛","Này, con Vi thích nhất là Sữa tươi trân châu đường đen, Kem đào với bánh Tiramisu đó. Lúc nào nó dỗi cứ thử lấy mấy món đó dỗ xem!",
      "Đúng lúc đang cần bí kíp! Cảm ơn quân sư Yến Nhi nhiều nha!~6~4~0~0~0~0~Nắm thóp được hết gu ăn uống của Bông rồi!",
      "Nhắn hỏi thêm Nhi xem dạo này Vi thích món quà nào nhất.~8~4~0~0~0~0~Yến Nhi bật mí Vi mê nhất hoa tường vi với gấu thỏ trắng!",
      "Thả tim tin nhắn cảm ơn nhanh.~2~2~0~0~0~0~Đã ghi nhớ bí kíp!"),
    // NGƯỜI NGẪU NHIÊN (TRẢ LỜI 100% ĐÚNG NGỮ CẢNH!)
    mkNpc("n_r1","other","Bạn Học Cùng Lớp 🎓","Ê mai thầy kiểm tra giữa kỳ đột xuất chương 3 đấy, nhớ ôn kỹ phần công thức nha!",
      "Cảm ơn mày nhắc kịp lúc! Tối nay tao ôn kỹ chương 3 liền!~4~4~0~0~25~0~Chăm chỉ học bài tốt lắm!",
      "Nhắn rủ Bông sang bàn bên cùng ôn chương 3 với nhau luôn!~12~4~0~0~0~0~Hai đứa cùng ôn bài đạt điểm cao vút luôn!",
      "Toang rồi, chụp tao xin tờ đề cương ôn gấp với mày ơi!~2~0~0~0~10~0~May mà có bạn nhắc không là tiêu đời rồi!"),
    mkNpc("n_r2","other","Minh Quân 🎱","Ê tối nay qua quán bida đầu ngõ làm vài cơ giao lưu không mày? Thiếu đúng 1 chân!",
      "Ok qua làm nhanh một tiếng kiếm kèo rồi về sớm với Bông!~2~2~4~2~55~0~Đi chơi với bạn xong nhớ về đúng giờ nha!",
      "Hôm nay tao hẹn ở cạnh Bông rồi, để cuối tuần tao qua chiến bù!~10~4~-6~0~0~0~Ở lại với {bSelf} là thích nhất rồi!",
      "Rủ luôn Bông đi cùng xem tao trổ tài đánh bida!~12~4~0~0~30~0~Đi liền!! Lâu lắm chưa thấy {bCall} cầm cơ bida!"),
    mkNpc("n_r3","other","Anh Chủ Quán ☕","Tối nay quán đông khách đột xuất, em rảnh qua phụ anh chạy bàn 2 tiếng anh gửi ngay 140 Xu nhé!",
      "Em nhận ca luôn anh ơi! Kiếm thêm Xu mua đồ cho Bông!~4~2~0~0~140~0~Làm việc chăm chỉ giỏi quá trời luôn~",
      "Xin lỗi anh tối nay em lỡ hẹn với Bông rồi, mai em phụ anh bù nha!~10~4~-4~0~0~0~Luôn ưu tiên giữ lời hứa với {bSelf}!",
      "Cho em nhận ca ngắn 1 tiếng rồi về sớm với Bông nhé anh!~8~2~0~0~75~0~Vừa kiếm được tiền vừa kịp về với em!"),
    mkNpc("n_r4","other","Shipper Giao Hàng 📦","Alo bạn ơi có đơn hàng bánh & hoa giao tới cổng khu trọ nè, bạn xuống nhận giúp mình nha!",
      "Vâng em chạy xuống cổng nhận ngay đây, cảm ơn anh shipper!~6~2~0~0~15~0~Nhận đồ nhanh gọn lẹ!",
      "Nhờ anh gửi chú bảo vệ cổng hộ em, 5 phút nữa em xuống lấy nhé.~2~0~0~0~0~0~Đã nhận đồ an toàn.",
      "Kiểm tra kỹ lại số phòng kẻo giao nhầm đơn người khác nhé anh!~4~4~0~0~0~0~Cẩn thận thế là tốt lắm!")
  ];

  // 5. 12 SỰ KIỆN NẮM TAY & SỰ KIỆN MỐC
  const HAND_EVENTS = [
    {id:"he1",min:2,title:"🤝 Lần Đầu Chạm Tay Tình Cờ",desc:"Khi hai người bước song song, mu bàn tay bạn khẽ chạm vào tay Bông. Em hơi giật mình nhưng không rụt tay lại…",opts:[{t:"Khẽ ngoắc ngón út vào tay em: 'Đi cạnh nhau cho đỡ lạc nhé'",r:"Á… tim {bSelf} đập nhanh quá nè, thôi giữ yên thế này đi~",aff:16,tru:4,itm:4,bl:14},{t:"Nắm gọn bàn tay nhỏ nhắn giữ cho ấm",r:"Tay {bCall} ấm sực luôn… chẳng muốn buông nữa đâu.",aff:18,tru:5,itm:6,bl:18},{t:"Rụt vội tay lại xin lỗi rối rít",r:"Ơ… chạm chút thôi mà giật mình thế, tưởng {bSelf} làm gì sai.",aff:-4,tru:0,itm:0,bl:4}]},
    {id:"he2",min:3,title:"❄️ Gió Lạnh Đút Tay Vào Túi Áo",desc:"Gió thổi lạnh buốt khiến hai bàn tay Bông đỏ ửng lên vì cóng.",opts:[{t:"Nắm tay em kéo thẳng vào trong túi áo khoác ấm của bạn",r:"Áa… trong túi áo {bCall} ấm như lò sưởi luôn ấy!!",aff:22,tru:6,itm:8,bl:20},{t:"Áp hai lòng bàn tay xoa nhẹ thổi hơi ấm cho em",r:"Ưm… ấm dần lên rồi nè, cảm ơn {bCall} nha~",aff:16,tru:5,itm:5,bl:12},{t:"Bảo em tự đút tay vào túi áo của em đi",r:"Xì… khúc gỗ chẳng biết ga lăng gì cả!",aff:-8,tru:-2,itm:0,bl:0}]},
    {id:"he3",min:4,title:"🎬 Đan Mười Ngón Tay Trong Rạp Tối",desc:"Ánh đèn rạp phim vừa tắt, Bông khẽ đặt bàn tay lên tay vịn giữa hai ghế như đang chờ đợi.",opts:[{t:"Đan chặt mười ngón tay vào nhau không buông suốt bộ phim",r:"Ưm… nắm chặt thế này hết tập trung xem phim luôn rồi nè…",aff:24,tru:6,itm:10,bl:24},{t:"Đặt tay lên mu bàn tay em vỗ nhẹ an tâm",r:"Ấm áp quá đi mất~",aff:15,tru:4,itm:5,bl:12},{t:"Cầm hộp bắp lên ăn không để ý",r:"...Chẳng hiểu ý người ta gì hết trơn.",aff:-8,tru:-2,itm:0,bl:0}]},
    {id:"he4",min:5,title:"🌧️ Băng Qua Đường Dưới Cơn Mưa",desc:"Đèn xanh dành cho người đi bộ sắp hết, đường hơi trơn sau cơn mưa.",opts:[{t:"Nắm chặt cổ tay kéo em chạy sát bên mình băng qua đường",r:"Áa chạy chậm thôi ngã bây giờ! …Mà nắm chắc thế này an toàn ghê~",aff:20,tru:6,itm:8,bl:16},{t:"Vòng tay giữ eo lẫn nắm tay che ô cho em",r:"Cưng muốn xỉu luôn anh ơi!!",aff:24,tru:7,itm:10,bl:20},{t:"Chạy vượt sang trước rồi ngoái lại gọi em",r:"Ủa bỏ rơi người ta giữa vạch kẻ đường luôn hả?!",aff:-10,tru:-4,itm:0,bl:0}]},
    {id:"he5",min:6,title:"👀 Đánh Dấu Chủ Quyền Trước Mặt Khả Hân",desc:"Đi ngang qua Khả Hân ngoài sân trường, Bông bất giác siết chặt lấy tay bạn.",opts:[{t:"Đưa tay lên trước ngực mỉm cười, hôn nhẹ mu bàn tay Bông",r:"Áaa!! Anh làm thế trước mặt cô ta luôn hả?! …Mà em thích lắm!!",aff:26,tru:8,itm:12,bl:26,jea:-20},{t:"Nắm chặt hơn và kéo em bước ngang qua thẳng thừng",r:"Hừm… thế mới đúng là người chỉ thuộc về riêng em chứ.",aff:20,tru:6,itm:8,bl:16,jea:-14},{t:"Lúng túng buông tay Bông ra vì ngại Khả Hân nhìn",r:"...Anh sợ Khả Hân thấy anh đi với em tới mức phải buông tay ra à?!",aff:-24,tru:-14,itm:-4,bl:0,cause:"other_girl"}]},
    {id:"he6",min:7,title:"🌙 Không Chịu Buông Lúc Chia Tay Cổng Trọ",desc:"Đã đứng trước cửa phòng buổi tối nhưng Bông cứ nắm chặt vạt tay bạn không chịu thả ra.",opts:[{t:"Kéo em vào lòng ôm thêm 5 phút rồi hôn trán chào ngủ ngon",r:"Ưm… ôm thế này mai gặp sớm nha anh yêu~",aff:26,tru:8,itm:12,bl:22},{t:"Xoa nhẹ mu bàn tay dỗ: 'Mai sáng anh lại qua đón em sớm'",r:"Hứa rồi đấy nhé, mai ngủ dậy phải thấy tin nhắn của anh đầu tiên!",aff:18,tru:6,itm:8,bl:14},{t:"Gỡ tay em ra bảo muộn rồi phải về ngủ",r:"...Về sớm thế cũng chẳng giữ em thêm được 1 phút nào.",aff:-12,tru:-4,itm:0,bl:0}]}
  ];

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
     opts:[{t:"Đeo nhẫn vào ngón áp út: 'Làm vợ anh nhé, Bông!'",r:"Hức… em đồng ý! Cả đời này em chính thức là vợ anh rồi!!",aff:80,tru:15,itm:24,moo:40,cutscene:"propose",pass:true}]}
  ];

  // 24 KẾT CỤC CÓ PHÂN LOẠI VISUAL SCENE RIÊNG CHO TỪNG ENDING!
  const ENDINGS = {
    be_t1_block:  {lv:"Lv.1–2",type:"bad",vis:"block",title:"BE-01 · CHẶN SỐ LẶNG LẼ",desc:"Những lời nhắn cộc lốc, thiếu tôn trọng liên tiếp khiến Bông mất sạch thiện cảm. Sáng hôm sau tin nhắn bạn gửi chỉ hiện dấu chấm than đỏ — cô ấy đã chặn liên lạc."},
    be_t1_slap:   {lv:"Lv.1–2",type:"bad",vis:"slap",title:"BE-02 · CÁI TÁT NƠI QUÁN QUEN",desc:"Chưa kịp hiểu nhau đã tự tiện chạm vào vùng nhạy cảm. Cái tát vang dội giữa quán trà sữa khép lại mọi cơ hội trước khi kịp bắt đầu."},
    be_t1_creep:  {lv:"Lv.1–2",type:"bad",vis:"cold",title:"BE-03 · KẺ QUẤY RỐI BỊ TRÁNH MẶT",desc:"Mới quen đã liên tục buông lời gạ gẫm phản cảm. Bông chuyển nhóm học và tránh mặt bạn vĩnh viễn."},
    be_t1_fade:   {lv:"Lv.1–2",type:"bad",vis:"fade",title:"BE-04 · TRÔI TUỘT THÀNH NGƯỜI DƯNG",desc:"Suốt nhiều ngày đầu không một lời hỏi thăm, hai người lướt qua sân trường như chưa từng quen biết."},
    be_t2_cut:    {lv:"Lv.3–4",type:"bad",vis:"cold",title:"BE-05 · CHẤM DỨT TÌNH BẠN",desc:"Chọc Bông giận liên tiếp rồi lại dỗ sai cách hết lần này tới lần khác. Bông đặt cặp xuống bàn, giọng lạnh băng: 'Mình không hợp làm bạn nữa đâu. Đừng tìm mình.'"},
    be_t2_food:   {lv:"Lv.3–4",type:"bad",vis:"slap",title:"BE-06 · VÔ TÂM QUÁ ĐÁNG",desc:"Liên tục ép Bông ăn đúng những thứ em ghét và cười cợt lúc em khóc. Tình bạn rạn vỡ không thể hàn gắn."},
    be_t2_bday:   {lv:"Lv.3–4",type:"bad",vis:"bday_sad",title:"BE-07 · ĐÊM SINH NHẬT MỘT MÌNH",desc:"Bỏ quên ngày sinh nhật tuổi 20 của Bông để đi chơi chỗ khác. Cô ấy tự thổi ngọn nến nhỏ trong phòng trọ rồi đóng sập cánh cửa lòng."},
    be_t2_drift:  {lv:"Lv.3–4",type:"bad",vis:"fade",title:"BE-08 · RÚT LUI TRONG IM LẶNG",desc:"Thấy bạn mải mê bên Bảo Ngọc & Khả Hân, Bông lặng lẽ thu mình lại và rời khỏi nhóm chơi chung."},
    be_t3_reject: {lv:"Lv.5–6",type:"bad",vis:"rooftop_sad",title:"BE-09 · LỜI TỎ TÌNH BỊ TỪ CHỐI",desc:"Bạn mở lời tỏ tình trên sân thượng nhưng niềm tin chưa đủ vững. Bông cụp mắt lắc đầu: 'Xin lỗi… ở cạnh cậu mình chưa thấy đủ an toàn.'"},
    be_t3_lied:   {lv:"Lv.5–6",type:"bad",vis:"block",title:"BE-10 · DẤU VẾT TIN NHẮN ĐÃ XÓA",desc:"Lúc Bông kiểm tra điện thoại và phát hiện bạn lén xóa sạch đoạn chat với Khả Hân. Niềm tin sụp đổ ngay trước ngưỡng cửa tình yêu."},
    be_t3_trap:   {lv:"Lv.5–6",type:"bad",vis:"cold",title:"BE-11 · MẮC BẪY HIỂU LẦM",desc:"Bạn tin lời Khả Hân mà quay lưng trách ngược Bông. Cô ấy tổn thương nặng nề và nộp đơn chuyển khoa."},
    be_t3_missed: {lv:"Lv.5–6",type:"normal",vis:"rooftop_sad",title:"NE-12 · LỠ NHỊP THANH XUÂN",desc:"Bạn đã bỏ lỡ thời điểm tỏ tình quan trọng nhất. Hai người mãi giữ danh nghĩa bạn thân, nhìn nhau mỉm cười đầy tiếc nuối."},
    be_t3_lock:   {lv:"Lv.5–6",type:"yan",vis:"lock",title:"BE-13 · CĂN PHÒNG KHÓA TRÁI",desc:"Ám ảnh dâng cao khi bạn không minh bạch với các cô gái khác. Tiếng ổ khóa *cạch* vang lên — Bông mỉm cười trong bóng tối: 'Để anh khỏi chạy theo cô ta…'"},
    be_t4_rain:   {lv:"Lv.7–8",type:"bad",vis:"rain_leave",title:"BE-14 · CHIA TAY DƯỚI MƯA",desc:"Khi Tổn thương chạm đáy mà Ghen tuông & Ám ảnh vẫn thấp, phát hiện sự phản bội khiến Bông lặng lẽ trả lại chiếc kẹp tóc rồi quay lưng bước đi trong màn mưa."},
    be_t4_tv_kill:{lv:"Lv.7–8",type:"yan_tv",tv:true,title:"BE-15 · BẢN TIN ÁN MẠNG ĐÊM MƯA",desc:"Phát hiện bạn ngoại tình với Lâm Khả Hân đúng lúc Ghen tuông & Ám ảnh chạm đỉnh! Đêm đó, án mạng rúng động xảy ra…"},
    be_t4_tea:    {lv:"Lv.7–8",type:"yan",vis:"tea",title:"BE-16 · LY TRÀ ĐÀO ĐÊM KHUYA",desc:"Sau nhiều lần nói dối đi gặp nữ phụ, bạn uống cạn ly trà đào Bông tự tay pha. Mi mắt nặng trĩu dần trong vòng tay êm ái đáng sợ của em…"},
    be_t4_cage:   {lv:"Lv.7–8",type:"yan",vis:"lock",title:"BE-17 · CHIẾC LỒNG HOA TƯỜNG VI",desc:"Bông cắt đứt mọi liên lạc của bạn với thế giới bên ngoài. Chỉ còn hai người trong căn phòng ngập mùi hoa tường vi."},
    be_t4_hollow: {lv:"Lv.7–8",type:"bad",vis:"hollow",title:"BE-18 · BÚP BÊ VỠ VỤN",desc:"Quá nhiều nước mắt và thất vọng khiến đôi mắt xanh xám của Bông tắt lịm hoàn toàn ánh sáng. Em ngồi bất động như búp bê sứ mất hồn."},
    be_t5_tv_apt: {lv:"Lv.9–10",type:"yan_tv",tv:true,title:"BE-19 · PHÓNG SỰ CĂN HỘ KHÓA TRÁI",desc:"Phản bội ở giai đoạn sâu đậm nhất khi Ám ảnh ở mức cực đoan. Cánh cửa căn hộ bị niêm phong xuất hiện trên bản tin thời sự tối…"},
    be_t5_redwed: {lv:"Lv.9–10",type:"yan_tv",tv:true,title:"BE-20 · LỄ ĐƯỜNG ĐẪM MÁU",desc:"Biến cố ghen tuông với Khả Hân bùng nổ ngay sát ngày cưới. Tiếng còi xe cảnh sát vang vọng thay cho tiếng chuông nhà thờ…"},
    be_t5_ring:   {lv:"Lv.9–10",type:"bad",vis:"rain_leave",title:"BE-21 · CHIẾC NHẪN TRÊN BÀN LẠNH",desc:"Vô tâm bỏ mặc vợ trong căn nhà trống trải hết ngày này qua ngày khác. Bông tháo nhẫn đặt lại trên bàn cùng tờ giấy tạm biệt."},
    be_t5_forever:{lv:"Lv.9–10",type:"yan",vis:"forever",title:"BE-22 · MÃI MÃI TRONG BÓNG TỐI",desc:"Ám ảnh chạm 100%. Bông tiến sát lại ngay trước mặt bạn trong bóng tối đặc quánh, đôi mắt mất sạch tia sáng: 'Anh không được đi đâu hết… mãi mãi nhé.'"},
    ge_spring:    {lv:"Lv.8–10",type:"good",vis:"happy_end",title:"GE-01 · MỐI TÌNH THANH XUÂN",desc:"Hai người vẫn hạnh phúc bên nhau, dù vẫn còn vài tiếc nuối nhỏ từ những buổi hẹn đã lỡ trong quá khứ."},
    te_wedding:   {lv:"Lv.10",type:"true",vis:"happy_end",title:"TE-01 · VỢ CHỒNG TRỌN ĐỜI 💍",desc:"Vượt qua mọi hiểu lầm, cám dỗ và giữ trọn lời hứa ở mọi mốc quan trọng — bạn và Em Vi (Bông) chính thức bước vào lễ đường hạnh phúc nhất!"}
  };

  EV.Story = { TOUCH_LINES, SPONT_CHATS, BONG_PHONE_CHATS, NPC_INBOX, HAND_EVENTS, MILESTONES, ENDINGS };
})();
