(() => {
  window.EV = window.EV || {};
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  EV.Audio = (() => {
    let ctx = null, master = null, unlocked = false;
    let muted = false, musicVol = 0.65, voiceVol = 0.95, sfxVol = 0.45;
    let hbId = null, bgId = null, bgStep = 0, bgMood = "day";

    function ensureCtx() {
      if (muted) return null;
      try {
        if (navigator.audioSession) { try { navigator.audioSession.type = "playback"; } catch (_) {} }
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
          const comp = ctx.createDynamicsCompressor();
          master = ctx.createGain();
          master.gain.value = 1.35;
          master.connect(comp);
          comp.connect(ctx.destination);
        }
        if (ctx.state === "suspended") ctx.resume();
        if (!unlocked && ctx) {
          const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource();
          s.buffer = b; s.connect(ctx.destination); s.start(0);
          unlocked = true;
        }
        return ctx;
      } catch (_) { return null; }
    }

    function unlock() {
      const c = ensureCtx();
      if (c && !bgId && !muted) startMusic();
      return c;
    }

    // Tự động mở khóa âm thanh trên iPhone Safari ngay lần chạm/click đầu tiên ở bất kỳ đâu!
    ["touchstart", "touchend", "click", "pointerdown"].forEach(ev => {
      window.addEventListener(ev, () => { if (!muted) unlock(); }, { passive: true });
    });

    const out = () => master || (ctx && ctx.destination);
    const sv = b => Math.max(0.0005, b * sfxVol);
    const vv = b => Math.max(0.0005, b * voiceVol);
    const mv = b => Math.max(0.0005, b * musicVol);

    function tone(fr, dur, type, vol, lp = 2400) {
      if (muted || musicVol <= 0.01 || !fr || !ctx || ctx.state !== "running") return;
      const now = ctx.currentTime, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(fr, now);
      f.type = "lowpass"; f.frequency.setValueAtTime(lp, now);
      g.gain.setValueAtTime(0.0005, now);
      g.gain.linearRampToValueAtTime(mv(vol), now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0005, now + dur);
      o.connect(f); f.connect(g); g.connect(out());
      o.start(now); o.stop(now + dur + 0.04);
    }

    function tickMusic() {
      if (muted || musicVol <= 0.01 || !ctx || ctx.state !== "running") return;
      const i = bgStep % 16; bgStep++;
      const N = {A2:110,C3:130.8,D3:146.8,E3:164.8,F3:174.6,G3:196,Gs3:207.7,A3:220,B3:246.9,C4:261.6,D4:293.7,E4:329.6,F4:349.2,G4:392,Gs4:415.3,A4:440,B4:493.9,C5:523.3,D5:587.3,E5:659.3};
      if (bgMood === "yandere") {
        const dark = [N.A4,0,N.E4,N.F4, N.E4,0,N.Gs4,0, N.D4,0,N.F4,N.D4, N.E4,N.Gs4,N.B4,0];
        if (i % 4 === 0) tone(60, 0.22, "sine", 0.28, 200);
        if (dark[i]) tone(dark[i], 0.24, "sawtooth", 0.085, 1600);
      } else if (bgMood === "night") {
        const bass = [N.A2,0,0,0, N.F3,0,0,0, N.D3,0,0,0, N.E3,0,0,0];
        const mel  = [N.E4,N.A4,N.C5,0, N.A4,N.C5,N.F4,0, N.A4,N.D5,N.C5,0, N.B4,N.Gs4,N.E4,0];
        if (bass[i]) tone(bass[i], 0.6, "sine", 0.14, 500);
        if (mel[i]) tone(mel[i], 0.42, "triangle", 0.11, 2000);
      } else {
        const bass = [N.C3,0,0,0, N.A2,0,0,0, N.F3,0,0,0, N.G3,0,0,0];
        const mel  = [N.E4,N.G4,N.C5,0, N.E4,N.A4,N.C5,0, N.F4,N.A4,N.C5,0, N.G4,N.B4,N.D5,0];
        if (bass[i]) tone(bass[i], 0.55, "sine", 0.13, 520);
        if (mel[i]) tone(mel[i], 0.36, "triangle", 0.11, 2200);
      }
    }
    function startMusic() { if (!bgId) bgId = setInterval(tickMusic, 290); }
    function setMusicMood(m) { bgMood = m || "day"; }

    function touch(soft = true) {
      if (sfxVol <= 0.01) return;
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(soft ? 480 : 560, now); o.frequency.exponentialRampToValueAtTime(soft ? 680 : 760, now + 0.05);
      g.gain.setValueAtTime(0.0005, now); g.gain.linearRampToValueAtTime(sv(0.11), now + 0.01); g.gain.exponentialRampToValueAtTime(0.0005, now + 0.065);
      o.connect(g); g.connect(out()); o.start(now); o.stop(now + 0.07);
    }

    function kiss(deep = false) {
      if (sfxVol <= 0.01) return;
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime, dur = deep ? 0.075 : 0.045, len = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) { const e = Math.sin((i / len) * Math.PI); d[i] = (Math.random() * 2 - 1) * e * e; }
      const ns = c.createBufferSource(); ns.buffer = buf; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 2.8; bp.frequency.setValueAtTime(2200, now); bp.frequency.exponentialRampToValueAtTime(640, now + dur);
      const ng = c.createGain(); ng.gain.setValueAtTime(0.001, now); ng.gain.linearRampToValueAtTime(sv(deep ? 0.28 : 0.18), now + 0.012); ng.gain.exponentialRampToValueAtTime(0.001, now + dur);
      ns.connect(bp); bp.connect(ng); ng.connect(out()); ns.start(now);
      const o = c.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(360, now + 0.004); o.frequency.exponentialRampToValueAtTime(deep ? 800 : 680, now + 0.03); o.frequency.exponentialRampToValueAtTime(240, now + (deep ? 0.12 : 0.08));
      const og = c.createGain(); og.gain.setValueAtTime(0.001, now); og.gain.linearRampToValueAtTime(sv(deep ? 0.18 : 0.13), now + 0.02); og.gain.exponentialRampToValueAtTime(0.001, now + (deep ? 0.125 : 0.085));
      o.connect(og); og.connect(out()); o.start(now); o.stop(now + 0.13);
    }

    function formant(c, t, p) {
      if (voiceVol <= 0.01) return;
      const o1 = c.createOscillator(), o2 = c.createOscillator(); o1.type = "sawtooth"; o2.type = "triangle"; const jit = (Math.random() - 0.5) * 18;
      const f0 = p.f0[0] + jit, f1 = p.f0[1] + jit, f2 = Math.max(190, p.f0[2] + jit);
      [o1, o2].forEach(o => { o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f1, t + p.d * 0.42); o.frequency.exponentialRampToValueAtTime(f2, t + p.d); });
      const src = c.createGain(); src.gain.setValueAtTime(0.001, t); src.gain.linearRampToValueAtTime(vv(p.vol || 0.34), t + p.d * 0.2); src.gain.exponentialRampToValueAtTime(0.001, t + p.d);
      const st = c.createGain(); st.gain.value = 0.5; o1.connect(st); st.connect(src); o2.connect(src);
      [p.f1, p.f2, p.f3].forEach((fr, idx) => { const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = fr; f.Q.value = idx === 0 ? 4.2 : idx === 1 ? 6.2 : 8; const g = c.createGain(); g.gain.value = idx === 0 ? 1.2 : idx === 1 ? 0.8 : 0.35; src.connect(f); f.connect(g); g.connect(out()); });
      const bLen = Math.floor(c.sampleRate * p.d), bBuf = c.createBuffer(1, bLen, c.sampleRate), bd = bBuf.getChannelData(0);
      for (let i = 0; i < bLen; i++) bd[i] = (Math.random() * 2 - 1) * Math.sin((i / bLen) * Math.PI);
      const bn = c.createBufferSource(); bn.buffer = bBuf; const bf = c.createBiquadFilter(); bf.type = "bandpass"; bf.frequency.value = 2650; bf.Q.value = 1.8;
      const bg = c.createGain(); bg.gain.value = vv(p.br || 0.11); bn.connect(bf); bf.connect(bg); bg.connect(out());
      o1.start(t); o2.start(t); bn.start(t); o1.stop(t + p.d + 0.02); o2.stop(t + p.d + 0.02);
    }

    function voice(kind = "ah") {
      if (voiceVol <= 0.01) return;
      const c = ensureCtx(); if (!c) return; const t = c.currentTime + 0.02;
      const B = { ah:{f0:[420,475,365],f1:840,f2:1460,f3:2920,d:.24,br:.1}, ha:{f0:[395,435,345],f1:790,f2:1380,f3:2850,d:.26,br:.12}, hm:{f0:[380,435,390],f1:420,f2:1100,f3:2650,d:.24,br:.06}, hu:{f0:[375,435,515],f1:450,f2:1320,f3:2800,d:.19,br:.07}, ho:{f0:[400,495,450],f1:640,f2:1140,f3:2780,d:.17,br:.08}, ah_s:{f0:[450,525,405],f1:860,f2:1550,f3:2980,d:.18,br:.1}, sighDeep:{f0:[400,450,320],f1:780,f2:1420,f3:2850,d:.36,br:.13,vol:.32}, sniff:{f0:[430,360,305],f1:520,f2:1180,f3:2600,d:.27,br:.09}, yawn:{f0:[385,425,295],f1:720,f2:1150,f3:2550,d:.42,br:.1} };
      if (kind === "giggle") { formant(c, t, {f0:[455,530,475],f1:740,f2:1760,f3:3000,d:.13,br:.08}); formant(c, t + 0.14, {f0:[480,555,495],f1:760,f2:1840,f3:3050,d:.15,br:.08}); return; }
      if (kind === "yanLaugh") { formant(c, t, {f0:[480,545,460],f1:700,f2:1850,f3:3100,d:.14,br:.1,vol:.28}); formant(c, t + 0.18, {f0:[455,520,420],f1:680,f2:1800,f3:3050,d:.16,br:.1,vol:.26}); formant(c, t + 0.37, {f0:[430,490,370],f1:660,f2:1720,f3:2980,d:.22,br:.11,vol:.25}); return; }
      formant(c, t, B[kind] || B.ah);
    }

    function eat(type = "chew") {
      if (sfxVol <= 0.01) return;
      const c = ensureCtx(); if (!c) return; const now = c.currentTime;
      if (type === "sip") { const len = Math.floor(c.sampleRate * 0.22), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI); const ns = c.createBufferSource(); ns.buffer = buf; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 3.2; bp.frequency.setValueAtTime(1400, now); bp.frequency.linearRampToValueAtTime(2400, now + 0.2); const g = c.createGain(); g.gain.setValueAtTime(sv(0.18), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.22); ns.connect(bp); bp.connect(g); g.connect(out()); ns.start(now); }
      else if (type === "swallow") { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(260, now); o.frequency.exponentialRampToValueAtTime(135, now + 0.12); g.gain.setValueAtTime(sv(0.16), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.13); o.connect(g); g.connect(out()); o.start(now); o.stop(now + 0.14); }
      else { const len = Math.floor(c.sampleRate * 0.08), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.5); const ns = c.createBufferSource(); ns.buffer = buf; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 950; bp.Q.value = 1.6; const g = c.createGain(); g.gain.setValueAtTime(sv(0.22), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.08); ns.connect(bp); bp.connect(g); g.connect(out()); ns.start(now); }
    }

    function dryer() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime, len = Math.floor(c.sampleRate * 0.35), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI); const ns = c.createBufferSource(); ns.buffer = buf; const lp = c.createBiquadFilter(); lp.type = "bandpass"; lp.frequency.value = 520; const g = c.createGain(); g.gain.setValueAtTime(sv(0.18), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.35); ns.connect(lp); lp.connect(g); g.connect(out()); ns.start(now); }
    function snap() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(1600, now); o.frequency.exponentialRampToValueAtTime(420, now + 0.045); g.gain.setValueAtTime(sv(0.28), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.05); o.connect(g); g.connect(out()); o.start(now); o.stop(now + 0.055); }
    function slap() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime, len = Math.floor(c.sampleRate * 0.11), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2); const s = c.createBufferSource(); s.buffer = buf; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1450; const g = c.createGain(); g.gain.setValueAtTime(sv(0.65), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.11); s.connect(bp); bp.connect(g); g.connect(out()); s.start(now); }
    function horrorBoom() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime, sub = c.createOscillator(); sub.type = "sawtooth"; sub.frequency.setValueAtTime(128, now); sub.frequency.exponentialRampToValueAtTime(26, now + 0.78); const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(360, now); lp.frequency.exponentialRampToValueAtTime(60, now + 0.74); const sg = c.createGain(); sg.gain.setValueAtTime(0.001, now); sg.gain.linearRampToValueAtTime(sv(0.75), now + 0.018); sg.gain.exponentialRampToValueAtTime(0.001, now + 0.9); sub.connect(lp); lp.connect(sg); sg.connect(out()); sub.start(now); sub.stop(now + 0.92); }
    function yandereSting() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; horrorBoom(); const now = c.currentTime; [622.25, 659.25, 932.33, 1318.5].forEach((fr, i) => { const o = c.createOscillator(); o.type = i % 2 ? "triangle" : "sawtooth"; o.frequency.setValueAtTime(fr, now); o.frequency.linearRampToValueAtTime(fr * (i % 2 ? 1.03 : 0.95), now + 1.25); const g = c.createGain(); g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(sv(0.22), now + 0.03); g.gain.exponentialRampToValueAtTime(0.001, now + 1.3); o.connect(g); g.connect(out()); o.start(now); o.stop(now + 1.32); }); }
    function newsAlert() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime; [880, 1174.6, 880, 1174.6].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.value = f; g.gain.setValueAtTime(0.001, now + i * 0.12); g.gain.linearRampToValueAtTime(sv(0.14), now + i * 0.12 + 0.01); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.1); o.connect(g); g.connect(out()); o.start(now + i * 0.12); o.stop(now + i * 0.12 + 0.11); }); }
    function heartbeatOnce() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime; [0, 0.22].forEach((dl, i) => { const o = c.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(i ? 62 : 76, now + dl); o.frequency.exponentialRampToValueAtTime(30, now + dl + 0.16); const g = c.createGain(); g.gain.setValueAtTime(0.001, now + dl); g.gain.linearRampToValueAtTime(sv(i ? 0.48 : 0.6), now + dl + 0.025); g.gain.exponentialRampToValueAtTime(0.001, now + dl + 0.18); o.connect(g); g.connect(out()); o.start(now + dl); o.stop(now + dl + 0.2); }); }
    function startHeartbeat() { stopHeartbeat(); heartbeatOnce(); hbId = setInterval(heartbeatOnce, 960); }
    function stopHeartbeat() { if (hbId) { clearInterval(hbId); hbId = null; } }
    function coin() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime; [987.77, 1318.51].forEach((f, i) => { const o = c.createOscillator(); o.type = "sine"; o.frequency.value = f; const g = c.createGain(); g.gain.setValueAtTime(0.001, now + i * 0.06); g.gain.linearRampToValueAtTime(sv(0.24), now + i * 0.06 + 0.01); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.22); o.connect(g); g.connect(out()); o.start(now + i * 0.06); o.stop(now + i * 0.06 + 0.24); }); }
    function petVoice(isCat) { if (voiceVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; if (isCat) { o.frequency.setValueAtTime(620, now); o.frequency.linearRampToValueAtTime(840, now + 0.12); o.frequency.exponentialRampToValueAtTime(520, now + 0.28); } else { o.frequency.setValueAtTime(320, now); o.frequency.exponentialRampToValueAtTime(520, now + 0.07); o.frequency.exponentialRampToValueAtTime(220, now + 0.14); } g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(vv(0.22), now + 0.02); g.gain.exponentialRampToValueAtTime(0.001, now + (isCat ? 0.3 : 0.16)); o.connect(g); g.connect(out()); o.start(now); o.stop(now + 0.32); }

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
