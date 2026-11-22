// WarmWave audio engine.
// Built-in tracks are full generative compositions (chords, bass, drums, lead)
// rendered offline with an OfflineAudioContext into a buffer — so seeking,
// looping and a real-time analyser all just work. Uploaded files are decoded
// from IndexedDB and played through the same chain.

import { mulberry32 } from '../lib/rng';
import { idbGetAudio } from '../lib/storage';
import type { ScaleName, Track } from '../data/tracks';

const SCALES: Record<ScaleName, number[]> = {
  minor: [0, 2, 3, 5, 7, 8, 10],
  major: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
};

function degreeToMidi(root: number, scale: ScaleName, degree: number): number {
  const intervals = SCALES[scale];
  const octave = Math.floor(degree / 7);
  const idx = ((degree % 7) + 7) % 7;
  return root + octave * 12 + intervals[idx];
}

const midiToFreq = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

function makeNoiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  const len = ctx.sampleRate;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

// ---------- instruments ----------

function playPad(
  ctx: OfflineAudioContext,
  out: GainNode,
  noise: AudioBuffer,
  notes: number[],
  t0: number,
  dur: number,
  bright: boolean
) {
  const cutoff = bright ? 1500 : 950;
  notes.forEach((midi, i) => {
    const freq = midiToFreq(midi);
    [-6, 6].forEach((detune) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      osc.detune.value = detune;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = cutoff;
      lp.Q.value = 0.7;
      const g = ctx.createGain();
      const peak = 0.055;
      const attackEnd = t0 + Math.min(1.1, dur * 0.35);
      const releaseStart = Math.max(attackEnd, t0 + dur - 0.6);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(peak, attackEnd);
      g.gain.setValueAtTime(peak, releaseStart);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      const pan = ctx.createStereoPanner();
      pan.pan.value = (i - (notes.length - 1) / 2) * 0.55;
      osc.connect(lp); lp.connect(g); g.connect(pan); pan.connect(out);
      osc.start(t0); osc.stop(t0 + dur + 0.05);
    });
  });
}

function playBass(ctx: OfflineAudioContext, out: GainNode, midi: number, t: number, dur: number, style: Track['style'], vel: number) {
  const freq = midiToFreq(midi);
  const osc = ctx.createOscillator();
  osc.type = style === 'lofi' ? 'triangle' : 'sawtooth';
  osc.frequency.value = freq;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = style === 'darkwave' ? 650 : 850;
  lp.Q.value = 4;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.34 * vel, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.22 * vel, t + dur * 0.6);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(lp); lp.connect(g); g.connect(out);
  osc.start(t); osc.stop(t + dur + 0.05);
}

function playLead(
  ctx: OfflineAudioContext,
  out: GainNode,
  delaySend: DelayNode,
  midi: number,
  t: number,
  dur: number,
  track: Track,
  vel: number
) {
  const freq = midiToFreq(midi);
  const cutoffByStyle: Record<Track['style'], number> = {
    dreamwave: 2400,
    lofi: 1500,
    ambient: 1300,
    darkwave: 1100,
    citypop: 2600,
    fm: 1900,
  };
  const attackByStyle: Record<Track['style'], number> = {
    dreamwave: 0.04,
    lofi: 0.03,
    ambient: 0.35,
    darkwave: 0.02,
    citypop: 0.03,
    fm: 0.03,
  };

  const g = ctx.createGain();
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = cutoffByStyle[track.style];
  lp.Q.value = 2.2;

  const peak = 0.16 * vel;
  const attack = attackByStyle[track.style];
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.setValueAtTime(peak, t + Math.max(attack, dur - 0.12));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  const voices: OscillatorType[] = track.wave === 'sawtooth' ? ['sawtooth', 'sawtooth'] : [track.wave];
  voices.forEach((type, i) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = i === 0 ? -7 : 7;
    // vibrato
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5.4;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 6;
    lfo.connect(lfoGain); lfoGain.connect(osc.detune);
    osc.connect(lp);
    osc.start(t); osc.stop(t + dur + 0.05);
    lfo.start(t); lfo.stop(t + dur + 0.05);
  });

  lp.connect(g);
  g.connect(out);
  g.connect(delaySend);
}

