/**
 * Web Audio API Sound Synthesizer for Coca-Cola interactive elements.
 * Generates audio on the fly to avoid external asset dependency.
 */

let audioCtx: AudioContext | null = null;
let isMuted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export const audioService = {
  toggleMute(): boolean {
    isMuted = !isMuted;
    return isMuted;
  },

  getMuteState(): boolean {
    return isMuted;
  },

  setMuteState(muted: boolean) {
    isMuted = muted;
  },

  /**
   * Generates a high-quality bottle-opening "POP" sound.
   * Compiles pressure pop, metal cap ring, and immediate decompression gas rush.
   */
  playPop() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Gas decompression "POP" (Low Frequency Impulse)
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(140, now);
    popOsc.frequency.exponentialRampToValueAtTime(30, now + 0.08);

    popGain.gain.setValueAtTime(0.8, now);
    popGain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(now);
    popOsc.stop(now + 0.1);

    // 2. High Pressure Release "Ssshh" (White Noise burst)
    const bufferSize = ctx.sampleRate * 0.4; // 0.4 seconds
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(1800, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(600, now + 0.35);
    noiseFilter.Q.setValueAtTime(3, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.7, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

    noiseNode.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noiseNode.start(now);
    noiseNode.stop(now + 0.4);

    // 3. Metallic cap clink (High frequency bell sound)
    const metalOsc1 = ctx.createOscillator();
    const metalOsc2 = ctx.createOscillator();
    const metalGain = ctx.createGain();

    metalOsc1.type = 'sine';
    metalOsc1.frequency.setValueAtTime(1600, now);
    metalOsc1.frequency.linearRampToValueAtTime(1200, now + 0.15);

    metalOsc2.type = 'sine';
    metalOsc2.frequency.setValueAtTime(2400, now);
    metalOsc2.frequency.linearRampToValueAtTime(1900, now + 0.15);

    metalGain.gain.setValueAtTime(0.15, now);
    metalGain.gain.exponentialRampToValueAtTime(0.005, now + 0.15);

    metalOsc1.connect(metalGain);
    metalOsc2.connect(metalGain);
    metalGain.connect(ctx.destination);

    metalOsc1.start(now);
    metalOsc2.start(now);
    metalOsc1.stop(now + 0.15);
    metalOsc2.stop(now + 0.15);
  },

  /**
   * Generates a refreshing "fizzing" sound (ice cubes cracking + bubbles escaping).
   */
  playFizz(duration = 1.5) {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Create high-frequency carbonated crackle noise
    for (let i = 0; i < bufferSize; i++) {
      const random = Math.random() * 2 - 1;
      // Add periodic crackle spikes to simulate carbonation bubbles popping
      const crackle = Math.random() > 0.985 ? (Math.random() > 0.5 ? 0.3 : -0.3) : 0;
      data[i] = random * 0.15 + crackle;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2800, now);
    filter.frequency.linearRampToValueAtTime(3500, now + duration);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.12, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    source.start(now);
    source.stop(now + duration);
  },

  /**
   * Generates a "clink" sound (ice in glass or can tap).
   */
  playClink() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(2200, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(3100, now);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.25);
    osc2.stop(now + 0.25);
  },

  /**
   * Generates a subtle interface click.
   */
  playClick() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1000, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  },

  /**
   * Generates a celebratory musical chime when bottle is opened or item is added.
   */
  playSuccess() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.3);
    });
  }
};
