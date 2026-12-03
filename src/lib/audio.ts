let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let muted = false;

export function setMuted(next: boolean): void {
  muted = next;
}

export function isMuted(): boolean {
  return muted;
}

export function unlockAudio(): void {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === "suspended") void ctx.resume();
  if (!noise) {
    const length = Math.floor(ctx.sampleRate * 0.35);
    noise = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  }
}

function tone(
  freq: number,
  when: number,
  dur: number,
  type: OscillatorType,
  gain: number,
): void {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);
  amp.gain.setValueAtTime(0.0001, when);
  amp.gain.exponentialRampToValueAtTime(gain, when + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + dur + 0.02);
}

function burst(when: number, dur: number, freq: number, gain: number): void {
  if (!ctx || !noise) return;
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = freq;
  filter.Q.value = 0.7;
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(gain, when);
  amp.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  src.connect(filter);
  filter.connect(amp);
  amp.connect(ctx.destination);
  src.start(when);
  src.stop(when + dur);
}

export type SoundName = "knock" | "shuffle" | "pick" | "flip" | "reward" | "tap";

export function play(name: SoundName): void {
  if (muted || !ctx) return;
  const t = ctx.currentTime + 0.01;
  if (name === "knock") {
    tone(196, t, 0.16, "sine", 0.08);
    tone(140, t + 0.18, 0.22, "sine", 0.07);
    burst(t, 0.05, 240, 0.03);
    burst(t + 0.18, 0.05, 180, 0.025);
  } else if (name === "shuffle") {
    for (let i = 0; i < 8; i += 1) {
      burst(t + i * 0.11, 0.07, 700 + (i % 3) * 180, 0.045);
    }
  } else if (name === "pick") {
    tone(660, t, 0.12, "sine", 0.05);
    tone(880, t + 0.08, 0.16, "triangle", 0.035);
  } else if (name === "flip") {
    tone(420, t, 0.28, "sine", 0.05);
    tone(640, t + 0.08, 0.34, "triangle", 0.04);
    tone(980, t + 0.18, 0.4, "sine", 0.03);
  } else if (name === "reward") {
    [523, 659, 784, 1046].forEach((freq, i) => tone(freq, t + i * 0.12, 0.34, "sine", 0.05));
  } else {
    tone(520, t, 0.05, "sine", 0.03);
  }
}
