(() => {
  const glyphs = {
    A: ["010", "101", "111", "101", "101"],
    B: ["110", "101", "110", "101", "110"],
    C: ["011", "100", "100", "100", "011"],
    D: ["110", "101", "101", "101", "110"],
    E: ["111", "100", "110", "100", "111"],
    F: ["111", "100", "110", "100", "100"],
    G: ["011", "100", "101", "101", "011"],
    H: ["101", "101", "111", "101", "101"],
    I: ["111", "010", "010", "010", "111"],
    K: ["101", "101", "110", "101", "101"],
    L: ["100", "100", "100", "100", "111"],
    M: ["101", "111", "111", "101", "101"],
    N: ["101", "111", "111", "111", "101"],
    O: ["010", "101", "101", "101", "010"],
    P: ["110", "101", "110", "100", "100"],
    R: ["110", "101", "110", "101", "101"],
    S: ["011", "100", "010", "001", "110"],
    T: ["111", "010", "010", "010", "010"],
    U: ["101", "101", "101", "101", "111"],
    V: ["101", "101", "101", "101", "010"],
    W: ["101", "101", "111", "111", "101"],
    Y: ["101", "101", "010", "010", "010"]
  };

  const goldShirts = [
    ["#96611c", "#e0a72f", "#ffe26a"],
    ["#87542a", "#ffc546", "#ffeb93"]
  ];
  const darkShirts = [
    ["#131823", "#2e3a63", "#5b6384"],
    ["#17172c", "#333555", "#657193"],
    ["#392e24", "#8a7245", "#c2a974"],
    ["#2b203b", "#675370", "#9c7e93"]
  ];
  const awayShirts = [
    ["#65272d", "#bd514b", "#f58b6b"],
    ["#602338", "#a93949", "#e26962"],
    ["#392732", "#61465f", "#986a80"],
    ["#5d4845", "#b68078", "#efb19a"]
  ];
  const skinTones = ["#a66e4b", "#cd935e", "#ecc18a", "#79513e", "#f7d298", "#b87a5b"];

  function paintStadium(ctx, width, height) {
    const w = Math.floor(width);
    const h = Math.floor(height);
    if (w < 1 || h < 1) return;

    let seed = 134621;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const pick = (items) => items[Math.floor(random() * items.length)];
    const rect = (color, x, y, sw = 1, sh = 1) => {
      if (sw <= 0 || sh <= 0) return;
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), sw, sh);
    };
    const printWidth = (value, scale) => (value.length * 4 - 1) * scale;
    function lettering(value, x, y, color, scale = 1) {
      [...value].forEach((letter, index) => {
        const glyph = glyphs[letter];
        if (!glyph) return;
        glyph.forEach((line, row) => {
          for (let col = 0; col < line.length; col++) {
            if (line[col] === "1") rect(color, x + (index * 4 + col) * scale, y + row * scale, scale, scale);
          }
        });
      });
    }

    const roof = Math.max(9, Math.round(h * (h < 60 ? 0.19 : 0.22)));
    const backRow = roof + 7;
    const tierBreak = Math.round(h * 0.49);
    const boardHeight = h >= 67 ? 13 : 10;
    const boardTop = h - boardHeight - 2;
    const frontRail = boardTop - 4;
    const awayStart = Math.round(w * 0.82);
    const aislePositions = [0.18, 0.39, 0.61, 0.81];
    const aisleBase = w >= 470 ? 8 : 6;
    const aisleCenter = (at, depth) => w * at + (at - 0.5) * depth * 13;
    const aisleWidth = (depth) => aisleBase + Math.round(depth * 5);
    const fitsAisle = (x, depth) => aislePositions.some((at) =>
      Math.abs(x - aisleCenter(at, depth)) <= aisleWidth(depth) / 2 + 2);

    function floodlights(x) {
      const lampWidth = w > 450 ? 23 : 17;
      const left = x - Math.floor(lampWidth / 2);
      const top = h > 60 ? 3 : 2;
      rect("#192235", left - 6, top - 1, lampWidth + 12, 8);
      rect("#252e3f", left - 3, top, lampWidth + 6, 6);
      rect("#384050", left - 2, top, lampWidth + 4, 5);
      rect("#4c5362", x - 1, top + 5, 3, roof - top);
      rect("#252c3f", x + 1, top + 5, 2, roof - top);
      rect("#666974", left + 1, top + 6, lampWidth - 2);
      rect("#121924", left, top, lampWidth, 6);
      rect("#e6c992", left + 1, top + 1, lampWidth - 2, 4);
      rect("#fffade", left + 1, top + 1, lampWidth - 2);
      rect("#d19a60", left + 1, top + 4, lampWidth - 2);
      for (let col = left + 2; col < left + lampWidth - 2; col += 3) {
        rect("#fff4b8", col, top + 2, 2, 2);
        rect("#92909a", col - 1, top + 2);
      }
      rect("#7b8692", x + 2, top + 7);
      rect("#4d5364", left + 2, top + 8, 4);
      rect("#4d5364", left + lampWidth - 6, top + 8, 4);
    }

    function flag(x, y, palette, direction = 1, broad = false) {
      const fw = w >= 450 ? (broad ? 22 : 17) : (broad ? 15 : 12);
      const fh = broad ? 8 : 6;
      const check = broad ? 4 : 3;
      rect("#1a1c29", x, y, 2, fh + 8);
      rect("#b0a18d", x, y + 1, 1, fh + 7);
      for (let col = 0; col < fw; col++) {
        const fold = col < 3 ? 1 : col > fw - 5 ? 2 : col > fw / 2 ? 1 : 0;
        const pos = x + direction * (col + 1);
        for (let row = 0; row < fh; row++) {
          const square = (Math.floor(col / check) + Math.floor(row / check)) % 2;
          const colors = palette[square];
          rect(colors[row === 0 || col === 3 ? 0 : (col === fw - 1 || row === fh - 1 ? 2 : 1)], pos, y + row + fold);
        }
      }
      rect("#d1bdd0", x, y - 1);
    }

    function banner(value, center, top, fabric, edge, text) {
      const sw = printWidth(value, 1) + 9;
      const x = Math.round(center - sw / 2);
      rect("#121927", x - 1, top, sw + 2, 8);
      rect(fabric, x, top + 1, sw, 6);
      rect(edge, x, top + 1, 2, 6);
      rect(edge, x + sw - 2, top + 1, 2, 6);
      rect(edge, x + 4, top + 7, sw - 8);
      lettering(value, x + 5, top + 2, text);
    }

    function steward(x, ground) {
      rect("#131a29", x - 3, ground - 7, 7, 7);
      rect("#252d40", x - 2, ground - 1);
      rect("#252d40", x + 1, ground - 1, 2);
      rect("#ba876a", x - 1, ground - 8, 3, 2);
      rect("#343239", x, ground - 9, 2);
      rect("#91a128", x - 2, ground - 6, 5, 4);
      rect("#e4e748", x - 1, ground - 6, 3, 4);
      rect("#f8e5a0", x - 2, ground - 4, 5);
      rect("#b1983e", x + 2, ground - 6);
    }

    ctx.save();
    rect("#101526", 0, 0, w, h);
    rect("#161c32", 0, roof - 7, w, 7);
    rect("#1c243b", 0, roof - 3, w, 3);
    for (let x = 9; x < w - 5; x += 5 + Math.floor(random() * 13)) {
      const y = Math.floor(random() * Math.max(1, roof - 4));
      rect(pick(["#2b3552", "#384760", "#6a6b78"]), x, y);
    }
    for (const fraction of [0.105, 0.752, 0.934]) floodlights(Math.round(w * fraction));

    rect("#293448", 0, roof - 2, w, 2);
    rect("#505a69", 0, roof, w);
    rect("#343f53", 0, roof + 1, w, 4);
    rect("#171e32", 0, roof + 5, w, 3);
    for (let x = -7; x < w; x += Math.max(19, Math.round(w / 14))) {
      rect("#252c41", x, roof + 1, 7, 4);
      rect("#5c6473", x + 1, roof + 1, 2);
      rect("#4a5266", x + 3, roof + 2, 2);
      rect("#4a5266", x + 5, roof + 3, 2);
      rect("#657180", x + 7, roof + 4, 2);
      rect("#303c53", x + 7, roof + 7, 2, Math.max(1, tierBreak - roof - 2));
    }
    rect("#707882", 0, roof + 4, w);
    rect("#222941", 0, backRow, w, frontRail - backRow);
    rect("#322840", awayStart, backRow, w - awayStart, frontRail - backRow);

    const terraceRows = new Set();
    for (let y = backRow + 2; y < tierBreak - 1; y += 4) terraceRows.add(y);
    for (let y = tierBreak + (h < 60 ? 3 : 4); y < frontRail; y += 4) terraceRows.add(y);
    for (const y of terraceRows) {
      const depth = (y - backRow) / Math.max(1, frontRail - backRow);
      const isFront = depth > 0.58;
      const spacing = isFront ? 4 : 3;
      rect(isFront ? "#34364b" : "#292f46", 0, y + 1, w);
      rect(isFront ? "#543744" : "#492e46", awayStart, y + 1, w - awayStart);
      for (let x = 1 + Math.round(random() * 2); x < w; x += spacing + Math.floor(random() * 2)) {
        const px = x + Math.floor(random() * 2);
        if (random() < 0.09 || fitsAisle(px, depth)) continue;
        const isAway = px >= awayStart + 2;
        const near = Math.sin((px / w) * 17 + depth * 2) > 0.18;
        const homeColors = random() < (near ? 0.7 : 0.47) ? goldShirts : darkShirts;
        const [shadow, shirt, lit] = pick(isAway ? awayShirts : homeColors);
        rect(shadow, px - 1, y - 1, isFront ? 4 : 3, isFront ? 3 : 2);
        rect(shirt, px, y);
        if (isFront) {
          rect(shirt, px, y - 1, 2);
          rect(lit, px - 1, y);
        }
        rect(pick(skinTones), px, y - 2);
        if (isFront && random() < 0.38) rect(pick(skinTones), px + 1, y - 2);
        if (random() < 0.12) rect(lit, px - 1, y - 3);
        if (random() < 0.025) {
          rect(lit, px - 2, y - 4, 3);
          rect("#e5b47f", px - 2, y - 3);
        }
      }
    }

    for (let y = backRow; y < frontRail; y++) {
      const depth = (y - backRow) / Math.max(1, frontRail - backRow);
      const stair = (y - backRow) % 3;
      for (const at of aislePositions) {
        const sw = aisleWidth(depth);
        const x = Math.round(aisleCenter(at, depth) - sw / 2);
        const thread = ["#495069", "#373d55", "#292e45"];
        rect("#161d31", x - 1, y, sw + 2);
        rect(thread[stair], x, y, sw);
        rect(stair === 0 ? "#888487" : "#4a4657", x + 1, y);
        rect("#182035", x + sw - 1, y);
        if (stair === 0) rect("#696477", x + 2, y, Math.max(1, sw - 4));
      }
    }

    rect("#191d2d", 0, tierBreak, w, 4);
    rect("#616078", 0, tierBreak, w);
    rect("#353a51", 0, tierBreak + 2, w);
    for (const at of aislePositions) {
      const x = Math.round(aisleCenter(at, 0.51));
      rect("#151b29", x - 4, tierBreak - 1, 9, 6);
      rect("#555064", x - 3, tierBreak - 1, 7);
      rect("#50485a", x - 3, tierBreak, 1, 3);
      rect("#726072", x - 2, tierBreak + 4, 5);
    }

    const goldFlag = [["#fff48f", "#e6aa37", "#966229"], ["#7484a9", "#333e69", "#182340"]];
    const redFlag = [["#ffe2ae", "#deb594", "#ac7e73"], ["#ff9773", "#db5a56", "#8d3647"]];
    flag(Math.round(w * 0.274), backRow + 1, goldFlag, 1, true);
    flag(Math.round(w * 0.693), frontRail - 13, goldFlag, -1);
    flag(Math.round(w * 0.92), tierBreak + 1, redFlag, -1, true);
    if (w > 430) flag(Math.round(w * 0.117), frontRail - 12, goldFlag);

    banner("RIVERSIDE", w * 0.501, tierBreak - 3, "#172849", "#b89246", "#f6d473");
    if (w > 370) {
      banner("ONE CLUB", w * 0.082, tierBreak - 3, "#80602c", "#d1a047", "#fff0af");
      banner("AWAY END", w * 0.907, tierBreak - 3, "#542c46", "#a95e60", "#f7b091");
    }

    rect("#171d2a", 0, frontRail, w, boardTop - frontRail);
    rect("#777383", 0, frontRail, w);
    rect("#32384c", 0, frontRail + 2, w);
    for (let x = 3; x < w; x += 12) {
      rect("#53576b", x, frontRail, 1, 3);
      rect("#7c7376", x, frontRail + 2);
    }
    steward(Math.round(w * 0.194), boardTop + 1);
    steward(Math.round(w * 0.77), boardTop + 1);
    if (w > 440) steward(Math.round(w * 0.954), boardTop + 1);

    const adverts = w > 440
      ? [["TOUCHLINE", "#25518c", "#9dbbf1"], ["PLAY SMART", "#d4a231", "#251f29"], [w >= 590 ? "READ THE GAME" : "THINK AHEAD", "#252938", "#f7df99"], ["ONE MORE", "#a34751", "#ffdbc5"], ["TOUCHLINE", "#25518c", "#c1dbff"]]
      : [["TOUCHLINE", "#25518c", "#b7cef1"], ["PLAY SMART", "#d4a231", "#251f29"], ["STAY WIDE", "#252938", "#f7df99"], ["ONE MORE", "#a34751", "#ffdbc5"]];
    rect("#171d28", 0, boardTop - 1, w, h - boardTop + 1);
    adverts.forEach(([value, field, ink], index) => {
      const left = Math.floor(w * index / adverts.length);
      const panelWidth = Math.floor(w * (index + 1) / adverts.length) - left;
      rect(field, left + 1, boardTop + 1, panelWidth - 2, boardHeight - 1);
      rect("#6b6977", left + 1, boardTop, panelWidth - 2);
      rect("#222633", left + 1, boardTop + boardHeight - 1, panelWidth - 2);
      for (let x = left + 3; x < left + panelWidth - 2; x += 4) {
        rect(ink, x, boardTop + 1);
      }
      const scale = boardHeight >= 13 && printWidth(value, 2) + 16 <= panelWidth ? 2 : 1;
      const textX = Math.floor(left + (panelWidth - printWidth(value, scale)) / 2);
      const textY = boardTop + Math.floor((boardHeight - 5 * scale) / 2) + 1;
      lettering(value, textX, textY, ink, scale);
      if (textX - left >= 10) {
        for (let y = 0; y < 5; y++) {
          const bend = 2 - Math.abs(y - 2);
          rect(ink, left + 4 + bend, boardTop + 3 + y);
          rect(ink, left + panelWidth - 5 - bend, boardTop + 3 + y);
        }
      }
    });
    rect("#5c5c66", 0, h - 3, w);
    rect("#1b212b", 0, h - 2, w, 2);
    ctx.restore();
  }

  window.paintStadium = paintStadium;
})();
