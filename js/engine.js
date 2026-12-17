(() => {
  window.EV = window.EV || {};
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = arr => { const r = arr.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  const LEVELS = [
    {lv:1,name:"Người lạ",ico:"🌱",aff:0,trust:0,ev:0,days:1},{lv:2,name:"Người quen",ico:"🌼",aff:90,trust:20,ev:1,days:2},
    {lv:3,name:"Bạn bè",ico:"🌷",aff:220,trust:34,ev:2,days:4},{lv:4,name:"Bạn thân",ico:"🧸",aff:420,trust:48,ev:4,days:6},
    {lv:5,name:"Rung động",ico:"💗",aff:680,trust:60,ev:6,days:9},{lv:6,name:"Tìm hiểu",ico:"💕",aff:980,trust:70,ev:8,days:12},
    {lv:7,name:"Người thương",ico:"💞",aff:1420,trust:78,ev:11,days:15},{lv:8,name:"Người yêu",ico:"❤️",aff:1980,trust:84,ev:14,days:19},
    {lv:9,name:"Yêu sâu đậm",ico:"💍",aff:2700,trust:90,ev:17,days:23},{lv:10,name:"Vợ yêu",ico:"👰",aff:3650,trust:95,ev:20,days:27}
  ];

  const MOOD_META = {
    happy:{label:"😊 Vui vẻ",expr:"normal",bChat:0,bDate:0,bTouch:0},
    peaceful:{label:"🌸 Bình yên",expr:"normal",bChat:0,bDate:0,bTouch:0},
    shy:{label:"😳 Ngại ngùng",expr:"blush",bChat:0,bDate:0,bTouch:0},
    clingy:{label:"🥺 Làm nũng",expr:"poutLip",bChat:0,bDate:0,bTouch:0},
    mildPout:{label:"😤 Dỗi nhẹ",expr:"puff",bChat:0,bDate:1,bTouch:1},
    angry:{label:"😠 Đang giận",expr:"angry",bChat:1,bDate:1,bTouch:1},
    hurt:{label:"😢 Tủi thân",expr:"cry",bChat:1,bDate:1,bTouch:1},
    furious:{label:"🔥 Cáu gắt",expr:"furious",bChat:1,bDate:1,bTouch:1},
    jealous:{label:"🖤 Ghen tuông",expr:"jealous",bChat:1,bDate:1,bTouch:1},
    cold:{label:"🧊 Lạnh nhạt",expr:"cold",bChat:1,bDate:1,bTouch:1},
    obsessed:{label:"🔪 Ám ảnh",expr:"yandere",bChat:0,bDate:0,bTouch:0}
  };

  const TIME_SLOTS = [
    {id:0,name:"Sáng",ico:"☀️",tint:"rgba(255,248,225,.10)"},
    {id:1,name:"Trưa",ico:"🌤️",tint:"rgba(255,240,210,.05)"},
    {id:2,name:"Chiều",ico:"🌇",tint:"rgba(255,155,105,.20)"},
    {id:3,name:"Tối",ico:"🌙",tint:"rgba(22,16,52,.36)"}
  ];

  const WEATHERS = [
    {id:"sunny",name:"🌤️ Nắng nhẹ",temp:25,cold:false},
    {id:"windy",name:"🍃 Gió mát",temp:20,cold:false},
    {id:"rain",name:"🌧️ Mưa rào",temp:16,cold:true},
    {id:"cold",name:"❄️ Rét ngọt",temp:13,cold:true}
  ];

  function freshState() {
    return {
      lv:1, day:1, timeSlot:0, weather:"sunny", coins:350, theme:"t-sakura", autoDarkTheme:true,
      location:"milktea", ap:6, maxAp:6, datesToday:0, streak:1, justBathed:false,
      stats:{affection:0,trust:16,intimacy:0,hurt:0,anger:0,jealousy:0,obsession:10},
      care:{hunger:82,mood:80,hygiene:88,energy:92},
      moodState:"peaceful", angerCause:null, apologized:false, sick:false,
      friendAngerCount:0, cheatCount:0, daysIgnored:0,
      blush:0, bpm:74, kissCount:0, handHoldCount:0, hickeys:[], concealed:false, outerOff:false,
      slotActions:{}, eventsCompleted:0, seenEvents:[], seenChats:[], seenPhone:[], seenNpc:[], seenHand:[],
      doneMilestones:[], missedMilestones:[], memories:[],
      owned:["set_default","sh_boots_blk","acc_pearl","lip_mlbb","bl_soft","ln_bluegray","hr_hime","nl_pink","mk_cuc"],
      boyOwned:["m1"], boyEq:"m1",
      eq:{mode:"set",set:"set_default",top:"tp_offsh_blk",bottom:"bt_plaid_gry",shoes:"sh_boots_blk",acc:"acc_pearl",hair:"hr_hime",nail:"nl_pink"},
      mk:{lip:"lip_mlbb",blush:"bl_soft",lens:"ln_bluegray",mask:null},
      gifts:[], photos:[],
      phoneMsgs:[{from:"Bông 💕",text:"Hôm nay rảnh không, chút qua quán trà sữa đầu ngõ nha!",time:"08:15",unread:false}],
      pendingPhoneChat:null, trapMsg:null,
      petUnlocked:false, petsOwned:[], activePet:null,
      petInfo:{name:"Tiểu Bông",hunger:80,happy:85,clean:90,bond:10},
      audio:{muted:false,musicVol:0.45,voiceVol:0.92,sfxVol:0.35},
      flags:{confessed:false,badEnding:null}
    };
  }

  EV.State = { G: freshState() };
  const lvObj = (lv = EV.State.G.lv) => LEVELS[clamp(lv - 1, 0, 9)];
  const nextLvObj = () => EV.State.G.lv < 10 ? LEVELS[EV.State.G.lv] : null;

  function fmtBong(s) {
    if (!s) return "";
    const G = EV.State.G, rom = G.lv >= 7 || (G.lv === 6 && G.flags.confessed);
    const bS = rom ? "em" : (G.lv === 6 ? "Vi" : "mình"), bC = rom ? "anh" : "cậu";
    return s.replace(/\{bSelf\}|\{me\}/g, bS).replace(/\{BSelf\}|\{Me\}/g, bS[0].toUpperCase() + bS.slice(1)).replace(/\{bCall\}|\{you\}/g, bC).replace(/\{BCall\}|\{You\}/g, bC[0].toUpperCase() + bC.slice(1));
  }
  function fmtPlayer(s) {
    if (!s) return "";
    const G = EV.State.G, rom = G.lv >= 7 || (G.lv === 6 && G.flags.confessed);
    const pS = rom ? "anh" : "mình", pC = rom ? "em" : (G.lv >= 5 ? "Vi" : "Bông");
    return s.replace(/\{pSelf\}|\{you\}/g, pS).replace(/\{PSelf\}|\{You\}/g, pS[0].toUpperCase() + pS.slice(1)).replace(/\{pCall\}|\{me\}/g, pC).replace(/\{PCall\}|\{Me\}/g, pC[0].toUpperCase() + pC.slice(1));
  }

  const Save = (() => {
    const AK = "emvi_bong_otome_v2_auto", MK = "emvi_bong_otome_v2_manual";
    const autoSave = () => { try { localStorage.setItem(AK, JSON.stringify({at:Date.now(), G:EV.State.G})); } catch (_) {} };
    const loadAuto = () => { try { const p = JSON.parse(localStorage.getItem(AK) || "null"); if (p && p.G && p.G.stats) { EV.State.G = Object.assign(freshState(), p.G); return true; } } catch (_) {} return false; };
    const manualSave = () => { try { localStorage.setItem(MK, JSON.stringify({at:Date.now(), G:EV.State.G})); return true; } catch (_) { return false; } };
    const getManualMeta = () => { try { const p = JSON.parse(localStorage.getItem(MK) || "null"); return p && p.G ? {at:new Date(p.at).toLocaleString("vi-VN"), lv:p.G.lv, day:p.G.day, coins:p.G.coins} : null; } catch (_) { return null; } };
    const loadManual = () => { try { const p = JSON.parse(localStorage.getItem(MK) || "null"); if (p && p.G && p.G.stats) { EV.State.G = Object.assign(freshState(), p.G); autoSave(); return true; } } catch (_) {} return false; };
    const exportCode = () => { try { return btoa(unescape(encodeURIComponent(JSON.stringify(EV.State.G)))); } catch (_) { return ""; } };
    const importCode = t => { try { const o = JSON.parse(decodeURIComponent(escape(atob(t.trim())))); if (o && typeof o.lv === "number" && o.stats) { EV.State.G = Object.assign(freshState(), o); autoSave(); return true; } } catch (_) {} return false; };
    const resetCurrent = () => { try { localStorage.removeItem(AK); } catch (_) {} EV.State.G = freshState(); autoSave(); };
    return { autoSave, loadAuto, manualSave, getManualMeta, loadManual, exportCode, importCode, resetCurrent };
  })();

  function addMemory(t) { const G = EV.State.G; G.memories.unshift(`Ngày ${G.day}: ${t}`); if (G.memories.length > 32) G.memories.pop(); }
  function isBlocked(tp) { const m = MOOD_META[EV.State.G.moodState] || MOOD_META.peaceful; return tp === "chat" ? !!m.bChat : (tp === "date" ? !!m.bDate : !!m.bTouch); }

  function updateBPM() {
    const G = EV.State.G, RT = EV.Chars.RT;
    let target = 72 + Math.round(G.blush * .45) + (G.moodState === "obsessed" ? 32 : (G.moodState === "jealous" ? 22 : 0)) + (G.sick ? 12 : 0);
    if (RT.holding && RT.mode === "kiss") target += 18;
    G.bpm = clamp(target, 68, 152);
    const chip = document.getElementById("bpmChip");
    if (chip) { document.getElementById("bpmVal").textContent = G.bpm; chip.classList.toggle("on", G.bpm >= 88 || G.lv >= 7); chip.style.animationDuration = Math.max(.4, 60 / G.bpm).toFixed(2) + "s"; }
  }

  function resolveMood(sfx = false) {
    const G = EV.State.G, s = G.stats, prev = G.moodState; let next = "peaceful";
    if (G.lv >= 5 && s.obsession >= 75 && (s.jealousy >= 55 || s.anger >= 50)) next = "obsessed";
    else if (s.jealousy >= 42 && G.lv >= 4) next = "jealous";
    else if (s.anger >= 65) next = "furious";
    else if (s.hurt >= 40) next = "hurt";
    else if (s.anger >= 34) next = "angry";
    else if (s.anger >= 16 || s.hurt >= 18) next = "mildPout";
    else if (G.blush >= 45) next = "shy";
    else if (G.care.mood >= 82 && G.lv >= 4) next = G.lv >= 6 ? "clingy" : "happy";
    else if (G.care.mood >= 88) next = "happy";
    G.moodState = next;

    // Đổi sắc thái nhạc theo tâm trạng & buổi
    if (next === "obsessed" || next === "jealous") EV.Audio.setMusicMood("yandere");
    else if (G.timeSlot >= 2) EV.Audio.setMusicMood("night");
    else EV.Audio.setMusicMood("day");

    const expr = (G.angerCause === "unprompted_yan" && next === "jealous") ? "yan_wide" : MOOD_META[next].expr;
    EV.Chars.Char.setExpr(expr, sfx && prev !== next && ["jealous","furious","obsessed","hurt"].includes(next));
    updateBPM();
    checkEndings();
  }

  function antiSpamMult(k) {
    if (!k) return 1;
    const G = EV.State.G; G.slotActions[k] = (G.slotActions[k] || 0) + 1;
    return G.slotActions[k] <= 2 ? 1 : (G.slotActions[k] === 3 ? .5 : 0);
  }

  function applyDelta(d = {}, opts = {}) {
    const G = EV.State.G, s = G.stats, c = G.care, m = antiSpamMult(opts.spamKey);
    if (d.aff) s.affection = Math.max(0, s.affection + (d.aff > 0 ? Math.round(d.aff * m) : d.aff));
    if (d.tru) s.trust = clamp(s.trust + (d.tru > 0 ? Math.round(d.tru * m) : d.tru), 0, 100);
    if (d.itm) s.intimacy = clamp(s.intimacy + (d.itm > 0 ? Math.round(d.itm * m) : d.itm), 0, 100);
    if (d.hrt) s.hurt = clamp(s.hurt + d.hrt, 0, 100);
    if (d.ang) s.anger = clamp(s.anger + d.ang, 0, 100);
    if (d.jea) s.jealousy = clamp(s.jealousy + d.jea, 0, 100);
    if (d.obs) s.obsession = clamp(s.obsession + Math.round(d.obs * (G.lv >= 4 ? 1 : .4)), 0, 100);
    if (d.hun) c.hunger = clamp(c.hunger + d.hun, 0, 100);
    if (d.moo) c.mood = clamp(c.mood + d.moo, 0, 100);
    if (d.hyg) c.hygiene = clamp(c.hygiene + d.hyg, 0, 100);
    if (d.ene) c.energy = clamp(c.energy + d.ene, 0, 100);
    if (d.xu)  G.coins = Math.max(0, G.coins + d.xu);
    if (d.bl)  { G.blush = clamp(G.blush + d.bl, 0, 100); EV.Chars.Char.applyBlush(); }
    if (opts.cause) {
      if (!G.angerCause && G.lv <= 6) G.friendAngerCount++;
      if (opts.cause === "other_girl" || opts.cause === "lied") G.cheatCount++;
      G.angerCause = opts.cause; G.apologized = false;
    }

    const nx = nextLvObj();
    if (nx && s.affection >= nx.aff && s.trust >= nx.trust && G.eventsCompleted >= nx.ev && G.day >= nx.days && s.hurt < 25 && s.anger < 30) {
      G.lv = nx.lv; const bonus = nx.lv * 100; G.coins += bonus;
      if (nx.lv >= 7) G.flags.confessed = true;
      EV.Audio.coin(); EV.Audio.voice("giggle");
      const lm = {2:"Nói chuyện với {bCall} cũng dễ chịu thật đấy… Từ giờ coi như người quen nha.",3:"Hì, tụi mình chính thức làm bạn bè đi!",4:"Chuyện gì buồn {bSelf} đều muốn kể cho {bCall} đầu tiên… bạn thân nhé.",5:"Dạo này thấy {bCall} cười với ai khác là {bSelf} lại hơi chột dạ…",6:"Ưm… hình như {bSelf} thích cảm giác đi bên cạnh {bCall} hơn mức bạn bè rồi.",7:"Từ hôm nay {bSelf} gọi {bCall} là anh nhé…",8:"Là người yêu rồi… Phòng riêng của em từ giờ lúc nào cũng mở cho riêng anh.",9:"Em yêu anh nhiều tới mức chẳng muốn rời nửa bước… Chỉ được là của em thôi nhé.",10:"Cảm ơn anh đã luôn kiên nhẫn với tính khí của Bông. Vợ yêu anh nhất trên đời!"};
      EV.UI.toast(`🎉 Lên Lv.${nx.lv}: ${nx.name}! (+${bonus} 🪙)`); EV.UI.say(lm[nx.lv] || ""); addMemory(`Lên Lv.${nx.lv} (${nx.name})`);
    }
    resolveMood(opts.sfx !== false);
    if (EV.UI.refreshUI) EV.UI.refreshUI();
    Save.autoSave(); return m;
  }

  // HỆ THỐNG LƯỢT HÀNH ĐỘNG (6 AP/NGÀY) TỰ ĐẨY DẦN SÁNG -> TRƯA -> CHIỀU -> TỐI
  function useAP(cost = 1) {
    const G = EV.State.G;
    if (G.ap < cost) {
      EV.UI.toast("🌙 Hết lượt hôm nay rồi! Bấm Nghỉ ngơi để chúc Bông ngủ ngon nhé.");
      return false;
    }
    G.ap -= cost;
    // Đồng bộ buổi theo số lượt còn lại (6-5 Sáng, 4-3 Trưa, 2 Chiều, 1-0 Tối)
    const prevSlot = G.timeSlot;
    G.timeSlot = G.ap >= 5 ? 0 : (G.ap >= 3 ? 1 : (G.ap === 2 ? 2 : 3));
    if (G.timeSlot !== prevSlot) {
      G.justBathed = false;
      if (Math.random() < .32) G.weather = pick(WEATHERS).id;
      const wObj = WEATHERS.find(w => w.id === G.weather) || WEATHERS[0];
      if (wObj.cold && !G.sick && G.location !== "bongroom" && !["a8","a18","a26"].includes(G.eq.acc) && Math.random() < .35) {
        G.sick = true; EV.UI.say("Hắt xì~ Trời lạnh thế này mặc áo mỏng rét quá đi mất…"); EV.UI.toast("🤒 Bông bị cảm lạnh rồi!");
      }
      if (!G.pendingPhoneChat && Math.random() < .65) EV.UI.pushBongPhoneMsg();
      if (!G.trapMsg && Math.random() < .6) EV.UI.pushNpcInboxMsg();
    }
    if (EV.UI.refreshUI) EV.UI.refreshUI();
    Save.autoSave();
    return true;
  }

  function advanceDaySleep() {
    const G = EV.State.G;
    // Kiểm tra ngầm các sự kiện mốc hết hạn (KHÔNG cảnh báo spoiler trước, hết ngày mới nhận hậu quả!)
    EV.Story.MILESTONES.forEach(ms => {
      if (G.day >= ms.dayDeadline && !G.doneMilestones.includes(ms.id) && !G.missedMilestones.includes(ms.id)) {
        G.missedMilestones.push(ms.id);
        applyDelta({aff:-24, tru:-16, hrt:22, ang:14}, {sfx:false});
        addMemory(`Đã lỡ mất khoảnh khắc [${ms.title}]`);
      }
    });
    if (G.ap === G.maxAp) G.daysIgnored++; else G.daysIgnored = 0;

    G.day++; G.ap = G.maxAp; G.timeSlot = 0; G.datesToday = 0; G.slotActions = {};
    G.justBathed = false; G.outerOff = false; G.blush = Math.max(0, G.blush - 30);
    G.hickeys = G.hickeys.filter(h => { h.life--; return h.life > 0; });
    if (!G.hickeys.length) G.concealed = false;
    G.weather = pick(WEATHERS).id;
    G.streak = G.care.mood >= 50 ? G.streak + 1 : 1;

    applyDelta({ene:55, hun:-14, hyg:-8, moo:6, ang:-8, hrt:-4}, {sfx:false});
    if (EV.UI.pushBongPhoneMsg) EV.UI.pushBongPhoneMsg();
    if (EV.UI.pushNpcInboxMsg && Math.random() < .75) EV.UI.pushNpcInboxMsg();
    EV.UI.refreshUI(); Save.autoSave();
  }

  // TÍNH CÁCH YANDERE ĐỘT NGỘT DỖI VÔ CỚ / GÂY SỰ / ĂN NÓI ĐÁNG SỢ MÀ KHÔNG CẦN LÝ DO!
  const MASK_SLIP_EVENTS = [
    {min:2, title:"🖤 Bỗng Nhiên Im Lặng", expr:"cold", desc:"Đang ngồi cạnh nhau vui vẻ, bỗng nhiên nụ cười trên môi Bông tắt lịm. Em quay mặt đi chỗ khác, không nói một lời nào…",
     opts:[
       {t:"Đưa tay chạm nhẹ mu bàn tay em: 'Sao thế, có chuyện gì nói mình nghe được không?'", r:"...Không có gì. Chỉ là bỗng dưng không muốn cậu nhìn thấy người khác thôi.", aff:10, tru:4, ang:-10, obs:4, expr:"blush"},
       {t:"Cười khẽ hỏi: 'Giận dỗi vô cớ gì nữa đấy cô nàng bánh bao?'", r:"...Tôi không giận vô cớ. Cậu cứ đợi mà xem.", aff:-6, tru:-2, ang:12, obs:8, cause:"unprompted_yan"},
       {t:"Kệ em ngồi im bấm điện thoại", r:"...Cậu chẳng bao giờ để tâm lúc tôi im lặng cả.", aff:-12, tru:-6, hrt:14, ang:16, cause:"ignored"}
     ]},
    {min:4, title:"🔪 Câu Nói Lạnh Sống Lưng", expr:"yan_abyss", desc:"Ánh mắt Bông bỗng tối sầm lại không chút tia sáng, em ghé sát tai bạn khẽ nói: <i>\"Nếu một ngày có đứa con gái nào dám đứng gần anh hơn em… em sẽ xé nát nụ cười của cô ta đấy.\"</i> …Rồi em chớp mắt cười tươi rói: <i>\"Ủa, mặt sao tái mét thế? Đùa xíu thôi mà!\"</i>",
     opts:[
       {t:"Giữ bình tĩnh ôm vai em: 'Anh chỉ nhìn mỗi em thôi, không cần lo chuyện đó đâu'", r:"Hì… anh nói thật nhé? Em tin anh đấy. (Nếu anh nói dối… anh biết hậu quả mà.)", aff:14, tru:4, obs:8, expr:"smile_soft"},
       {t:"Cười gượng gạt đi: 'Em nói chuyện nghe rợn quá đấy'", r:"...Tôi có đùa đâu mà anh phải sợ thế?", aff:-10, tru:-6, ang:16, jea:18, obs:12, cause:"unprompted_yan"},
       {t:"Lùi ra xa nhìn em dè chừng", r:"...Anh ghê tởm tôi rồi đúng không?!", aff:-18, tru:-10, hrt:18, jea:24, obs:16, cause:"jealous_look"}
     ]},
    {min:5, title:"🖤 Gây Sự Ghen Tuông Vô Cớ", expr:"yan_wide", desc:"Bông giật nhẹ tay áo bạn, đồng tử co nhỏ nhìn thẳng không chớp: <i>\"Lúc nãy lúc anh nhìn màn hình điện thoại, khóe môi anh hơi nhếch lên… là đang nhắn cho Khả Hân hay Bảo Ngọc đúng không?!\"</i>",
     opts:[
       {t:"Mở khóa điện thoại đưa thẳng cho em kiểm tra ngay lập tức", r:"...Ừm. Lần này tạm tin. Nhưng lần sau đừng cười với cái màn hình kiểu đó trước mặt em.", aff:12, tru:6, jea:-14, ang:-10, expr:"poutLip"},
       {t:"Giải thích nhẹ nhàng rằng chỉ đang đọc tin hài", r:"Đọc tin hài mà phải cười mỉm lén lút thế à?! Đừng có dối em!!", aff:-8, tru:-6, jea:22, ang:24, obs:12, cause:"unprompted_yan"},
       {t:"Cáu gắt: 'Em ghen tuông vô lý quá mức rồi đấy!'", r:"Vô lý?! Anh dám bảo tình cảm của tôi là vô lý à?!", aff:-18, tru:-10, jea:30, ang:32, obs:16, cause:"other_girl"}
     ]},
    {min:7, title:"🩸 Đe Dọa Ngọt Ngào", expr:"yan_mania", desc:"Không có bất kỳ lý do nào, Bông bỗng giữ chặt cổ tay bạn thật đau, vừa cười vừa thì thầm bằng giọng ngọt lịm đến rợn người: <i>\"Đừng bao giờ thử biến mất khỏi tầm mắt em nhé anh yêu… nếu không dù có khóa cửa em cũng tìm ra anh thôi.\"</i>",
     opts:[
       {t:"Đặt tay lên má em vuốt nhẹ trấn an: 'Anh ở ngay đây với em suốt đời mà'", r:"Ưm… ngoan lắm anh yêu. Chỉ cần anh ngoan thế này em sẽ không làm đau anh đâu.", aff:16, tru:4, obs:10, expr:"blush"},
       {t:"Nhắc nhẹ: 'Em bóp tay anh đau rồi đấy, bình tĩnh lại đi'", r:"...Đau thế anh mới nhớ tay em đang giữ anh chặt cỡ nào chứ.", aff:-8, tru:-4, ang:14, obs:14, cause:"unprompted_yan"}
     ]}
  ];

  function triggerMaskSlip() {
    const G = EV.State.G;
    if (document.getElementById("modalBackdrop").classList.contains("open") || EV.Chars.RT.mode === "bath" || G.flags.badEnding) return false;
    const pool = MASK_SLIP_EVENTS.filter(e => e.min <= G.lv);
    if (!pool.length) return false;
    const ev = pick(pool);
    EV.Audio.yandereSting();
    EV.Chars.Char.setTempExpr(ev.expr, 4);
    EV.UI.openModal(`🖤 ${ev.title}`, null, body => {
      body.innerHTML = `<div class="info-card" style="border-color:rgba(255,36,78,.6)"><div class="info-desc">${fmtBong(ev.desc)}</div></div><div class="choice-col" id="msBox"></div>`;
      ev.opts.forEach(o => {
        const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = fmtPlayer(o.t);
        b.onclick = () => {
          EV.UI.closeModal();
          applyDelta({aff:o.aff||0, tru:o.tru||0, ang:o.ang||0, jea:o.jea||0, obs:o.obs||0, hrt:o.hrt||0}, o.cause ? {cause:o.cause} : {});
          if (o.expr) EV.Chars.Char.setTempExpr(o.expr, 1.8);
          EV.UI.say(o.r);
        };
        document.getElementById("msBox").appendChild(b);
      });
    });
    return true;
  }

  // HỆ THỐNG DỖ DÀNH 3 LỰA CHỌN CHUẨN NGỮ CẢNH + LỜI THOẠI GHEN ĐÁNG SỢ
  const ANGER_DESC = {
    body_touch:"Bông lùi hẳn ra xa, ánh mắt lạnh tanh và phòng thủ. Đụng chạm vượt giới hạn làm cô ấy cực kỳ khó chịu.",
    lied:"Bông mím chặt môi, đồng tử co lại nhìn bạn không chớp: \"...Anh tưởng nói dối là che mắt được tôi sao?\"",
    other_girl:"Bông cười nhạt một tiếng lạnh sống lưng, bóng tối phủ nửa mặt: \"Nói chuyện với cô ta vui lắm nhỉ? Để xem cô ta còn cười nổi tới bao giờ…\"",
    jealous_look:"Bông nắm chặt gấu áo đến run tay, giọng trầm xuống đầy đe dọa: \"Mắt anh vừa nhìn ai? Móc ra bỏ đi cho khỏi nhìn bậy nhé?\"",
    unprompted_yan:"Bông đột ngột quay mặt đi, không khí quanh cô ấy lạnh lẽo đến nghẹt thở: \"Đừng nói gì hết… chỉ cần anh trả lời sai một chữ thôi là xong đấy.\"",
    late:"Bông khoanh tay đứng đợi trong gió lạnh, chóp mũi đỏ ửng vì tủi thân.",
    ignored:"Bông quay lưng hẳn đi, không thèm liếc nhìn bạn nửa cái.",
    mean_words:"Hai má Bông phồng lên vì tức, mắt rơm rớm tủi thân lẫn giận dỗi.",
    scared_her:"Bông sụt sịt lau nước mắt vì sợ hãi, vai khẽ run lên.",
    bad_food:"Bông nhăn mặt đẩy đĩa đồ ăn ra xa: \"Cố tình ép người ta ăn thứ kinh khủng này à?!\""
  };

  function getSootheOptions(cause) {
    const G = EV.State.G;
    if (cause === "body_touch") {
      return shuffle([
        {t:"🙏 Lùi lại giữ khoảng cách, cúi đầu xin lỗi nghiêm túc và hứa tôn trọng ranh giới", eff:{ang:-26,hrt:-18,tru:8,moo:12}, ok:"...Lần sau đừng có tự tiện như thế nữa. Tạm tha đấy.", bad:false},
        {t:"🗣️ Thành thật nhận mình quá vội vàng và sẽ chờ tới khi em sẵn sàng", eff:{ang:-18,hrt:-12,tru:5,moo:8}, ok:"Biết lỗi là được rồi… nhớ giữ tay chân đàng hoàng.", bad:false},
        {t:"😏 Cười xòa bảo 'Chạm tí thôi mà làm gì căng thế'", eff:{ang:22,hrt:18,tru:-15}, fail:"BIẾN THÁI!! Còn dám mở miệng cãi à?!", bad:true}
      ]);
    }
    if (cause === "other_girl" || cause === "jealous_look" || cause === "unprompted_yan" || cause === "lied") {
      return shuffle([
        {t:"📱 Đưa thẳng điện thoại, xóa/chặn người ngoài trước mặt và ôm chặt khẳng định chỉ có em", eff:{ang:-30,jea:-35,hrt:-20,tru:10,moo:16}, ok:"...Ừm. Lần này em tạm giữ lời hứa này. Nếu anh lừa em… em sẽ không tha dễ dàng đâu.", bad:false},
        {t:"🤝 Nhìn thẳng vào mắt giải thích rõ ràng đầu đuôi không hề giấu diếm", eff:{ang:-22,jea:-22,hrt:-14,tru:6,moo:10}, ok:"...Tạm tin anh lần này đấy. Đừng để em thấy lần hai.", bad:false},
        {t:"🧋 Đưa ly trà sữa bảo 'Thôi uống đi đừng ghen tuông vớ vẩn nữa'", eff:{ang:24,jea:28,obs:14,tru:-12}, fail:"Anh nghĩ một ly trà sữa là bịt miệng được tôi khi tôi đang ghen à?! Đừng chọc điên tôi!", bad:true}
      ]);
    }
    if (cause === "scared_her") {
      return shuffle([
        {t:"🫂 Bật đèn sáng, ôm nhẹ che chở vỗ về lưng em cho hết sợ", eff:{ang:-24,hrt:-24,tru:8,moo:18}, ok:"Hức… lần sau không được hù thế nữa đâu đấy nhé…", bad:false},
        {t:"🩹 Đưa khăn giấy lau nước mắt và ngồi sát bên nắm tay giữ ấm", eff:{ang:-18,hrt:-18,tru:5,moo:12}, ok:"Ưm… ấm hơn rồi, cảm ơn nha.", bad:false},
        {t:"😂 Cười trêu bảo 'Có thế mà cũng khóc nhè như con nít'", eff:{ang:22,hrt:25,tru:-10}, fail:"Hức… đồ ác độc!! Ghét anh luôn!!", bad:true}
      ]);
    }
    return shuffle([
      {t:"🧋 Mua đúng món Bông thích nhất (Trân châu đường đen / Kem đào) kèm lời xin lỗi chân thành (🪙 40)", cost:40, eff:{ang:-28,hrt:-18,hun:20,moo:18}, ok:"Hứ… nể tình đúng món {bSelf} thích nên tạm tha đấy nhé!", bad:false},
      {t:"🤙 Đưa ngón út ra xin móc ngoéo hứa lần sau không làm em buồn nữa", eff:{ang:-20,hrt:-14,tru:6,moo:12}, ok:"Xì… lớn rồi còn móc ngoéo. Móc rồi cấm nuốt lời đấy!", bad:false},
      {t:"🙄 Thở dài bảo 'Dỗi gì dai thế, mệt mỏi thật'", eff:{ang:24,hrt:22,tru:-12}, fail:"Chưa hết giận đã tỏ thái độ rồi à?! Vậy thôi nghỉ chơi đi!", bad:true}
    ]);
  }

  // KIỂM TRA TOÀN BỘ 24 KẾT CỤC PHÂN TẦNG HỢP LÝ THEO LEVEL
  function checkEndings() {
    const G = EV.State.G, s = G.stats;
    if (G.flags.badEnding) return;
    const lv = G.lv;

    // TIER 1 (Lv.1-2)
    if (lv <= 2) {
      if (G.angerCause === "body_touch" && s.anger >= 75) return triggerEnding("be_t1_slap");
      if (G.friendAngerCount >= 3 && s.anger >= 65) return triggerEnding("be_t1_block");
      if (G.daysIgnored >= 4) return triggerEnding("be_t1_fade");
      if (s.hurt >= 90) return triggerEnding("be_t1_creep");
    }
    // TIER 2 (Lv.3-4)
    else if (lv <= 4) {
      if (G.friendAngerCount >= 3 && (s.anger >= 75 || s.hurt >= 80)) return triggerEnding("be_t2_cut");
      if (G.missedMilestones.includes("ms_bday") && s.hurt >= 70) return triggerEnding("be_t2_bday");
      if (G.cheatCount >= 2 && s.hurt >= 85) return triggerEnding("be_t2_drift");
      if (s.hurt >= 95) return triggerEnding("be_t2_food");
    }
    // TIER 3 (Lv.5-6)
    else if (lv <= 6) {
      if (s.obsession >= 92 && s.trust <= 28) return triggerEnding("be_t3_lock");
      if (G.angerCause === "lied" && s.trust <= 22 && s.anger >= 70) return triggerEnding("be_t3_lied");
      if (G.missedMilestones.includes("ms_confess") && G.day >= 18) return triggerEnding("be_t3_missed");
      if (s.hurt >= 95) return triggerEnding("be_t3_trap");
    }
    // TIER 4 (Lv.7-8)
    else if (lv <= 8) {
      if (G.cheatCount >= 2 && s.jealousy >= 80 && s.obsession >= 85) return triggerEnding("be_t4_tv_kill");
      if (G.cheatCount >= 2 && s.hurt >= 92 && s.jealousy < 60 && s.obsession < 65) return triggerEnding("be_t4_rain");
      if (s.obsession >= 94 && s.trust <= 25) return triggerEnding("be_t4_tea");
      if (s.obsession >= 98 && s.jealousy >= 75) return triggerEnding("be_t4_cage");
      if (s.hurt >= 96) return triggerEnding("be_t4_hollow");
    }
    // TIER 5 (Lv.9-10)
    else {
      if (G.cheatCount >= 1 && s.obsession >= 92 && s.jealousy >= 82) return triggerEnding("be_t5_tv_apt");
      if (G.lv === 10 && s.obsession >= 95 && s.jealousy >= 75) return triggerEnding("be_t5_redwed");
      if (s.obsession >= 99) return triggerEnding("be_t5_forever");
      if (s.hurt >= 95 && s.obsession < 60) return triggerEnding("be_t5_ring");
    }
  }

  function triggerEnding(id) {
    const G = EV.State.G, endObj = EV.Story.ENDINGS[id];
    if (!endObj) return;
    G.flags.badEnding = id;
    EV.UI.closeModal();
    if (endObj.tv) {
      EV.Cutscene.playYandereMurderAndTvEnding(endObj);
      return;
    }
    if (id === "te_wedding") {
      EV.Cutscene.playMilestoneCutscene("wedding", () => EV.UI.showEndingCard(endObj));
      return;
    }
    EV.UI.showEndingCard(endObj);
  }

  EV.Engine = {
    LEVELS, MOOD_META, TIME_SLOTS, WEATHERS, ANGER_DESC,
    freshState, lvObj, nextLvObj, fmtBong, fmtPlayer, Save, addMemory,
    isBlocked, updateBPM, resolveMood, applyDelta, useAP, advanceDaySleep,
    triggerMaskSlip, getSootheOptions, checkEndings, triggerEnding
  };
})();
