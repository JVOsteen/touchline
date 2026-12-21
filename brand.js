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
    help:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2L12 13V14M12 17V17.2',
    shoot:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 1V6M12 18V23M1 12H6M18 12H23M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
    close:'M6 6L18 18M6 18L18 6', play:'M6 4V20L20 12Z',
  };
  const icon=(name,empty=false)=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="'+(empty?'empty':'')+'" fill="'+(name==='star'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[name]+'"/></svg>';
  document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
  window.TouchUI={icon};
})();
