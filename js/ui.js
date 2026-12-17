(() => {
  window.EV = window.EV || {};
  const $ = id => document.getElementById(id);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = arr => { const r = arr.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const _bags = {};
  const pickFresh = (k, arr) => { if (!arr || !arr.length) return ""; if (!_bags[k] || !_bags[k].length) _bags[k] = shuffle(arr.map((_, i) => i)); return arr[_bags[k].pop()]; };

  const THEME_CORNERS = {
    "t-sakura":  ["#ff6e9c", `<path d="M6 50 L6 12 Q6 6 12 6 L50 6" fill="none" stroke="COL" stroke-width="1.8"/><circle cx="16" cy="16" r="3.5" fill="#ffd475" stroke="COL" stroke-width="1.2"/>`],
    "t-crystal": ["#7a9eff", `<path d="M6 52 L6 18 L18 6 L52 6" fill="none" stroke="COL" stroke-width="1.8"/><path d="M20 12 L22 18 L28 20 L22 22 L20 28 L18 22 L12 20 L18 18 Z" fill="COL"/>`],
    "t-moon":    ["#b8cbff", `<path d="M6 52 L6 18 L18 6 L52 6" fill="none" stroke="COL" stroke-width="1.8"/><path d="M22 14 L24 19 L29 21 L24 23 L22 28 L20 23 L15 21 L20 19 Z" fill="COL"/>`],
    "t-lace":    ["#f5b5cb", `<path d="M6 50 Q10 42 6 34 Q10 26 6 18 Q10 10 18 6 Q26 10 34 6 Q42 10 50 6" fill="none" stroke="COL" stroke-width="1.8" stroke-linecap="round"/><circle cx="15" cy="15" r="3" fill="COL"/>`],
    "t-iron":    ["#e6224c", `<path d="M4 56 L4 10 L10 4 L56 4" fill="none" stroke="#6f778f" stroke-width="2.2"/><path d="M8 46 Q18 28 14 14 Q28 18 46 8" fill="none" stroke="COL" stroke-width="1.7"/>`]
  };

  let toastT = null;
  function toast(m) { const el = $("toast"); el.textContent = m; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2300); }
  function say(m) {
    const G = EV.State.G;
    if (EV.Engine.isBlocked("touch") && G.moodState !== "obsessed") return;
    const el = $("speechBox"); el.textContent = EV.Engine.fmtBong(m); el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
  }

  function openModal(t, tabs, fn) {
    $("sheetTitle").textContent = t; const b = $("sheetBody"), tr = $("sheetTabs"); b.innerHTML = "";
    if (tabs && tabs.length) {
      tr.style.display = "flex"; tr.innerHTML = "";
      tabs.forEach((lb, i) => {
        const bt = document.createElement("button"); bt.className = "tchip" + (i === 0 ? " active" : ""); bt.textContent = lb;
        bt.onclick = () => { tr.querySelectorAll(".tchip").forEach(x => x.classList.remove("active")); bt.classList.add("active"); fn(b, i); };
        tr.appendChild(bt);
      });
      fn(b, 0);
    } else { tr.style.display = "none"; fn(b, 0); }
    $("modalBackdrop").classList.add("open");
  }
  function closeModal() { $("modalBackdrop").classList.remove("open"); }

  function applyTheme(tKey) {
    document.body.className = tKey;
    const c = THEME_CORNERS[tKey] || THEME_CORNERS["t-sakura"];
    const svg = c[1].replace(/COL/g, c[0]);
    ["cornTL","cornTR","cornBL","cornBR"].forEach(id => { if ($(id)) $(id).innerHTML = svg; });
  }

  function applyAppearance() {
    const G = EV.State.G, W = EV.World, RT = EV.Chars.RT;
    if (G.eq.mode === "set") {
      const it = W.WARDROBE.set.find(x => x.id === G.eq.set) || W.WARDROBE.set[0];
      const o = W.buildFittedSvg("set", it.sty, it.c1, it.c2);
      $("outfitLayer").innerHTML = o.cloth; $("sleeveL").innerHTML = o.sL; $("sleeveR").innerHTML = o.sR; $("collarLayer").innerHTML = o.col;
    } else {
      const tp = W.WARDROBE.top.find(x => x.id === G.eq.top) || W.WARDROBE.top[0];
      const bt = W.WARDROBE.bottom.find(x => x.id === G.eq.bottom) || W.WARDROBE.bottom[0];
      const tO = W.buildFittedSvg("top", tp.sty, tp.c1, tp.c2);
      $("outfitLayer").innerHTML = tO.cloth + W.buildFittedSvg("bottom", bt.sty, bt.c1, bt.c2);
      $("sleeveL").innerHTML = tO.sL; $("sleeveR").innerHTML = tO.sR; $("collarLayer").innerHTML = tO.col;
    }
    const sh = W.WARDROBE.shoes.find(x => x.id === G.eq.shoes) || W.WARDROBE.shoes[0];
    const shO = W.buildFittedSvg("shoes", sh.sty, sh.c1, sh.c2);
    $("stockingLayer").innerHTML = shO.stock || ""; $("shoesLayer").innerHTML = shO.shoe || "";

    const ac = W.WARDROBE.acc.find(x => x.id === G.eq.acc) || W.WARDROBE.acc[0];
    const aO = W.buildFittedSvg("acc", ac.sty, ac.c1, ac.c2);
    $("headAccLayer").innerHTML = aO.h; $("neckAccLayer").innerHTML = aO.n;

    const lp = W.BEAUTY.lip.find(x => x[0] === G.mk.lip) || W.BEAUTY.lip[0];
    RT.lipCol = lp[3]; RT.lipOp = lp[4]; EV.Chars.Char.updateMouth(RT.tempTimer > 0 ? RT.tempExpr : RT.expr);
    const bl = W.BEAUTY.blush.find(x => x[0] === G.mk.blush) || W.BEAUTY.blush[0];
    $("mkBlushL").setAttribute("opacity", bl[4] * 2.2); $("mkBlushR").setAttribute("opacity", bl[4] * 2.2);
    const ln = W.BEAUTY.lens.find(x => x[0] === G.mk.lens) || W.BEAUTY.lens[0];
    ln[3].forEach((col, i) => { const el = $("iStop" + i); if (el) el.setAttribute("stop-color", col); });
    const nl = W.BEAUTY.nail.find(x => x[0] === G.eq.nail) || W.BEAUTY.nail[0];
    [$("nailL"), $("nailR")].forEach(g => g && g.querySelectorAll("ellipse").forEach(el => el.setAttribute("fill", nl[3])));

    const mk = G.mk.mask ? W.FACE_MASKS.find(m => m.id === G.mk.mask) : null;
    $("faceMaskLayer").style.display = mk ? "block" : "none";
    if (mk && $("faceMaskFill")) { $("faceMaskFill").setAttribute("fill", mk.col); $("faceMaskFill").setAttribute("stroke", mk.stroke); }
    $("feverPatch").style.display = G.sick ? "block" : "none";

    const hr = W.SALON_HAIR.find(x => x.id === G.eq.hair) || W.SALON_HAIR[0];
    const hm = document.querySelectorAll("#hairMain stop"), hb = document.querySelectorAll("#hairBack stop");
    if (hm.length >= 3) { hm[0].setAttribute("stop-color", hr.c0); hm[1].setAttribute("stop-color", hr.c1); hm[2].setAttribute("stop-color", hr.c2); }
    if (hb.length >= 3) { hb[0].setAttribute("stop-color", hr.c1); hb[1].setAttribute("stop-color", hr.c2); hb[2].setAttribute("stop-color", hr.c0); }
    $("backHairInner").innerHTML = `<path d="M144 96 C128 152,120 228,116 314 C118 352,126 378,138 394 C148 378,158 394,172 402 C186 384,194 396,200 395 C206 396,214 384,228 402 C242 394,252 378,262 394 C274 378,282 352,284 314 C280 228,272 152,256 96 C246 48,223 38,200 38 C177 38,154 48,144 96 Z" fill="url(#hairBack)" stroke="#12101a" stroke-width="1.5"/>`;
    $("frontHair").innerHTML = `<path d="M148 102 C146 60,169 39,200 39 C231 39,254 60,252 102 C253 136,247 166,242 184 L229 182 C233 156,236 122,236 96 Q200 90 164 96 C164 122,167 156,171 182 L158 184 C153 166,147 136,148 102 Z" fill="url(#hairMain)" stroke="#12101a" stroke-width="1.45"/>`
      + (hr.bk === "hime" ? `<path d="M153 142 C148 176,149 212,155 244 C159 224,160 198,162 174 M247 142 C252 176,251 212,245 244 C241 224,240 198,238 174" fill="url(#hairMain)" stroke="#12101a" stroke-width="1.3"/><path d="M198 40 Q194 20 212 24 Q202 30 202 40" fill="url(#hairMain)" stroke="#12101a" stroke-width="1.3" stroke-linecap="round"/>` : "")
      + `<path d="M160 98 C165 101,171 101.2,177.5 100 C178.8 91,179.8 86,181 82.5 C181.6 87.5,182.2 93.5,183 100.5 C190 101.8,197 101.8,203.5 100.8 C204.5 91,205.5 86,206.5 83 C207 88,207.6 93.5,208.2 100.6 C215 101.5,221 101.2,226 99.6 C227 92,227.6 87,228.5 84.5 C229.2 88.5,229.6 94,230.6 99.2 C234.5 98.8,237.5 97.8,240 96.5 C240 71,223 55,200 55 C177 55,160 71,160 98 Z" fill="url(#hairMain)" stroke="#12101a" stroke-width="1.25"/><path d="M165 76 C175 69,186 68,196 72 M204 72 C214 68,225 69,235 76" fill="none" stroke="#535173" stroke-width="3" stroke-linecap="round" opacity=".78"/>`;
    EV.Chars.Char.renderHickeys();
  }

  function renderLocationScene() {
    const G = EV.State.G, loc = EV.World.LOCATIONS.find(x => x.id === G.location) || EV.World.LOCATIONS[0];
    $("stageBgSvg").innerHTML = EV.World.svgLocArt(loc);
    $("locChip").textContent = `📍 ${loc.name}`;
    const hs = $("sceneHotspots"); hs.innerHTML = "";
    (loc.spots || []).forEach(sp => {
      const b = document.createElement("button"); b.className = "hs-pin"; b.style.left = sp.x; b.style.top = sp.y; b.textContent = sp.txt;
      b.onclick = e => { e.stopPropagation(); triggerHotspot(sp.fn, loc); };
      hs.appendChild(b);
    });
  }

  function triggerHotspot(fn, loc) {
    EV.Audio.unlock();
    if (fn === "mg_boba") openBobaMinigame();
    else if (fn === "mg_claw") openClawMinigame();
    else if (fn === "open_food") openFoodModal();
    else if (fn === "open_salon") openSalonModal();
    else if (fn === "open_cinema") openCinemaPicker();
    else if (fn === "open_pets") $("actPetSys").click();
    else if (fn === "open_gifts") $("actGift").click();
    else if (fn === "open_intimate") $("actIntimate").click();
    else if (fn === "do_snap") takePolaroidPhoto();
    else {
      EV.Audio.voice("giggle"); EV.Chars.Char.setTempExpr("smile_soft", 1.2);
      EV.Engine.applyDelta({aff:6, moo:8, xu:10}, {spamKey:"hs_" + loc.id});
      say(pickFresh("hs_" + loc.id, loc.lines)); toast(`✨ Tại ${loc.name}: +6 💖 +10 🪙`);
    }
  }

  function openSalonModal() {
    const G = EV.State.G, W = EV.World;
    openModal("💇‍♀️ Salon Tóc", ["Đen / Tối","Nâu & Thời trang"], (body, idx) => {
      const list = idx === 0 ? W.SALON_HAIR.slice(0, 9) : W.SALON_HAIR.slice(9);
      body.innerHTML = `<div class="item-grid" id="hrG"></div>`;
      list.forEach(h => {
        const own = G.owned.includes(h.id) || h.price === 0, lock = G.lv < h.lv && !own, eq = G.eq.hair === h.id;
        const c = document.createElement("div"); c.className = `icard${eq?" eq":""}${lock?" locked":""}`;
        c.innerHTML = `<div class="iart">${W.svgWearArt("hair", h.c1, h.c0)}</div><div class="iinfo"><div class="iname">${h.name}</div><div class="isub"><span>${lock?`🔒 Lv.${h.lv}`:(eq?"✔ Đang để":`Lv.${h.lv}`)}</span><span class="iprice">${own?"Đổi":`🪙 ${h.price}`}</span></div></div>`;
        c.onclick = () => {
          if (lock) { toast(`🔒 Cần Lv.${h.lv}!`); return; }
          if (!own) { if (G.coins < h.price) { toast("Thiếu Xu!"); return; } G.coins -= h.price; G.owned.push(h.id); EV.Audio.coin(); EV.Engine.applyDelta({aff:10, moo:10}); }
          G.eq.hair = h.id; applyAppearance(); EV.Engine.Save.autoSave(); say(`Kiểu [${h.name}] hợp với {bSelf} lắm đúng không~`); $("sheetTabs").children[idx].click();
        };
        $("hrG").appendChild(c);
      });
    });
  }

  function openBobaMinigame() {
    const G = EV.State.G, ings = ["🧋 Trân châu","🥛 Sữa tươi","🍯 Đường đen","🍵 Trà Matcha","🧀 Kem cheese"];
    const ord = ["🧋 Trân châu","🥛 Sữa tươi","🍯 Đường đen"]; let step = 0;
    openModal("🧋 Pha Trà Sữa (⚡ 1 Lượt)", null, body => {
      function draw() {
        body.innerHTML = `<div class="mg-arena"><div class="info-tag">Pha: Sữa tươi trân châu đường đen</div><div style="margin:8px 0;font-weight:700">${ord.map((s,i)=>i<step?`✔ ${s}`:(i===step?`<b>[${s}]</b>`:s)).join(" → ")}</div><div class="item-grid" id="ingG"></div></div>`;
        shuffle(ings).forEach(ing => {
          const b = document.createElement("button"); b.className = "choice-btn"; b.style.textAlign = "center"; b.textContent = ing;
          b.onclick = () => {
            if (ing === ord[step]) { step++; EV.Audio.coin(); if (step >= ord.length) { if (!EV.Engine.useAP(1)) return; const pay = 85 + G.lv * 10; EV.Engine.applyDelta({xu:pay, aff:10, moo:10}); closeModal(); say("Ngon đúng vị luôn!! Cảm ơn pha cho {bSelf} nhé~"); toast(`🧋 +${pay} 🪙`); } else draw(); }
            else { step = 0; EV.Audio.voice("ho"); toast("❌ Nhầm thứ tự rồi!"); draw(); }
          };
          $("ingG").appendChild(b);
        });
      }
      draw();
    });
  }

  function openClawMinigame() {
    openModal("🧸 Máy Gắp Thú Bông", null, body => {
      body.innerHTML = `<div class="mg-arena"><div class="info-tag">Canh đúng giữa con gấu rồi bấm Thả Gắp! (🪙 15/lượt)</div><div class="claw-track"><div class="claw-head" id="clawHead" style="left:50%;top:0">🪝</div><div class="claw-prize" id="clawPrize" style="left:52%">🧸</div></div><button class="b-cta" id="dropClawBtn" style="padding:9px 22px">🕹️ Thả Gắp!</button></div>`;
      let pos = 15, dir = 1, act = true, raf = null; const tgt = 22 + Math.random() * 56; $("clawPrize").style.left = tgt.toFixed(1) + "%";
      function anim() { if (!act || !$("clawHead")) return; pos += dir * 1.45; if (pos > 88 || pos < 12) dir *= -1; $("clawHead").style.left = pos.toFixed(1) + "%"; raf = requestAnimationFrame(anim); }
      raf = requestAnimationFrame(anim);
      $("dropClawBtn").onclick = () => {
        if (!act) return; if (EV.State.G.coins < 15) { toast("Cần 15 🪙!"); return; }
        EV.State.G.coins -= 15; act = false; cancelAnimationFrame(raf); $("clawHead").style.top = "82px";
        setTimeout(() => {
          if (Math.abs(pos - tgt) < 12) { EV.Audio.coin(); EV.Engine.applyDelta({xu:110, aff:14, moo:14}); closeModal(); say("Áaa gắp trúng rồi kìa!! Đỉnh quá đi!!"); toast("🧸 Trúng gấu +110 🪙!"); }
          else { EV.Audio.voice("hu"); EV.Engine.applyDelta({xu:10}); toast("😅 Hụt xíu rồi! (+10 Xu)"); act = true; $("clawHead").style.top = "0"; raf = requestAnimationFrame(anim); }
        }, 320);
      };
    });
  }

  function openCinemaPicker() {
    openModal("🎬 Chọn Thể Loại Phim", null, body => {
      body.innerHTML = `<div class="choice-col" id="mvP"></div>`;
      [["👻 Phim Kinh Dị","Bông sợ quá bám chặt lấy tay áo bạn suốt buổi!",12,"blush"],["💕 Phim Tình Cảm","Ánh đèn rạp tối, hai bàn tay khẽ đan vào nhau cực ngọt!",16,"lightKiss"],["😂 Phim Hài Hước","Cả hai cười nghiêng ngả quên hết mệt mỏi!",14,"smile_soft"]].forEach(([nm,rs,af,ex]) => {
        const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = nm;
        b.onclick = () => { closeModal(); EV.Chars.Char.setTempExpr(ex, 1.5); EV.Engine.applyDelta({aff:af, moo:14, itm:4}); say(rs); };
        $("mvP").appendChild(b);
      });
    });
  }

  function renderPetOnStage() {
    const G = EV.State.G, b = $("petStageBox");
    if (!G.petUnlocked || !G.activePet) { b.style.display = "none"; return; }
    const p = EV.World.PET_BREEDS.find(x => x.id === G.activePet);
    if (!p) { b.style.display = "none"; return; }
    b.style.display = "block"; b.classList.toggle("hide-zoom", EV.Chars.RT.camera !== "full");
    $("petSvg").innerHTML = EV.World.svgPetThumb(p);
  }

  function refreshUI() {
    const G = EV.State.G, E = EV.Engine, L = E.lvObj(), sl = E.TIME_SLOTS[G.timeSlot] || E.TIME_SLOTS[0], w = E.WEATHERS.find(x => x.id === G.weather) || E.WEATHERS[0], mt = E.MOOD_META[G.moodState] || E.MOOD_META.peaceful;
    const effTheme = (G.autoDarkTheme && (G.moodState === "obsessed" || G.moodState === "jealous")) ? "t-iron" : G.theme;
    applyTheme(effTheme);

    $("lvSeal").textContent = `Lv.${L.lv}`; $("lvName").textContent = `${L.ico} ${L.name}`;
    $("timeLine").textContent = `Ngày ${G.day} · ${sl.ico} ${sl.name} · ${w.name} ${w.temp}°C`;
    $("coinVal").textContent = G.coins; $("weatherMini").textContent = `${w.name} ${w.temp}°C`;
    $("apTxt").textContent = `${G.ap}/${G.maxAp}`; $("streakTxt").textContent = `🔥 ${G.streak} ngày`;
    $("apGems").innerHTML = Array.from({length:G.maxAp}, (_, i) => `<span class="gem ${i < G.ap ? "on" : ""}"></span>`).join("");

    $("moodChip").textContent = G.sick ? "🤒 Cảm nhẹ" : mt.label;
    $("kissChip").textContent = `💋 ${G.kissCount}`;
    $("timeTint").style.background = sl.tint;
    const sb = (v, b, vl) => { $(v).textContent = Math.round(vl) + "%"; $(b).style.width = vl + "%"; };
    sb("cHunVal","cHunBar",G.care.hunger); sb("cMoodVal","cMoodBar",G.care.mood); sb("cHygVal","cHygBar",G.care.hygiene); sb("cEneVal","cEneBar",G.care.energy);

    $("actKiss").classList.toggle("locked", G.lv < 5);
    $("actHold").classList.toggle("locked", G.lv < 2);
    $("actIntimate").classList.toggle("locked", G.lv < 7);
    $("actPetSys").classList.toggle("locked", G.lv < 2);
    $("actMap").classList.toggle("locked", G.stats.affection < 80 && G.lv < 2);

    const up = ["mildPout","angry","hurt","furious","jealous","cold"].includes(G.moodState);
    $("reconcileBar").classList.toggle("show", up);
    if (up) {
      $("recBannerTxt").textContent = `${mt.label} — Bông quay mặt đi…`;
      $("speechBox").textContent = G.moodState === "jealous" ? "\"...Đừng chạm vào em. Lại gần con nhỏ kia đi.\"" : "\"...\" (Bông im lặng quay mặt sang chỗ khác)";
      $("chatPromptBar").classList.remove("show");
    }
    E.updateBPM();
  }

  function setMode(m) {
    const RT = EV.Chars.RT; RT.mode = m;
    ["actKiss","actPet"].forEach(id => $(id).classList.toggle("active", (id === "actKiss" && m === "kiss") || (id === "actPet" && m === "pet")));
    $("toolHud").classList.toggle("show", m === "bath" || m === "dry");
    EV.Chars.Char.setBathing(m === "bath");
    if (m === "bath") {
      RT.bathSub = "rub"; RT.bathProg = 0;
      $("toolHud").innerHTML = `<span>🫧 Chăm sóc trong phòng tắm</span><button class="tool-cta" id="bDoneBtn">🚿 Tắm xong</button>`;
      $("bDoneBtn").onclick = e => {
        e.stopPropagation(); EV.State.G.justBathed = true;
        EV.Engine.applyDelta({hyg:100, moo:20, aff:16, itm:8, xu:30}, {spamKey:"bath"});
        setMode("view"); say("Sạch thơm mùi hoa đào rồi nè {bCall}~");
      };
      say("Nước ấm quá~ chạm vuốt bọt cho em đi~");
    } else if (m === "dry") {
      $("toolHud").innerHTML = `<span id="toolTxt">💨 Sấy tóc: 0%</span><button class="tool-cta" id="toolCta">Xong</button>`;
      $("toolCta").onclick = () => setMode("view");
    }
  }

  // ĐIỆN THOẠI MESSENGER: KHÔNG LẶP TIN NHẮN CŨ, MỐC GIỜ THỰC TẾ, TỰ CUỘN XUỐNG MỚI NHẤT!
  function slotTimeStr(addMin = 0) {
    const baseH = [8, 12, 16, 20][EV.State.G.timeSlot] || 8;
    const m = (12 + addMin + Math.floor(Math.random() * 8)) % 60;
    return `${String(baseH).padStart(2,"0")}:${String(m).padStart(2,"0")}`;
  }
  function pushBongPhoneMsg() {
    const G = EV.State.G;
    if (G.pendingPhoneChat) return; // Đang có tin chờ thì không đẩy chồng thêm!
    const av = EV.Story.BONG_PHONE_CHATS.filter(p => G.lv >= p.min && G.lv <= p.max && !G.seenPhone.includes(p.id));
    if (!av.length) return; // Đã nhắn hết tin của cấp này -> không lặp lại!
    const p = pick(av); G.pendingPhoneChat = p;
    G.phoneMsgs.push({from:"Bông 💕", text:EV.Engine.fmtBong(p.q), time:slotTimeStr(0)});
    if (G.phoneMsgs.length > 30) G.phoneMsgs.shift();
    $("phoneDot").classList.add("on");
  }
  function pushNpcInboxMsg() {
    const G = EV.State.G;
    if (G.trapMsg) return;
    const av = EV.Story.NPC_INBOX.filter(m => !G.seenNpc.includes(m.id));
    if (!av.length) return;
    G.trapMsg = pick(av); $("phoneDot").classList.add("on");
    toast(`📱 Tin nhắn mới từ ${G.trapMsg.from}`);
  }
  function openPhoneModal() {
    const G = EV.State.G; $("phoneDot").classList.remove("on");
    if (!G.pendingPhoneChat) pushBongPhoneMsg();
    openModal("📱 Điện Thoại", ["Nhắn với Bông", `Hộp thư khác${G.trapMsg?" (1)":""}`], (body, idx) => {
      if (idx === 0) {
        const cur = G.pendingPhoneChat;
        const logHtml = G.phoneMsgs.slice(-14).map(m => `<div class="msg-row ${m.from==="Bạn"?"me":"her"}"><div class="msg-b">${m.text}</div><div class="msg-t">${m.from} • ${m.time}</div></div>`).join("");
        const hasMore = EV.Story.BONG_PHONE_CHATS.some(p => G.lv >= p.min && G.lv <= p.max && !G.seenPhone.includes(p.id));
        body.innerHTML = `<div class="chat-log" id="cLog">${logHtml}</div>${cur ? `<div class="info-card"><div class="info-tag">Trả lời Bông (⚡ 1 Lượt)</div><div class="info-desc">"${EV.Engine.fmtBong(cur.q)}"</div></div><div class="choice-col" id="phR"></div>` : (hasMore ? `<button class="choice-btn" id="newPh" style="text-align:center">💬 Chủ động nhắn hỏi thăm Bông</button>` : `<div class="info-card"><div class="info-desc">Bông đang bận chút việc riêng, lên cấp tiếp theo hoặc qua buổi mới em ấy sẽ nhắn thêm cho bạn nhé!</div></div>`)}`;
        requestAnimationFrame(() => { const cl = $("cLog"); if (cl) cl.scrollTop = cl.scrollHeight; });
        if (cur) {
          shuffle([{...cur.good,t2:"good"},{...cur.mid,t2:"mid"},{...cur.bad,t2:"bad"}]).forEach(o => {
            const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = EV.Engine.fmtPlayer(o.t);
            b.onclick = () => {
              if (!EV.Engine.useAP(1)) return;
              if (!G.seenPhone.includes(cur.id)) G.seenPhone.push(cur.id);
              G.phoneMsgs.push({from:"Bạn", text:EV.Engine.fmtPlayer(o.t), time:slotTimeStr(3)});
              G.phoneMsgs.push({from:"Bông 💕", text:EV.Engine.fmtBong(o.r), time:slotTimeStr(5)});
              if (G.phoneMsgs.length > 30) G.phoneMsgs.splice(0, G.phoneMsgs.length - 30);
              G.pendingPhoneChat = null;
              if (o.t2 === "bad") { EV.Engine.applyDelta({aff:o.aff, tru:o.tru, moo:o.moo, ang:24, hrt:16, jea:o.cause==="other_girl"?28:0, obs:10}, {cause:o.cause}); say(o.r); toast("💔 Bông không vui rồi!"); }
              else { EV.Engine.applyDelta({aff:o.aff, tru:o.tru, moo:o.moo, xu:15}); EV.Audio.voice("giggle"); say(o.r); toast(`💌 +${o.aff} 💖`); }
              $("sheetTabs").children[0].click();
            };
            $("phR").appendChild(b);
          });
        } else if ($("newPh")) {
          $("newPh").onclick = () => { pushBongPhoneMsg(); $("sheetTabs").children[0].click(); };
        }
      } else {
        if (!G.trapMsg) { body.innerHTML = `<div class="info-card"><div class="info-desc">Chưa có tin nhắn chờ nào.</div></div>`; return; }
        const tr = G.trapMsg, ava = tr.npcId && tr.npcId !== "other" ? EV.Chars.npcPortraitSvg(tr.npcId) : "👤";
        body.innerHTML = `<div class="info-card" style="display:flex;gap:10px;align-items:center"><div class="iart">${ava}</div><div><div class="info-tag">${tr.from}</div><div class="info-desc">"${tr.text}"</div></div></div><div class="choice-col" id="npcRep"></div>`;
        
        // Nút Hẹn Gặp Riêng nếu là tin nhắn rủ đi chơi từ NPC Nữ phụ
        if (["khahan", "baongoc", "thanhhang"].includes(tr.npcId) && (tr.text.includes("mời") || tr.text.includes("đi") || tr.text.includes("ăn"))) {
            const btnMeet = document.createElement("button"); btnMeet.className = "choice-btn"; 
            btnMeet.innerHTML = `🤫 Đồng ý hẹn gặp riêng trực tiếp (Trốn Bông)`;
            btnMeet.style.borderColor = "rgba(255,36,78,.6)"; btnMeet.style.color = "#ff4769";
            btnMeet.onclick = () => {
                if (!EV.Engine.useAP(1)) return;
                G.trapMsg = null; closeModal();
                EV.NPCs.showNpcScene(tr.npcId, "cafe"); // Gọi module NPCs ra màn hình
            };
            $("npcRep").appendChild(btnMeet);
        }

        tr.opts.forEach(o => {
          const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = EV.Engine.fmtPlayer(o.t);
          b.onclick = () => {
            if (!G.seenNpc.includes(tr.id)) G.seenNpc.push(tr.id);
            G.trapMsg = null; closeModal();
            EV.Engine.applyDelta({aff:o.aff, tru:o.tru, jea:o.jea, obs:o.obs, xu:o.xu, hrt:o.hrt, ang:o.cause?28:0}, o.cause ? {cause:o.cause} : {});
            if (o.cause) { EV.Audio.horrorBoom(); toast("🖤 Cẩn thận! Bông đang để ý tin nhắn đó…"); }
            if (o.r) say(o.r);
          };
          $("npcRep").appendChild(b);
        });
      }
    });
  }
            $("phR").appendChild(b);
          });
        } else if ($("newPh")) {
          $("newPh").onclick = () => { pushBongPhoneMsg(); $("sheetTabs").children[0].click(); };
        }
      } else {
        if (!G.trapMsg) { body.innerHTML = `<div class="info-card"><div class="info-desc">Chưa có tin nhắn mới nào từ bạn bè hay NPC.</div></div>`; return; }
        const tr = G.trapMsg, ava = tr.npcId && tr.npcId !== "other" ? EV.Chars.npcPortraitSvg(tr.npcId) : "👤";
       } else {
        if (!G.trapMsg) { body.innerHTML = `<div class="info-card"><div class="info-desc">Chưa có tin nhắn chờ nào.</div></div>`; return; }
        const tr = G.trapMsg, ava = tr.npcId && tr.npcId !== "other" ? EV.Chars.npcPortraitSvg(tr.npcId) : "👤";
        body.innerHTML = `<div class="info-card" style="display:flex;gap:10px;align-items:center"><div class="iart">${ava}</div><div><div class="info-tag">${tr.from}</div><div class="info-desc">"${tr.text}"</div></div></div><div class="choice-col" id="npcRep"></div>`;
        
        // Nút Hẹn Gặp Riêng nếu là tin nhắn rủ đi chơi từ NPC Nữ phụ
        if (["khahan", "baongoc", "thanhhang"].includes(tr.npcId) && tr.text.includes("mời") || tr.text.includes("đi")) {
            const btnMeet = document.createElement("button"); btnMeet.className = "choice-btn"; 
            btnMeet.innerHTML = `🤫 Đồng ý hẹn gặp riêng trực tiếp (Trốn Bông)`;
            btnMeet.style.borderColor = "#ff335c"; btnMeet.style.color = "#ff335c";
            btnMeet.onclick = () => {
                if (!EV.Engine.useAP(1)) return;
                G.trapMsg = null; closeModal();
                EV.NPCs.showNpcScene(tr.npcId, "cafe"); // Gọi NPC ra!
            };
            $("npcRep").appendChild(btnMeet);
        }

        tr.opts.forEach(o => {
          const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = EV.Engine.fmtPlayer(o.t);
          b.onclick = () => {
            if (!G.seenNpc.includes(tr.id)) G.seenNpc.push(tr.id);
            G.trapMsg = null; closeModal();
            EV.Engine.applyDelta({aff:o.aff, tru:o.tru, jea:o.jea, obs:o.obs, xu:o.xu, hrt:o.hrt, ang:o.cause?28:0}, o.cause ? {cause:o.cause} : {});
            if (o.cause) { EV.Audio.horrorBoom(); toast("🖤 Cẩn thận! Bông đang để ý tin nhắn đó…"); }
            if (o.r) say(o.r);
          };
          $("npcRep").appendChild(b);
        });
      }
        tr.opts.forEach(o => {
          const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = EV.Engine.fmtPlayer(o.t);
          b.onclick = () => {
            if (!G.seenNpc.includes(tr.id)) G.seenNpc.push(tr.id);
            G.trapMsg = null; closeModal();
            EV.Engine.applyDelta({aff:o.aff, tru:o.tru, jea:o.jea, obs:o.obs, xu:o.xu, hrt:o.hrt, ang:o.cause?28:0}, o.cause ? {cause:o.cause} : {});
            if (o.cause) { EV.Audio.horrorBoom(); toast("🖤 Cẩn thận! Bông đang để ý tin nhắn đó…"); }
            if (o.r) say(o.r);
          };
          $("npcRep").appendChild(b);
        });
      }
    });
  }

  function handleHandHold() {
    const G = EV.State.G;
    if (G.lv < 2) { EV.Audio.voice("ho"); toast("🔒 Cần đạt Lv.2 mới nắm tay Bông được!"); say("Ơ… tụi mình mới quen mà sao nắm tay tự nhiên thế!"); return; }
    if (EV.Engine.isBlocked("touch")) { toast("💢 Hãy dỗ Bông trước đã!"); return; }
    EV.Chars.RT.lastTouchAt = performance.now();
    G.handHoldCount++; EV.Audio.touch(true); EV.Audio.voice("hm");
    const ev = EV.Story.HAND_EVENTS.find(e => e.min <= G.lv && !G.seenHand.includes(e.id));
    if (ev && Math.random() < .65) {
      G.seenHand.push(ev.id);
      openModal(ev.title, null, body => {
        body.innerHTML = `<div class="info-card"><div class="info-desc">${EV.Engine.fmtBong(ev.desc)}</div></div><div class="choice-col" id="heB"></div>`;
        ev.opts.forEach(o => {
          const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = EV.Engine.fmtPlayer(o.t);
          b.onclick = () => { closeModal(); EV.Engine.applyDelta({aff:o.aff, tru:o.tru, itm:o.itm, bl:o.bl}, o.cause?{cause:o.cause}:{}); EV.Chars.Char.setTempExpr(o.aff>0?"blush":"pout", 1.5); say(o.r); };
          $("heB").appendChild(b);
        });
      });
      return;
    }
    EV.Chars.Char.setTempExpr("blush", 1.2);
    EV.Engine.applyDelta({aff:8, tru:2, itm:4, bl:12, moo:8}, {spamKey:"hand_h"});
    say(G.lv >= 7 ? "Tay anh ấm quá… em đan ngón tay chặt không buông đâu!" : "Ưm… tay {bCall} ấm thật đấy, nắm một lát thôi nha~");
    toast("🤝 Nắm tay ấm áp! +8 💖");
  }

  function openFoodModal() {
    const G = EV.State.G, W = EV.World;
    openModal("🧋 Đồ Ăn & Thức Uống (⚡ 1 Lượt)", W.FOOD_CATS, (body, idx) => {
      const list = W.FOODS.filter(f => f.cat === idx);
      body.innerHTML = (G.sick ? `<button class="choice-btn" id="skBtn" style="margin-bottom:8px;border-color:#48b8ff;text-align:center">🤒 Bông đang cảm! Chăm bệnh (Không tốn lượt)</button>` : "") + `<div class="item-grid" id="fdG"></div>`;
      if ($("skBtn")) $("skBtn").onclick = () => { closeModal(); openSickCareModal(); };
      list.forEach(f => {
        const wrongSlot = !f.slots.includes(G.timeSlot);
        const c = document.createElement("div"); c.className = "icard" + (wrongSlot ? " locked" : "");
        c.innerHTML = `<div class="iart">${W.svgFoodArt(f.kind, f.c1, f.c2)}</div><div class="iinfo"><div class="iname">${f.name}</div><div class="isub"><span>${wrongSlot?"⏰ Không đúng bữa":`No+${f.hun} 💖+${f.aff}`}</span><span class="iprice">🪙 ${f.price}</span></div></div>`;
        c.onclick = () => {
          if (wrongSlot) { toast("⏰ Món này không phục vụ vào buổi này!"); return; }
          if (G.coins < f.price) { toast("Thiếu Xu!"); return; }
          if (!EV.Engine.useAP(1)) return;
          G.coins -= f.price; EV.Audio.coin(); closeModal();
          if (f.hate) {
            EV.Audio.voice("ho"); EV.Chars.Char.setTempExpr("disgust", 2.2);
            EV.Engine.applyDelta({aff:f.aff, moo:f.moo, ang:24, hrt:12}, {cause:"bad_food"});
            say(f.msg); toast("💢 Bông cực kỳ ghét món này!"); return;
          }
          EV.Audio.eat(f.kind==="boba"||f.kind==="milk"||f.kind==="juice" ? "sip" : "chew");
          EV.Chars.Char.setTempExpr("chewPuff", 1.2);
          setTimeout(() => { EV.Audio.eat("swallow"); EV.Chars.Char.setTempExpr("smile_soft", 1.2); }, 700);
          EV.Engine.applyDelta({hun:f.hun, moo:f.moo, aff:f.aff, tru:f.fav?3:1, ang:-10});
          say(f.fav ? `Áaa ${f.name} đúng gu {bSelf} luôn đó!! Ngon xỉu!!` : `Măm~ ${f.name} ngon ghê á, cảm ơn {bCall}~`);
        };
        $("fdG").appendChild(c);
      });
    });
  }

  function openClosetModal() {
    const G = EV.State.G, W = EV.World;
    EV.Chars.Char.setCamera("full");
    openModal("👗 Tủ Đồ Đôi (Nữ & 30 Đồ Nam)", ["Váy bộ Nữ","Áo/Quần Nữ","Giày/PK Nữ","🧑 Đồ Nam (30)"], (body, idx) => {
      if (idx === 3) {
        const curBoy = W.BOY_OUTFITS.find(x => x.id === G.boyEq) || W.BOY_OUTFITS[0];
        body.innerHTML = `<div class="info-card" style="display:flex;gap:10px;align-items:center"><svg viewBox="110 -50 180 420" width="76" height="115" style="background:rgba(255,255,255,.7);border-radius:10px">${EV.Chars.renderBoySvg(curBoy, 1)}</svg><div><div class="info-tag">Trang phục Bạn trai (1m80)</div><div class="info-desc">${curBoy.name}</div></div></div><div class="item-grid" id="boyG"></div>`;
        W.BOY_OUTFITS.forEach(o => {
          const own = G.boyOwned.includes(o.id) || o.price === 0, lock = G.lv < o.lv && !own, eq = G.boyEq === o.id;
          const c = document.createElement("div"); c.className = `icard${eq?" eq":""}${lock?" locked":""}`;
          c.innerHTML = `<div class="iart">${W.svgWearArt("top", o.top, o.pants)}</div><div class="iinfo"><div class="iname">${o.name}</div><div class="isub"><span>${lock?`🔒 Lv.${o.lv}`:(eq?"✔ Đang mặc":"Nam")}</span><span class="iprice">${own?"Mặc":`🪙 ${o.price}`}</span></div></div>`;
          c.onclick = () => {
            if (lock) { toast(`🔒 Cần Lv.${o.lv}!`); return; }
            if (!own) { if (G.coins < o.price) { toast("Thiếu Xu!"); return; } G.coins -= o.price; G.boyOwned.push(o.id); EV.Audio.coin(); }
            G.boyEq = o.id; EV.Engine.Save.autoSave(); toast(`🧑 Đã đổi: ${o.name}`); $("sheetTabs").children[3].click();
          };
          $("boyG").appendChild(c);
        });
        return;
      }
      const keyList = idx === 0 ? [["set", W.WARDROBE.set]] : (idx === 1 ? [["top", W.WARDROBE.top],["bottom", W.WARDROBE.bottom]] : [["shoes", W.WARDROBE.shoes],["acc", W.WARDROBE.acc]]);
      body.innerHTML = `<div class="item-grid" id="clG"></div>`;
      keyList.forEach(([k, list]) => list.forEach(it => {
        const own = G.owned.includes(it.id) || it.price === 0, lock = G.lv < it.lv && !own;
        const eq = (k==="set"&&G.eq.mode==="set"&&G.eq.set===it.id)||((k==="top"||k==="bottom")&&G.eq.mode==="sep"&&G.eq[k]===it.id)||((k==="shoes"||k==="acc")&&G.eq[k]===it.id);
        const c = document.createElement("div"); c.className = `icard${eq?" eq":""}${lock?" locked":""}`;
        c.innerHTML = `<div class="iart">${W.svgWearArt(k, it.c1||"#eee", it.c2||"#ccc")}</div><div class="iinfo"><div class="iname">${it.name}</div><div class="isub"><span>${lock?`🔒 Lv.${it.lv}`:(eq?"✔ Đang mặc":`Lv.${it.lv}`)}</span><span class="iprice">${own?"Mặc":`🪙 ${it.price}`}</span></div></div>`;
        c.onclick = () => {
          if (lock) { toast(`🔒 Cần Lv.${it.lv}!`); return; }
          if (!own) { if (G.coins < it.price) { toast("Thiếu Xu!"); return; } G.coins -= it.price; G.owned.push(it.id); EV.Audio.coin(); EV.Engine.applyDelta({aff:10, moo:8}); }
          if (k === "set") { G.eq.mode = "set"; G.eq.set = it.id; } else if (k === "top" || k === "bottom") { G.eq.mode = "sep"; G.eq[k] = it.id; } else G.eq[k] = it.id;
          applyAppearance(); EV.Engine.Save.autoSave(); EV.Audio.voice("giggle"); say(`Bộ ${it.name} này đẹp quá ha~`); $("sheetTabs").children[idx].click();
        };
        $("clG").appendChild(c);
      }));
    });
  }

  function openBeautyModal() {
    const G = EV.State.G, W = EV.World, inPriv = G.location === "bongroom" || G.justBathed;
    openModal("💅 Làm Đẹp & Chăm Da", ["Mặt nạ & Sấy tóc","Son & Móng","Má & Lens"], (body, idx) => {
      if (idx === 0) {
        body.innerHTML = `<div class="info-card"><div class="info-desc">Đắp mặt nạ & sấy tóc chỉ thực hiện được khi ở <b>Phòng riêng của Bông</b> hoặc <b>vừa tắm xong</b> (từ Lv.6+).</div></div><div class="item-grid" id="mkG"></div><div class="choice-col" id="mkAct" style="margin-top:8px"></div>`;
        W.FACE_MASKS.forEach(mk => {
          const on = G.mk.mask === mk.id, c = document.createElement("div"); c.className = `icard${on?" eq":""}`;
          c.innerHTML = `<div class="iart">${W.svgWearArt("mask", mk.col, mk.stroke)}</div><div class="iinfo"><div class="iname">${mk.name}</div><div class="isub"><span>${on?"✔ Đang đắp":"Dưỡng da"}</span><span class="iprice">🪙 ${mk.price}</span></div></div>`;
          c.onclick = () => {
            if (G.lv < 6 || !inPriv) { toast("🔒 Cần Lv.6+ và đang ở Phòng riêng hoặc vừa tắm xong!"); say("Đang ở ngoài đường ai lại đắp mặt nạ chứ?!"); return; }
            if (G.coins < mk.price) { toast("Thiếu Xu!"); return; }
            if (!EV.Engine.useAP(1)) return;
            G.coins -= mk.price; G.mk.mask = mk.id; applyAppearance(); EV.Engine.applyDelta({aff:mk.aff, hyg:mk.hyg, moo:mk.moo}); closeModal(); say("Mát rượi luôn nè anh~ mặt nạ lên màu cưng ghê!");
          };
          $("mkG").appendChild(c);
        });
        if (G.mk.mask) {
          const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = "🧼 Tẩy trang / Gỡ mặt nạ làm sạch da";
          b.onclick = () => { G.mk.mask = null; applyAppearance(); EV.Engine.Save.autoSave(); closeModal(); say("Gỡ mặt nạ ra da căng mướt mịn luôn nè~"); };
          $("mkAct").appendChild(b);
        }
        const bd = document.createElement("button"); bd.className = "choice-btn"; bd.textContent = "💨 Sấy tóc bằng máy sấy ấm (Sau tắm / phòng riêng)";
        bd.onclick = () => {
          if (G.lv < 7 || (!G.justBathed && G.location !== "bongroom")) { toast("🔒 Chỉ sấy tóc được sau khi tắm xong hoặc ở Phòng riêng (Lv.7+)!"); say("Tóc đang khô ráo ở ngoài đường sấy làm gì hả anh?!"); return; }
          closeModal(); setMode("dry"); EV.Chars.RT.dryProg = 0; say("Ưm… máy sấy ấm quá, sấy nhẹ cho em đi anh~");
        };
        $("mkAct").appendChild(bd);
      } else if (idx === 1) {
        body.innerHTML = `<div class="item-grid" id="nlG"></div>`;
        [...W.BEAUTY.lip.map(x=>["lip",x]), ...W.BEAUTY.nail.map(x=>["nail",x])].forEach(([tp, it]) => {
          const own = G.owned.includes(it[0]) || it[2] === 0, eq = tp==="lip" ? G.mk.lip===it[0] : G.eq.nail===it[0];
          const c = document.createElement("div"); c.className = `icard${eq?" eq":""}`;
          c.innerHTML = `<div class="iart">${W.svgWearArt(tp, it[3]||it[2], "#fff")}</div><div class="iinfo"><div class="iname">${it[1]}</div><div class="isub"><span>${eq?"✔ Đang dùng":(tp==="lip"?"Son":"Móng")}</span><span class="iprice">${own?"Dùng":`🪙 ${it[2]}`}</span></div></div>`;
          c.onclick = () => {
            const pr = it[2]; if (!own) { if (G.coins < pr) { toast("Thiếu Xu!"); return; } G.coins -= pr; G.owned.push(it[0]); EV.Audio.coin(); }
            if (tp === "lip") G.mk.lip = it[0]; else G.eq.nail = it[0];
            applyAppearance(); EV.Engine.Save.autoSave(); $("sheetTabs").children[1].click();
          };
          $("nlG").appendChild(c);
        });
      } else {
        body.innerHTML = `<div class="item-grid" id="mlG"></div>`;
        [...W.BEAUTY.blush.map(b=>["blush",b[0],b[1],b[2],b[3]]), ...W.BEAUTY.lens.map(ln=>["lens",ln[0],ln[1],ln[2],ln[3][2]])].forEach(([k,id,nm,pr,col]) => {
          const own = G.owned.includes(id) || pr === 0, eq = G.mk[k] === id;
          const c = document.createElement("div"); c.className = `icard${eq?" eq":""}`;
          c.innerHTML = `<div class="iart">${W.svgWearArt(k==="lens"?"eye":"blush", col, "#fff")}</div><div class="iinfo"><div class="iname">${nm}</div><div class="isub"><span>${eq?"✔ Đang dùng":(k==="lens"?"Lens":"Má")}</span><span class="iprice">${own?"Dùng":`🪙 ${pr}`}</span></div></div>`;
          c.onclick = () => {
            if (!own) { if (G.coins < pr) { toast("Thiếu Xu!"); return; } G.coins -= pr; G.owned.push(id); EV.Audio.coin(); }
            G.mk[k] = id; applyAppearance(); EV.Engine.Save.autoSave(); $("sheetTabs").children[2].click();
          };
          $("mlG").appendChild(c);
        });
      }
    });
  }

  function openMapModal() {
    const G = EV.State.G, W = EV.World;
    if (G.stats.affection < 80 && G.lv < 2) {
      toast("🔒 Cần 80 💖 Thiện cảm mới rủ Bông đi chơi được!");
      say("Tụi mình mới quen biết nhau thôi, đi chơi riêng ngại lắm… nhắn tin nói chuyện thêm đã nhé!");
      return;
    }
    if (G.datesToday >= 2) { toast("📅 Hôm nay đi chơi 2 lần rồi! Dành lượt nghỉ ngơi hoặc chăm sóc nhé."); return; }
    openModal("🗺️ Đi Chơi & Hẹn Hò (⚡ 1 Lượt)", null, body => {
      body.innerHTML = `<div class="map-board" id="mpG"></div>`;
      W.LOCATIONS.forEach(loc => {
        const lvL = G.lv < loc.lv || G.stats.trust < loc.tru || G.stats.affection < loc.aff;
        const cls = !loc.slots.includes(G.timeSlot), cur = G.location === loc.id;
        const c = document.createElement("div"); c.className = `mcard${cur?" cur":""}${lvL||cls?" locked":""}`;
        const sl = loc.slots.map(i => EV.Engine.TIME_SLOTS[i].ico).join("");
        c.innerHTML = `<div class="mbanner"><svg viewBox="0 0 400 395" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">${W.svgLocArt(loc)}</svg></div><div class="mbody"><div class="mname">${loc.name}</div><div class="mmeta"><span>${lvL?`🔒 Lv.${loc.lv}·💖${loc.aff}`:(cls?`Đóng (${sl})`:sl)}</span><span style="color:var(--accent);font-weight:800">${loc.fee?`🪙 ${loc.fee}`:"Free"}</span></div></div>`;
        c.onclick = () => {
          if (lvL) { toast(`🔒 Cần Lv.${loc.lv} · 💖${loc.aff} · Tin ${loc.tru}!`); return; }
          if (cls) { toast(`⏰ Địa điểm này chỉ mở buổi: ${loc.slots.map(i=>EV.Engine.TIME_SLOTS[i].name).join(", ")}`); return; }
          if (G.coins < loc.fee) { toast(`Cần ${loc.fee} 🪙!`); return; }
          if (!EV.Engine.useAP(1)) return;
          if (loc.fee) { G.coins -= loc.fee; EV.Audio.coin(); }
          G.datesToday++; G.location = loc.id; closeModal();
          const boyO = W.BOY_OUTFITS.find(o => o.id === G.boyEq) || W.BOY_OUTFITS[0];
          EV.Chars.Char.showCoupleWalk(true, boyO.top);
          say(`Cùng nắm tay tới ${loc.name} nào~`);
          setTimeout(() => {
            EV.Chars.Char.showCoupleWalk(false);
            renderLocationScene();
            EV.Engine.applyDelta({aff:12, tru:3, moo:12, ene:-10});
            checkMilestoneTriggers();
            if (!EV.NPCs.checkMapEncounter(loc.id)) checkMilestoneTriggers();
          }, 1900);
        };
        $("mpG").appendChild(c);
      });
    });
  }

  function checkMilestoneTriggers() {
    const G = EV.State.G;
    const ms = EV.Story.MILESTONES.find(m => G.lv >= m.minLv && G.lv <= m.maxLv && !G.doneMilestones.includes(m.id) && !G.missedMilestones.includes(m.id) && (m.locReq === "any" || m.locReq === G.location) && G.timeSlot >= m.slotReq);
    if (!ms) return;
    openModal(`✨ ${ms.title}`, null, body => {
      body.innerHTML = `<div class="info-card"><div class="info-desc">${EV.Engine.fmtBong(ms.desc)}</div></div><div class="choice-col" id="msOpts"></div>`;
      ms.opts.forEach(o => {
        const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = EV.Engine.fmtPlayer(o.t);
        b.onclick = () => {
          closeModal();
          if (o.pass) { G.doneMilestones.push(ms.id); G.eventsCompleted++; }
          else G.missedMilestones.push(ms.id);
          if (o.confess) G.flags.confessed = true;
          const runAfter = () => {
            EV.Engine.applyDelta({aff:o.aff||0, tru:o.tru||0, itm:o.itm||0, moo:o.moo||0, hrt:o.hrt||0, ang:o.ang||0, xu:o.xu||0}, o.cause?{cause:o.cause}:{});
            say(o.r);
            if (ms.id === "ms_propose" && o.pass) setTimeout(() => EV.Engine.triggerEnding("te_wedding"), 1200);
          };
          if (o.cutscene) EV.Cutscene.playMilestoneCutscene(o.cutscene, runAfter);
          else runAfter();
        };
        $("msOpts").appendChild(b);
      });
    });
  }

  function openRestModal() {
    const G = EV.State.G, boyO = EV.World.BOY_OUTFITS.find(o => o.id === G.boyEq) || EV.World.BOY_OUTFITS[0];
    openModal("🌙 Nghỉ Ngơi · Chúc Bông Ngủ Ngon", null, body => {
      body.innerHTML = `<div class="info-card" style="text-align:center">
        <svg viewBox="80 180 240 190" width="100%" height="145" style="border-radius:12px;background:radial-gradient(circle,#1e2445,#0a0c1a);margin-bottom:8px">${EV.Chars.chibiCoupleSvg(boyO.top, false)}</svg>
        <div class="info-desc">Kết thúc <b>Ngày ${G.day}</b> (Còn ${G.ap} lượt) · Thể lực Bông: <b>${Math.round(G.care.energy)}%</b>.<br>Hẹn gặp lại nhau vào sáng ngày mai nhé!</div>
      </div>
      <div class="choice-col"><button class="choice-btn" id="sleepBtn" style="text-align:center;border-color:var(--accent)">🌙 Chúc Bông ngủ ngon & Sang Ngày ${G.day+1}</button></div>`;
      $("sleepBtn").onclick = () => {
        closeModal();
        const fb = $("fadeBlack");
        fb.innerHTML = `<div style="max-width:320px"><div style="font-size:2rem;margin-bottom:8px">🌙✨</div><div style="font-size:.9rem;line-height:1.6">"Ngủ ngon nhé Bông… mai gặp lại nhau sớm!"<br><i style="color:#ff94b8">Chuỗi chăm sóc: ${G.streak + 1} ngày</i></div></div>`;
        fb.classList.add("show");
        setTimeout(() => { EV.Engine.advanceDaySleep(); fb.classList.remove("show"); say("Chào buổi sáng {bCall}~ Hôm nay bên nhau vui nhé!"); checkMilestoneTriggers(); }, 1600);
      };
    });
  }

  function openReconcileModal() {
    const G = EV.State.G, E = EV.Engine, cause = G.angerCause || "mean_words";
    const opts = E.getSootheOptions(cause);
    openModal("🕊️ Dỗ Dành Bông", null, body => {
      body.innerHTML = `<div class="info-card"><div class="info-tag">${E.MOOD_META[G.moodState].label}</div><div class="info-desc">${E.ANGER_DESC[cause] || E.ANGER_DESC.mean_words}</div></div><div class="choice-col" id="recB"></div>`;
      opts.forEach(o => {
        const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = E.fmtPlayer(o.t);
        b.onclick = () => {
          if (o.cost && G.coins < o.cost) { toast(`Cần ${o.cost} 🪙!`); return; }
          if (o.cost) { G.coins -= o.cost; EV.Audio.coin(); }
          closeModal();
          if (o.bad) { EV.Audio.horrorBoom(); E.applyDelta(o.eff); toast("💢 Dỗ sai cách rồi!! Bông càng giận hơn!"); $("speechBox").textContent = E.fmtBong(o.fail); return; }
          G.apologized = true; E.applyDelta(o.eff);
          if (G.stats.anger < 20 && G.stats.hurt < 25 && G.stats.jealousy < 40) { G.angerCause = null; EV.Audio.voice("giggle"); toast("💖 Bông đã nguôi giận!"); }
          say(o.ok);
        };
        $("recB").appendChild(b);
      });
    });
  }

  function openSickCareModal() {
    const G = EV.State.G;
    openModal("🤒 Chăm Bệnh Cho Bông", null, body => {
      body.innerHTML = `<div class="info-card"><div class="info-desc">Bông bị cảm lạnh do thời tiết! Hãy chăm em ấy uống thuốc & cháo nóng nhé.</div></div><div class="choice-col">
        <button class="choice-btn" id="sk1">🌡️ Dán miếng hạ sốt mát (🪙 20)</button>
        <button class="choice-btn" id="sk2">🥣 Đút cháo sườn nóng & thuốc cảm (🪙 40)</button>
      </div>`;
      $("sk1").onclick = () => { if (G.coins < 20) { toast("Thiếu 20 🪙"); return; } G.coins -= 20; EV.Engine.applyDelta({aff:16, moo:12, ene:12}); closeModal(); say("Ưm… miếng dán mát quá… cảm ơn {bCall}."); };
      $("sk2").onclick = () => { if (G.coins < 40) { toast("Thiếu 40 🪙"); return; } G.coins -= 40; G.sick = false; applyAppearance(); EV.Engine.applyDelta({hun:35, aff:24, tru:6, moo:22, ene:20}); closeModal(); say("Ấm bụng khỏi cảm luôn rồi nè~"); };
    });
  }

  function openMixerModal() {
    const G = EV.State.G, cfg = EV.Audio.getCfg();
    const themes = [["t-sakura","☀️ 7. Nắng Đào","#ff4d88"],["t-crystal","💎 8. Pha Lê Sáng","#5e8eff"],["t-moon","🌙 2. Trăng Bạc","#8faeff"],["t-lace","🎀 3. Ren Đen","#ff7aa8"],["t-iron","🗡️ 4. Gai Hồng & Sắt","#e6224c"]];
    openModal("⚙️ Âm Thanh & Giao Diện", null, body => {
      body.innerHTML = `
        <div class="info-card">
          <div class="info-tag">🎚️ Chỉnh Âm Lượng Riêng</div>
          <div class="mix-row"><label><span>🎵 Nhạc nền</span><span id="mvV">${Math.round(cfg.musicVol*100)}%</span></label><input type="range" id="mvR" min="0" max="100" value="${Math.round(cfg.musicVol*100)}"/></div>
          <div class="mix-row"><label><span>🗣️ Giọng nhân vật Bông</span><span id="vvV">${Math.round(cfg.voiceVol*100)}%</span></label><input type="range" id="vvR" min="0" max="100" value="${Math.round(cfg.voiceVol*100)}"/></div>
          <div class="mix-row"><label><span>✋ Tiếng Chạm / Xoa / Hệ thống</span><span id="svV">${Math.round(cfg.sfxVol*100)}%</span></label><input type="range" id="svR" min="0" max="100" value="${Math.round(cfg.sfxVol*100)}"/></div>
          <div style="display:flex;gap:6px;margin-top:8px"><button class="choice-btn" id="testV" style="text-align:center">🗣️ Nghe thử giọng</button><button class="choice-btn" id="muteAll" style="text-align:center">${cfg.muted?"🔇 Đang Tắt tiếng":"🔊 Đang Bật"}</button></div>
        </div>
        <div class="info-card"><div class="info-tag">🎨 5 Chủ Đề Giao Diện</div><div class="theme-grid" id="thG"></div></div>`;
      $("mvR").oninput = e => { $("mvV").textContent = e.target.value + "%"; EV.Audio.setCfg({musicVol:e.target.value/100}); EV.Engine.Save.autoSave(); };
      $("vvR").oninput = e => { $("vvV").textContent = e.target.value + "%"; EV.Audio.setCfg({voiceVol:e.target.value/100}); EV.Engine.Save.autoSave(); };
      $("svR").oninput = e => { $("svV").textContent = e.target.value + "%"; EV.Audio.setCfg({sfxVol:e.target.value/100}); EV.Engine.Save.autoSave(); };
      $("testV").onclick = () => EV.Audio.voice("giggle");
      $("muteAll").onclick = () => { EV.Audio.setCfg({muted:!EV.Audio.getCfg().muted}); EV.Engine.Save.autoSave(); openMixerModal(); };
      themes.forEach(([k, lb, col]) => {
        const b = document.createElement("button"); b.className = "theme-btn";
        b.innerHTML = `<span style="width:11px;height:11px;border-radius:50%;background:${col};display:inline-block"></span><span>${lb}</span>`;
        b.onclick = () => { G.theme = k; refreshUI(); EV.Engine.Save.autoSave(); toast(`🎨 ${lb}`); };
        $("thG").appendChild(b);
      });
    });
  }

  function showEndingCard(endObj) { EV.Cutscene.showAnimatedEnding(endObj); }

  function takePolaroidPhoto() {
    EV.Audio.snap(); const G = EV.State.G, loc = EV.World.LOCATIONS.find(x => x.id === G.location) || EV.World.LOCATIONS[0];
    const fl = $("flashOverlay"); fl.style.background = "#fff"; fl.style.opacity = ".75"; setTimeout(() => { fl.style.opacity = "0"; fl.style.background = "#ff0033"; }, 160);
    G.photos.unshift({day:G.day, loc:loc.name, bg:loc.bg, boyTop:(EV.World.BOY_OUTFITS.find(o=>o.id===G.boyEq)||EV.World.BOY_OUTFITS[0]).top, cap:`Ngày ${G.day} • ${loc.name}`});
    if (G.photos.length > 24) G.photos.pop();
    EV.Engine.applyDelta({aff:6, moo:8}, {spamKey:"snap"}); say("Chụp chung tấm ảnh đôi dễ thương quá trời luôn~"); toast("📸 Đã lưu Polaroid đôi vào Album!");
  }
  function openAlbumModal() {
    const G = EV.State.G;
    openModal(`📸 Album Polaroid (${G.photos.length})`, null, body => {
      if (!G.photos.length) { body.innerHTML = `<div class="info-card"><div class="info-desc">Chưa có ảnh! Bấm nút <b>📸 Chụp</b> để lưu kỷ niệm hai người nhé.</div></div>`; return; }
      body.innerHTML = `<div class="album-grid" id="alG"></div>`;
      G.photos.forEach(p => {
        const c = document.createElement("div"); c.className = "polaroid";
        c.innerHTML = `<div class="pol-shot" style="background:linear-gradient(180deg,${p.bg[0]},${p.bg[2]})"><svg viewBox="80 140 240 230" width="100%" height="100%">${EV.Chars.chibiCoupleSvg(p.boyTop||"#181720", false)}</svg></div><div class="pol-cap">${p.cap}</div>`;
        $("alG").appendChild(c);
      });
    });
  }

  function openProfileModal() {
    const G = EV.State.G, E = EV.Engine, s = G.stats, L = E.lvObj(), nx = E.nextLvObj();
    openModal("💾 Hồ Sơ, Hành Trình & Lưu Trữ", ["7 Chỉ số","Hành trình","Lưu & Khôi phục"], (body, idx) => {
      if (idx === 0) {
        const rows = [["💖 Thiện cảm",s.affection,"#ff5c8d",Math.min(100,(s.affection/(nx?nx.aff:3650))*100)],["🤝 Tin tưởng",s.trust+"%","#3ea3ee",s.trust],["💋 Thân mật",s.intimacy+"%","#ff85b3",s.intimacy],["😢 Tổn thương",s.hurt+"%","#6b84b8",s.hurt],["😠 Tức giận",s.anger+"%","#e85d3c",s.anger],["🖤 Ghen tuông",s.jealousy+"%","#6b479e",s.jealousy],["🔪 Ám ảnh",G.lv>=4?s.obsession+"%":"???","#d91c48",G.lv>=4?s.obsession:0]];
        body.innerHTML = `<div class="info-card"><div class="info-tag">${L.ico} Lv.${L.lv} · ${L.name}</div><div class="info-desc">Tâm trạng: <b>${E.MOOD_META[G.moodState].label}</b> • Nhịp tim: <b>${G.bpm} BPM</b> • Chuỗi: <b>${G.streak} ngày</b></div></div><div class="stat7-grid">${rows.map(r=>`<div class="stat7-box"><div class="stat7-top"><span>${r[0]}</span><span>${r[1]}</span></div><div class="cbar"><div style="width:${r[3]}%;background:${r[2]}"></div></div></div>`).join("")}</div>`;
      } else if (idx === 1) {
        body.innerHTML = `<div class="info-card"><div class="info-tag">📖 Hành Trình Đã Khám Phá</div><div class="info-desc">• Mẩu chuyện Bông đã mở: <b>${G.seenChats.length} / ${EV.Story.SPONT_CHATS.length}</b><br>• Tin nhắn riêng đã trả lời: <b>${G.seenPhone.length} / ${EV.Story.BONG_PHONE_CHATS.length}</b><br>• Sự kiện Nắm tay: <b>${G.seenHand.length} / ${EV.Story.HAND_EVENTS.length}</b><br>• Sự kiện mốc đã đạt: <b>${G.doneMilestones.length}</b> (Đã lỡ: <b>${G.missedMilestones.length}</b>)</div></div><div class="info-card"><div class="info-tag">Ký ức gần đây</div><div class="info-desc" style="font-size:.72rem">${G.memories.length?G.memories.slice(0,6).join("<br>"):"Chưa có kỷ niệm."}</div></div>`;
      } else {
        const man = E.Save.getManualMeta();
        body.innerHTML = `<div class="info-card"><div class="info-tag">💾 Ô Lưu Thủ Công (${man?`Lv.${man.lv}·Ngày ${man.day}`:"Trống"})</div><div style="display:flex;gap:6px;margin-top:6px"><button class="choice-btn" id="mSv" style="text-align:center">💾 Lưu tay</button><button class="choice-btn" id="mLd" style="text-align:center" ${man?"":"disabled"}>📂 Tải lại</button></div></div><div class="info-card"><textarea class="save-area" id="svTxt" placeholder="Mã Save Xuất / Nhập..."></textarea><div style="display:flex;gap:6px;margin-top:6px"><button class="choice-btn" id="exB" style="text-align:center">📤 Xuất mã</button><button class="choice-btn" id="imB" style="text-align:center">📥 Nhập mã</button></div></div><button class="choice-btn" id="rsB" style="text-align:center;color:#d92652">↺ Chơi lại từ đầu</button>`;
        $("mSv").onclick = () => { E.Save.manualSave(); toast("💾 Đã lưu tay!"); openProfileModal(); };
        $("mLd").onclick = () => { if (E.Save.loadManual()) { bootSync(); closeModal(); toast("📂 Đã tải lại!"); } };
        $("exB").onclick = () => { $("svTxt").value = E.Save.exportCode(); toast("📤 Đã xuất mã!"); };
        $("imB").onclick = () => { if (E.Save.importCode($("svTxt").value)) { bootSync(); closeModal(); toast("📥 Nhập thành công!"); } else toast("❌ Mã sai!"); };
        $("rsB").onclick = () => { if (confirm("Chơi lại từ Ngày 1?")) { E.Save.resetCurrent(); bootSync(); closeModal(); } };
      }
    });
  }

  const fxList = [], fxCanvas = $("fxCanvas"), fctx = fxCanvas.getContext("2d");
  function resizeFx() { const dpr = Math.min(window.devicePixelRatio || 1, 2); fxCanvas.width = $("stage").clientWidth * dpr; fxCanvas.height = $("stage").clientHeight * dpr; fctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  window.addEventListener("resize", resizeFx); resizeFx();
  function spawnFX(x, y, type = "heart") { fxList.push({x,y,type,vx:(Math.random()-.5)*2.1,vy:-(.9+Math.random()*2),s:7+Math.random()*6,a:.95,d:.016,c:type==="bubble"?"#cceeff":pick(["#ff4d7d","#ff7aa8","#ff9ec2"])}); }

  // CHẠM / XOA 17 VÙNG KHÔNG LẶP THOẠI
  function handleTouch(cx, cy, isRub = false) {
    const G = EV.State.G, Char = EV.Chars.Char, hit = Char.hitTest(cx, cy), r = $("stage").getBoundingClientRect(), fx = cx - r.left, fy = cy - r.top;
    if (hit.z === "air") return;
    if (EV.Engine.isBlocked("touch")) { toast("💢 Bông đang dỗi/giận — Hãy bấm 🕊️ Dỗ em!"); return; }
    if (["chest","thigh","waist"].includes(hit.z) && G.lv < (hit.z==="waist"?6:7)) {
      EV.Audio.slap(); Char.nudge(0, 0, -7, 1.1);
      EV.Engine.applyDelta({aff:-22, tru:-14, ang:44, hrt:26, moo:-24}, {cause:"body_touch"});
      say("CHÁT!! Đồ biến thái!! Mới quen mà dám chạm vào chỗ đó hả?!"); toast("👋 Bị tát vì đụng chạm quá sớm!"); return;
    }
    if ((hit.z === "waist" || hit.z === "neck") && isRub && G.lv >= 3) {
      EV.Audio.touch(true); EV.Audio.voice("giggle"); Char.setTempExpr("tickle", 1.2); Char.nudge(0, 2, -5, .9);
      say("Áaaa nhột quá!! Đừng cù lét chỗ đó mà hihi~");
      for (let i = 0; i < 4; i++) spawnFX(fx + (Math.random() * 20 - 10), fy, "heart");
      EV.Engine.applyDelta({aff:6, moo:8, xu:5}, {spamKey:"tickle"}); return;
    }
    const tier = G.lv <= 2 ? "low" : (G.lv <= 6 ? "mid" : "high");
    const bank = EV.Story.TOUCH_LINES[hit.z] || EV.Story.TOUCH_LINES.cheek;
    const pool = bank[tier] || bank.high || bank.mid || bank.low;
    EV.Audio.touch(true); EV.Audio.voice(hit.z==="ear"||hit.z==="neck"?"giggle":"hm");
    Char.setTempExpr("smile_soft", 1.0);
    for (let i = 0; i < 3; i++) spawnFX(fx + (Math.random() * 20 - 10), fy, "heart");
    EV.Engine.applyDelta({aff:5, tru:2, itm:2, moo:4, bl:0, xu:4}, {spamKey:"pet_"+hit.z});
    say(pickFresh("tl_" + hit.z + "_" + tier, pool));
  }

  function handleKiss(cx, cy, isHold = false) {
    const G = EV.State.G, Char = EV.Chars.Char, hit = Char.hitTest(cx, cy), r = $("stage").getBoundingClientRect(), fx = cx - r.left, fy = cy - r.top;
    if (hit.z === "air") return;
    if (EV.Engine.isBlocked("touch")) { toast("💢 Hãy dỗ Bông trước đã!"); return; }
    const req = hit.z==="lips"||hit.z==="neck"||hit.z==="ear" ? 7 : (hit.z==="chest"||hit.z==="thigh"?8:5);
    if (G.lv < req) { EV.Audio.voice("ho"); Char.setTempExpr("pout", 1); toast(`🔒 Cần đạt Lv.${req} mới hôn ${hit.lb} được!`); say(`Ưm… chỗ ${hit.lb} chưa tới lúc đó đâu!`); return; }
    EV.Chars.RT.lastTouchAt = performance.now();
    G.kissCount++; EV.Audio.kiss(isHold); EV.Audio.voice(isHold?"sighDeep":"ah"); Char.setTempExpr("lightKiss", 1.1); Char.stampKiss(hit);
    for (let i = 0; i < (isHold?8:4); i++) spawnFX(fx + (Math.random() * 24 - 12), fy, "heart");
    EV.Engine.applyDelta({aff:isHold?12:7, itm:isHold?8:4, bl:18, moo:6, xu:8}, {spamKey:"kiss_"+hit.z});
    say(isHold ? pickFresh("kh", ["Ưm… ha~ anh hôn sâu quá… tim em đập loạn mất rồi…","Ha~ môi anh ấm quá, chân em nhũn ra luôn rồi…","Ưm… đừng rời ra vội, hôn em thêm chút nữa đi…"]) : pickFresh("kl", ["Chụt~ tự dưng hôn làm người ta ngại quá đi~","Á… hôn bất ngờ thế tim hẫng một nhịp rồi nè!","Hôn bên kia nữa cho đều đi anh hư~"]));
  }

  function triggerSpontaneousChat() {
    const G = EV.State.G;
    if ($("modalBackdrop").classList.contains("open") || EV.Chars.RT.mode === "bath" || EV.Engine.isBlocked("chat")) return;
    const pool = EV.Story.SPONT_CHATS.filter(c => G.lv >= c.min && G.lv <= c.max && !G.seenChats.includes(c.id));
    if (!pool.length) return;
    const ch = pick(pool); EV.Chars.RT.spontChatPending = ch;
    EV.Audio.voice("hu"); say(ch.op + " " + ch.q);
    $("chatPromptTxt").textContent = `💌 Bông: "${EV.Engine.fmtBong(ch.op)}"`; $("chatPromptBar").classList.add("show");
  }

  function openSpontaneousChatModal() {
    const G = EV.State.G, ch = EV.Chars.RT.spontChatPending; if (!ch) return;
    EV.Chars.RT.spontChatPending = null; $("chatPromptBar").classList.remove("show");
    if (!G.seenChats.includes(ch.id)) G.seenChats.push(ch.id);
    const opts = shuffle([{...ch.good,aff:14,tru:4,moo:10,xu:18,tier:"good"},{...ch.mid,aff:8,tru:2,moo:6,xu:12,tier:"mid"},{...ch.bad,aff:-14,tru:-8,moo:-18,ang:24,hrt:16,jea:ch.bad.cause==="other_girl"?28:0,obs:10,xu:0,tier:"bad"}]);
    openModal("💬 Bông đang nói chuyện (⚡ 1 Lượt)", null, body => {
      body.innerHTML = `<div class="info-card"><div class="info-desc">"${EV.Engine.fmtBong(ch.q)}"</div></div><div class="choice-col" id="spC"></div>`;
      opts.forEach(o => {
        const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = EV.Engine.fmtPlayer(o.t);
        b.onclick = () => {
          if (!EV.Engine.useAP(1)) return;
          closeModal();
          if (o.tier === "bad") { EV.Engine.applyDelta({aff:o.aff, tru:o.tru, moo:o.moo, ang:o.ang, hrt:o.hrt, jea:o.jea, obs:o.obs}, {cause:o.cause}); say(o.r); toast("💔 Bông không vui rồi!"); }
          else { EV.Engine.applyDelta({aff:o.aff, tru:o.tru, moo:o.moo, xu:o.xu}); EV.Audio.voice("giggle"); say(o.r); toast(`💖 +${o.aff} · +${o.xu} 🪙`); }
        };
        $("spC").appendChild(b);
      });
    });
  }

  const stgEl = $("stage"); stgEl.addEventListener("contextmenu", e => e.preventDefault());
  stgEl.addEventListener("pointerdown", e => {
    if (e.target.closest(".cam-bar")||e.target.closest(".tool-hud")||e.target.closest("#petStageBox")||e.target.closest(".hs-pin")||e.target.closest(".snap-btn")) return;
    e.preventDefault(); EV.Audio.unlock(); EV.Audio.startMusic();
    const RT = EV.Chars.RT; RT.lastTouchAt = performance.now();
    if (RT.mode === "dry") { RT.holding = true; RT.dryProg = Math.min(100, RT.dryProg + 14); EV.Audio.dryer(); if ($("toolTxt")) $("toolTxt").textContent = `💨 Sấy tóc: ${Math.round(RT.dryProg)}%`; if (RT.dryProg >= 100) { setMode("view"); EV.Engine.applyDelta({aff:10, hyg:10, moo:12}); say("Tóc khô mềm thơm phức rồi nè~"); } return; }
    if (RT.mode === "bath") { RT.holding = true; RT.bathProg = Math.min(100, RT.bathProg + 14); spawnFX(e.clientX - stgEl.getBoundingClientRect().left, e.clientY - stgEl.getBoundingClientRect().top, "bubble"); EV.Audio.touch(true); return; }
    if (RT.mode === "kiss") { RT.holding = true; RT.holdStart = performance.now(); RT.holdPt = {x:e.clientX,y:e.clientY}; RT.holdDone = false; handleKiss(e.clientX, e.clientY, false); return; }
    RT.holding = true; RT.lastRub = {x:e.clientX,y:e.clientY}; RT.rubDist = 0; handleTouch(e.clientX, e.clientY, false);
  });
  stgEl.addEventListener("pointermove", e => {
    const RT = EV.Chars.RT; if (!RT.holding) return;
    if (RT.mode === "pet" && RT.lastRub) {
      RT.rubDist += Math.hypot(e.clientX - RT.lastRub.x, e.clientY - RT.lastRub.y); RT.lastRub = {x:e.clientX,y:e.clientY};
      if (RT.rubDist > 34) { RT.rubDist = 0; handleTouch(e.clientX, e.clientY, true); }
    } else if (RT.mode === "kiss") RT.holdPt = {x:e.clientX,y:e.clientY};
  });
  window.addEventListener("pointerup", () => {
    const RT = EV.Chars.RT;
    if (RT.holding && RT.mode === "kiss" && RT.holdDone && RT.holdPt) handleKiss(RT.holdPt.x, RT.holdPt.y, true);
    RT.holding = false; RT.holdDone = false; $("holdRing").style.opacity = "0";
  });

  $("closeModalBtn").onclick = closeModal;
  $("modalBackdrop").onclick = e => { if (e.target === $("modalBackdrop")) closeModal(); };
  document.querySelectorAll(".cam-btn").forEach(b => b.onclick = () => EV.Chars.Char.setCamera(b.dataset.cam));
  $("snapBtn").onclick = takePolaroidPhoto;
  $("phoneBtn").onclick = openPhoneModal;
  $("albumBtn").onclick = openAlbumModal;
  $("profileBtn").onclick = openProfileModal;
  $("mixerBtn").onclick = openMixerModal;
  $("openRecBtn").onclick = openReconcileModal;
  $("openSpontChatBtn").onclick = openSpontaneousChatModal;

  document.querySelectorAll(".gbtn").forEach(btn => btn.onclick = () => {
    EV.Audio.unlock(); EV.Audio.startMusic();
    const G = EV.State.G, RT = EV.Chars.RT, a = btn.dataset.act;
    if (a === "kiss") { if (G.lv < 5) { toast("🔒 Mở Hôn từ Lv.5!"); return; } if (EV.Engine.isBlocked("touch")) { toast("💢 Hãy bấm 🕊️ Dỗ em!"); return; } setMode(RT.mode==="kiss"?"view":"kiss"); }
    else if (a === "pet") { if (EV.Engine.isBlocked("touch")) { toast("💢 Hãy bấm 🕊️ Dỗ em!"); return; } setMode(RT.mode==="pet"?"view":"pet"); }
    else if (a === "hold") handleHandHold();
    else if (a === "food") { if (EV.Engine.isBlocked("touch")) { toast("💢 Dỗ Bông trước nhé!"); return; } openFoodModal(); }
    else if (a === "closet") openClosetModal();
    else if (a === "beauty") openBeautyModal();
    else if (a === "map") { if (EV.Engine.isBlocked("date")) { toast("💢 Bông đang giận — không chịu đi chơi!"); return; } openMapModal(); }
    else if (a === "gift") {
      openModal("🎁 Quà Tặng", null, body => {
        body.innerHTML = `<div class="item-grid" id="gfG"></div>`;
        EV.World.GIFTS.forEach(g => {
          const lock = G.lv < g.lv, c = document.createElement("div"); c.className = `icard${lock?" locked":""}`;
          c.innerHTML = `<div class="iart">${EV.World.svgWearArt("gift", g.c1, g.c2)}</div><div class="iinfo"><div class="iname">${g.name}</div><div class="isub"><span>${lock?`🔒 Lv.${g.lv}`:`💖+${g.aff}`}</span><span class="iprice">🪙 ${g.price}</span></div></div>`;
          c.onclick = () => {
            if (lock) { toast(`🔒 Cần Lv.${g.lv}!`); return; }
            if (G.coins < g.price) { toast("Thiếu Xu!"); return; }
            if (!EV.Engine.useAP(1)) return;
            G.coins -= g.price; EV.Audio.coin(); if (!G.gifts.includes(g.id)) G.gifts.push(g.id);
            if (g.unlockItem && !G.owned.includes(g.unlockItem)) G.owned.push(g.unlockItem);
            EV.Engine.applyDelta({aff:g.aff, tru:g.tru, moo:g.moo, ang:-15, hrt:-10}); closeModal(); say(g.msg);
          };
          $("gfG").appendChild(c);
        });
      });
    }
    else if (a === "intimate") {
      if (G.lv < 7) { toast("🔒 Cần đạt Lv.7 mới mở Thân mật!"); return; }
      if (G.lv < 8 || G.stats.trust < 75) { EV.Audio.voice("ho"); say("Đồ biến thái!! Ai thèm tắm chung với cậu chứ?!"); toast("🔒 Cần Lv.8 & Tin tưởng ≥ 75 để vào phòng tắm!"); return; }
      if (!EV.Engine.useAP(1)) return;
      setMode("bath");
    }
    else if (a === "petsys") {
      if (G.lv < 2) { toast("🔒 Từ Lv.2 mở Thú cưng!"); return; }
      openModal("🐾 Thú Cưng (20 Giống)", null, body => {
        body.innerHTML = `<div class="item-grid" id="pSh"></div>`;
        EV.World.PET_BREEDS.forEach(b => {
          const own = G.petsOwned.includes(b.id), c = document.createElement("div"); c.className = `icard${G.activePet===b.id?" eq":""}`;
          c.innerHTML = `<div class="iart"><svg viewBox="0 0 100 100" width="38" height="38">${EV.World.svgPetThumb(b)}</svg></div><div class="iinfo"><div class="iname">${b.name}</div><div class="isub"><span>${own?"Đã nuôi":"Đón bé"}</span><span class="iprice">${own?"Chọn":`🪙 ${b.price}`}</span></div></div>`;
          c.onclick = () => {
            if (!own) { if (G.coins < b.price) { toast("Thiếu Xu!"); return; } G.coins -= b.price; G.petsOwned.push(b.id); G.petUnlocked = true; EV.Audio.coin(); }
            G.activePet = b.id; renderPetOnStage(); EV.Engine.Save.autoSave(); closeModal(); say(`Bé ${b.name} cưng xỉu luôn!!`);
          };
          $("pSh").appendChild(c);
        });
      });
    }
    else if (a === "minigame") {
      openModal("🎮 Làm Thêm & Minigame (⚡ 1 Lượt)", null, body => {
        body.innerHTML = `<div class="choice-col">
          <button class="choice-btn" id="mgWork">☕ Làm thêm quán Trà sữa (+95 🪙 · ⚡ 1 Lượt)</button>
          <button class="choice-btn" id="mgLuck">🎲 Dạo phố thử vận may (+60~200 🪙 · ⚡ 1 Lượt)</button>
        </div>`;
        $("mgWork").onclick = () => { if (!EV.Engine.useAP(1)) return; closeModal(); EV.Audio.coin(); EV.Engine.applyDelta({xu:95, ene:-12, aff:4}); toast("🪙 +95 Xu làm thêm!"); };
        $("mgLuck").onclick = () => { if (!EV.Engine.useAP(1)) return; closeModal(); const win = 60 + Math.floor(Math.random()*140); EV.Audio.coin(); EV.Engine.applyDelta({xu:win, ene:-10}); toast(`🎲 Nhận được +${win} 🪙!`); };
      });
    }
    else if (a === "rest") openRestModal();
  });

  let prevT = performance.now();
  function tick(now) {
    const dt = Math.min(.05, (now - prevT) / 1000); prevT = now; const t = now / 1000;
    const G = EV.State.G, RT = EV.Chars.RT;

    if (RT.holding && RT.mode === "kiss" && RT.holdPt && (now - RT.holdStart) > 350 && G.lv >= 5 && !EV.Engine.isBlocked("touch")) {
      RT.holdDone = true; const r = stgEl.getBoundingClientRect();
      $("holdRing").style.left = (RT.holdPt.x - r.left) + "px"; $("holdRing").style.top = (RT.holdPt.y - r.top) + "px";
      $("holdRing").style.opacity = ".9"; $("holdRing").style.transform = `translate(-50%,-50%) scale(${(.72 + Math.sin(t * 9) * .14).toFixed(2)})`;
    }

    RT.spontTimer -= dt; if (RT.spontTimer <= 0) { RT.spontTimer = 26 + Math.random() * 14; triggerSpontaneousChat(); }
    RT.yanWhisperTimer -= dt;
    if (RT.yanWhisperTimer <= 0) {
      const gap = Math.max(18, 42 - G.lv * 2 - Math.round(G.stats.obsession * 0.15));
      RT.yanWhisperTimer = gap + Math.random() * 14;
      if (Math.random() < (0.35 + G.lv * 0.05)) EV.Engine.triggerMaskSlip();
    }

    if (RT.tempTimer > 0) { RT.tempTimer -= dt; if (RT.tempTimer <= 0) { RT.tempExpr = null; EV.Chars.Char.renderExpr(RT.expr, false); } }
    if (RT.earFlare > 0) { RT.earFlare = Math.max(0, RT.earFlare - dt * .6); EV.Chars.Char.applyBlush(); }
    if (G.blush > 0 && (now - RT.lastTouchAt) > 4000) {
      G.blush = Math.max(0, G.blush - dt * 12); EV.Chars.Char.applyBlush();
      if (G.blush < 42 && G.moodState === "shy") { EV.Engine.resolveMood(false); refreshUI(); }
    }

    if ($("bodyGroup")) {
      const actE = RT.tempTimer > 0 ? RT.tempExpr : RT.expr, br = Math.sin(t * (2 + (G.blush / 100) * 1.4));
      $("bodyGroup").setAttribute("transform", `translate(0,${br.toFixed(2)})`);
      const tgtA = (actE === "pout" || actE === "puff") ? -2.6 : (actE === "yandere" ? 5.5 : Math.sin(t * .85) * 1.2);
      RT.hVA += (-92 * (RT.hA - tgtA) - 10 * RT.hVA) * dt; RT.hA += RT.hVA * dt;
      let jx = ["jealous","yandere","yan_wide","yan_abyss","yan_mania","furious"].includes(actE) ? (Math.random() - .5) * .9 : 0;
      if (actE === "tickle") jx = Math.sin(t * 28) * 1.1;
      $("headGroup").setAttribute("transform", `translate(${jx.toFixed(2)},${(br*1.2).toFixed(2)}) rotate(${RT.hA.toFixed(2)} 200 148)`);
      $("backHair").setAttribute("transform", `rotate(${(RT.hA*.25+Math.sin(t*1.2)*.6).toFixed(2)} 200 48)`);

      let em = "open";
      if (actE === "smile_closed") em = "happy";
      else if (actE === "squint" || actE === "tickle" || actE === "cry_sob") em = "squint";
      else if (!["jealous","yandere","yan_wide","yan_abyss","yan_mania","furious"].includes(actE)) {
        RT.blinkN -= dt; if (RT.blinkN <= 0 && RT.blinkP === 0) RT.blinkP = .01;
        if (RT.blinkP > 0) { RT.blinkP += dt * 8; if (RT.blinkP >= 2) { RT.blinkP = 0; RT.blinkN = 2.4 + Math.random() * 3.2; } }
        const bl = RT.blinkP > 0 ? (RT.blinkP < 1 ? RT.blinkP : 2 - RT.blinkP) : 0;
        if (bl > .82) em = "blink";
      }
      if ($("eyesOpen")) $("eyesOpen").style.display = em === "open" ? "block" : "none";
      if ($("eyesHappy")) $("eyesHappy").style.display = em === "happy" ? "block" : "none";
      if ($("eyesBlink")) $("eyesBlink").style.display = em === "blink" ? "block" : "none";
      if ($("eyesSquint")) $("eyesSquint").style.display = em === "squint" ? "block" : "none";
      const lp = (Math.max(0, RT.tLid) * 13).toFixed(2);
      if ($("lidL")) $("lidL").setAttribute("transform", `translate(0,${lp})`);
      if ($("lidR")) $("lidR").setAttribute("transform", `translate(0,${lp})`);
      if ($("irisL")) $("irisL").setAttribute("transform", `translate(${RT.tGazeX.toFixed(2)},0)`);
      if ($("irisR")) $("irisR").setAttribute("transform", `translate(${RT.tGazeX.toFixed(2)},0)`);
    }

    if (RT.walkingCouple && $("cBoy") && $("cBong")) {
      const bob = Math.abs(Math.sin(t * 6.5)) * 4;
      $("cBoy").setAttribute("transform", `translate(154,${(288 - bob).toFixed(1)}) scale(1.42)`);
      $("cBong").setAttribute("transform", `translate(242,${(296 - bob*.9).toFixed(1)}) scale(1.3)`);
      if ($("cwRoad")) $("cwRoad").setAttribute("transform", `translate(${(-((t*70)%50)).toFixed(1)},0)`);
    }

    fctx.clearRect(0, 0, stgEl.clientWidth, stgEl.clientHeight);
    for (let i = fxList.length - 1; i >= 0; i--) {
      const p = fxList[i]; p.x += p.vx; p.y += p.vy; p.a -= p.d;
      if (p.a <= 0) { fxList.splice(i, 1); continue; }
      fctx.save(); fctx.translate(p.x, p.y); fctx.globalAlpha = p.a; fctx.fillStyle = p.c;
      const s = p.s * .5; fctx.beginPath(); fctx.moveTo(0, s*.6); fctx.bezierCurveTo(-s*1.4,-s*.3,-s*.9,-s*1.4,0,-s*.5); fctx.bezierCurveTo(s*.9,-s*1.4,s*1.4,-s*.3,0,s*.6); fctx.fill(); fctx.restore();
    }
    requestAnimationFrame(tick);
  }

  function bootSync() {
    EV.Chars.Char.init();
    applyAppearance(); renderLocationScene(); renderPetOnStage();
    EV.Engine.resolveMood(false); refreshUI();
  }

  EV.UI = { toast, say, openModal, closeModal, applyAppearance, renderLocationScene, renderPetOnStage, refreshUI, setMode, spawnFX, pushBongPhoneMsg, pushNpcInboxMsg, showEndingCard, bootSync };

  EV.Engine.Save.loadAuto();
  if (EV.State.G.audio) EV.Audio.setCfg(EV.State.G.audio);
  bootSync();
  requestAnimationFrame(tick);
})();