function playKick(ctx: OfflineAudioContext, out: GainNode, t: number, vel: number) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(150, t);
  osc.frequency.exponentialRampToValueAtTime(43, t + 0.11);
  g.gain.setValueAtTime(0.9 * vel, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
  osc.connect(g); g.connect(out);
  osc.start(t); osc.stop(t + 0.3);
}

function playSnare(ctx: OfflineAudioContext, out: GainNode, noise: AudioBuffer, t: number, vel: number) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 1900;
  bp.Q.value = 0.9;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.55 * vel, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
  src.connect(bp); bp.connect(g); g.connect(out);
  src.start(t); src.stop(t + 0.2);
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.value = 186;
  const og = ctx.createGain();
  og.gain.setValueAtTime(0.22 * vel, t);
  og.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
  osc.connect(og); og.connect(out);
  osc.start(t); osc.stop(t + 0.12);
}

function playHat(ctx: OfflineAudioContext, out: GainNode, noise: AudioBuffer, t: number, vel: number, open: boolean) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 7800;
  const g = ctx.createGain();
  const len = open ? 0.32 : 0.045;
  g.gain.setValueAtTime(0.34 * vel, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  src.connect(hp); hp.connect(g); g.connect(out);
  src.start(t); src.stop(t + len + 0.02);
}

// ---------- composition renderer ----------

