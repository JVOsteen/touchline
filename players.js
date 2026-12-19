(() => {
  const digits = [
    ["111", "101", "101", "101", "111"],
    ["010", "110", "010", "010", "111"],
    ["111", "001", "111", "100", "111"],
    ["111", "001", "111", "001", "111"],
    ["101", "101", "111", "001", "001"],
    ["111", "100", "111", "001", "111"],
    ["111", "100", "111", "101", "111"],
    ["111", "001", "010", "010", "010"],
    ["111", "101", "111", "101", "111"],
    ["111", "101", "111", "001", "111"]
  ];

  const shirts = {
    home: {
      l: "#fff1a3", y: "#f6c24a", c: "#e5a737", d: "#b67b27",
      k: "#576483", m: "#343e60", n: "#242a48",
      i: "#f1c755", f: "#424d70", g: "#252e4f",
      ink: "#392f33"
    },
    away: {
      l: "#ffb38d", y: "#ed735d", c: "#d45552", d: "#a53a45",
      k: "#fff2dc", m: "#e4ddd5", n: "#a7a6b7",
      i: "#ed846c", f: "#e7e0d9", g: "#a19aab",
      ink: "#fff2df"
    },
    keeper: {
      l: "#b6ffef", y: "#56d9ce", c: "#36b4b6", d: "#248285",
      k: "#4c8094", m: "#2a5167", n: "#233d53",
      i: "#79edd9", f: "#438b91", g: "#2a616d",
      ink: "#25374a"
    }
  };

  const skin = [
    ["#a06b53", "#d9a07a", "#f7c697"],
    ["#754838", "#ab7656", "#d9a374"],
    ["#5d4036", "#80563f", "#b27e5f"],
    ["#ae795b", "#e7ae84", "#ffceb0"],
    ["#815041", "#bf835d", "#e0a77e"]
  ];
  const hair = [
    ["#37282e", "#4c383b", "#77534b"],
    ["#583827", "#835637", "#af7947"],
    ["#78513a", "#b07b45", "#e4b35b"],
    ["#222632", "#303646", "#55556a"],
    ["#602d2e", "#914d38", "#c67656"]
  ];
  const cuts = {
    swept: [
      "..ooo....",
      ".oqhhoo..",
      "oqhhrhho.",
      "ohhrrsso.",
      ".orrseso.",
      ".obseso..",
      "..obso...",
      "...bo...."
    ],
    cropped: [
      "..oooo...",
      ".oqhqhho.",
      "ohrhhrho.",
      "ohrsbsso.",
      ".obseso..",
      ".obseso..",
      "..obso...",
      "...bo...."
    ],
    coils: [
      ".oo.oo...",
      "oqhorrho.",
      "oqhqhhho.",
      "ohhrrsso.",
      ".orrseso.",
      ".obseso..",
      "..obso...",
      "...bo...."
    ],
    parted: [
      "...ooo...",
      "..oqhhoo.",
      ".oqhhhho.",
      "ohqrrbso.",
      "ohrbseso.",
      ".orbeso..",
      "..obso...",
      "...bo...."
    ],
    fade: [
      "..ooo....",
      ".oqhho...",
      ".ohrrho..",
      ".orbbsso.",
      ".obseso..",
      ".obseso..",
      "..obso...",
      "...bo...."
    ]
  };
  const appearances = [
    [0, 1, cuts.swept], [2, 3, cuts.coils], [3, 2, cuts.parted],
    [1, 0, cuts.cropped], [4, 1, cuts.fade], [0, 4, cuts.swept],
    [2, 0, cuts.fade], [1, 3, cuts.parted], [3, 0, cuts.cropped],
    [4, 2, cuts.coils]
  ];

  const shirt = [
    "....obso.....",
    "..ooldoooo...",
    ".olyylyydyo..",
    ".olyyyyyydyo.",
    ".odyyyyyydco.",
    "..oyyyyyydo..",
    "..olyyyyydo..",
    "..oyyyyyydo..",
    "..odcyyydyo..",
    "...ooooooo..."
  ];
  const poses = [
    {
      bodyX: 0,
      bodyY: -19,
      legs: [
        "....ooooooo....",
        "...okmkmmnno...",
        "...omkmmmnnno..",
        "...ommmomnnno..",
        "...oiko..onno..",
        "...oifo..oigo..",
        "...ofgo..ofgo..",
        "...ofgo..ofgo..",
        "..ozvvo..ogvo..",
        ".ozzvvo..ovzzo.",
        ".ottto....otto."
      ],
      trailingArm: ["..oo.", ".oly.", ".oyd.", ".odd.", ".obs.", ".osb.", "..oo."],
      trailingX: -7,
      trailingY: -17,
      leadingArm: ["oo...", "ydo..", "ddo..", ".abo.", ".abeo", "..oo."],
      leadingX: 4,
      leadingY: -17
    },
    {
      bodyX: 1,
      bodyY: -18,
      legs: [
        "....oooooooo....",
        "...okmmmnmno....",
        "..ommnmmnnno....",
        "..omnooommno....",
        ".oggo....onno...",
        ".ofo......oigo..",
        ".ozvo......ofgo.",
        "..ooto......ogvo",
        "...........ovzzo",
        "...........ottto"
      ],
      trailingArm: ["..oo..", ".olyo.", "oydo..", "odo...", "oabo..", ".osbo.", "..oo.."],
      trailingX: -8,
      trailingY: -16,
      leadingArm: ["oo....", "ydo.oo", "odoabo", ".obbo.", "..oo.."],
      leadingX: 3,
      leadingY: -16
    },
    {
      bodyX: 0,
      bodyY: -19,
      legs: [
        ".....ooooooo....",
        "....okmkmmnno...",
        "...ommmnnnnno...",
        "...okmooonnno...",
        "...oigo..oomno..",
        "..oiffo....oio..",
        "..ofgo......ogoo",
        "..ogvo.....ozvoo",
        ".ovzzo.....otto.",
        ".ottto.........."
      ],
      trailingArm: ["...oo.", ".oody.", "oadyo.", ".obo..", "..o..."],
      trailingX: -8,
      trailingY: -16,
      leadingArm: [".oo...", "oydo..", "oydo..", ".oddo.", "..abo.", "..abo.", "...oo."],
      leadingX: 3,
      leadingY: -17
    }
  ];

  function paintPlayer(ctx, team, number, frame, facing, variant) {
    const direction = facing === -1 ? -1 : 1;
    const pose = poses[frame] || poses[0];
    const appearance = Math.abs(Math.trunc(variant)) % appearances.length || 0;
    const [skinTone, hairTone, cut] = appearances[appearance];
    const [b, s, e] = skin[skinTone];
    const [r, h, q] = hair[hairTone];
    const kit = Object.hasOwn(shirts, team) ? shirts[team] : shirts.home;
    const colors = {
      ...kit, b, s, e, r, h, q,
      a: team === "keeper" ? "#dbf9e9" : s,
      o: "#161c2b", v: "#353c52", z: "#747786", t: "#222330"
    };

    function sprite(rows, x, y) {
      for (let row = 0; row < rows.length; row++) {
        const pixels = rows[row];
        for (let col = 0; col < pixels.length;) {
          const color = colors[pixels[col]];
          let end = col + 1;
          while (pixels[end] === pixels[col]) end++;
          if (color) {
            ctx.fillStyle = color;
            const left = direction === 1 ? x + col : -(x + end);
            ctx.fillRect(left, y + row, end - col, 1);
          }
          col = end;
        }
      }
    }

    ctx.save();
    sprite(pose.legs, -8, -pose.legs.length);
    sprite(pose.trailingArm, pose.trailingX, pose.trailingY);
    sprite(pose.leadingArm, pose.leadingX, pose.leadingY);
    sprite(shirt, pose.bodyX - 6, pose.bodyY);

    if (Number.isFinite(number)) {
      const shirtNumber = String(Math.abs(Math.trunc(number)) % 100);
      const numberWidth = shirtNumber.length * 4 - 1;
      const rightwardLeft = pose.bodyX - (numberWidth - 1) / 2;
      const left = direction === 1 ? rightwardLeft : -rightwardLeft - numberWidth;
      ctx.fillStyle = kit.ink;
      for (let index = 0; index < shirtNumber.length; index++) {
        const glyph = digits[Number(shirtNumber[index])];
        for (let row = 0; row < glyph.length; row++) {
          for (let col = 0; col < glyph[row].length; col++) {
            if (glyph[row][col] === "1") ctx.fillRect(left + index * 4 + col, pose.bodyY + 3 + row, 1, 1);
          }
        }
      }
    }

    sprite(cut, pose.bodyX - 3, pose.bodyY - 7);
    ctx.restore();
  }

  window.paintPlayer = paintPlayer;
})();
