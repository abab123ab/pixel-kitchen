let movieTimer;
function stopMovie() {
  clearInterval(movieTimer);
}
const palette = {
  番茄: ["#ae2f19", "#f34c27", "#ff9960"],
  辣椒: ["#882719", "#d83c29", "#ff8050"],
  鸡蛋: ["#df8c12", "#ffcb29", "#ffed91"],
  青椒: ["#367237", "#6cae39", "#c0e856"],
  肉片: ["#944227", "#ce683c", "#ffbd88"],
  五花肉: ["#873f29", "#bb5631", "#f6a566"],
  土豆: ["#d89d36", "#f6d05b", "#fff5a3"],
  豆腐: ["#c78041", "#ffcd89", "#fff1cb"],
  蒜: ["#b9845e", "#f7dca9", "#fff4e0"],
  青菜: ["#327539", "#65b039", "#c1e457"],
  茄子: ["#542a49", "#874789", "#d391be"],
  菠萝: ["#dc7816", "#ffb320", "#ffec78"],
  酱汁: ["#682f1a", "#984525", "#cf7636"],
  米饭: ["#c3955b", "#ffe39b", "#fffceb"],
  胡萝卜: ["#c04018", "#fa751e", "#ffbe54"],
};
Object.assign(palette, { 面条: palette.土豆, 葱: palette.青菜, 肉末: palette.肉片, 青豆: palette.青椒 });
function startMovie([action, title, heat, desc, food], recipe) {
  stopMovie();
  const canvas = $(".movie canvas"),
    pen = canvas.getContext("2d");
  const done = action === "装盘";
  const dish = $(".finished");
  dish.style.display = done ? "flex" : "none";
  const outline = "#482b29",
    light = "#fff2cd",
    wood = "#bd7139";
  const inferred = Object.keys(palette).filter((key) => (title + desc).includes(key));
  const items = food ? food.split(" ") : inferred.length ? inferred : ["青椒", "鸡蛋", "番茄"];
  let ticks = 0,
    paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function rect(x, y, w, h, color) {
    pen.fillStyle = color;
    pen.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function oval(x, y, w, h, color) {
    for (let i = -h; i <= h; i++) {
      const dx = Math.round(w * Math.sqrt(1 - (i / h) ** 2));
      rect(x - dx, y + i, dx * 2 + 1, 1, color);
    }
  }
  function line(x, y, a, b, size, color) {
    const count = Math.max(1, Math.ceil(Math.hypot(x - a, y - b)));
    for (let i = 0; i <= count; i++)
      rect(x + ((a - x) * i) / count, y + ((b - y) * i) / count, size, size, color);
  }
  function piece(i, x, y, scale = 1) {
    const type = items[i % items.length],
      colors = palette[type] || palette.鸡蛋;
    const strip = ["土豆", "面条", "青椒", "葱", "青菜", "茄子", "肉片"].includes(type);
    const width = scale * (strip ? 14 : type === "米饭" ? 5 : 9),
      height = scale * (strip ? 5 : 8);
    rect(x + 1, y, width - 2, height, colors[0]);
    rect(x, y + 1, width, height - 2, colors[0]);
    rect(x + 1, y + 1, width - 2, height - 3, colors[1]);
    rect(x + 2, y + 1, width / 2, scale, colors[2]);
    if (type === "五花肉") rect(x + 1, y + height / 2, width - 2, scale, colors[2]);
    if (type === "番茄") rect(x + width * 0.68, y + height / 2, scale, scale, "#ffcd51");
  }
  function counter() {
    rect(0, 0, 240, 130, "#ffedcf");
    for (let x = 0; x <= 240; x += 30) rect(x, 0, 1, 90, "#efceb4");
    for (let y = 7; y < 90; y += 30) rect(0, y, 240, 1, "#efceb4");
    rect(0, 83, 240, 47, outline);
    rect(0, 85, 240, 45, "#e9a65a");
    for (let y = 86; y < 130; y += 14) {
      rect(0, y, 240, 1, wood);
      rect(0, y + 1, 240, 1, "#ffd380");
      for (let x = 0; x < 260; x += 41) rect(x + (y % 12), y + 6, 17, 1, "#d88b4b");
    }
    rect(17, 48, 14, 36, outline);
    rect(14, 57, 20, 28, outline);
    rect(16, 59, 16, 24, "#973e21");
    rect(19, 50, 10, 8, "#eed4a5");
    rect(16, 43, 16, 7, outline);
    rect(18, 44, 12, 4, "#d84924");
    rect(16, 65, 16, 11, "#ffe9b0");
    rect(20, 67, 7, 7, "#d94d2a");
    rect(18, 59, 2, 5, "#ffae59");
    oval(43, 78, 10, 8, outline);
    oval(43, 78, 8, 6, "#fff4df");
    rect(42, 67, 3, 6, "#eec299");
    for (let i = 0; i < 7; i++) {
      const x = 211 + Math.sin(i * 3) * 13;
      line(211, 69, x, 35 + i * 4, 2, "#427033");
      oval(x, 35 + i * 4, 6, 8, "#638932");
      oval(x - 2, 33 + i * 4, 4, 5, "#98c446");
    }
    rect(198, 65, 26, 20, outline);
    rect(200, 66, 22, 17, "#b66031");
    rect(196, 62, 30, 8, outline);
    rect(198, 64, 26, 4, "#ee9050");
    rect(202, 70, 11, 11, "#e58649");
  }
  function prep(t) {
    oval(118, 109, 75, 9, "#b66c3b");
    rect(44, 74, 150, 37, outline);
    rect(46, 76, 146, 33, "#b36433");
    rect(46, 75, 146, 28, "#ffca7d");
    rect(49, 77, 139, 2, "#ffe2a0");
    for (let i = 0; i < 8; i++) rect(51 + 18 * i, 96 - (i % 3) * 6, 9, 1, "#e8a255");
    const beat = t % 10,
      offset = (Math.floor(t / 10) % 4) * 6,
      lift = beat < 7 ? Math.sin((beat * Math.PI) / 7) * 27 : 0;
    for (let i = 0; i < 8; i++) piece(i, 60 + (i % 4) * 12, 77 + Math.floor(i / 4) * 9, 1.2);
    for (let i = 0; i < 4; i++) piece(i, 110 + i * 10, 75, 1.6);
    const x = 102 + offset,
      y = 45 - lift;
    rect(x + 36, y, 37, 10, outline);
    rect(x + 37, y + 2, 34, 6, "#9e5029");
    rect(x + 56, y + 3, 3, 3, "#ffd394");
    rect(x, y - 3, 41, 38, outline);
    rect(x + 2, y - 1, 37, 33, "#b1c4cf");
    rect(x + 2, y + 27, 37, 5, "#f7fcf9");
    line(x + 5, y + 18, x + 20, y + 3, 3, "#e3edf0");
    rect(x + 5, y + 2, 4, 4, outline);
    if (beat >= 7) {
      rect(x - 8, 68, 3, 6, "#f6a227");
      rect(x - 14, 74, 6, 2, "#f6a227");
    }
  }
  function mix(t) {
    const dx = Math.cos(t * 0.33) * 26;
    oval(120, 111, 51, 7, "#b36937");
    for (let i = 0; i < 33; i++) {
      const w = 53 - Math.round((i * i) / 46);
      rect(120 - w, 76 + i, w * 2, 1, outline);
      rect(122 - w, 76 + i, w * 2 - 4, 1, i < 26 ? "#8ec5cf" : "#54879c");
    }
    oval(120, 74, 53, 16, outline);
    oval(120, 74, 50, 14, "#fffcdf");
    oval(120, 76, 45, 10, palette[items[0]]?.[1] || "#f9ba20");
    for (let i = 0; i < 17; i++) {
      const a = i * 2.4 + t * 0.35;
      rect(119 + Math.sin(a) * (20 + i), 75 + Math.cos(a) * 6, 5, 2, "#fff2a8");
    }
    for (let i = 0; i < 2; i++) {
      const x = 116 + dx + i * 7,
        y = 73 + Math.sin(t * 0.33) * 5;
      line(x, y, x + 30, y - 62, 5, outline);
      line(x + 1, y - 1, x + 31, y - 63, 3, wood);
    }
    rect(78, 91, 84, 3, "#fffad9");
  }
  function stove(t) {
    const high = heat.includes("大火"),
      low = heat.includes("小火");
    rect(50, 99, 136, 22, outline);
    rect(52, 101, 132, 17, "#9fb4bf");
    rect(52, 101, 132, 4, "#dbe1d7");
    oval(160, 111, 6, 6, outline);
    oval(160, 111, 4, 4, "#687783");
    rect(159, 107, 2, 4, "#fff");
    rect(61, 109, 18, 5, outline);
    rect(63, 110, 8, 2, "#fa7756");
    for (let i = 0; i < 10; i++) {
      const h = (high ? 21 : low ? 10 : 15) + Math.round(Math.sin(t + i * 2) * 3);
      const x = 83 + i * 7;
      oval(x, 100 - h / 2, 4, Math.round(h / 2), "#2377c7");
      rect(x - 2, 96 - h / 3, 5, h / 3 + 4, "#78edff");
    }
    line(167, 64, 215, 48, 10, outline);
    line(167, 66, 215, 50, 6, "#bc6736");
    line(178, 64, 213, 52, 2, "#ffbc6f");
    for (let i = 0; i < 32; i++) {
      const w = Math.round(63 * Math.sqrt(1 - (i / 34) ** 2));
      rect(116 - w, 63 + i, w * 2, 1, outline);
      if (i < 30) rect(118 - w, 63 + i, w * 2 - 4, 1, i < 21 ? "#504651" : "#353142");
    }
    oval(116, 63, 63, 16, outline);
    oval(116, 63, 61, 14, "#928184");
    oval(116, 63, 58, 12, "#332b35");
    if (action === "炖煮") oval(116, 64, 54, 10, "#d68338");
    for (let i = 0; i < 22; i++) {
      const phase = (t + i * 9) % 32;
      let x = 69 + ((i * 29) % 86),
        y = 55 + ((i * 11) % 12);
      if (action === "翻炒") {
        const f = phase / 32;
        x = 72 + f * 76;
        y -= Math.round(Math.sin(f * Math.PI) * (i % 3 === 1 ? 37 : 9));
      }
      if (action === "下锅" && i % 2 === 0) {
        y -= Math.max(0, 61 - phase * 4);
        x += (56 - y) * 0.38;
      }
      if (action === "炖煮") y += Math.sin(t * 0.45 + i) * 2;
      piece(i, x, y);
    }
    if (action === "调味") {
      const x = 89 + Math.cos(t * 0.17) * 18;
      rect(x, 9, 15, 15, outline);
      rect(x + 2, 11, 11, 11, "#c57936");
      rect(x - 6, 0, 27, 17, outline);
      rect(x - 4, 0, 23, 15, "#a34926");
      rect(x - 4, 3, 23, 8, "#ffd278");
      for (let i = 0; i < 6; i++) rect(x + 5, 25 + ((i * 6 + t * 3) % 33), 3, 4, "#8a3821");
    }
    if (action === "翻炒" || action === "下锅") {
      const x = 113 + Math.sin(t * 0.28) * 31,
        y = 56 + Math.cos(t * 0.28) * 5;
      line(x, y, x + 31, 9, 7, outline);
      line(x + 1, y, x + 32, 10, 4, "#eb9748");
      oval(x, y, 13, 7, outline);
      oval(x, y, 11, 5, "#e49040");
      rect(x - 6, y - 3, 13, 2, "#ffc674");
    }
    if (action === "炖煮") {
      for (let i = 0; i < 8; i++)
        oval(72 + ((19 * i) % 88), 58 + (i % 3) * 5, 1 + ((t + i) % 4), 1 + ((t + i) % 3), "#ffedaa");
    }
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 17; j++) {
        const rise = (j + t) % 24;
        rect(77 + i * 28 + Math.sin(rise * 0.28 + i) * 3, 44 - rise, 3, 2, "#fffdf1");
      }
  }
  function frame() {
    pen.clearRect(0, 0, 240, 130);
    if (done) {
      dish.style.transform = "translateY(" + Math.round(3 * Math.cos(ticks * 0.19)) + "px)";
      for (let i = 0; i < 5; i++) {
        const x = [35, 183, 202, 50, 170][i],
          y = [54, 35, 72, 88, 95][i];
        const r = 3 + Math.round(2 * Math.sin(ticks * 0.23 + i));
        rect(x - r, y, 2 * r + 1, 2, light);
        rect(x, y - r, 2, 2 * r + 1, light);
      }
    } else {
      counter();
      if (action === "切配") prep(ticks);
      else if (action === "搅拌") mix(ticks);
      else stove(ticks);
    }
  }
  function play() {
    stopMovie();
    $("#pause").textContent = paused ? "播放动画" : "暂停动画";
    if (!paused)
      movieTimer = setInterval(() => {
        ticks++;
        frame();
      }, 80);
  }
  $("#pause").onclick = () => {
    paused = !paused;
    play();
  };
  frame();
  play();
}