async function renderSynthTrack(track: Track): Promise<AudioBuffer> {
  const sr = 44100;
  const dur = track.duration;
  const ctx = new OfflineAudioContext(2, Math.ceil(sr * dur), sr);

  const out = ctx.createGain();
  out.gain.value = 0.85;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.knee.value = 20;
  comp.ratio.value = 5;
  comp.attack.value = 0.004;
  comp.release.value = 0.24;
  out.connect(comp);
  comp.connect(ctx.destination);

  const delay = ctx.createDelay(2.0);
  delay.delayTime.value = (60 / track.bpm) * 0.75;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.33;
  const wet = ctx.createGain();
  wet.gain.value = 0.17;
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(out);

  const noise = makeNoiseBuffer(ctx);

  const beat = 60 / track.bpm;
  const barLen = beat * 4;
  const bars = Math.ceil(dur / barLen);
  const dropBar = Math.floor(bars / 2); // one-bar breakdown in the middle

  const chordMidis = (bar: number): number[] => {
    const deg = track.progression[bar % track.progression.length];
    const degrees = track.withSeventh ? [0, 2, 4, 6] : [0, 2, 4];
    return degrees.map((d) => degreeToMidi(track.root, track.scale, deg + d));
  };

  // ——— pads ———
  for (let bar = 0; bar < bars; bar++) {
    const t0 = bar * barLen;
    const notes = chordMidis(bar);
    const bright = track.style === 'citypop' || track.style === 'fm';
    playPad(ctx, out, noise, notes, t0, barLen + 0.12, bright);
  }

  // ——— bass ———
  for (let bar = 0; bar < bars; bar++) {
    if (bar === dropBar && track.style !== 'ambient') continue;
    const tBar = bar * barLen;
    const rootMidi = chordMidis(bar)[0] - 12;
    const e = 0.5 * beat; // eighth
    const bassSteps: Record<Track['style'], [number, number, number][]> = {
      // [eighthIndex, midiOffset, velocity]
      dreamwave: [[0, 0, 1], [1, 0, 0.7], [2, 12, 0.75], [3, 0, 0.7], [4, 0, 1], [5, 0, 0.7], [6, 12, 0.75], [7, 0, 0.75]],
      lofi: [[0, 0, 0.9], [3, 0, 0.6], [6, 7, 0.7], [8, 0, 0.9], [11, 12, 0.6], [13, 7, 0.65]],
      ambient: [[0, 0, 0.8]],
      darkwave: [[0, 0, 1], [1, 0, 0.8], [2, 0, 0.8], [3, 0, 0.8], [4, 0, 1], [5, 0, 0.8], [6, 12, 0.85], [7, 0, 0.8]],
      citypop: [[0, 0, 0.95], [3, 12, 0.6], [6, 0, 0.7], [8, 7, 0.75], [10, 12, 0.6], [12, 0, 0.85]],
      fm: [[0, 0, 0.95], [4, 0, 0.75], [6, 7, 0.6], [8, 0, 0.85], [12, 12, 0.7], [14, 10, 0.6]],
    };
    const noteLen = track.style === 'ambient' ? barLen * 0.96 : e * 0.92;
    for (const [step, offset, vel] of bassSteps[track.style]) {
      playBass(ctx, out, rootMidi + offset, tBar + step * e, noteLen, track.style, vel);
    }
  }

  // ——— drums ———
  const DRUMS: Record<Track['style'], (s: number, bar: number) => void> = {
    dreamwave: (s, bar) => {
      if (s % 4 === 0) playKick(ctx, out, barStart(bar) + s * step16Beat, 1);
      if (s === 4 || s === 12) playSnare(ctx, out, noise, barStart(bar) + s * step16Beat, 0.9);
      if (s % 2 === 0) playHat(ctx, out, noise, barStart(bar) + s * step16Beat, 0.55, s === 14 && bar % 2 === 1);
    },
    lofi: (s, bar) => {
      const t = barStart(bar) + s * step16Beat + (s % 4 === 2 ? beat * 0.06 : 0); // gentle swing
      if (s === 0 || s === 10) playKick(ctx, out, t, 0.85);
      if (s === 4 || s === 12) playSnare(ctx, out, noise, t, 0.75);
      if (s % 2 === 0) playHat(ctx, out, noise, t, s % 4 === 0 ? 0.6 : 0.4, false);
    },
    ambient: (s, bar) => {
      if (s === 0 && bar % 2 === 0) playKick(ctx, out, barStart(bar), 0.35);
    },
    darkwave: (s, bar) => {
      if (s % 4 === 0) playKick(ctx, out, barStart(bar) + s * step16Beat, 1);
      if (s === 4 || s === 12) playSnare(ctx, out, noise, barStart(bar) + s * step16Beat, 0.95);
      if (s % 4 === 2) playHat(ctx, out, noise, barStart(bar) + s * step16Beat, 0.65, s === 14);
    },
    citypop: (s, bar) => {
      if (s === 0 || s === 7 || s === 8) playKick(ctx, out, barStart(bar) + s * step16Beat, 0.9);
      if (s === 4 || s === 12) playSnare(ctx, out, noise, barStart(bar) + s * step16Beat, 0.85);
      if (s % 2 === 0) playHat(ctx, out, noise, barStart(bar) + s * step16Beat, 0.5, s === 14);
    },
    fm: (s, bar) => {
      if (s === 0 || s === 8) playKick(ctx, out, barStart(bar) + s * step16Beat, 0.9);
      if (s === 4 || s === 12) playSnare(ctx, out, noise, barStart(bar) + s * step16Beat, 0.85);
      if (s % 2 === 0) playHat(ctx, out, noise, barStart(bar) + s * step16Beat, 0.55, s === 14);
    },
  };

  const barStart = (bar: number) => bar * barLen;
  const step16Beat = beat / 4;

  for (let bar = 0; bar < bars; bar++) {
    if (bar === dropBar) continue; // breakdown: drums drop out
    for (let s = 0; s < 16; s++) DRUMS[track.style](s, bar);
  }

  // ——— lead ———
  const rng = mulberry32((track.seed ^ 0x9e3779b9) >>> 0);
  const densityMap: Record<Track['style'], number> = {
    dreamwave: 0.66,
    lofi: 0.42,
    ambient: 0.26,
    darkwave: 0.58,
    citypop: 0.62,
    fm: 0.52,
  };
  let degree = 7 + Math.floor(rng() * 3);
  for (let step = 0; step < bars * 8; step++) {
    const bar = Math.floor(step / 8);
    const eighth = step % 8;
    const isDrop = bar === dropBar;
    const density = isDrop ? densityMap[track.style] * 0.45 : densityMap[track.style];

    if (rng() > density) {
      if (rng() < 0.55) degree += rng() < 0.5 ? -1 : 1;
      degree = Math.max(2, Math.min(13, degree));
      continue;
    }

    degree += [-2, -1, -1, 1, 1, 2][Math.floor(rng() * 6)];
    degree = Math.max(2, Math.min(13, degree));

    let midi = degreeToMidi(track.root + 12, track.scale, degree);
    // strong beats snap to chord tones — keeps it musical
    if (eighth % 2 === 0 && rng() < 0.62) {
      const tones = chordMidis(bar).map((n) => n + 12);
      midi = tones.reduce((best, t) => (Math.abs(t - midi) < Math.abs(best - midi) ? t : best), tones[0]);
    }

    const t = step * 0.5 * beat;
    if (t >= dur - 0.25) break;
    const lenEighths = track.style === 'ambient' ? (rng() < 0.5 ? 4 : 2) : rng() < 0.22 ? 2 : 1;
    const noteLen = Math.min(dur - t, lenEighths * 0.5 * beat * (track.style === 'ambient' ? 1.15 : 0.94));
    const vel = 0.6 + rng() * 0.4;
    playLead(ctx, out, delay, midi, t, noteLen, track, vel);
  }

  return ctx.startRendering();
}

