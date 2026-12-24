// brzmienia perkusji z rytmomat.html
(function(){
    const CHANNEL_IDS = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8'];
    const DEFAULT_CHANNEL_SOUNDS = {
      ch1: 'cowbell',
      ch2: 'openhat',
      ch3: 'hihat',
      ch4: 'clap',
      ch5: 'rim',
      ch6: 'snare',
      ch7: 'tom',
      ch8: 'kick'
    };

    class DrumSynthesizer {
      constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.noiseBuffer = null;
        this.out = null; this.buses = {}; this.humanize = 0; this.accent = 0; this.reverbMix = 0.12; this.reverbWet = null;
        this.channelPan = { ch1: 0, ch2: 0, ch3: 0, ch4: 0, ch5: 0, ch6: 0, ch7: 0, ch8: 0 };
        this.channelPitch = {}; this.channelDecay = {}; this.lofi = 0; this.vinyl = 0;
        CHANNEL_IDS.forEach((id) => { this.channelPitch[id] = 0; this.channelDecay[id] = 1; });
        this.masterVolume = 0.85;
        this.channelSounds = { ...DEFAULT_CHANNEL_SOUNDS };
        this.channelVolumes = {
          ch1: 0.65, ch2: 0.72, ch3: 0.68, ch4: 0.80,
          ch5: 0.80, ch6: 0.85, ch7: 0.85, ch8: 0.95
        };
        this.channelMuted = {
          ch1: false, ch2: false, ch3: false, ch4: false,
          ch5: false, ch6: false, ch7: false, ch8: false
        };
      }

      init() {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          this.ctx = audio();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = this.masterVolume;

          const comp = this.ctx.createDynamicsCompressor();
          comp.threshold.setValueAtTime(-12, this.ctx.currentTime);
          comp.ratio.setValueAtTime(4, this.ctx.currentTime);
          this.shaper = this.ctx.createWaveShaper(); this.lofiLP = this.ctx.createBiquadFilter(); this.lofiLP.type = 'lowpass'; this.lofiLP.frequency.value = 20000;
          this.masterGain.connect(this.shaper); this.shaper.connect(this.lofiLP); this.lofiLP.connect(comp);
          const vsr = this.ctx.sampleRate, vb = this.ctx.createBuffer(1, vsr * 4, vsr), vd = vb.getChannelData(0);
          for (let i = 0; i < vd.length; i++) vd[i] = (Math.random() < 0.0006 ? (Math.random() * 2 - 1) * 1.4 : 0) + (Math.random() * 2 - 1) * 0.12;
          const vsrc = this.ctx.createBufferSource(); vsrc.buffer = vb; vsrc.loop = true;
          const vlp = this.ctx.createBiquadFilter(); vlp.type = 'lowpass'; vlp.frequency.value = 5000;
          this.vinylGain = this.ctx.createGain(); this.vinylGain.gain.value = 0;
          vsrc.connect(vlp); vlp.connect(this.vinylGain); this.vinylGain.connect(comp); vsrc.start();
          this.setLofi(this.lofi); this.setVinyl(this.vinyl);
          comp.connect(this.ctx.destination);
          this.out = this.masterGain; this.comp = comp;
          const reverbIn = this.ctx.createGain(), conv = this.ctx.createConvolver();
          conv.buffer = this.makeImpulse(2.2);
          this.reverbWet = this.ctx.createGain(); this.reverbWet.gain.value = this.reverbMix * 0.9;
          this.masterGain.connect(reverbIn); reverbIn.connect(conv); conv.connect(this.reverbWet); this.reverbWet.connect(comp);

          const len = this.ctx.sampleRate * 2;
          this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
          const data = this.noiseBuffer.getChannelData(0);
          for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        }
        if (this.ctx.state === 'suspended') this.ctx.resume();
      }

      setLofi(v) {
        this.lofi = v; if (!this.shaper) return;
        if (v < 0.01) this.shaper.curve = null;
        else {
          const k = 1 + v * 5, lv = Math.round(128 - v * 112), N = 2048, c = new Float32Array(N);
          for (let i = 0; i < N; i++) { const x = (i / (N - 1)) * 2 - 1; c[i] = Math.round((Math.tanh(k * x) / Math.tanh(k)) * lv) / lv; }
          this.shaper.curve = c;
        }
        this.lofiLP.frequency.setTargetAtTime(20000 * Math.pow(0.18, v), this.ctx.currentTime, 0.05);
      }
      setVinyl(v) { this.vinyl = v; if (this.vinylGain) this.vinylGain.gain.setTargetAtTime(v * 0.1, this.ctx.currentTime, 0.05); }

      makeImpulse(sec) {
        const sr = this.ctx.sampleRate, len = Math.floor(sr * sec), b = this.ctx.createBuffer(2, len, sr);
        for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
        return b;
      }
      setReverb(v) { this.reverbMix = v; if (this.reverbWet && this.ctx) this.reverbWet.gain.setTargetAtTime(v * 0.9, this.ctx.currentTime, 0.05); }
      getBus(chId) {
        if (!this.buses[chId]) { const p = this.ctx.createStereoPanner(); p.pan.value = this.channelPan[chId] || 0; p.connect(this.masterGain); this.buses[chId] = p; }
        return this.buses[chId];
      }
      setChannelPan(chId, v) { this.channelPan[chId] = v; if (this.buses[chId]) this.buses[chId].pan.setTargetAtTime(v, this.ctx.currentTime, 0.02); }

      setMasterVolume(v) {
        this.masterVolume = v;
        if (this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.015);
      }

      setChannelSound(chId, soundId) {
        if (DRUM_SOUNDS[soundId]) this.channelSounds[chId] = soundId;
      }

      setChannelVolume(chId, v) { this.channelVolumes[chId] = v; }
      toggleMute(chId) { this.channelMuted[chId] = !this.channelMuted[chId]; return this.channelMuted[chId]; }

      trigger(chId, time, ignoreMute = false, gainScale = 1) {
        const vol = (ignoreMute ? this.channelVolumes[chId] : (this.channelMuted[chId] ? 0 : this.channelVolumes[chId])) * gainScale;
        if (vol <= 0.01) return;
        const soundId = this.channelSounds[chId] || DEFAULT_CHANNEL_SOUNDS[chId] || 'kick';
        const hz = this.humanize;
        this.triggerSound(soundId, time + (Math.random() - 0.5) * 0.014 * hz, vol * (1 - Math.random() * 0.3 * hz), this.getBus(chId), this.channelPitch[chId], this.channelDecay[chId]);
      }

      triggerSound(soundId, time, vol, dest, pitch = 0, decay = 1) {
        this.out = dest || this.masterGain;
        if (decay < 0.99) {
          const dg = this.ctx.createGain();
          dg.gain.setValueAtTime(1, time + 0.012); dg.gain.exponentialRampToValueAtTime(0.001, time + 0.042 + decay * decay * 0.9);
          dg.connect(this.out); this.out = dg;
        }
        const map = {
          kick:       () => this.playKick(time, vol),
          kick808:    () => this.playKick808(time, vol),
          snare:      () => this.playSnare(time, vol),
          snare808:   () => this.playSnare808(time, vol),
          brush:      () => this.playBrush(time, vol),
          rim:        () => this.playRim(time, vol),
          clap:       () => this.playClap(time, vol),
          hihat:      () => this.playHiHat(time, vol),
          footHat:    () => this.playFootHat(time, vol),
          openhat:    () => this.playOpenHat(time, vol),
          tom:        () => this.playTom(time, vol, 125, 62),
          tomHi:      () => this.playTom(time, vol, 210, 105),
          cowbell:    () => this.playCowbell(time, vol),
          ride:       () => this.playRide(time, vol),
          rideBell:   () => this.playRideBell(time, vol),
          crash:      () => this.playCrash(time, vol, 0.85),
          splash:     () => this.playCrash(time, vol * 0.85, 0.34),
          shaker:     () => this.playShaker(time, vol),
          tambourine: () => this.playTambourine(time, vol),
          conga:      () => this.playConga(time, vol, 340, 220),
          bongo:      () => this.playConga(time, vol * 0.9, 490, 340),
          timbale:    () => this.playTimbale(time, vol),
          clave:      () => this.playClave(time, vol),
          kickElec:   () => { this.playTone(time, vol * 1.2, 190, 0.3, 'sine', 45); this.noiseHit(time, 'highpass', 3000, 0.7, vol * 0.25, 0.012); },
          tomMid:     () => this.playTom(time, vol, 165, 84),
          floorTom:   () => this.playTom(time, vol, 95, 48),
          woodblock:  () => this.playTone(time, vol * 0.8, 880, 0.08, 'triangle'),
          triangle:   () => { this.playTone(time, vol * 0.35, 3150, 0.9, 'sine'); this.playTone(time, vol * 0.2, 4700, 0.6, 'sine'); },
          agogo:      () => { this.playTone(time, vol * 0.55, 900, 0.28, 'triangle'); this.playTone(time, vol * 0.3, 1360, 0.2, 'sine'); },
          snap:       () => { this.noiseHit(time, 'bandpass', 2100, 2.5, vol * 0.8, 0.07); this.playTone(time, vol * 0.3, 1200, 0.03, 'sine', 600); },
          maracas:    () => { this.noiseHit(time, 'highpass', 6500, 0.7, vol * 0.35, 0.04); this.noiseHit(time + 0.028, 'highpass', 6500, 0.7, vol * 0.4, 0.07); }
        };
        if (!map[soundId]) return;
        if (!pitch) { map[soundId](); return; }
        const c = this.ctx, mo = c.createOscillator, mb = c.createBufferSource, cents = pitch * 100;
        c.createOscillator = function () { const o = mo.call(c); o.detune.value = cents; return o; };
        c.createBufferSource = function () { const b = mb.call(c); b.detune.value = cents; return b; };
        try { map[soundId](); } finally { delete c.createOscillator; delete c.createBufferSource; }
      }

      noiseHit(t, type, f, q, v, d) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const flt = this.ctx.createBiquadFilter(); flt.type = type; flt.frequency.setValueAtTime(f, t); flt.Q.setValueAtTime(q, t);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
        n.connect(flt); flt.connect(g); g.connect(this.out); n.start(t); n.stop(t + d + 0.02);
      }

      playTone(t, v, f, d, type = 'triangle', f2 = f) {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = type; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + d * 0.6);
        g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
        o.connect(g); g.connect(this.out); o.start(t); o.stop(t + d + 0.02);
      }

      playKick(time, vol) {
        const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(155, time);
        osc.frequency.exponentialRampToValueAtTime(42, time + 0.08);
        osc.frequency.exponentialRampToValueAtTime(28, time + 0.35);
        g.gain.setValueAtTime(vol * 1.2, time);
        g.gain.exponentialRampToValueAtTime(0.001, time + 0.38);
        osc.connect(g); g.connect(this.out);
        osc.start(time); osc.stop(time + 0.4);
      }

      playKick808(time, vol) {
        const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(92, time);
        osc.frequency.exponentialRampToValueAtTime(34, time + 0.55);
        g.gain.setValueAtTime(vol * 1.35, time);
        g.gain.exponentialRampToValueAtTime(0.001, time + 0.72);
        osc.connect(g); g.connect(this.out);
        osc.start(time); osc.stop(time + 0.75);
      }

      playSnare(time, vol) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(950, time);
        const ng = this.ctx.createGain(); ng.gain.setValueAtTime(vol * 0.85, time); ng.gain.exponentialRampToValueAtTime(0.01, time + 0.21);
        n.connect(hp); hp.connect(ng); ng.connect(this.out);
        const osc = this.ctx.createOscillator(); osc.type = 'triangle';
        osc.frequency.setValueAtTime(195, time); osc.frequency.exponentialRampToValueAtTime(85, time + 0.1);
        const og = this.ctx.createGain(); og.gain.setValueAtTime(vol * 0.7, time); og.gain.exponentialRampToValueAtTime(0.01, time + 0.12);
        osc.connect(og); og.connect(this.out);
        n.start(time); n.stop(time + 0.22); osc.start(time); osc.stop(time + 0.13);
      }

      playSnare808(time, vol) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(2200, time); bp.Q.setValueAtTime(1.4, time);
        const ng = this.ctx.createGain(); ng.gain.setValueAtTime(vol * 0.9, time); ng.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
        n.connect(bp); bp.connect(ng); ng.connect(this.out);
        const osc = this.ctx.createOscillator(); osc.type = 'sine';
        osc.frequency.setValueAtTime(230, time); osc.frequency.exponentialRampToValueAtTime(110, time + 0.08);
        const og = this.ctx.createGain(); og.gain.setValueAtTime(vol * 0.65, time); og.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
        osc.connect(og); og.connect(this.out);
        n.start(time); n.stop(time + 0.16); osc.start(time); osc.stop(time + 0.12);
      }

      playBrush(time, vol) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(2800, time); bp.Q.setValueAtTime(0.8, time);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(vol * 0.55, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.34);
        n.connect(bp); bp.connect(g); g.connect(this.out); n.start(time); n.stop(time + 0.36);
      }

      playRim(time, vol) {
        const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
        osc.type = 'triangle'; osc.frequency.setValueAtTime(1650, time); osc.frequency.exponentialRampToValueAtTime(420, time + 0.04);
        g.gain.setValueAtTime(vol * 0.9, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
        osc.connect(g); g.connect(this.out);
        osc.start(time); osc.stop(time + 0.06);
      }

      playClap(time, vol) {
        [0, 0.011, 0.022, 0.033].forEach((off, idx) => {
          const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
          const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(1250, time + off);
          const g = this.ctx.createGain(); const dur = idx === 3 ? 0.24 : 0.025;
          g.gain.setValueAtTime(vol * (idx === 3 ? 0.85 : 0.65), time + off);
          g.gain.exponentialRampToValueAtTime(0.001, time + off + dur);
          n.connect(bp); bp.connect(g); g.connect(this.out);
          n.start(time + off); n.stop(time + off + dur + 0.01);
        });
      }

      playHiHat(time, vol) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(7000, time);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(vol * 0.55, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
        n.connect(hp); hp.connect(g); g.connect(this.out); n.start(time); n.stop(time + 0.06);
      }

      playFootHat(time, vol) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(5200, time);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(vol * 0.48, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.032);
        n.connect(hp); hp.connect(g); g.connect(this.out); n.start(time); n.stop(time + 0.04);
      }

      playOpenHat(time, vol) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(6200, time);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(vol * 0.6, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.32);
        n.connect(hp); hp.connect(g); g.connect(this.out); n.start(time); n.stop(time + 0.34);
      }

      playTom(time, vol, fStart, fEnd) {
        const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(fStart, time); osc.frequency.exponentialRampToValueAtTime(fEnd, time + 0.22);
        g.gain.setValueAtTime(vol * 1.0, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.28);
        osc.connect(g); g.connect(this.out);
        osc.start(time); osc.stop(time + 0.3);
      }

      playCowbell(time, vol) {
        const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator(), g = this.ctx.createGain();
        o1.type = o2.type = 'square'; o1.frequency.setValueAtTime(545, time); o2.frequency.setValueAtTime(815, time);
        g.gain.setValueAtTime(vol * 0.45, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.22);
        o1.connect(g); o2.connect(g); g.connect(this.out);
        o1.start(time); o2.start(time); o1.stop(time + 0.24); o2.stop(time + 0.24);
      }

      playRide(time, vol) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(6400, time); bp.Q.setValueAtTime(3.2, time);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(vol * 0.42, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.42);
        n.connect(bp); bp.connect(g); g.connect(this.out); n.start(time); n.stop(time + 0.45);
      }

      playRideBell(time, vol) {
        const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator(), g = this.ctx.createGain();
        o1.type = 'triangle'; o2.type = 'sine';
        o1.frequency.setValueAtTime(1180, time); o2.frequency.setValueAtTime(1790, time);
        g.gain.setValueAtTime(vol * 0.45, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.36);
        o1.connect(g); o2.connect(g); g.connect(this.out);
        o1.start(time); o2.start(time); o1.stop(time + 0.38); o2.stop(time + 0.38);
      }

      playCrash(time, vol, dur) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(3600, time);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(vol * 0.62, time); g.gain.exponentialRampToValueAtTime(0.001, time + dur);
        n.connect(hp); hp.connect(g); g.connect(this.out); n.start(time); n.stop(time + dur + 0.04);
      }

      playShaker(time, vol) {
        const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(8800, time); bp.Q.setValueAtTime(2.0, time);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(vol * 0.4, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
        n.connect(bp); bp.connect(g); g.connect(this.out); n.start(time); n.stop(time + 0.09);
      }

      playTambourine(time, vol) {
        [0, 0.018].forEach((off) => {
          const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
          const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(8200, time + off);
          const g = this.ctx.createGain(); g.gain.setValueAtTime(vol * 0.45, time + off); g.gain.exponentialRampToValueAtTime(0.001, time + off + 0.14);
          n.connect(hp); hp.connect(g); g.connect(this.out); n.start(time + off); n.stop(time + off + 0.16);
        });
      }

      playConga(time, vol, fStart, fEnd) {
        const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(fStart, time); osc.frequency.exponentialRampToValueAtTime(fEnd, time + 0.16);
        g.gain.setValueAtTime(vol * 0.75, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.2);
        osc.connect(g); g.connect(this.out);
        osc.start(time); osc.stop(time + 0.22);
      }

      playTimbale(time, vol) {
        const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
        osc.type = 'triangle'; osc.frequency.setValueAtTime(420, time); osc.frequency.exponentialRampToValueAtTime(295, time + 0.14);
        g.gain.setValueAtTime(vol * 0.65, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
        osc.connect(g); g.connect(this.out);
        osc.start(time); osc.stop(time + 0.2);
      }

      playClave(time, vol) {
        const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
        osc.type = 'triangle'; osc.frequency.setValueAtTime(2450, time);
        g.gain.setValueAtTime(vol * 0.65, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
        osc.connect(g); g.connect(this.out);
        osc.start(time); osc.stop(time + 0.06);
      }
    }

    class MelodySynthesizer {
      constructor(drumSynth) {
        this.drumSynth = drumSynth;
        this.enabled = false;
        this.muted = false;
        this.delayEnabled = true;
        this.volume = 0.42;
        this.voice = 'pad';
        this.gate = 'half';
        this.lastMidi = null;
        this.arpDir = 1;
        this.delayNode = null;
        this.delayWet = null;
        this.bus = null; this.smooth = 0.35; this.tone = 1; this.chorusOn = true; this.delayDiv = 'dotted'; this.delayFb = 0.26; this.octave = 0;
        this.sidechain = 0;
        this.harm = { enabled: false, prog: 'pop', voice: 'pad', volume: 0.35, sevenths: false, bar: 0, comp: 'pad', bass: 'off', bassVol: 0.5 };
      }

      ensureRouting() {
        const ctx = this.drumSynth.ctx, master = this.drumSynth.masterGain;
        if (!ctx || !master || this.delayNode) return;
        this.delayNode = ctx.createDelay(1.0);
        this.delayNode.delayTime.value = 0.28;
        const fb = this.delayFbNode = ctx.createGain(); fb.gain.value = this.delayFb;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1900;
        this.delayWet = ctx.createGain(); this.delayWet.gain.value = this.delayEnabled ? 0.22 : 0;
        this.delayNode.connect(lp); lp.connect(fb); fb.connect(this.delayNode);
        lp.connect(this.delayWet); this.delayWet.connect(master);
        this.bus = ctx.createGain();
        this.toneFilter = ctx.createBiquadFilter(); this.toneFilter.type = 'lowpass';
        this.bus.connect(this.toneFilter); this.toneFilter.connect(master);
        const chD = ctx.createDelay(0.05); chD.delayTime.value = 0.017;
        const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.35; lg.gain.value = 0.004;
        lfo.connect(lg); lg.connect(chD.delayTime); lfo.start();
        this.chorusWet = ctx.createGain(); const pan = ctx.createStereoPanner(); pan.pan.value = 0.6;
        this.bus.connect(chD); chD.connect(this.chorusWet); this.chorusWet.connect(pan); pan.connect(master);
        this.applyCfg();
      }

      applyCfg() {
        if (!this.bus) return;
        const t = this.drumSynth.ctx.currentTime;
        this.toneFilter.frequency.setTargetAtTime(500 * Math.pow(36, this.tone), t, 0.05);
        this.chorusWet.gain.setTargetAtTime(this.chorusOn ? 0.5 : 0, t, 0.05);
        this.delayFbNode.gain.setTargetAtTime(this.delayFb, t, 0.05);
      }

      syncDelay(bpm) {
        if (!this.delayNode) return;
        const m = { eighth: 0.5, dotted: 0.75, quarter: 1 }[this.delayDiv] || 0.75;
        this.delayNode.delayTime.setTargetAtTime(Math.min(0.95, 60 / bpm * m), this.drumSynth.ctx.currentTime, 0.05);
      }

      duckAt(time) {
        if (!this.bus || this.sidechain <= 0.01) return;
        const g = this.bus.gain;
        g.cancelScheduledValues(time);
        g.setTargetAtTime(1 - this.sidechain * 0.85, time, 0.006);
        g.setTargetAtTime(1, time + 0.05, 0.09);
      }

      playBass(m, t, len, volIn, style) {
        const vol = (volIn === undefined ? this.harm.bassVol : volIn) * 0.6;
        if (vol <= 0.01) return;
        this.drumSynth.init(); this.ensureRouting();
        const ctx = this.drumSynth.ctx, f = this.midiToFreq(m);
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain(), lp = ctx.createBiquadFilter(), env = ctx.createGain();
        const st = style || 'sub';
        o.type = st === 'synth' ? 'sawtooth' : 'sine'; o2.type = st === 'finger' ? 'sawtooth' : 'triangle';
        o.frequency.setValueAtTime(f, t); o2.frequency.setValueAtTime(f, t); g2.gain.value = st === 'finger' ? 0.18 : 0.3;
        lp.type = 'lowpass'; lp.frequency.setValueAtTime(st === 'synth' ? 1800 : st === 'finger' ? 900 : 420, t);
        if (st !== 'sub') lp.frequency.exponentialRampToValueAtTime(st === 'synth' ? 260 : 300, t + 0.18);
        env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(vol, t + 0.012);
        env.gain.setValueAtTime(vol, t + len * 0.7); env.gain.exponentialRampToValueAtTime(0.0008, t + len);
        o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(env); env.connect(this.bus);
        o.start(t); o2.start(t); o.stop(t + len + 0.03); o2.stop(t + len + 0.03);
      }

      playChord(midis, time, barSec) {
        this.drumSynth.init(); this.ensureRouting();
        const ctx = this.drumSynth.ctx, h = this.harm, vol = h.volume;
        if (vol <= 0.01) return;
        const P = { pad: ['sine', 'triangle', 1100, 0.5], strings: ['sawtooth', 'sawtooth', 1500, 0.2], warm: ['sawtooth', 'triangle', 850, 0.3], organ: ['sine', 'sine', 2600, 0.4] }[h.voice] || ['sine', 'triangle', 1100, 0.5];
        const att = Math.min(1.6, 0.12 + barSec * 0.22 * (0.4 + this.smooth), barSec * 0.35);
        const rel = Math.min(2.4, 0.3 + barSec * 0.45 * (0.4 + this.smooth), barSec * 1.5 + 0.08);
        midis.forEach((m) => {
          const f = this.midiToFreq(m), env = ctx.createGain(), lp = ctx.createBiquadFilter();
          lp.type = 'lowpass'; lp.frequency.setValueAtTime(P[2], time); lp.frequency.linearRampToValueAtTime(P[2] * 1.5, time + barSec * 0.5);
          const peak = vol * P[3] * 0.5;
          env.gain.setValueAtTime(0.0001, time); env.gain.linearRampToValueAtTime(peak, time + att);
          env.gain.setValueAtTime(peak, time + barSec); env.gain.exponentialRampToValueAtTime(0.0008, time + barSec + rel);
          [0, 1].forEach((k) => {
            const o = ctx.createOscillator(); o.type = k ? P[1] : P[0];
            o.frequency.setValueAtTime(f, time); o.detune.setValueAtTime(k ? 6 : -6, time);
            o.connect(lp); o.start(time); o.stop(time + barSec + rel + 0.08);
          });
          lp.connect(env); env.connect(this.bus);
        });
      }

      setDelayEnabled(on) {
        this.delayEnabled = on;
        if (this.delayWet && this.drumSynth.ctx) {
          this.delayWet.gain.setTargetAtTime(on ? 0.22 : 0, this.drumSynth.ctx.currentTime, 0.03);
        }
      }

      midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

      triggerNote(midi, time, dur = 0.35, scaleIntervals = [0,2,3,5,7,8,10,12], rootPc = 9, ignoreMute = false) {
        this.drumSynth.init();
        this.ensureRouting();
        const vol = ignoreMute ? Math.max(0.25, this.volume) : ((!this.enabled || this.muted) ? 0 : this.volume);
        if (vol <= 0.01) return;

        const ctx = this.drumSynth.ctx, master = this.bus;
        const v = this.voice;
        const gateFactor = (this.gate === 'legato' ? 1.65 : 1.0) * (1 + this.smooth * 0.5);

        if (v === 'arpeggio') {
          const base = 60 + rootPc + 12 * this.octave;
          const chordOffsets = [
            scaleIntervals[0] ?? 0,
            scaleIntervals[2] ?? 4,
            scaleIntervals[4] ?? 7,
            (scaleIntervals[0] ?? 0) + 12
          ];
          const notes = this.arpDir > 0 ? chordOffsets : [...chordOffsets].reverse();
          this.arpDir *= -1;
          const subDur = Math.max(0.055, (dur * 0.85) / notes.length);
          notes.forEach((off, i) => {
            const t = time + i * subDur;
            const osc = ctx.createOscillator(), g = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(this.midiToFreq(base + off), t);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(vol * 0.45, t + 0.008);
            g.gain.exponentialRampToValueAtTime(0.0008, t + subDur * 1.15 * gateFactor);
            osc.connect(g); g.connect(master);
            if (this.delayNode) g.connect(this.delayNode);
            osc.start(t); osc.stop(t + subDur * 1.25 * gateFactor);
          });
          return;
        }

        if (v === 'stab') {
          const chord = [midi, midi + 3, midi + 7];
          const stabDur = Math.min(2.4, Math.max(0.07, dur * (this.gate === 'legato' ? 1.1 : 0.75)));
          const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(2400, time);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, time);
          g.gain.linearRampToValueAtTime(vol * 0.42, time + 0.006);
          g.gain.exponentialRampToValueAtTime(0.0008, time + stabDur);
          chord.forEach((m) => {
            const osc = ctx.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(this.midiToFreq(m), time);
            osc.connect(lp);
            osc.start(time); osc.stop(time + stabDur + 0.03);
          });
          lp.connect(g); g.connect(master);
          if (this.delayNode) g.connect(this.delayNode);
          return;
        }

        const freq = this.midiToFreq(midi);
        const env = ctx.createGain();
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';

        if (v === 'subbass') {
          const osc = ctx.createOscillator(), sub = ctx.createOscillator();
          osc.type = 'sine'; sub.type = 'triangle';
          osc.frequency.setValueAtTime(freq * 0.5, time);
          sub.frequency.setValueAtTime(freq * 0.5, time);
          const sg = ctx.createGain(); sg.gain.value = 0.2;
          lp.frequency.setValueAtTime(240, time);
          const rel = Math.max(0.12, Math.min(dur * 1.15 * gateFactor, 3.2));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.85, time + 0.015);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          osc.connect(lp); sub.connect(sg); sg.connect(lp); lp.connect(env); env.connect(master);
          osc.start(time); sub.start(time); osc.stop(time + rel + 0.04); sub.stop(time + rel + 0.04);
          return;
        }

        if (v === 'acid') {
          const osc = ctx.createOscillator();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, time);
          lp.Q.setValueAtTime(11, time);
          lp.frequency.setValueAtTime(2600, time);
          lp.frequency.exponentialRampToValueAtTime(320, time + Math.max(0.12, dur * 0.85));
          const rel = Math.max(0.1, Math.min(dur * gateFactor, 2.4));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.55, time + 0.008);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          osc.connect(lp); lp.connect(env); env.connect(master);
          osc.start(time); osc.stop(time + rel + 0.03);
          return;
        }

        if (v === 'organ') {
          const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), o3 = ctx.createOscillator();
          o1.type = o2.type = o3.type = 'sine';
          o1.frequency.setValueAtTime(freq, time);
          o2.frequency.setValueAtTime(freq * 2, time);
          o3.frequency.setValueAtTime(freq * 3, time);
          const g2 = ctx.createGain(); g2.gain.value = 0.45;
          const g3 = ctx.createGain(); g3.gain.value = 0.22;
          lp.frequency.setValueAtTime(3200, time);
          const rel = Math.max(0.14, Math.min(dur * 1.15 * gateFactor, 3.4));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.42, time + 0.015);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          o1.connect(lp); o2.connect(g2); g2.connect(lp); o3.connect(g3); g3.connect(lp);
          lp.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          o1.start(time); o2.start(time); o3.start(time);
          o1.stop(time + rel + 0.04); o2.stop(time + rel + 0.04); o3.stop(time + rel + 0.04);
          return;
        }

        if (v === 'fmBell') {
          const carrier = ctx.createOscillator(), mod = ctx.createOscillator(), modGain = ctx.createGain();
          carrier.type = mod.type = 'sine';
          carrier.frequency.setValueAtTime(freq, time);
          mod.frequency.setValueAtTime(freq * 2.4, time);
          modGain.gain.setValueAtTime(freq * 1.8, time);
          modGain.gain.exponentialRampToValueAtTime(0.01, time + 0.35);
          const rel = Math.max(0.18, Math.min(dur * 1.3 * gateFactor, 3.8));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.48, time + 0.006);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          mod.connect(modGain); modGain.connect(carrier.frequency);
          carrier.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          mod.start(time); carrier.start(time); mod.stop(time + rel + 0.05); carrier.stop(time + rel + 0.05);
          return;
        }

        if (v === 'supersaw') {
          const os = [-14, -7, 0, 7, 14].map((c) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(freq, time); o.detune.setValueAtTime(c, time); return o; });
          lp.frequency.setValueAtTime(1400, time); lp.frequency.linearRampToValueAtTime(2600, time + 0.3);
          const rel = Math.max(0.25, Math.min(dur * 1.3 * gateFactor, 4.5));
          env.gain.setValueAtTime(0.0001, time); env.gain.linearRampToValueAtTime(vol * 0.16, time + 0.1); env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          os.forEach((o) => { o.connect(lp); o.start(time); o.stop(time + rel + 0.06); });
          lp.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          return;
        }

        if (v === 'marimba') {
          const osc = ctx.createOscillator(), o2 = ctx.createOscillator(), o2g = ctx.createGain();
          osc.type = o2.type = 'sine'; osc.frequency.setValueAtTime(freq, time); o2.frequency.setValueAtTime(freq * 4, time);
          o2g.gain.setValueAtTime(0.35, time); o2g.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
          const rel = Math.max(0.25, Math.min(dur * 0.9 * gateFactor, 1.6));
          env.gain.setValueAtTime(0.0001, time); env.gain.linearRampToValueAtTime(vol * 0.6, time + 0.004); env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          osc.connect(env); o2.connect(o2g); o2g.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          osc.start(time); o2.start(time); osc.stop(time + rel + 0.04); o2.stop(time + rel + 0.04);
          return;
        }

        if (v === 'flute') {
          const osc = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain();
          osc.type = 'sine'; osc.frequency.setValueAtTime(freq, time);
          lfo.frequency.setValueAtTime(5.4, time); lg.gain.setValueAtTime(0, time); lg.gain.linearRampToValueAtTime(freq * 0.006, time + 0.3);
          lfo.connect(lg); lg.connect(osc.frequency);
          const n = ctx.createBufferSource(); n.buffer = this.drumSynth.noiseBuffer;
          const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(freq * 2, time); bp.Q.setValueAtTime(4, time);
          const ng = ctx.createGain(); ng.gain.value = 0.05;
          lp.frequency.setValueAtTime(3000, time);
          const rel = Math.max(0.2, Math.min(dur * 1.2 * gateFactor, 3.6));
          env.gain.setValueAtTime(0.0001, time); env.gain.linearRampToValueAtTime(vol * 0.42, time + 0.09); env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          osc.connect(lp); n.connect(bp); bp.connect(ng); ng.connect(lp); lp.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          lfo.start(time); osc.start(time); n.start(time); lfo.stop(time + rel + 0.05); osc.stop(time + rel + 0.05); n.stop(time + rel + 0.05);
          return;
        }

        if (v === 'warmStrings') {
          const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), o3 = ctx.createOscillator();
          o1.type = o2.type = 'sawtooth'; o3.type = 'triangle';
          o1.frequency.setValueAtTime(freq * 0.995, time);
          o2.frequency.setValueAtTime(freq * 1.005, time);
          o3.frequency.setValueAtTime(freq * 0.5, time);
          const g3 = ctx.createGain(); g3.gain.value = 0.25;
          lp.frequency.setValueAtTime(720, time);
          lp.frequency.linearRampToValueAtTime(1550, time + 0.22);
          const rel = Math.max(0.25, Math.min(dur * 1.35 * gateFactor, 4.5));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.34, time + 0.14);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          o1.connect(lp); o2.connect(lp); o3.connect(g3); g3.connect(lp);
          lp.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          o1.start(time); o2.start(time); o3.start(time);
          o1.stop(time + rel + 0.06); o2.stop(time + rel + 0.06); o3.stop(time + rel + 0.06);
          return;
        }

        if (v === 'pizzicatoStrings') {
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq * 1.03, time);
          osc.frequency.exponentialRampToValueAtTime(freq, time + 0.025);
          lp.frequency.setValueAtTime(2600, time);
          lp.frequency.exponentialRampToValueAtTime(600, time + 0.14);
          const rel = Math.max(0.09, Math.min(dur * 0.7 * gateFactor, 0.9));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.55, time + 0.005);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          osc.connect(lp); lp.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          osc.start(time); osc.stop(time + rel + 0.03);
          return;
        }

        if (v === 'cello') {
          const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
          const lfo = ctx.createOscillator(), lfoGain = ctx.createGain();
          o1.type = 'sawtooth'; o2.type = 'sine';
          o1.frequency.setValueAtTime(freq * 0.5, time);
          o2.frequency.setValueAtTime(freq * 0.5, time);
          lfo.frequency.setValueAtTime(5.2, time);
          lfoGain.gain.setValueAtTime(freq * 0.003, time);
          lfo.connect(lfoGain); lfoGain.connect(o1.frequency);
          lp.frequency.setValueAtTime(920, time);
          const rel = Math.max(0.22, Math.min(dur * 1.3 * gateFactor, 4.2));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.45, time + 0.11);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          o1.connect(lp); o2.connect(lp); lp.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          lfo.start(time); o1.start(time); o2.start(time);
          lfo.stop(time + rel + 0.05); o1.stop(time + rel + 0.05); o2.stop(time + rel + 0.05);
          return;
        }

        if (v === 'strings') {
          const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
          o1.type = o2.type = 'sawtooth';
          o1.frequency.setValueAtTime(freq * 0.996, time);
          o2.frequency.setValueAtTime(freq * 1.004, time);
          lp.frequency.setValueAtTime(1650, time);
          const rel = Math.max(0.24, Math.min(dur * 1.3 * gateFactor, 4.2));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.32, time + 0.12);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          o1.connect(lp); o2.connect(lp); lp.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          o1.start(time); o2.start(time); o1.stop(time + rel + 0.06); o2.stop(time + rel + 0.06);
          return;
        }

        if (v === 'lead') {
          const osc = ctx.createOscillator();
          osc.type = 'sawtooth';
          const startFreq = this.lastMidi !== null ? this.midiToFreq(this.lastMidi) : freq;
          osc.frequency.setValueAtTime(startFreq, time);
          osc.frequency.exponentialRampToValueAtTime(freq, time + 0.065);
          this.lastMidi = midi;
          lp.Q.setValueAtTime(6.5, time);
          lp.frequency.setValueAtTime(1600, time);
          lp.frequency.exponentialRampToValueAtTime(480, time + Math.max(0.14, dur));
          const rel = Math.max(0.12, Math.min(dur * 1.15 * gateFactor, 3.2));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.45, time + 0.012);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          osc.connect(lp); lp.connect(env); env.connect(master);
          if (this.delayNode) env.connect(this.delayNode);
          osc.start(time); osc.stop(time + rel + 0.04);
          return;
        }

        if (v === 'keys') {
          const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
          const lfo = ctx.createOscillator(), lfoGain = ctx.createGain();
          o1.type = 'sine'; o2.type = 'triangle';
          o1.frequency.setValueAtTime(freq, time);
          o2.frequency.setValueAtTime(freq * 2, time);
          const o2g = ctx.createGain(); o2g.gain.setValueAtTime(0.14, time); o2g.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
          lfo.frequency.setValueAtTime(4.8, time);
          lfoGain.gain.setValueAtTime(freq * 0.004, time);
          lfo.connect(lfoGain); lfoGain.connect(o1.frequency);
          lp.frequency.setValueAtTime(1800, time);
          const rel = Math.max(0.18, Math.min(dur * 1.25 * gateFactor, 3.8));
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(vol * 0.5, time + 0.012);
          env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          o1.connect(lp); o2.connect(o2g); o2g.connect(lp); lp.connect(env); env.connect(master);
          if (this.delayNode) env.connect(this.delayNode);
          lfo.start(time); o1.start(time); o2.start(time);
          lfo.stop(time + rel + 0.05); o1.stop(time + rel + 0.05); o2.stop(time + rel + 0.05);
          return;
        }

        if (v === 'bass') {
          const osc = ctx.createOscillator(); osc.type = 'triangle'; osc.frequency.setValueAtTime(freq, time);
          lp.frequency.setValueAtTime(520, time);
          const rel = Math.max(0.1, Math.min(dur * gateFactor, 3.0));
          env.gain.setValueAtTime(0.0001, time); env.gain.linearRampToValueAtTime(vol * 0.72, time + 0.015); env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          osc.connect(lp); lp.connect(env); env.connect(master); osc.start(time); osc.stop(time + rel + 0.04);
          return;
        }

        if (v === 'pluck') {
          const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.setValueAtTime(freq, time);
          lp.frequency.setValueAtTime(2100, time); lp.frequency.exponentialRampToValueAtTime(680, time + 0.25);
          const rel = Math.max(0.12, Math.min(dur * 1.1 * gateFactor, 2.8));
          env.gain.setValueAtTime(0.0001, time); env.gain.linearRampToValueAtTime(vol * 0.55, time + 0.008); env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
          osc.connect(lp); lp.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
          osc.start(time); osc.stop(time + rel + 0.05);
          return;
        }

        // pad
        const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
        o1.type = 'sine'; o2.type = 'triangle';
        o1.frequency.setValueAtTime(freq, time); o2.frequency.setValueAtTime(freq * 1.003, time);
        const mix = ctx.createGain(); mix.gain.value = 0.28;
        lp.frequency.setValueAtTime(1150, time);
        const rel = Math.max(0.2, Math.min(dur * 1.3 * gateFactor, 4.2));
        env.gain.setValueAtTime(0.0001, time); env.gain.linearRampToValueAtTime(vol * 0.42, time + 0.07); env.gain.exponentialRampToValueAtTime(0.0008, time + rel);
        o1.connect(lp); o2.connect(mix); mix.connect(lp); lp.connect(env); env.connect(master); if (this.delayNode) env.connect(this.delayNode);
        o1.start(time); o2.start(time); o1.stop(time + rel + 0.06); o2.stop(time + rel + 0.06);
      }
    }
window.Drums=new DrumSynthesizer();
window.Band=new MelodySynthesizer(window.Drums);
})();
