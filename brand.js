(() => {
  const glyphs={
    home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',
    graph:'M4 20V12H7V20ZM11 20V4H14V20ZM18 20V8H21V20Z',
    back:'M20 12H4M11 5L4 12L11 19',
    arrow:'M4 12H20M13 5L20 12L13 19',
    chevron:'M9 5L16 12L9 19',
    replay:'M4 11A8 8 0 1 1 6 17M4 4V11H11',
    bolt:'M14 2L4 14H11L10 22L20 9H13Z',
    star:'M12 2L15 8.5L22 9.5L17 14.5L18.2 22L12 18.5L5.8 22L7 14.5L2 9.5L9 8.5Z',
    sun:'M20 5H4Q2 5 2 7V20Q2 22 4 22H20Q22 22 22 20V7Q22 5 20 5ZM7 2V8M17 2V8M2 11H22M9 16L11 18L15 14',
    shuffle:'M3 6H6C11 6 13 18 18 18H21M18 15L21 18L18 21M3 18H6Q8 18 10 15M14 9Q16 6 18 6H21M18 3L21 6L18 9',
    cap:'M1 9L12 4L23 9L12 14ZM5 11V17Q12 22 19 17V11M22 10V16',
    tactic:'M4 4H20V20H4ZM8 8L11 11M11 8L8 11M16 16A1.5 1.5 0 1 1 13 16A1.5 1.5 0 1 1 16 16M8 16Q12 15 16 8M13 8H16V11',
    coach:'M9 3H15L16 6H20V22H4V6H8ZM8 6V9H16V6M8 17L11 14L13 16L16 13',
    tools:'M3 6H6M10 6H21M3 18H6M10 18H21M3 12H14M18 12H21M6 4H10V8H6ZM6 16H10V20H6ZM14 10H18V14H14Z',
    volume:'M3 9H7L13 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
    quiet:'M3 9H7L13 4V20L7 15H3ZM17 10L22 15M22 10L17 15',
    film:'M2 4H22V20H2ZM6 4V20M18 4V20M2 9H6M18 9H22M2 15H6M18 15H22M10 9L14 12L10 15Z',
    notes:'M4 3H20V21H4ZM8 8H16M8 12H16M8 16H13',
    pause:'M8 5V19M16 5V19',
    rewind:'M11 5L3 12L11 19ZM21 5L13 12L21 19Z',
    step:'M5 5L15 12L5 19ZM19 5V19',
    tick:'M4 13L9 18L20 6',
    layers:'M3 8L12 3L21 8L12 13ZM3 12L12 17L21 12M3 16L12 21L21 16',

    pitch:'M2 4H22V20H2Z M12 4V20 M2 9H5V15H2M22 9H19V15H22 M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
    book:'M2 5Q7 3 12 6Q17 3 22 5V20Q17 18 12 21Q7 18 2 20ZM12 6V21',
    help:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2L12 13V14M12 17V17.2',
    shoot:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 1V6M12 18V23M1 12H6M18 12H23M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
    close:'M6 6L18 18M6 18L18 6', play:'M6 4V20L20 12Z',
  };
  const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[name]+'"/></svg>';
  document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
  let enabled=false,audio;
  try{enabled=localStorage.getItem('touchline-sound')==='on'}catch{}
  function sound(next) {
    if(typeof next==='boolean'){
      enabled=next;
      try{localStorage.setItem('touchline-sound',next?'on':'off')}catch{}
    }
    return enabled;
  }
  function chime(result){
    if(!enabled)return;
    try{
      audio??=new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state==='suspended')audio.resume().catch(()=>{});
      const tones={correct:[523,784],miss:[294,220],close:[392,440],complete:[523,659,784,1047]};
      tones[result].forEach((pitch,i)=>{
        const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+i*.095;
        osc.frequency.value=pitch;
        gain.gain.setValueAtTime(0,t);
        gain.gain.linearRampToValueAtTime(.055,t+.012);
        gain.gain.exponentialRampToValueAtTime(.0001,t+.32);
        osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.33);
      });
    }catch{}
  }
  window.TouchUI={icon,sound,chime};
})();
