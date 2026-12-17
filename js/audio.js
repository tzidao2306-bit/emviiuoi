(() => {
  window.EV = window.EV || {};
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  EV.Audio = (() => {
    let ctx = null, muted = false, musicVol = 0.45, voiceVol = 0.92, sfxVol = 0.35;
    let hbId = null, bgId = null, bgStep = 0, bgMood = "day";

    function unlock() {
      if (muted) return null;
      try {
        if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === "suspended") ctx.resume();
        return ctx;
      } catch (_) { return null; }
    }
    const sv = b => Math.max(0.0004, b * sfxVol);
    const vv = b => Math.max(0.0004, b * voiceVol);
    const mv = b => Math.max(0.0004, b * musicVol);

    function tone(fr, dur, type, vol, lp = 2200) {
      if (muted || musicVol <= 0.01 || !fr) return;
      const c = unlock(); if (!c) return;
      const now = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(fr, now);
      f.type = "lowpass"; f.frequency.setValueAtTime(lp, now);
      g.gain.setValueAtTime(0.0005, now); g.gain.linearRampToValueAtTime(mv(vol), now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0004, now + dur);
      o.connect(f); f.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + dur + 0.03);
    }

    function tickMusic() {
      if (muted || musicVol <= 0.01) return;
      const i = bgStep % 16; bgStep++;
      const N = {A2:110,D3:146.8,E3:164.8,F3:174.6,G3:196,Gs3:207.7,A3:220,C4:261.6,D4:293.7,E4:329.6,F4:349.2,G4:392,Gs4:415.3,A4:440,B4:493.9,C5:523.3,D5:587.3,E5:659.3};
      if (bgMood === "yandere") {
        const dark = [N.A4,0,N.E4,N.F4, N.E4,0,N.Gs4,0, N.D4,0,N.F4,N.D4, N.E4,N.Gs4,N.B4,0];
        if (i % 4 === 0) tone(58, 0.16, "sine", 0.14, 180);
        if (dark[i]) tone(dark[i], 0.18, "sawtooth", 0.034, 1500);
      } else if (bgMood === "night") {
        const ch = [N.A3,N.E4,N.A4,0, N.F3,N.C4,N.F4,0, N.D3,N.A3,N.D4,0, N.E3,N.Gs3,N.E4,0];
        if (ch[i]) tone(ch[i], 0.42, "sine", 0.052, 1600);
      } else {
        const day = [N.C4,N.E4,N.G4,0, N.A3,N.C4,N.E4,0, N.F3,N.A3,N.C4,0, N.G3,N.B4*0.5,N.D4,0];
        if (day[i]) tone(day[i], 0.34, "triangle", 0.044, 1800);
      }
    }
    function startMusic() { if (!bgId) bgId = setInterval(tickMusic, 290); }
    function setMusicMood(m) { bgMood = m || "day"; }

    function touch(soft = true) {
      if (sfxVol <= 0.01) return;
      const c = unlock(); if (!c) return;
      const now = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(soft ? 460 : 540, now); o.frequency.exponentialRampToValueAtTime(soft ? 620 : 720, now + 0.045);
      g.gain.setValueAtTime(0.0004, now); g.gain.linearRampToValueAtTime(sv(0.04), now + 0.01); g.gain.exponentialRampToValueAtTime(0.0004, now + 0.055);
      o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.06);
    }

    function kiss(deep = false) {
      if (sfxVol <= 0.01) return;
      const c = unlock(); if (!c) return;
      const now = c.currentTime, dur = deep ? 0.065 : 0.04, len = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) { const e = Math.sin((i / len) * Math.PI); d[i] = (Math.random() * 2 - 1) * e * e; }
      const ns = c.createBufferSource(); ns.buffer = buf; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 3.2; bp.frequency.setValueAtTime(2200, now); bp.frequency.exponentialRampToValueAtTime(640, now + dur);
      const ng = c.createGain(); ng.gain.setValueAtTime(0.001, now); ng.gain.linearRampToValueAtTime(sv(deep ? 0.14 : 0.09), now + 0.012); ng.gain.exponentialRampToValueAtTime(0.001, now + dur);
      ns.connect(bp); bp.connect(ng); ng.connect(c.destination); ns.start(now);
      const o = c.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(360, now + 0.004); o.frequency.exponentialRampToValueAtTime(deep ? 780 : 650, now + 0.028); o.frequency.exponentialRampToValueAtTime(240, now + (deep ? 0.11 : 0.075));
      const og = c.createGain(); og.gain.setValueAtTime(0.001, now); og.gain.linearRampToValueAtTime(sv(deep ? 0.08 : 0.06), now + 0.02); og.gain.exponentialRampToValueAtTime(0.001, now + (deep ? 0.115 : 0.08));
      o.connect(og); og.connect(c.destination); o.start(now); o.stop(now + 0.12);
    }

    function formant(c, t, p) {
      if (voiceVol <= 0.01) return;
      const o1 = c.createOscillator(), o2 = c.createOscillator(); o1.type = "sawtooth"; o2.type = "triangle"; const jit = (Math.random() - 0.5) * 20;
      const f0 = p.f0[0] + jit, f1 = p.f0[1] + jit, f2 = Math.max(180, p.f0[2] + jit);
      [o1, o2].forEach(o => { o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f1, t + p.d * 0.42); o.frequency.exponentialRampToValueAtTime(f2, t + p.d); });
      const src = c.createGain(); src.gain.setValueAtTime(0.001, t); src.gain.linearRampToValueAtTime(vv(p.vol || 0.115), t + p.d * 0.22); src.gain.exponentialRampToValueAtTime(0.001, t + p.d);
      const st = c.createGain(); st.gain.value = 0.42; o1.connect(st); st.connect(src); o2.connect(src);
      [p.f1, p.f2, p.f3].forEach((fr, idx) => { const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = fr; f.Q.value = idx === 0 ? 5.2 : idx === 1 ? 7.5 : 9.5; const g = c.createGain(); g.gain.value = idx === 0 ? 1 : idx === 1 ? 0.65 : 0.24; src.connect(f); f.connect(g); g.connect(c.destination); });
      const bLen = Math.floor(c.sampleRate * p.d), bBuf = c.createBuffer(1, bLen, c.sampleRate), bd = bBuf.getChannelData(0);
      for (let i = 0; i < bLen; i++) bd[i] = (Math.random() * 2 - 1) * Math.sin((i / bLen) * Math.PI);
      const bn = c.createBufferSource(); bn.buffer = bBuf; const bf = c.createBiquadFilter(); bf.type = "bandpass"; bf.frequency.value = 2750; bf.Q.value = 1.9;
      const bg = c.createGain(); bg.gain.value = vv(p.br || 0.06); bn.connect(bf); bf.connect(bg); bg.connect(c.destination);
      o1.start(t); o2.start(t); bn.start(t); o1.stop(t + p.d + 0.02); o2.stop(t + p.d + 0.02);
    }

    function voice(kind = "ah") {
      if (voiceVol <= 0.01) return;
      const c = unlock(); if (!c) return; const t = c.currentTime + 0.03;
      const B = { ah:{f0:[415,465,360],f1:840,f2:1460,f3:2920,d:.24,br:.06}, ha:{f0:[390,430,340],f1:790,f2:1380,f3:2850,d:.26,br:.075}, hm:{f0:[375,425,385],f1:380,f2:1060,f3:2650,d:.24,br:.035}, hu:{f0:[365,420,505],f1:430,f2:1300,f3:2800,d:.18,br:.045}, ho:{f0:[395,490,445],f1:620,f2:1120,f3:2780,d:.16,br:.05}, ah_s:{f0:[445,520,400],f1:860,f2:1550,f3:2980,d:.17,br:.06}, sighDeep:{f0:[395,445,315],f1:780,f2:1420,f3:2850,d:.36,br:.088,vol:.105}, sniff:{f0:[430,360,305],f1:520,f2:1180,f3:2600,d:.27,br:.055}, yawn:{f0:[380,420,290],f1:720,f2:1150,f3:2550,d:.42,br:.065} };
      if (kind === "giggle") { formant(c, t, {f0:[450,520,470],f1:720,f2:1750,f3:3000,d:.12,br:.05}); formant(c, t + 0.13, {f0:[475,545,490],f1:740,f2:1820,f3:3050,d:.14,br:.05}); return; }
      if (kind === "yanLaugh") { formant(c, t, {f0:[480,540,460],f1:690,f2:1850,f3:3100,d:.13,br:.06,vol:.09}); formant(c, t + 0.17, {f0:[455,515,420],f1:670,f2:1800,f3:3050,d:.15,br:.06,vol:.085}); formant(c, t + 0.36, {f0:[430,485,370],f1:650,f2:1720,f3:2980,d:.22,br:.07,vol:.08}); return; }
      formant(c, t, B[kind] || B.ah);
    }

    function eat(type = "chew") {
      if (sfxVol <= 0.01) return;
      const c = unlock(); if (!c) return; const now = c.currentTime;
      if (type === "sip") { const len = Math.floor(c.sampleRate * 0.22), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI); const ns = c.createBufferSource(); ns.buffer = buf; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 3.5; bp.frequency.setValueAtTime(1400, now); bp.frequency.linearRampToValueAtTime(2400, now + 0.2); const g = c.createGain(); g.gain.setValueAtTime(sv(0.08), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.22); ns.connect(bp); bp.connect(g); g.connect(c.destination); ns.start(now); }
      else if (type === "swallow") { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(260, now); o.frequency.exponentialRampToValueAtTime(135, now + 0.12); g.gain.setValueAtTime(sv(0.07), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.13); o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.14); }
      else { const len = Math.floor(c.sampleRate * 0.08), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.5); const ns = c.createBufferSource(); ns.buffer = buf; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 950; bp.Q.value = 1.6; const g = c.createGain(); g.gain.setValueAtTime(sv(0.11), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.08); ns.connect(bp); bp.connect(g); g.connect(c.destination); ns.start(now); }
    }

    function dryer() { if (sfxVol <= 0.01) return; const c = unlock(); if (!c) return; const now = c.currentTime, len = Math.floor(c.sampleRate * 0.35), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI); const ns = c.createBufferSource(); ns.buffer = buf; const lp = c.createBiquadFilter(); lp.type = "bandpass"; lp.frequency.value = 520; const g = c.createGain(); g.gain.setValueAtTime(sv(0.08), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.35); ns.connect(lp); lp.connect(g); g.connect(c.destination); ns.start(now); }
    function snap() { if (sfxVol <= 0.01) return; const c = unlock(); if (!c) return; const now = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(1600, now); o.frequency.exponentialRampToValueAtTime(420, now + 0.045); g.gain.setValueAtTime(sv(0.16), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.05); o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.055); }
    function slap() { if (sfxVol <= 0.01) return; const c = unlock(); if (!c) return; const now = c.currentTime, len = Math.floor(c.sampleRate * 0.11), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2); const s = c.createBufferSource(); s.buffer = buf; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1450; const g = c.createGain(); g.gain.setValueAtTime(sv(0.55), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.11); s.connect(bp); bp.connect(g); g.connect(c.destination); s.start(now); }
    function horrorBoom() { if (sfxVol <= 0.01) return; const c = unlock(); if (!c) return; const now = c.currentTime, sub = c.createOscillator(); sub.type = "sawtooth"; sub.frequency.setValueAtTime(128, now); sub.frequency.exponentialRampToValueAtTime(26, now + 0.78); const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(360, now); lp.frequency.exponentialRampToValueAtTime(60, now + 0.74); const sg = c.createGain(); sg.gain.setValueAtTime(0.001, now); sg.gain.linearRampToValueAtTime(sv(0.62), now + 0.018); sg.gain.exponentialRampToValueAtTime(0.001, now + 0.9); sub.connect(lp); lp.connect(sg); sg.connect(c.destination); sub.start(now); sub.stop(now + 0.92); }
    function yandereSting() { if (sfxVol <= 0.01) return; const c = unlock(); if (!c) return; horrorBoom(); const now = c.currentTime; [622.25, 659.25, 932.33, 1318.5].forEach((fr, i) => { const o = c.createOscillator(); o.type = i % 2 ? "triangle" : "sawtooth"; o.frequency.setValueAtTime(fr, now); o.frequency.linearRampToValueAtTime(fr * (i % 2 ? 1.03 : 0.95), now + 1.25); const g = c.createGain(); g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(sv(0.12), now + 0.03); g.gain.exponentialRampToValueAtTime(0.001, now + 1.3); o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 1.32); }); }
    function newsAlert() { if (sfxVol <= 0.01) return; const c = unlock(); if (!c) return; const now = c.currentTime; [880, 1174.6, 880, 1174.6].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.value = f; g.gain.setValueAtTime(0.001, now + i * 0.12); g.gain.linearRampToValueAtTime(sv(0.07), now + i * 0.12 + 0.01); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.1); o.connect(g); g.connect(c.destination); o.start(now + i * 0.12); o.stop(now + i * 0.12 + 0.11); }); }
    function heartbeatOnce() { if (sfxVol <= 0.01) return; const c = unlock(); if (!c) return; const now = c.currentTime; [0, 0.22].forEach((dl, i) => { const o = c.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(i ? 62 : 76, now + dl); o.frequency.exponentialRampToValueAtTime(30, now + dl + 0.16); const g = c.createGain(); g.gain.setValueAtTime(0.001, now + dl); g.gain.linearRampToValueAtTime(sv(i ? 0.34 : 0.44), now + dl + 0.025); g.gain.exponentialRampToValueAtTime(0.001, now + dl + 0.18); o.connect(g); g.connect(c.destination); o.start(now + dl); o.stop(now + dl + 0.2); }); }
    function startHeartbeat() { stopHeartbeat(); heartbeatOnce(); hbId = setInterval(heartbeatOnce, 960); }
    function stopHeartbeat() { if (hbId) { clearInterval(hbId); hbId = null; } }
    function coin() { if (sfxVol <= 0.01) return; const c = unlock(); if (!c) return; const now = c.currentTime; [987.77, 1318.51].forEach((f, i) => { const o = c.createOscillator(); o.type = "sine"; o.frequency.value = f; const g = c.createGain(); g.gain.setValueAtTime(0.001, now + i * 0.06); g.gain.linearRampToValueAtTime(sv(0.11), now + i * 0.06 + 0.01); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.22); o.connect(g); g.connect(c.destination); o.start(now + i * 0.06); o.stop(now + i * 0.06 + 0.24); }); }
    function petVoice(isCat) { if (voiceVol <= 0.01) return; const c = unlock(); if (!c) return; const now = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; if (isCat) { o.frequency.setValueAtTime(620, now); o.frequency.linearRampToValueAtTime(840, now + 0.12); o.frequency.exponentialRampToValueAtTime(520, now + 0.28); } else { o.frequency.setValueAtTime(320, now); o.frequency.exponentialRampToValueAtTime(520, now + 0.07); o.frequency.exponentialRampToValueAtTime(220, now + 0.14); } g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(vv(0.1), now + 0.02); g.gain.exponentialRampToValueAtTime(0.001, now + (isCat ? 0.3 : 0.16)); o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.32); }

    function getCfg() { return { muted, musicVol, voiceVol, sfxVol }; }
    function setCfg(cfg = {}) {
      if (typeof cfg.muted === "boolean") { muted = cfg.muted; if (muted) stopHeartbeat(); }
      if (typeof cfg.musicVol === "number") musicVol = clamp(cfg.musicVol, 0, 1);
      if (typeof cfg.voiceVol === "number") voiceVol = clamp(cfg.voiceVol, 0, 1);
      if (typeof cfg.sfxVol === "number") sfxVol = clamp(cfg.sfxVol, 0, 1);
      if (EV.State && EV.State.G) EV.State.G.audio = { muted, musicVol, voiceVol, sfxVol };
    }

    return { unlock, startMusic, setMusicMood, touch, kiss, voice, eat, dryer, snap, slap, horrorBoom, yandereSting, newsAlert, heartbeatOnce, startHeartbeat, stopHeartbeat, coin, petVoice, getCfg, setCfg };
  })();
})();
