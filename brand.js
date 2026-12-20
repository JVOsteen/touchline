(() => {
  const $=id=>document.getElementById(id);
  const glyphs={
    film:'M2 4H22V20H2ZM6 4V20M18 4V20M2 9H6M18 9H22M2 15H6M18 15H22M10 9L14 12L10 15Z',
    notes:'M4 3H20V21H4ZM8 8H16M8 12H16M8 16H13',
    pause:'M8 5V19M16 5V19',
    rewind:'M11 5L3 12L11 19ZM21 5L13 12L21 19Z',
    step:'M5 5L15 12L5 19ZM19 5V19',
    tick:'M4 13L9 18L20 6',
    layers:'M3 8L12 3L21 8L12 13ZM3 12L12 17L21 12M3 16L12 21L21 16',

    pitch:'M2 4H22V20H2Z M12 4V20 M2 9H5V15H2M22 9H19V15H22 M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
    book:'M2 5Q7 3 12 6Q17 3 22 5V20Q17 18 12 21Q7 18 2 20ZM12 6V21',
    calendar:'M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7M8 14H9M15 14H16M8 17H9',
    cup:'M6 3H18V9C18 18 6 18 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 16V21M7 21H17',
    help:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2L12 13V14M12 17V17.2',
    mute:'M3 9H7L12 5V19L7 15H3ZM17 10L21 14M21 10L17 14',
    sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18',
    pass:'M10 16a4 4 0 1 1-8 0a4 4 0 1 1 8 0M7 8Q12 3 21 6M17 2L21 6L17 10M14 16H21',
    run:'M16 4a1.6 1.6 0 1 1-3.2 0a1.6 1.6 0 1 1 3.2 0M5 10L8 7L13 8L16 12H21M13 8L10 14L15 16L14 22M10 14L7 19H2',
    shoot:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 1V6M12 18V23M1 12H6M18 12H23M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
    undo:'M9 5L3 11L9 17M4 11H13Q21 11 21 20',
    restart:'M4 9A9 9 0 1 1 4 16M4 3V9H10',
    bulb:'M8 16C8 13 5 13 5 9A7 7 0 1 1 19 9C19 13 16 13 16 16ZM9 19H15M11 22H13',
    close:'M6 6L18 18M6 18L18 6', play:'M6 4V20L20 12Z',
    star:'M12 2L15 8.5L22 9.5L17 14.5L18 22L12 18L6 22L7 14.5L2 9.5L9 8.5Z'
  };
  const icon=(name,empty=false)=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="'+(empty?'empty':'')+'" fill="'+(name==='star'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[name]+'"/></svg>';
  document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
  const logo=$('logo').getContext('2d');
  logo.fillStyle='#ffda3d';
  [[5,4,16],[0,10,18],[5,16,13]].forEach(([x,y,w])=>logo.fillRect(x,y,w,3));
  logo.translate(24,12);
  for(let x=-11;x<=11;x++)for(let y=-11;y<=11;y++) {
    let r=Math.hypot(x,y),a=Math.atan2(y,x);
    if(r>11)continue;
    const panel=Math.cos(5*a+.55);
    logo.fillStyle=r<4.2+panel*.54||(panel<-.68&&r>7)||(panel>.91&&r<8)||r>10.3?'#11192d':y>=5?'#a1bad3':'#fff';
    logo.fillRect(x,y,1,1);
  }
  window.TouchUI={icon};
})();