// ---------- engine singleton ----------

const MAX_CACHE = 10;

class AudioEngine {
  private ctx: AudioContext | null = null;
  private comp: DynamicsCompressorNode | null = null;
  private master: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private source: AudioBufferSourceNode | null = null;
  private currentTrack: Track | null = null;
  private startedAt = 0;
  private offsetPos = 0;
  private manualStop = false;
  playing = false;
  volume = 0.9;
  onEnded: (() => void) | null = null;

  private ensureGraph(): AudioContext {
    if (this.ctx) return this.ctx;
    const Ctx: typeof AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -12;
    this.comp.ratio.value = 4;
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 512;
    this.analyser.smoothingTimeConstant = 0.82;
    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    this.comp.connect(this.analyser);
    this.analyser.connect(this.master);
    this.master.connect(ctx.destination);
    this.ctx = ctx;
    return ctx;
  }

  getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  async getBuffer(track: Track): Promise<AudioBuffer> {
    const cached = this.buffers.get(track.id);
    if (cached) return cached;
    let buffer: AudioBuffer;
    if (track.source === 'upload') {
      const ctx = this.ensureGraph();
      const data = await idbGetAudio(track.id);
      if (!data) throw new Error('Файл трека не найден в хранилище');
      buffer = await ctx.decodeAudioData(data.slice(0));
    } else {
      buffer = await renderSynthTrack(track);
    }
    if (this.buffers.size >= MAX_CACHE) {
      const oldest = this.buffers.keys().next().value;
      if (oldest) this.buffers.delete(oldest);
    }
    this.buffers.set(track.id, buffer);
    return buffer;
  }

  async play(track: Track, offset = 0): Promise<void> {
    const ctx = this.ensureGraph();
    await ctx.resume();
    const buffer = await this.getBuffer(track);
    this.stopSource();
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(this.comp!);
    this.manualStop = false;
    src.onended = () => {
      if (this.manualStop) return;
      this.playing = false;
      this.offsetPos = 0;
      this.onEnded?.();
    };
    const startOffset = Math.max(0, Math.min(offset, buffer.duration - 0.05));
    src.start(0, startOffset);
    this.source = src;
    this.currentTrack = track;
    this.startedAt = ctx.currentTime;
    this.offsetPos = startOffset;
    this.playing = true;
  }

  private stopSource() {
    if (this.source) {
      this.manualStop = true;
      try {
        this.source.stop();
      } catch {
        /* already stopped */
      }
      try {
        this.source.disconnect();
      } catch {
        /* noop */
      }
      this.source = null;
    }
  }

  pause(): number {
    const pos = this.position();
    this.stopSource();
    this.playing = false;
    this.offsetPos = pos;
    return pos;
  }

  stop() {
    this.stopSource();
    this.playing = false;
    this.offsetPos = 0;
  }

  async seekTo(t: number) {
    const track = this.currentTrack;
    const target = Math.max(0, t);
    if (track && this.playing) {
      await this.play(track, target);
    } else {
      this.offsetPos = target;
    }
  }

  position(): number {
    if (this.playing && this.ctx) {
      return this.offsetPos + (this.ctx.currentTime - this.startedAt);
    }
    return this.offsetPos;
  }

  current(): Track | null {
    return this.currentTrack;
  }

  setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
  }

  durationOf(track: Track): number {
    const cached = this.buffers.get(track.id);
    return cached?.duration ?? track.duration;
  }
}

export const engine = new AudioEngine();
