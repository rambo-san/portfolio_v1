export function createFootsteps() {
  let context: AudioContext | undefined;
  let muted = false;
  return {
    async start() {
      try {
        context ??= new AudioContext();
        if (context.state === 'suspended') await context.resume();
      } catch { /* Audio is optional; movement remains available. */ }
    },
    setMuted(value: boolean) { muted = value; },
    step() {
      if (muted || !context || context.state !== 'running') return;
      try {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const now = context.currentTime;
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(135, now);
        oscillator.frequency.exponentialRampToValueAtTime(55, now + .075);
        gain.gain.setValueAtTime(.022, now);
        gain.gain.exponentialRampToValueAtTime(.0001, now + .085);
        oscillator.connect(gain); gain.connect(context.destination);
        oscillator.start(now); oscillator.stop(now + .09);
        oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
      } catch { /* Context loss must not interrupt the world. */ }
    },
    close() { if (context) void context.close().catch(() => {}); context = undefined; },
  };
}
