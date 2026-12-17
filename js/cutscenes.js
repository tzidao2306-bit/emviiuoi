(() => {
  window.EV = window.EV || {};
  const $ = id => document.getElementById(id);

  function getBoyOutfit() {
    const G = EV.State.G;
    return EV.World.BOY_OUTFITS.find(o => o.id === G.boyEq) || EV.World.BOY_OUTFITS[0];
  }

  // HÌNH ẢNH HOẠT HỌA RIÊNG CỦA EM BÔNG CHO TỪNG BAD ENDING (KHÔNG CÒN MỖI DÒNG CHỮ TRỐNG!)
  function buildEndingArt(vis) {
    const bongMini = (mood = "cold") => {
      const dark = ["lock","tea","forever","hollow"].includes(mood);
      const redEye = ["lock","tea","forever"].includes(mood);
      const smile = ["lock","tea","forever"].includes(mood);
      const tear = ["bday_sad","rain_leave","rooftop_sad"].includes(mood);
      return `<g transform="translate(160,128) scale(${mood==="forever"?1.85:1.32})">
        <path d="M-32 -22 C-38 8,-38 38,-34 58 L34 58 C38 38,38 8,32 -22 C24 -56,-24 -56,-32 -22 Z" fill="#14121c"/>
        <path d="M-24 22 L24 22 L32 62 L-32 62 Z" fill="#1e1d26"/>
        <path d="M-27 -24 C-27 -48,27 -48,27 -24 C27 -4,16 7,0 7 C-16 7,-27 -4,-27 -24 Z" fill="${mood==="hollow"?"#e2e5ef":"#fff0e9"}" stroke="#8c6870" stroke-width="1.2"/>
        <ellipse cx="-11" cy="-18" rx="6" ry="7" fill="#fff"/><ellipse cx="11" cy="-18" rx="6" ry="7" fill="#fff"/>
        <circle cx="-11" cy="-17.5" r="${redEye?2.2:4}" fill="${redEye?"#080003":"#2c496b"}"/>
        <circle cx="11" cy="-17.5" r="${redEye?2.2:4}" fill="${redEye?"#080003":"#2c496b"}"/>
        ${redEye ? `<circle cx="-11" cy="-17.5" r="4.8" fill="none" stroke="#ff1a4b" stroke-width="1.2"/><circle cx="11" cy="-17.5" r="4.8" fill="none" stroke="#ff1a4b" stroke-width="1.2"/>` : ""}
        ${dark ? `<rect x="-28" y="-48" width="56" height="42" fill="#06000c" opacity=".78"/>` : ""}
        ${tear ? `<circle cx="-13" cy="-10" r="2.2" fill="#9de0ff"><animate attributeName="cy" values="-11;4;-11" dur="1.8s" repeatCount="indefinite"/></circle><circle cx="13" cy="-10" r="2.2" fill="#9de0ff"><animate attributeName="cy" values="-11;4;-11" dur="2s" repeatCount="indefinite"/></circle>` : ""}
        <path d="${smile?"M-8 -4 Q0 4 8 -4":"M-6 -2 Q0 -4 6 -2"}" fill="none" stroke="${dark?"#ff4d79":"#8f4555"}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M-29 -24 C-31 -52,31 -52,29 -24 L24 -12 L22 -24 L-22 -24 L-24 -12 Z" fill="#181622"/>
      </g>`;
    };

    if (vis === "block") return `<svg viewBox="0 0 320 175" width="100%" height="170" style="background:linear-gradient(180deg,#1c202e,#0c0e16);border-radius:12px">
      ${bongMini("cold")}
      <g transform="translate(212,24)"><rect width="92" height="118" rx="10" fill="#151822" stroke="#5b6682" stroke-width="2"/><rect x="8" y="22" width="60" height="18" rx="6" fill="#2c3347"/><circle cx="78" cy="31" r="7" fill="#e61c44"/><text x="78" y="34.5" text-anchor="middle" font-size="10" fill="#fff" font-weight="900">!</text><text x="46" y="74" text-anchor="middle" font-size="8.5" fill="#ff7597" font-weight="800">Không thể gửi</text><text x="46" y="88" text-anchor="middle" font-size="7.5" fill="#94a0bd">Người này đã chặn bạn</text></g>
    </svg>`;

    if (vis === "slap") return `<svg viewBox="0 0 320 175" width="100%" height="170" style="background:radial-gradient(circle,#4a0d1d,#120307);border-radius:12px">
      <g><animateTransform attributeName="transform" type="translate" values="-3,0;3,0;-2,0;2,0;0,0" dur=".35s" repeatCount="indefinite"/>${bongMini("cold")}</g>
      <polygon points="160,18 172,46 202,42 178,62 192,90 164,72 138,90 150,62 126,42 154,46" fill="#ff245b" opacity=".28"><animate attributeName="opacity" values=".15;.45;.15" dur=".6s" repeatCount="indefinite"/></polygon>
      <text x="160" y="34" text-anchor="middle" font-size="18" fill="#ff527a" font-weight="900">CHÁT!!</text>
    </svg>`;

    if (vis === "bday_sad") return `<svg viewBox="0 0 320 175" width="100%" height="170" style="background:radial-gradient(circle at 50% 70%,#2a1d30,#09070d);border-radius:12px">
      ${bongMini("bday_sad")}
      <g transform="translate(160,148)"><rect x="-26" y="-8" width="52" height="22" rx="4" fill="#ffe6f0" stroke="#9e6278" stroke-width="1.5"/><rect x="-2" y="-22" width="4" height="14" fill="#fff"/><ellipse cx="0" cy="-26" rx="4" ry="7" fill="#ffcc4d"><animate attributeName="ry" values="7;4;7" dur=".7s" repeatCount="indefinite"/></ellipse></g>
    </svg>`;

    if (vis === "rain_leave" || vis === "rooftop_sad" || vis === "fade") return `<svg viewBox="0 0 320 175" width="100%" height="170" style="background:linear-gradient(180deg,#1a2236,#0a0e18);border-radius:12px">
      <g stroke="#9fd4ff" stroke-width="1.4" opacity=".5"><line x1="50" y1="0" x2="35" y2="35"><animate attributeName="y1" values="-20;180" dur=".8s" repeatCount="indefinite"/><animate attributeName="y2" values="15;215" dur=".8s" repeatCount="indefinite"/></line><line x1="190" y1="0" x2="175" y2="35"><animate attributeName="y1" values="-10;180" dur=".7s" repeatCount="indefinite"/><animate attributeName="y2" values="25;215" dur=".7s" repeatCount="indefinite"/></line><line x1="270" y1="0" x2="255" y2="35"><animate attributeName="y1" values="0;180" dur=".9s" repeatCount="indefinite"/><animate attributeName="y2" values="35;215" dur=".9s" repeatCount="indefinite"/></line></g>
      ${bongMini("rain_leave")}
      <circle cx="242" cy="146" r="7" fill="none" stroke="#e6eefc" stroke-width="2.2" opacity=".85"/>
    </svg>`;

    if (vis === "lock") return `<svg viewBox="0 0 320 175" width="100%" height="170" style="background:radial-gradient(circle,#380616,#080003);border-radius:12px">
      ${bongMini("lock")}
      <path d="M0 30 L320 155 M320 30 L0 155" stroke="#c90035" stroke-width="5" stroke-dasharray="12 6" opacity=".85"/>
      <g transform="translate(160,132)"><path d="M-11 -4 L-11 -13 A11 11 0 0 1 11 -13 L11 -4" fill="none" stroke="#ffd466" stroke-width="3.5"/><rect x="-15" y="-5" width="30" height="22" rx="5" fill="#d9043d" stroke="#ffd466" stroke-width="2"/></g>
    </svg>`;

    if (vis === "tea") return `<svg viewBox="0 0 320 175" width="100%" height="170" style="background:radial-gradient(circle,#2d0724,#070008);border-radius:12px">
      ${bongMini("tea")}
      <g transform="translate(245,126)"><rect x="-16" y="-12" width="32" height="34" rx="4" fill="#ffb8cc" stroke="#fff" stroke-width="1.5"/><path d="M-6 -18 Q0 -34 6 -18" fill="none" stroke="#c97aff" stroke-width="2.5" opacity=".75"><animate attributeName="opacity" values=".2;.9;.2" dur="1.6s" repeatCount="indefinite"/></path></g>
    </svg>`;

    if (vis === "forever") return `<svg viewBox="0 0 320 175" width="100%" height="170" style="background:radial-gradient(circle,#2e000c,#030001);border-radius:12px">
      <g><animateTransform attributeName="transform" type="translate" values="-1,0;1,0;-1,1;1,-1;0,0" dur=".25s" repeatCount="indefinite"/>${bongMini("forever")}</g>
      <text x="14" y="28" font-size="11" fill="#ff1e56" font-weight="900" opacity=".85">YÊU ANH YÊU ANH YÊU ANH</text>
      <text x="150" y="164" font-size="11" fill="#ff1e56" font-weight="900" opacity=".85">CỦA EM CỦA EM CỦA EM</text>
    </svg>`;

    if (vis === "happy_end") return `<svg viewBox="0 0 320 175" width="100%" height="170" style="background:linear-gradient(180deg,#fff2f7,#ffd4e6);border-radius:12px">
      <g transform="translate(0,-125) scale(0.8)">${EV.Chars.chibiCoupleSvg("#161722", true)}</g>
      <text x="160" y="28" text-anchor="middle" font-size="13" fill="#d92662" font-weight="900">💍 HẠNH PHÚC TRỌN ĐỜI 💍</text>
    </svg>`;

    return `<svg viewBox="0 0 320 175" width="100%" height="170" style="background:radial-gradient(circle,#222030,#09080f);border-radius:12px">${bongMini(vis||"hollow")}</svg>`;
  }

  function showAnimatedEnding(endObj) {
    const scr = $("endingScreen"), man = EV.Engine.Save.getManualMeta();
    const isGood = endObj.type === "good" || endObj.type === "true";
    const isYan = endObj.type === "yan";
    if (isYan) { EV.Audio.yandereSting(); EV.Audio.startHeartbeat(); }
    else if (!isGood) EV.Audio.horrorBoom();

    scr.style.background = isGood ? "radial-gradient(circle at 50% 35%,#4a122e 0%,#14040d 85%)" : (isYan ? "radial-gradient(circle at 50% 35%,#3d0614 0%,#0b0104 82%)" : "radial-gradient(circle at 50% 35%,#221b2b 0%,#08070d 85%)");
    scr.innerHTML = `<div style="height:8px"></div>
      <div class="end-box" style="margin:auto 0;border-color:${isGood?"#ff7aa8":(isYan?"rgba(255,36,78,.7)":"rgba(180,190,220,.4)")}">
        <div class="end-title" style="color:${isGood?"#ff94b8":(isYan?"#ff2a55":"#d0dcf0")}">${endObj.title}</div>
        <div style="margin-bottom:10px">${buildEndingArt(endObj.vis)}</div>
        <div class="end-desc">${endObj.desc}</div>
        <div class="choice-col">
          <button class="choice-btn" id="eRs" style="text-align:center">↺ Chơi lại từ đầu</button>
          ${man ? `<button class="choice-btn" id="eLd" style="text-align:center">📂 Quay lại Lưu Thủ Công (Lv.${man.lv})</button>` : ""}
        </div>
      </div><div style="height:8px"></div>`;
    scr.classList.add("show");
    $("eRs").onclick = () => { EV.Audio.stopHeartbeat(); scr.classList.remove("show"); EV.Engine.Save.resetCurrent(); EV.UI.bootSync(); };
    if ($("eLd")) $("eLd").onclick = () => { EV.Audio.stopHeartbeat(); scr.classList.remove("show"); EV.Engine.Save.loadManual(); EV.UI.bootSync(); };
  }

  function playMilestoneCutscene(kind, onDone) {
    const fb = $("fadeBlack"); if (!fb) return;
    const boyO = getBoyOutfit();
    let slides = [];
    if (kind === "rain") slides = [{tag:"🌧️ CƠN MƯA CỔNG TRƯỜNG", txt:"Mưa rào bất ngờ trút xuống mái hiên. Bông co vai run nhẹ nhìn màn mưa trắng xóa…"},{tag:"☂️ CHE MƯA CHO EM", txt:"Bạn chạy tới bung chiếc ô nghiêng hẳn về phía Bông, khoác nhẹ tay lên vai em: 'Đi chung nào, không ướt hết bây giờ.'"}];
    else if (kind === "birthday") slides = [{tag:"🎂 SINH NHẬT TUỔI 20", txt:"Ánh nến sinh nhật lấp lánh trên chiếc bánh Tiramisu. Bông chắp tay nhắm mắt ước một điều thật nhỏ…"},{tag:"💖 ĐIỀU ƯỚC CỦA BÔNG", txt:"'Điều ước năm nay là năm sau cũng được thổi nến cùng cậu như thế này~' Em cười tít mắt rạng rỡ."}];
    else if (kind === "confess") { EV.Audio.setMusicMood("night"); slides = [{tag:"✨ SÂN THƯỢNG ĐÊM SAO", txt:"Gió đêm thổi tung nhẹ những lọn tóc đen. Dưới bầu trời đầy sao, bạn bước tới nắm trọn lấy hai bàn tay mềm của Bông…"},{tag:"💘 LỜI TỎ TÌNH", txt:"Hàng chục trái tim hồng khẽ bay lên giữa làn gió đêm: 'Từ hôm nay cho anh làm người yêu che chở cho em suốt quãng đời còn lại nhé, Vi!'"},{tag:"💞 CÁI GẬT ĐẦU NGỌT NGÀO", txt:"Mặt Bông ửng đỏ, đôi mắt xanh xám long lanh ngước nhìn bạn mỉm cười hạnh phúc: 'Vâng… từ giờ em gọi anh là anh nhé!'"}]; }
    else if (kind === "propose") slides = [{tag:"💍 ÁNH NẾN & CHIẾC NHẪN", txt:"Chiếc hộp nhung mở ra, ánh sáng phản chiếu viên đá bạc lấp lánh trước đôi mắt ngỡ ngàng của Bông…"},{tag:"👰 ĐỒNG Ý LÀM VỢ ANH", txt:"Bạn khẽ lồng chiếc nhẫn vào ngón áp út của em. Bông ôm chặt cổ bạn: 'Kiếp này em khóa chặt anh bên mình rồi đấy nhé!'"}];
    else if (kind === "wedding") { EV.Audio.setMusicMood("night"); slides = [{tag:"💒 HỒI 1 · PHÒNG CHỜ CÔ DÂU", txt:"Sáng sớm rực nắng. Bông ngồi trước gương trong bộ váy cưới trắng muốt, khăn voan ren dài và vương miện nhỏ, khẽ hít sâu hồi hộp…"},{tag:"🌸 HỒI 2 · BƯỚC LÊN LỄ ĐƯỜNG", txt:"Cánh hoa hồng trắng bay rợp không gian. Ở cuối thảm đỏ, bạn (1m80) trong bộ lễ phục chú rể bảnh bao đứng đợi, ánh mắt chỉ hướng về duy nhất cô dâu của mình."},{tag:"💍 HỒI 3 · TRAO NHẪN & LỜI THỀ", txt:"Hai bàn tay đan chặt giữa lễ đường ngập hoa: 'Từ hôm nay, dù nắng hay mưa, dù bình yên hay giông bão, anh vẫn mãi nắm chặt tay Bông không buông.'"},{tag:"💋 HỒI 4 · NỤ HÔN TRỌN ĐỜI", txt:"Khăn voan trắng khẽ vén lên. Giữa tiếng chuông ngân và mưa cánh hoa, hai người trao nhau nụ hôn ngọt ngào nhất cuộc đời."},{tag:"✨ HỒI 5 · HẠNH PHÚC VĨNH VIỄN", txt:"Đêm pháo hoa rực sáng bên cửa sổ tân hôn. Bông tựa đầu vào ngực bạn mỉm cười khẽ: 'Cảm ơn chồng yêu vì đã kiên nhẫn đi cùng em tới tận ngày hôm nay.'"}]; }

    let i = 0;
    function draw() {
      const s = slides[i], isWed = kind === "wedding", isConf = kind === "confess" || kind === "propose";
      const bgGrad = isWed ? "linear-gradient(180deg,#fff3f8 0%,#ffe0ee 65%,#ffc2db 100%)" : (isConf ? "radial-gradient(circle at 50% 25%,#262d59 0%,#121633 70%,#080a18 100%)" : "linear-gradient(180deg,#1a243b 0%,#0f1524 100%)");
      const txtCol = isWed ? "#3d1828" : "#ffeef5";
      const rainLines = kind === "rain" ? `<g stroke="#9fd8ff" stroke-width="1.6" opacity=".6"><line x1="40" y1="0" x2="25" y2="35"><animate attributeName="y1" values="0;220" dur=".7s" repeatCount="indefinite"/><animate attributeName="y2" values="35;255" dur=".7s" repeatCount="indefinite"/></line><line x1="250" y1="10" x2="235" y2="45"><animate attributeName="y1" values="-10;220" dur=".65s" repeatCount="indefinite"/><animate attributeName="y2" values="25;255" dur=".65s" repeatCount="indefinite"/></line></g>` : "";
      const windHearts = (isConf || isWed) ? `<g><path d="M55 150 C55 150,45 142,45 136 A5 5 0 0 1 55 134 A5 5 0 0 1 65 136 C65 142,55 150,55 150 Z" fill="#ff5c96" opacity=".85"><animateTransform attributeName="transform" type="translate" values="0,30; 40,-130" dur="3.2s" repeatCount="indefinite"/></path><path d="M275 160 C275 160,267 154,267 149 A4 4 0 0 1 275 147 A4 4 0 0 1 283 149 C283 154,275 160,275 160 Z" fill="#ff94b8" opacity=".85"><animateTransform attributeName="transform" type="translate" values="0,20; -30,-140" dur="2.8s" repeatCount="indefinite"/></path><path d="M0 95 Q160 80 320 98" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5" stroke-dasharray="18 14"><animate attributeName="stroke-dashoffset" values="64;0" dur="1.4s" repeatCount="indefinite"/></path></g>` : "";
      const wedRing = (kind === "propose" || (isWed && i >= 2)) ? `<g transform="translate(160,65)"><circle r="14" fill="none" stroke="#ffd966" stroke-width="3"><animate attributeName="r" values="13;15;13" dur="1.8s" repeatCount="indefinite"/></circle><polygon points="0,-18 5,-13 0,-9 -5,-13" fill="#bfe8ff" stroke="#fff" stroke-width=".8"/></g>` : "";
      fb.innerHTML = `<div style="max-width:345px;width:100%;background:${isWed?"rgba(255,248,252,.96)":"rgba(18,12,24,.94)"};color:${txtCol};padding:14px;border-radius:20px;border:1.5px solid rgba(255,130,175,.5)">
        <div style="font-size:.68rem;letter-spacing:1px;color:${isWed?"#d92662":"#ff85ad"};font-weight:900;margin-bottom:8px">${s.tag} (${i+1}/${slides.length})</div>
        <svg viewBox="0 0 320 220" width="100%" height="205" style="border-radius:16px;border:1.5px solid rgba(255,150,190,.45);background:${bgGrad};margin-bottom:12px">${rainLines}${windHearts}${wedRing}<g transform="translate(0,-92) scale(0.85)">${EV.Chars.chibiCoupleSvg(isWed ? "#161722" : boyO.top, true)}</g></svg>
        <div style="font-size:.84rem;line-height:1.55;font-weight:600;margin-bottom:16px">${EV.Engine.fmtBong(s.txt)}</div>
        <button class="b-cta" id="csNx" style="padding:9px 24px;font-size:.8rem">${i < slides.length - 1 ? "Tiếp tục…" : (isWed ? "💍 Hạnh phúc trọn đời" : "✨ Tiếp tục")}</button>
      </div>`;
      $("csNx").onclick = () => { EV.Audio.kiss(isWed && i === 3); i++; if (i < slides.length) draw(); else { fb.classList.remove("show"); if (onDone) onDone(); } };
    }
    fb.classList.add("show"); draw();
  }

  function playYandereMurderAndTvEnding(endObj) {
    const scr = $("endingScreen"); if (!scr) return;
    const man = EV.Engine.Save.getManualMeta();
    const steps = [
      {title:"CHỚP ĐỎ · PHÁT HIỆN PHẢN BỘI", svg:buildEndingArt("forever"), desc:"Ánh chớp rạch ngang bầu trời đêm mưa. Bông đứng ngay trước cửa phòng, khuôn mặt tối sầm không còn chút tia sáng nào trong mắt: <i>\"Tôi đã nói chỉ được nhìn mỗi tôi thôi mà…\"</i>", sfx:()=>EV.Audio.yandereSting()},
      {title:"BI KỊCH ĐÊM MƯA · HAI BÓNG NGÃ XUỐNG", svg:`<svg viewBox="0 0 320 175" width="100%" height="170" style="background:#080205;border-radius:12px"><ellipse cx="95" cy="138" rx="46" ry="12" fill="#7a0422" opacity=".78"/><path d="M64 132 Q95 120 124 134" fill="none" stroke="#5c3527" stroke-width="10" stroke-linecap="round"/><ellipse cx="220" cy="140" rx="52" ry="13" fill="#940529" opacity=".82"/><path d="M180 135 Q220 122 260 136" fill="none" stroke="#181720" stroke-width="11" stroke-linecap="round"/><text x="160" y="34" text-anchor="middle" font-size="11" fill="#ff85a8" font-weight="800">Lâm Khả Hân & Bạn đều gục ngã…</text></svg>`, desc:"Nữ phụ Lâm Khả Hân ngã gục giữa những cánh hoa tường vi nhàu nát. Trước khi bóng tối nuốt chửng hoàn toàn tầm nhìn của bạn, Bông khẽ ôm đầu bạn thì thầm: <i>\"Giờ thì không ai mang anh đi được nữa rồi…\"</i>", sfx:()=>EV.Audio.horrorBoom()},
      {title:"🚨 ĐÈN CẢNH SÁT CHỚP XANH ĐỎ · ÁP GIẢI", svg:`<svg viewBox="0 0 320 175" width="100%" height="170" style="background:#0a0d16;border-radius:12px"><rect x="0" y="0" width="160" height="175" fill="#0044ff" opacity=".18"><animate attributeName="opacity" values=".32;.04;.32" dur=".4s" repeatCount="indefinite"/></rect><rect x="160" y="0" width="160" height="175" fill="#ff0033" opacity=".18"><animate attributeName="opacity" values=".04;.32;.04" dur=".4s" repeatCount="indefinite"/></rect><g fill="#1b2236" stroke="#4a587a" stroke-width="1.5"><rect x="64" y="80" width="38" height="84" rx="8"/><circle cx="83" cy="62" r="14"/><rect x="218" y="80" width="38" height="84" rx="8"/><circle cx="237" cy="62" r="14"/></g><g transform="translate(160,108)"><rect x="-18" y="0" width="36" height="56" rx="6" fill="#1e1d26"/><circle cx="0" cy="-19" r="15" fill="#1a1824"/><path d="M-7 -10 Q0 -6 7 -10" fill="none" stroke="#ff6b96" stroke-width="1.5"/></g><line x1="0" y1="148" x2="320" y2="148" stroke="#ffd426" stroke-width="6" stroke-dasharray="14 8"/></svg>`, desc:"Tiếng còi cảnh sát hú vang xé toạc màn đêm. Giữa ánh đèn xanh đỏ chớp liên hồi, Bông lặng lẽ để cảnh sát còng tay giải đi mà môi vẫn giữ nguyên nụ cười vô hồn…", sfx:()=>EV.Audio.newsAlert()},
      {title:endObj.title, svg:`<div class="tv-frame"><div style="position:relative;height:160px;background:linear-gradient(135deg,#0f1729,#1d2642);display:flex;align-items:center;justify-content:center;padding:10px"><div class="tv-live">● TRỰC TIẾP · THỜI SỰ 22H</div><div style="text-align:center;color:#e6eefc"><div style="font-size:1.7rem;margin-bottom:4px">📺🚨</div><div style="font-size:.76rem;font-weight:900;color:#ff4769">ÁN MẠNG RÚNG ĐỘNG KHU ĐẠI HỌC</div><div style="font-size:.66rem;line-height:1.4;color:#cbd8f0;margin-top:4px">"Tối nay cơ quan công an đã tạm giữ nữ sinh P.T.V (20 tuổi) vì nghi vấn sát hại bạn trai và nữ sinh L.K.H do ghen tuông tình cảm…"</div></div></div><div class="tv-ticker"><span>BREAKING NEWS: ĐÃ BẮT GIỮ NGHI PHẠM P.T.V · HIỆN TRƯỜNG ĐANG ĐƯỢC PHONG TỎA ĐIỀU TRA…</span></div></div>`, desc:endObj.desc, sfx:()=>EV.Audio.newsAlert()}
    ];
    let step = 0;
    function renderStep() {
      const s = steps[step]; if (s.sfx) s.sfx();
      scr.style.background = "radial-gradient(circle at 50% 35%,#300410 0%,#070003 85%)";
      scr.innerHTML = `<div style="height:6px"></div><div class="end-box" style="margin:auto 0"><div class="end-title" style="font-size:.96rem">${s.title}</div><div style="margin-bottom:10px">${s.svg}</div><div class="end-desc">${s.desc}</div>${step < steps.length - 1 ? `<button class="b-cta" id="tvNx" style="padding:8px 22px;font-size:.8rem">Tiếp theo…</button>` : `<div class="choice-col"><button class="choice-btn" id="eRs" style="text-align:center;border-color:#ff335c;color:#ff6b8b">↺ Chơi lại từ đầu</button>${man?`<button class="choice-btn" id="eLd" style="text-align:center">📂 Quay lại Ô Lưu Thủ Công (Lv.${man.lv})</button>`:""}</div>`}</div><div style="height:6px"></div>`;
      if ($("tvNx")) $("tvNx").onclick = () => { step++; renderStep(); };
      if ($("eRs")) $("eRs").onclick = () => { EV.Audio.stopHeartbeat(); scr.classList.remove("show"); EV.Engine.Save.resetCurrent(); EV.UI.bootSync(); };
      if ($("eLd")) $("eLd").onclick = () => { EV.Audio.stopHeartbeat(); scr.classList.remove("show"); EV.Engine.Save.loadManual(); EV.UI.bootSync(); };
    }
    scr.classList.add("show"); renderStep();
  }

  EV.Cutscene = { playMilestoneCutscene, playYandereMurderAndTvEnding, showAnimatedEnding };
})();
