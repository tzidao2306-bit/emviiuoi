(() => {
  window.EV = window.EV || {};
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  EV.Audio = (() => {
    let ctx = null, master = null, unlocked = false;
    let muted = false, musicVol = 0.6, voiceVol = 0.9, sfxVol = 0.42;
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
          master.gain.value = 1.3;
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

    ["touchstart", "touchend", "click", "pointerdown"].forEach(ev => {
      window.addEventListener(ev, () => { if (!muted) unlock(); }, { passive: true });
    });

    const out = () => master || (ctx && ctx.destination);
    const sv = b => Math.max(0.0005, b * sfxVol);
    const vv = b => Math.max(0.0005, b * voiceVol);
    const mv = b => Math.max(0.0005, b * musicVol);

    // NHẠC NỀN ÊM ÁI THEO BUỔI & TÂM TRẠNG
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
        if (i % 4 === 0) tone(60, 0.22, "sine", 0.26, 200);
        if (dark[i]) tone(dark[i], 0.24, "triangle", 0.095, 1600);
      } else if (bgMood === "night") {
        const bass = [N.A2,0,0,0, N.F3,0,0,0, N.D3,0,0,0, N.E3,0,0,0];
        const mel  = [N.E4,N.A4,N.C5,0, N.A4,N.C5,N.F4,0, N.A4,N.D5,N.C5,0, N.B4,N.Gs4,N.E4,0];
        if (bass[i]) tone(bass[i], 0.6, "sine", 0.13, 500);
        if (mel[i]) tone(mel[i], 0.42, "sine", 0.1, 2000);
      } else {
        const bass = [N.C3,0,0,0, N.A2,0,0,0, N.F3,0,0,0, N.G3,0,0,0];
        const mel  = [N.E4,N.G4,N.C5,0, N.E4,N.A4,N.C5,0, N.F4,N.A4,N.C5,0, N.G4,N.B4,N.D5,0];
        if (bass[i]) tone(bass[i], 0.55, "sine", 0.12, 520);
        if (mel[i]) tone(mel[i], 0.36, "sine", 0.1, 2200);
      }
    }
    function startMusic() { if (!bgId) bgId = setInterval(tickMusic, 290); }
    function setMusicMood(m) { bgMood = m || "day"; }

    // GIỌNG ANIME NGỌT NGÀO MỀM MẠI (KHÔNG NHIỄU VẢI, KHÔNG RĂNG CƯA MÁY MÓC!)
    function cuteSyl(c, t, f0, f1, f2, dur, vol = 0.22, wave2 = 0.16) {
      const o1 = c.createOscillator(), o2 = c.createOscillator();
      o1.type = "sine"; o2.type = "triangle";
      const jit = (Math.random() - 0.5) * 14;
      o1.frequency.setValueAtTime(f0 + jit, t);
      o1.frequency.linearRampToValueAtTime(f1 + jit, t + dur * 0.45);
      o1.frequency.exponentialRampToValueAtTime(Math.max(160, f2 + jit), t + dur);
      o2.frequency.setValueAtTime((f0 + jit) * 2, t);
      o2.frequency.linearRampToValueAtTime((f1 + jit) * 2, t + dur * 0.45);
      o2.frequency.exponentialRampToValueAtTime(Math.max(320, (f2 + jit) * 2), t + dur);

      // Vibrato nhẹ giúp âm thanh mềm mại, dễ thương
      const lfo = c.createOscillator(), lfoG = c.createGain();
      lfo.frequency.value = 5.6; lfoG.gain.value = 4.5;
      lfo.connect(lfoG); lfoG.connect(o1.frequency);

      const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2100;
      const g1 = c.createGain(), g2 = c.createGain(), env = c.createGain();
      g1.gain.value = 1; g2.gain.value = wave2;
      env.gain.setValueAtTime(0.0005, t);
      env.gain.linearRampToValueAtTime(vv(vol), t + Math.min(0.04, dur * 0.28));
      env.gain.exponentialRampToValueAtTime(0.0005, t + dur);

      o1.connect(g1); o2.connect(g2); g1.connect(lp); g2.connect(lp); lp.connect(env); env.connect(out());
      o1.start(t); o2.start(t); lfo.start(t);
      o1.stop(t + dur + 0.03); o2.stop(t + dur + 0.03); lfo.stop(t + dur + 0.03);
    }

    function voice(kind = "hm") {
      if (voiceVol <= 0.01) return;
      const c = ensureCtx(); if (!c) return;
      const t = c.currentTime + 0.01;
      if (kind === "giggle") {
        // Tiếng cười trong trẻo "hi-hi♪"
        cuteSyl(c, t,        540, 680, 610, 0.11, 0.2, 0.14);
        cuteSyl(c, t + 0.11, 610, 760, 680, 0.12, 0.22, 0.14);
        cuteSyl(c, t + 0.23, 660, 840, 740, 0.15, 0.2, 0.12);
      } else if (kind === "hm" || kind === "ha") {
        // Tiếng "ưm~" ngọt dịu
        cuteSyl(c, t, 420, 520, 470, 0.24, 0.22, 0.12);
      } else if (kind === "hu" || kind === "ho") {
        // Tiếng "hử? / ơ!" ngạc nhiên dễ thương
        cuteSyl(c, t, 460, 590, 690, 0.16, 0.22, 0.14);
      } else if (kind === "ah" || kind === "ah_s") {
        // Tiếng "áa~" ngại ngùng mềm
        cuteSyl(c, t, 540, 640, 510, 0.22, 0.22, 0.12);
      } else if (kind === "sighDeep") {
        // Thở nhẹ êm ái lúc hôn sâu
        cuteSyl(c, t, 510, 440, 360, 0.34, 0.2, 0.1);
      } else if (kind === "sniff") {
        // Tiếng buồn tủi nhẹ
        cuteSyl(c, t, 490, 420, 355, 0.26, 0.2, 0.08);
      } else if (kind === "yawn") {
        cuteSyl(c, t, 520, 430, 320, 0.42, 0.18, 0.08);
      } else if (kind === "yanLaugh") {
        // Tiếng cười hộp nhạc rợn người khi Yandere
        cuteSyl(c, t,        784, 740, 700, 0.13, 0.18, 0.28);
        cuteSyl(c, t + 0.15, 740, 698, 660, 0.14, 0.17, 0.28);
        cuteSyl(c, t + 0.32, 659, 622, 554, 0.24, 0.18, 0.3);
      } else {
        cuteSyl(c, t, 480, 560, 500, 0.2, 0.2, 0.12);
      }
    }

    function touch(soft = true) {
      if (sfxVol <= 0.01) return;
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(soft ? 520 : 600, now); o.frequency.exponentialRampToValueAtTime(soft ? 720 : 800, now + 0.045);
      g.gain.setValueAtTime(0.0005, now); g.gain.linearRampToValueAtTime(sv(0.09), now + 0.01); g.gain.exponentialRampToValueAtTime(0.0005, now + 0.06);
      o.connect(g); g.connect(out()); o.start(now); o.stop(now + 0.065);
    }

    function kiss(deep = false) {
      if (sfxVol <= 0.01) return;
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(360, now);
      o.frequency.exponentialRampToValueAtTime(deep ? 840 : 720, now + 0.032);
      o.frequency.exponentialRampToValueAtTime(240, now + (deep ? 0.12 : 0.08));
      g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(sv(deep ? 0.22 : 0.16), now + 0.018); g.gain.exponentialRampToValueAtTime(0.001, now + (deep ? 0.13 : 0.09));
      o.connect(g); g.connect(out()); o.start(now); o.stop(now + 0.14);
    }

    function eat(type = "chew") {
      if (sfxVol <= 0.01) return;
      const c = ensureCtx(); if (!c) return; const now = c.currentTime;
      const o = c.createOscillator(), g = c.createGain();
      o.type = "sine";
      if (type === "sip") { o.frequency.setValueAtTime(420, now); o.frequency.exponentialRampToValueAtTime(760, now + 0.14); }
      else if (type === "swallow") { o.frequency.setValueAtTime(300, now); o.frequency.exponentialRampToValueAtTime(150, now + 0.12); }
      else { o.frequency.setValueAtTime(340, now); o.frequency.exponentialRampToValueAtTime(210, now + 0.07); }
      g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(sv(0.16), now + 0.015); g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      o.connect(g); g.connect(out()); o.start(now); o.stop(now + 0.16);
    }

    function dryer() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.value = 180; g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(sv(0.14), now + 0.05); g.gain.exponentialRampToValueAtTime(0.001, now + 0.3); o.connect(g); g.connect(out()); o.start(now); o.stop(now + 0.32); }
    function snap() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(1500, now); o.frequency.exponentialRampToValueAtTime(420, now + 0.045); g.gain.setValueAtTime(sv(0.24), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.05); o.connect(g); g.connect(out()); o.start(now); o.stop(now + 0.055); }
    function slap() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime, len = Math.floor(c.sampleRate * 0.09), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5); const s = c.createBufferSource(); s.buffer = buf; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1350; const g = c.createGain(); g.gain.setValueAtTime(sv(0.58), now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.09); s.connect(bp); bp.connect(g); g.connect(out()); s.start(now); }
    function horrorBoom() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime, sub = c.createOscillator(), lp = c.createBiquadFilter(), sg = c.createGain(); sub.type = "sawtooth"; sub.frequency.setValueAtTime(120, now); sub.frequency.exponentialRampToValueAtTime(28, now + 0.75); lp.type = "lowpass"; lp.frequency.setValueAtTime(320, now); lp.frequency.exponentialRampToValueAtTime(60, now + 0.7); sg.gain.setValueAtTime(0.001, now); sg.gain.linearRampToValueAtTime(sv(0.68), now + 0.02); sg.gain.exponentialRampToValueAtTime(0.001, now + 0.85); sub.connect(lp); lp.connect(sg); sg.connect(out()); sub.start(now); sub.stop(now + 0.88); }
    function yandereSting() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; horrorBoom(); const now = c.currentTime; [622.25, 659.25, 932.33].forEach((fr, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(fr, now); o.frequency.linearRampToValueAtTime(fr * (i % 2 ? 1.03 : 0.96), now + 1.15); g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(sv(0.18), now + 0.03); g.gain.exponentialRampToValueAtTime(0.001, now + 1.2); o.connect(g); g.connect(out()); o.start(now); o.stop(now + 1.22); }); }
    function newsAlert() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime; [880, 1174.6, 880, 1174.6].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0.001, now + i * 0.12); g.gain.linearRampToValueAtTime(sv(0.16), now + i * 0.12 + 0.01); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.1); o.connect(g); g.connect(out()); o.start(now + i * 0.12); o.stop(now + i * 0.12 + 0.11); }); }
    function heartbeatOnce() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime; [0, 0.22].forEach((dl, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(i ? 62 : 76, now + dl); o.frequency.exponentialRampToValueAtTime(30, now + dl + 0.16); g.gain.setValueAtTime(0.001, now + dl); g.gain.linearRampToValueAtTime(sv(i ? 0.45 : 0.58), now + dl + 0.025); g.gain.exponentialRampToValueAtTime(0.001, now + dl + 0.18); o.connect(g); g.connect(out()); o.start(now + dl); o.stop(now + dl + 0.2); }); }
    function startHeartbeat() { stopHeartbeat(); heartbeatOnce(); hbId = setInterval(heartbeatOnce, 960); }
    function stopHeartbeat() { if (hbId) { clearInterval(hbId); hbId = null; } }
    function coin() { if (sfxVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const now = c.currentTime; [987.77, 1318.51].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.001, now + i * 0.06); g.gain.linearRampToValueAtTime(sv(0.2), now + i * 0.06 + 0.01); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.22); o.connect(g); g.connect(out()); o.start(now + i * 0.06); o.stop(now + i * 0.06 + 0.24); }); }
    function petVoice(isCat) { if (voiceVol <= 0.01) return; const c = ensureCtx(); if (!c) return; const t = c.currentTime; cuteSyl(c, t, isCat ? 640 : 340, isCat ? 860 : 500, isCat ? 560 : 240, isCat ? 0.26 : 0.16, 0.2, 0.1); }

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
