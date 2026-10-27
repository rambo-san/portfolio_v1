export function createFootsteps() {
  let context: AudioContext | undefined;
  let muted = false;
  let master:GainNode|undefined;
  let musicGain:GainNode|undefined;
  let musicEnabled=true;
  let timer:ReturnType<typeof setInterval>|undefined;
  let chord=0;
  function note(frequency:number,duration:number,volume:number,destination:AudioNode){
    if(!context||context.state!=='running')return;
    const oscillator=context.createOscillator(),gain=context.createGain(),now=context.currentTime;
    oscillator.type='sine';oscillator.frequency.value=frequency;
    gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.08);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    oscillator.connect(gain);gain.connect(destination);oscillator.start(now);oscillator.stop(now+duration+.05);
    oscillator.onended=()=>{oscillator.disconnect();gain.disconnect();};
  }
  function playChord(){
    if(!musicEnabled||!musicGain)return;
    const chords=[[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]];
    chords[chord++%chords.length].forEach(f=>note(f/2,2.6,.012,musicGain!));
  }
  return {
    async start() {
      try {
        context ??= new AudioContext();
        if(!master){master=context.createGain();master.gain.value=muted?0:1;master.connect(context.destination);musicGain=context.createGain();musicGain.connect(master);musicGain.gain.value=musicEnabled?1:0;}
        if (context.state === 'suspended') await context.resume();
        if(!timer){playChord();timer=setInterval(playChord,3000);}
      } catch { /* Audio is optional; movement remains available. */ }
    },
    setMuted(value: boolean) { muted = value;if(context&&master)master.gain.setTargetAtTime(value?0:1,context.currentTime,.03); },
    music(value:boolean){musicEnabled=value;if(context&&musicGain)musicGain.gain.setTargetAtTime(value?1:0,context.currentTime,.05);},
    pickup(){if(master){note(659.25,.15,.06,master);note(987.77,.3,.025,master);}},
    celebrate(){if(master)[523.25,659.25,783.99,1046.5].forEach(f=>note(f,1.5,.025,master!));},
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
        oscillator.connect(gain); gain.connect(master??context.destination);
        oscillator.start(now); oscillator.stop(now + .09);
        oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
      } catch { /* Context loss must not interrupt the world. */ }
    },
    close() { if(timer)clearInterval(timer);timer=undefined;if (context) void context.close().catch(() => {}); context = undefined;master=undefined;musicGain=undefined; },
  };
}
