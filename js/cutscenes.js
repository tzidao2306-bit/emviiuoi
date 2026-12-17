(() => {
  window.EV = window.EV || {};
  const $ = id => document.getElementById(id);

  function getBoyOutfit() {
    const G = EV.State.G;
    return EV.World.BOY_OUTFITS.find(o => o.id === G.boyEq) || EV.World.BOY_OUTFITS[0];
  }

  // CUTSCENE SỰ KIỆN MỐC & CÂU CHUYỆN CƯỚI DÀI (MƯA · SINH NHẬT · TỎ TÌNH · CẦU HÔN · ĐÁM CƯỚI 5 HỒI)
  function playMilestoneCutscene(kind, onDone) {
    const fb = $("fadeBlack"); if (!fb) return;
    const boyO = getBoyOutfit();
    let slides = [];

    if (kind === "rain") {
      slides = [
        {tag:"🌧️ CƠN MƯA CỔNG TRƯỜNG", txt:"Mưa rào bất ngờ trút xuống mái hiên. Bông co vai run nhẹ nhìn màn mưa trắng xóa…", anim:"rain1"},
        {tag:"☂️ CHE MƯA CHO EM", txt:"Bạn chạy tới bung chiếc ô nghiêng hẳn về phía Bông, khoác nhẹ tay lên vai em: 'Đi chung nào, không ướt hết bây giờ.'", anim:"rain2"}
      ];
    } else if (kind === "birthday") {
      slides = [
        {tag:"🎂 SINH NHẬT TUỔI 20", txt:"Ánh nến sinh nhật lấp lánh trên chiếc bánh Tiramisu. Bông chắp tay nhắm mắt ước một điều thật nhỏ…", anim:"bday1"},
        {tag:"💖 ĐIỀU ƯỚC CỦA BÔNG", txt:"'Điều ước năm nay là năm sau cũng được thổi nến cùng cậu như thế này~' Em cười tít mắt rạng rỡ.", anim:"bday2"}
      ];
    } else if (kind === "confess") {
      EV.Audio.setMusicMood("night");
      slides = [
        {tag:"✨ SÂN THƯỢNG ĐÊM SAO", txt:"Gió đêm thổi tung nhẹ những lọn tóc đen. Dưới bầu trời đầy sao, bạn bước tới nắm trọn lấy hai bàn tay mềm của Bông…", anim:"confess1"},
        {tag:"💘 LỜI TỎ TÌNH", txt:"Hàng chục trái tim hồng khẽ bay lên giữa làn gió đêm: 'Từ hôm nay cho anh làm người yêu che chở cho em suốt quãng đời còn lại nhé, Vi!'", anim:"confess2"},
        {tag:"💞 CÁI GẬT ĐẦU NGỌT NGÀO", txt:"Mặt Bông ửng đỏ, đôi mắt xanh xám long lanh ngước nhìn bạn mỉm cười hạnh phúc: 'Vâng… từ giờ em gọi anh là anh nhé!'", anim:"confess3"}
      ];
    } else if (kind === "propose") {
      slides = [
        {tag:"💍 ÁNH NẾN & CHIẾC NHẪN", txt:"Chiếc hộp nhung mở ra, ánh sáng phản chiếu viên đá bạc lấp lánh trước đôi mắt ngỡ ngàng của Bông…", anim:"prop1"},
        {tag:"👰 ĐỒNG Ý LÀM VỢ ANH", txt:"Bạn khẽ lồng chiếc nhẫn vào ngón áp út của em. Bông ôm chặt cổ bạn: 'Kiếp này em khóa chặt anh bên mình rồi đấy nhé!'", anim:"prop2"}
      ];
    } else if (kind === "wedding") {
      EV.Audio.setMusicMood("night");
      slides = [
        {tag:"💒 HỒI 1 · PHÒNG CHỜ CÔ DÂU", txt:"Sáng sớm rực nắng. Bông ngồi trước gương trong bộ váy cưới trắng muốt, khăn voan ren dài và vương miện nhỏ, khẽ hít sâu hồi hộp…", anim:"wed1"},
        {tag:"🌸 HỒI 2 · BƯỚC LÊN LỄ ĐƯỜNG", txt:"Cánh hoa hồng trắng bay rợp không gian. Ở cuối thảm đỏ, bạn (1m80) trong bộ lễ phục chú rể bảnh bao đứng đợi, ánh mắt chỉ hướng về duy nhất cô dâu của mình.", anim:"wed2"},
        {tag:"💍 HỒI 3 · TRAO NHẪN & LỜI THỀ", txt:"Hai bàn tay đan chặt giữa lễ đường ngập hoa: 'Từ hôm nay, dù nắng hay mưa, dù bình yên hay giông bão, anh vẫn mãi nắm chặt tay Bông không buông.'", anim:"wed3"},
        {tag:"💋 HỒI 4 · NỤ HÔN TRỌN ĐỜI", txt:"Khăn voan trắng khẽ vén lên. Giữa tiếng chuông ngân và mưa cánh hoa, hai người trao nhau nụ hôn ngọt ngào nhất cuộc đời.", anim:"wed4"},
        {tag:"✨ HỒI 5 · HẠNH PHÚC VĨNH VIỄN", txt:"Đêm pháo hoa rực sáng bên cửa sổ tân hôn. Bông tựa đầu vào ngực bạn mỉm cười khẽ: 'Cảm ơn chồng yêu vì đã kiên nhẫn đi cùng em tới tận ngày hôm nay.'", anim:"wed5"}
      ];
    }

    let i = 0;
    function draw() {
      const s = slides[i];
      const isWed = kind === "wedding", isConf = kind === "confess" || kind === "propose";
      const bgGrad = isWed ? "linear-gradient(180deg,#fff3f8 0%,#ffe0ee 65%,#ffc2db 100%)"
        : (isConf ? "radial-gradient(circle at 50% 25%,#262d59 0%,#121633 70%,#080a18 100%)" : "linear-gradient(180deg,#1a243b 0%,#0f1524 100%)");
      const txtCol = isWed ? "#3d1828" : "#ffeef5";

      const rainLines = kind === "rain" ? `<g stroke="#9fd8ff" stroke-width="1.6" opacity=".6"><line x1="40" y1="0" x2="25" y2="35"><animate attributeName="y1" values="0;220" dur=".7s" repeatCount="indefinite"/><animate attributeName="y2" values="35;255" dur=".7s" repeatCount="indefinite"/></line><line x1="150" y1="20" x2="135" y2="55"><animate attributeName="y1" values="-20;220" dur=".6s" repeatCount="indefinite"/><animate attributeName="y2" values="15;255" dur=".6s" repeatCount="indefinite"/></line><line x1="270" y1="10" x2="255" y2="45"><animate attributeName="y1" values="-10;220" dur=".65s" repeatCount="indefinite"/><animate attributeName="y2" values="25;255" dur=".65s" repeatCount="indefinite"/></line></g>` : "";
      const windHearts = (isConf || isWed) ? `<g><path d="M55 150 C55 150,45 142,45 136 A5 5 0 0 1 55 134 A5 5 0 0 1 65 136 C65 142,55 150,55 150 Z" fill="#ff5c96" opacity=".85"><animateTransform attributeName="transform" type="translate" values="0,30; 40,-130" dur="3.2s" repeatCount="indefinite"/></path><path d="M275 160 C275 160,267 154,267 149 A4 4 0 0 1 275 147 A4 4 0 0 1 283 149 C283 154,275 160,275 160 Z" fill="#ff94b8" opacity=".85"><animateTransform attributeName="transform" type="translate" values="0,20; -30,-140" dur="2.8s" repeatCount="indefinite"/></path><path d="M0 95 Q160 80 320 98" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5" stroke-dasharray="18 14"><animate attributeName="stroke-dashoffset" values="64;0" dur="1.4s" repeatCount="indefinite"/></path></g>` : "";
      const wedRing = (kind === "propose" || (isWed && i >= 2)) ? `<g transform="translate(160,65)"><circle r="14" fill="none" stroke="#ffd966" stroke-width="3"><animate attributeName="r" values="13;15;13" dur="1.8s" repeatCount="indefinite"/></circle><polygon points="0,-18 5,-13 0,-9 -5,-13" fill="#bfe8ff" stroke="#fff" stroke-width=".8"/></g>` : "";

      const sceneSvg = `<svg viewBox="0 0 320 220" width="100%" height="205" style="border-radius:16px;border:1.5px solid rgba(255,150,190,.45);background:${bgGrad};margin-bottom:12px">
        ${rainLines}${windHearts}${wedRing}
        <g transform="translate(0,-92) scale(0.85)">${EV.Chars.chibiCoupleSvg(isWed ? "#161722" : boyO.top, true)}</g>
        ${isWed ? `<circle cx="206" cy="116" r="14" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.5"/>` : ""}
      </svg>`;

      fb.innerHTML = `<div style="max-width:345px;width:100%;background:${isWed?"rgba(255,248,252,.96)":"rgba(18,12,24,.94)"};color:${txtCol};padding:14px;border-radius:20px;border:1.5px solid rgba(255,130,175,.5)">
        <div style="font-size:.68rem;letter-spacing:1px;color:${isWed?"#d92662":"#ff85ad"};font-weight:900;margin-bottom:8px">${s.tag} (${i+1}/${slides.length})</div>
        ${sceneSvg}
        <div style="font-size:.84rem;line-height:1.55;font-weight:600;margin-bottom:16px">${EV.Engine.fmtBong(s.txt)}</div>
        <button class="b-cta" id="csNx" style="padding:9px 24px;font-size:.8rem">${i < slides.length - 1 ? "Tiếp tục…" : (isWed ? "💍 Hạnh phúc trọn đời" : "✨ Tiếp tục")}</button>
      </div>`;

      $("csNx").onclick = () => {
        EV.Audio.kiss(isWed && i === 3);
        i++;
        if (i < slides.length) draw();
        else { fb.classList.remove("show"); if (onDone) onDone(); }
      };
    }
    fb.classList.add("show"); draw();
  }

  // CUTSCENE BAD ENDING ÁN MẠNG ĐÔI -> CẢNH SÁT GIẢI ĐI -> BẢN TIN PHÓNG SỰ TV
  function playYandereMurderAndTvEnding(endObj) {
    const scr = $("endingScreen"); if (!scr) return;
    const man = EV.Engine.Save.getManualMeta();
    const steps = [
      {
        title:"CHỚP ĐỎ · PHÁT HIỆN PHẢN BỘI",
        svg:`<svg viewBox="0 0 320 190" width="100%" height="185" style="background:radial-gradient(circle,#380312,#070002);border-radius:12px">
          <text x="160" y="34" text-anchor="middle" font-size="13" fill="#ff1e56" font-weight="900">TẠI SAO ANH LẠI LỪA EM?!</text>
          <g transform="translate(160,122) scale(1.75)"><circle cx="0" cy="-22" r="22" fill="#0d0308"/><circle cx="-8" cy="-22" r="2.2" fill="#ff1e56"/><circle cx="8" cy="-22" r="2.2" fill="#ff1e56"/><path d="M-9 -12 Q0 -5 9 -12" fill="none" stroke="#ff3868" stroke-width="2"/></g>
          <rect width="320" height="190" fill="#ff0033" opacity=".15"><animate attributeName="opacity" values="0;.28;0" dur=".5s" repeatCount="indefinite"/></rect>
        </svg>`,
        desc:"Ánh chớp rạch ngang bầu trời đêm mưa. Bông đứng ngay trước cửa phòng, khuôn mặt tối sầm không còn chút tia sáng nào trong mắt: <i>\"Tôi đã nói chỉ được nhìn mỗi tôi thôi mà…\"</i>",
        sfx:()=>EV.Audio.yandereSting()
      },
      {
        title:"BI KỊCH ĐÊM MƯA · HAI BÓNG NGÃ XUỐNG",
        svg:`<svg viewBox="0 0 320 190" width="100%" height="185" style="background:#080205;border-radius:12px">
          <ellipse cx="95" cy="148" rx="46" ry="12" fill="#7a0422" opacity=".78"/>
          <path d="M64 142 Q95 130 124 144" fill="none" stroke="#5c3527" stroke-width="10" stroke-linecap="round"/>
          <ellipse cx="220" cy="150" rx="52" ry="13" fill="#940529" opacity=".82"/>
          <path d="M180 145 Q220 132 260 146" fill="none" stroke="#181720" stroke-width="11" stroke-linecap="round"/>
          <text x="160" y="34" text-anchor="middle" font-size="11" fill="#ff85a8" font-weight="800">Lâm Khả Hân & Bạn đều gục ngã…</text>
          <path d="M160 66 L154 88 M160 66 L166 88" stroke="#ff1e56" stroke-width="2" opacity=".7"/>
        </svg>`,
        desc:"Nữ phụ Lâm Khả Hân ngã gục giữa những cánh hoa tường vi nhàu nát. Trước khi bóng tối nuốt chửng hoàn toàn tầm nhìn của bạn, Bông khẽ ôm đầu bạn thì thầm: <i>\"Giờ thì không ai mang anh đi được nữa rồi…\"</i>",
        sfx:()=>EV.Audio.horrorBoom()
      },
      {
        title:"🚨 ĐÈN CẢNH SÁT CHỚP XANH ĐỎ · ÁP GIẢI",
        svg:`<svg viewBox="0 0 320 190" width="100%" height="185" style="background:#0a0d16;border-radius:12px">
          <rect x="0" y="0" width="160" height="190" fill="#0044ff" opacity=".18"><animate attributeName="opacity" values=".32;.04;.32" dur=".4s" repeatCount="indefinite"/></rect>
          <rect x="160" y="0" width="160" height="190" fill="#ff0033" opacity=".18"><animate attributeName="opacity" values=".04;.32;.04" dur=".4s" repeatCount="indefinite"/></rect>
          <g fill="#1b2236" stroke="#4a587a" stroke-width="1.5"><rect x="64" y="88" width="38" height="90" rx="8"/><circle cx="83" cy="68" r="15"/><rect x="218" y="88" width="38" height="90" rx="8"/><circle cx="237" cy="68" r="15"/></g>
          <g transform="translate(160,115)"><rect x="-18" y="0" width="36" height="62" rx="6" fill="#1e1d26"/><circle cx="0" cy="-20" r="16" fill="#1a1824"/><path d="M-7 -10 Q0 -6 7 -10" fill="none" stroke="#ff6b96" stroke-width="1.5"/></g>
          <line x1="0" y1="158" x2="320" y2="158" stroke="#ffd426" stroke-width="7" stroke-dasharray="14 8"/>
        </svg>`,
        desc:"Tiếng còi cảnh sát hú vang xé toạc màn đêm. Giữa ánh đèn xanh đỏ chớp liên hồi và dây phong tỏa hiện trường, Bông lặng lẽ để cảnh sát còng tay giải đi mà môi vẫn giữ nguyên nụ cười vô hồn…",
        sfx:()=>EV.Audio.newsAlert()
      },
      {
        title: endObj.title,
        tv: true,
        svg:`<div class="tv-frame">
          <div style="position:relative;height:165px;background:linear-gradient(135deg,#0f1729,#1d2642);display:flex;align-items:center;justify-content:center;padding:10px">
            <div class="tv-live">● TRỰC TIẾP · THỜI SỰ 22H</div>
            <div style="position:absolute;top:8px;right:8px;font-size:.6rem;color:#9eb3db;font-weight:800">KÊNH TIN TỨC VTV</div>
            <div style="text-align:center;color:#e6eefc">
              <div style="font-size:1.8rem;margin-bottom:4px">📺🚨</div>
              <div style="font-size:.78rem;font-weight:900;color:#ff4769">ÁN MẠNG RÚNG ĐỘNG KHU ĐẠI HỌC</div>
              <div style="font-size:.67rem;line-height:1.4;color:#cbd8f0;margin-top:4px">"Tối nay cơ quan công an đã tạm giữ nữ sinh P.T.V (20 tuổi) vì nghi vấn sát hại bạn trai và nữ sinh cùng trường L.K.H do ghen tuông tình cảm…"</div>
            </div>
          </div>
          <div class="tv-ticker"><span>BREAKING NEWS: ĐÃ BẮT GIỮ NGHI PHẠM P.T.V · HIỆN TRƯỜNG ĐANG ĐƯỢC PHONG TỎA ĐIỀU TRA · HAI NẠN NHÂN KHÔNG QUA KHỎI…</span></div>
        </div>`,
        desc: endObj.desc,
        sfx:()=>EV.Audio.newsAlert()
      }
    ];

    let step = 0;
    function renderStep() {
      const s = steps[step];
      if (s.sfx) s.sfx();
      scr.style.background = "radial-gradient(circle at 50% 35%,#300410 0%,#070003 85%)";
      scr.innerHTML = `<div style="height:6px"></div>
        <div class="end-box" style="margin:auto 0">
          <div class="end-title" style="font-size:.98rem">${s.title}</div>
          <div style="margin-bottom:10px">${s.svg}</div>
          <div class="end-desc">${s.desc}</div>
          ${step < steps.length - 1
            ? `<button class="b-cta" id="tvNx" style="padding:8px 22px;font-size:.8rem">Tiếp theo…</button>`
            : `<div class="choice-col"><button class="choice-btn" id="eRs" style="text-align:center;border-color:#ff335c;color:#ff6b8b">↺ Chơi lại từ đầu</button>${man?`<button class="choice-btn" id="eLd" style="text-align:center">📂 Quay lại Ô Lưu Thủ Công (Lv.${man.lv})</button>`:""}</div>`}
        </div><div style="height:6px"></div>`;
      if ($("tvNx")) $("tvNx").onclick = () => { step++; renderStep(); };
      if ($("eRs")) $("eRs").onclick = () => { EV.Audio.stopHeartbeat(); scr.classList.remove("show"); EV.Engine.Save.resetCurrent(); EV.UI.bootSync(); };
      if ($("eLd")) $("eLd").onclick = () => { EV.Audio.stopHeartbeat(); scr.classList.remove("show"); EV.Engine.Save.loadManual(); EV.UI.bootSync(); };
    }
    scr.classList.add("show"); renderStep();
  }

  EV.Cutscene = { playMilestoneCutscene, playYandereMurderAndTvEnding };
})();
