const $ = (selector) => document.querySelector(selector);
const dialog = $("#dialog");
const grid = $("#grid");
const levels = ["简单", "家常", "进阶"];
const sprites = {
  egg: [
    "......####......",
    "....##wwww##....",
    "...#wwwwwwww#...",
    "..#wwwwwwwww#...",
    ".#wwwwoooowww#..",
    ".#wwwoYYyYowww#.",
    "#wwwoYyyYYyowww#",
    "#wwwoYYYYYYowww#",
    "#wwwoyYYYYyowww#",
    "#wwwwooooowwwwb#",
    ".#wwwwwwwwwwwb#.",
    "..##wwwwwwbbb#..",
    "....##bbbbb##...",
    "......#####.....",
  ],
  heart: [
    "..###...###..",
    ".#rrr#.#rrr#.",
    "#rwwrr#rrrrr#",
    "#rwrrrrrrrrr#",
    "#rrrrrrrrrrd#",
    ".#rrrrrrrrd#.",
    "..#rrrrrrd#..",
    "...#rrrrd#...",
    "....#rrd#....",
    ".....#d#.....",
    "......#......",
  ],
  book: [
    ".####...####.",
    "#yyyy#.#yyyy#",
    "#ywwwy#ywwwy#",
    "#ywyyw#wyywy#",
    "#ywwwy#ywwwy#",
    "#ywyyw#wyywy#",
    "#ywwwy#ywwwy#",
    "#yyyyy#yyyyy#",
    "#ooooo#ooooo#",
    ".###########.",
  ],
  dice: [
    "....#####....",
    "..##wwwww##..",
    ".#www##wwww#.",
    "#wwwwwwwwwww#",
    "#w##wwwww##w#",
    "#www#####www#",
    "#b##wwwww##b#",
    "#bwwww#wwwwb#",
    "#bw#wwwww#wb#",
    "#bwwww#wwwwb#",
    ".#b#wwwww#b#.",
    "..##bbbbb##..",
    "....#####....",
  ],
  search: [
    "..#####....",
    ".##...##...",
    "##.....##..",
    "#.......#..",
    "#.......#..",
    "#.......#..",
    "##.....##..",
    ".##...###..",
    "..#####.##.",
    ".........##",
    "..........#",
  ],
  sort: [
    "..#...######.",
    ".###.........",
    "#####.####...",
    "..#..........",
    "..#...##.....",
    "..#..........",
    "..#...#......",
  ],
  time: [
    "...#####...",
    "..#.....#..",
    ".#...#...#.",
    "#....#....#",
    "#....#....#",
    "#....###..#",
    "#.........#",
    "#.........#",
    ".#.......#.",
    "..#.....#..",
    "...#####...",
  ],
  star: ["...#...", "..#Y#..", "..#Y#..", "##YYY##", ".#YYY#.", "..#Y#..", "...#..."],
  全部: [
    ".............",
    "...#######...",
    "..#wwwwwww#..",
    ".#wwwwwwwww#.",
    "#wwwwwwwwwww#",
    "#############",
    "#bbbbbbbbbbb#",
    ".#aaaaaaaaa#.",
    "..#bbbbbbb#..",
    "...#######...",
    "....#bbb#....",
    "....#####....",
  ],
  荤菜: [
    "......####...",
    ".....#rrrr#..",
    "....#rwwrrr#.",
    "...#rrwrrrrr#",
    "...#rrrrrrrd#",
    "...#rrrrrrd#.",
    "....#rddd##..",
    "...#w####....",
    ".##w#........",
    "#ww#.........",
    ".#w#.........",
    "..#..........",
  ],
  素菜: [
    "......#####..",
    "....##lllg#..",
    "...#lllgll#..",
    ".##llglglg##.",
    "#lllgllglgl#.",
    "#lgllglgggg#.",
    ".#glglgggg#..",
    "..#glgggg#...",
    "...##gg##....",
    "...#gg#......",
    "..#ww#.......",
    "...##........",
  ],
  蛋类: [
    "....####....",
    "...#wwww#...",
    "..#wwwwww#..",
    "..#wwwwww#..",
    ".#wwwwwyyw#.",
    ".#wwwwyyoo#.",
    "#wwwwyyyyo#.",
    "#wwwbyyyyo#.",
    "#wwbbbyyo#..",
    ".#bbbbbb#...",
    "..######....",
  ],
  主食: [
    "..#..#..#....",
    "...#..#..#...",
    "..#..#..#....",
    "...######....",
    "..#wwwwww#...",
    ".#wwbwwwww#..",
    "#wwwwwwwbww#.",
    "############.",
    "#aaaaaaaaaa#.",
    ".#bbbbbbbb#..",
    "..########...",
    "...#wwww#....",
    "...######....",
  ],
  汤羹: [
    "....#...#....",
    "...#...#.....",
    "....#...#...#",
    "...........#.",
    "..#########..",
    ".#yylYyylYy#.",
    "#YYYYrrYYYYY#",
    "#############",
    "#wwbbbbbbbww#",
    ".#wwwwwwwww#.",
    "..#########..",
    "....#####....",
  ],
};
const ink = {
  "#": "#442c24",
  w: "#fffef3",
  b: "#eddac0",
  a: "#72acc4",
  Y: "#ffbe27",
  y: "#ffe587",
  o: "#e17b14",
  r: "#ff6255",
  d: "#db3927",
  l: "#9fdb54",
  g: "#57a238",
};
function icon(name, style = "") {
  const lines = sprites[name];
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(...lines.map((line) => line.length));
  canvas.height = lines.length;
  const pen = canvas.getContext("2d");
  lines.forEach((line, y) =>
    [...line].forEach((c, x) => {
      if (c === ".") return;
      pen.fillStyle = style === "empty" && c !== "#" ? "#fffdf3" : ink[c];
      pen.fillRect(x, y, 1, 1);
    }),
  );
  return '<img class="icon" alt="" src="' + canvas.toDataURL() + '">';
}
const icons = Object.fromEntries(Object.keys(sprites).map((key) => [key, icon(key)]));
icons.empty = icon("heart", "empty");
document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = icons[el.dataset.icon]));
const clean = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const storageKey = "xiaozhao-v1";
const read = () => JSON.parse(localStorage.getItem(storageKey) || '{"recipes":[],"hearts":[]}');
let data = { recipes: [], hearts: [] },
  category = "全部",
  favorites = false,
  noteTimer;
function notify(text) {
  $("#toast").textContent = text;
  $("#toast").classList.add("visible");
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => $("#toast").classList.remove("visible"), 2400);
}
try {
  data = read();
} catch {
  notify("无法读取本地菜谱，请检查浏览器存储设置");
}
function save(update) {
  try {
    const next = read();
    update(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
    data = next;
    return true;
  } catch {
    alert("保存失败，请检查浏览器是否允许本地存储，以及剩余空间是否充足。");
    return false;
  }
}
window.onstorage = (e) => {
  if (e.key === storageKey) {
    data = read();
    render();
  }
};
function allRecipes() {
  const changed = new Map(data.recipes.map((item) => [item.id, item]));
  return [...data.recipes.filter((r) => !/^\d+$/.test(r.id)), ...initial.map((r) => changed.get(r.id) || r)];
}
function visible() {
  const query = $("#query").value.trim().toLowerCase();
  const list = allRecipes().filter(
    (r) =>
      (!favorites || data.hearts.includes(r.id)) &&
      (category === "全部" || r.category === category) &&
      [r.name, ...r.materials].some((s) => s.toLowerCase().includes(query)),
  );
  if ($("#sort").selectedIndex === 1) list.sort((a, b) => a.time - b.time);
  if ($("#sort").selectedIndex === 2) list.sort((a, b) => levels.indexOf(a.level) - levels.indexOf(b.level));
  return list;
}
function plate(picture) {
  return (
    '<span class="plate" style="background-position:' +
    ((picture % 4) * 100) / 3 +
    "% " +
    Math.floor(picture / 4) * 50 +
    '%"></span>'
  );
}
function meta(recipe) {
  return (
    '<span class="meta">' +
    icons.time +
    recipe.time +
    ' 分钟<i></i><span class="bars l' +
    levels.indexOf(recipe.level) +
    '"><b></b><b></b><b></b></span>' +
    recipe.level +
    "</span>"
  );
}
function heart(recipe) {
  const active = data.hearts.includes(recipe.id);
  return (
    '<button class="like" data-like="' +
    recipe.id +
    '" aria-label="' +
    (active ? "取消收藏" : "收藏") +
    clean(recipe.name) +
    '" aria-pressed="' +
    active +
    '">' +
    (active ? icons.heart : icons.empty) +
    "</button>"
  );
}
function toggle(recipe) {
  const active = data.hearts.includes(recipe.id);
  if (
    save((d) => {
      d.hearts = d.hearts.filter((id) => id !== recipe.id);
      if (!active) d.hearts.push(recipe.id);
    })
  ) {
    render();
    if (dialog.open) {
      dialog.querySelector(".like").outerHTML = heart(recipe);
      dialog.querySelector(".like").onclick = () => toggle(recipe);
    }
    const button = (dialog.open ? dialog : grid).querySelector('[data-like="' + recipe.id + '"]');
    button?.focus({ preventScroll: true });
  }
}
$("#filters").innerHTML = categories.map((c) => "<button>" + icons[c] + c + "</button>").join("");
function render() {
  $("#library").ariaPressed = String(!favorites);
  $("#favorites").ariaPressed = String(favorites);
  for (const b of $("#filters").children) b.ariaPressed = String(b.textContent === category);
  const list = visible();
  $("#random").disabled = !list.length;
  grid.innerHTML = list
    .map(
      (r) => `
    <article class="card tone${r.picture % 8}">
      <button class="view" data-view="${r.id}">
        <span class="picture">${plate(r.picture)}</span>
        <span class="cardbody"><strong>${clean(r.name)}</strong>${meta(r)}<span class="play"></span></span>
      </button>${heart(r)}
    </article>`,
    )
    .join("");
  if (!list.length) {
    const noHearts = favorites && !data.hearts.length;
    grid.innerHTML =
      '<div class="blank">' +
      (noHearts ? "还没有收藏，点菜品右上角的爱心就能收藏。" : "没有找到符合条件的菜谱。") +
      '<button class="raised" id="reset">查看全部菜谱</button></div>';
    $("#reset").onclick = () => tab(false);
  }
}
function tab(fav) {
  category = "全部";
  favorites = fav;
  $("#query").value = "";
  $("#sort").selectedIndex = 0;
  render();
}
$("#home").onclick = $("#library").onclick = () => tab(false);
$("#favorites").onclick = () => tab(true);
$("#filters").onclick = (e) => {
  const button = e.target.closest("button");
  if (button) {
    category = button.textContent;
    render();
  }
};
$("#query").oninput = render;
$("#sort").onchange = render;
$("#random").onclick = () => {
  const list = visible();
  if (list.length) details(list[Math.floor(Math.random() * list.length)]);
};
grid.onclick = (e) => {
  const btn = e.target.closest("[data-view],[data-like]");
  if (!btn) return;
  const r = allRecipes().find((item) => item.id === (btn.dataset.view ?? btn.dataset.like));
  if (btn.hasAttribute("data-like")) toggle(r);
  else details(r);
};
function showPanel(html, mode) {
  stopMovie();
  dialog.className = mode;
  dialog.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector(".close").onclick = () => dialog.close();
}
dialog.onclose = () => stopMovie();
dialog.onclick = (e) => {
  if (e.target === dialog && dialog.className === "detail") {
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
      dialog.close();
  }
};
const closeButton = '<button class="close" aria-label="关闭">×</button>';
function details(recipe) {
  const { name, steps, materials, servings, picture } = recipe;
  showPanel(
    `<div class="toolbar">
    <h2 id="heading">${clean(name)}</h2><button id="edit">编辑</button>${heart(recipe)}${closeButton}</div>
    <div class="inside">
      <div class="left">
        <div class="movie tone${picture % 8}"><canvas width="240" height="130" aria-label="烹饪步骤动画"></canvas><div class="finished">${plate(picture)}</div></div>
        <div class="controls"><button id="prev">上一步</button><button id="pause"></button><button id="next">下一步</button></div>
        <div id="current" aria-live="polite"></div>
      </div>
      <div class="right">
        <section><div class="sectionTitle"><h3>所需材料</h3>${meta(recipe)} · ${servings} 人份</div>
        <div class="ingredients">${materials
          .map((line) => {
            const [item, ...rest] = line.split(/\s+/);
            return (
              '<label><input type="checkbox">' +
              clean(item) +
              "<span>" +
              clean(rest.join(" ")) +
              "</span></label>"
            );
          })
          .join("")}</div></section>
        <h3>烹饪步骤</h3><div id="steps">${steps
          .map(
            (s, index) => `
          <button><b>${index + 1}</b>${clean(s[1])}<small>${clean(s[2])}</small></button>`,
          )
          .join("")}</div>
      </div>
    </div>`,
    "detail",
  );
  dialog.querySelector(".like").onclick = () => toggle(recipe);
  $("#edit").onclick = () => editor(recipe);
  let index = 0;
  function select(num) {
    index = num;
    const step = steps[index];
    [...$("#steps").children].forEach((el, i) => (el.ariaPressed = String(i === index)));
    $("#prev").disabled = index === 0;
    $("#next").textContent = index === steps.length - 1 ? "完成" : "下一步";
    $("#current").innerHTML =
      `<div class="stepcount">第 ${index + 1} / ${steps.length} 步</div><h3>${clean(step[1])}</h3><span>${clean(step[2])}</span><p>${clean(step[3])}</p>`;
    startMovie(step, recipe);
  }
  [...$("#steps").children].forEach(
    (el, i) =>
      (el.onclick = () => {
        select(i);
        dialog.scrollTop = 0;
      }),
  );
  $("#prev").onclick = () => select(index - 1);
  $("#next").onclick = () => (index === steps.length - 1 ? dialog.close() : select(index + 1));
  select(0);
}
const options = (list, value) =>
  list.map((v) => "<option " + (v === value ? "selected" : "") + ">" + v + "</option>").join("");
function stepRow(step = ["切配", "", "", ""]) {
  return `<fieldset>
    <div class="fields"><label>动作<select aria-label="动画动作">${options(actions, step[0])}</select></label>
    <label>步骤名称<input required maxlength="25" placeholder="如 炒出番茄汁" value="${clean(step[1])}"></label>
    <label>火候与时间<input required maxlength="24" placeholder="中火 2分钟" value="${clean(step[2])}"></label>
    <button class="remove" aria-label="移除这一步" type="button">×</button></div>
    <textarea aria-label="具体做法" rows="2" required placeholder="具体做法和熟度提示">${clean(step[3])}</textarea></fieldset>`;
}
function editor(old) {
  const r = old || {
    name: "",
    category: "荤菜",
    level: "简单",
    time: 15,
    servings: 2,
    picture: 0,
    materials: [],
    steps: [undefined],
  };
  const own = old && !/^\d+$/.test(old.id);
  showPanel(
    `<div class="toolbar"><h2 id="heading">${old ? "编辑" : "添加"}菜谱</h2>${closeButton}</div>
  <form><label>菜名<input required maxlength="28" name="dish" value="${clean(r.name)}" placeholder="输入菜名"></label>
  <div class="fields basics">
  <label>分类<select name="category">${options(categories.slice(1), r.category)}</select></label>
  <label>难度<select name="level">${options(levels, r.level)}</select></label>
  <label>用时（分钟）<input name="time" required type="number" min="1" max="9999" value="${r.time}"></label>
  <label>人数<input name="servings" required type="number" min="1" max="99" value="${r.servings}"></label></div>
  <details><summary>选择菜品插画</summary>
  <div class="gallery">${initial.map((item) => `<label><input type="radio" aria-label="${item.name}" name="picture" value="${item.picture}" ${item.picture === r.picture ? "checked" : ""}>${plate(item.picture)}</label>`).join("")}</div></details>
  <label>所需材料（每行一种，食材和用量用空格隔开）<textarea required rows="4" name="materials" placeholder="番茄 2个&#10;鸡蛋 3个">${clean(r.materials.join("\n"))}</textarea></label>
  <h3>烹饪步骤</h3><div id="rows">${r.steps.map(stepRow).join("")}</div>
  <button type="button" class="outline" id="more">＋ 添加步骤</button>
  <div class="actions">${own ? '<button type="button" id="delete">删除菜谱</button>' : ""}<button type="button" id="cancel">取消</button><button class="raised">保存菜谱</button></div></form>`,
    "editor",
  );
  const form = dialog.querySelector("form");
  const rows = $("#rows");
  $("#more").onclick = () => {
    rows.insertAdjacentHTML("beforeend", stepRow(["翻炒", "", "", ""]));
    rows.lastElementChild.querySelector("input").focus();
  };
  rows.onclick = (e) => {
    if (e.target.matches(".remove") && rows.children.length > 1) e.target.closest("fieldset").remove();
  };
  $("#cancel").onclick = dialog.querySelector(".close").onclick = () => (old ? details(old) : dialog.close());
  if (own)
    $("#delete").onclick = () => {
      if (
        confirm("确定删除「" + r.name + "」吗？") &&
        save((d) => {
          d.recipes = d.recipes.filter((item) => item.id !== r.id);
          d.hearts = d.hearts.filter((id) => id !== r.id);
        })
      ) {
        dialog.close();
        render();
        notify("已删除菜谱");
      }
    };
  form.oninput = (e) => e.target.setCustomValidity("");
  form.onsubmit = (e) => {
    e.preventDefault();
    for (const field of form.querySelectorAll("[required]")) {
      if (!field.value.trim()) {
        field.setCustomValidity("请填写内容");
        field.reportValidity();
        return;
      }
    }
    const fields = new FormData(form);
    const steps = [...rows.children].map((row) => {
      const values = [...row.querySelectorAll("select,input,textarea")].map((el) => el.value.trim());
      const original = r.steps.find((step) => step && step[1] === values[1] && step[3] === values[3]);
      return [...values, original?.[4] || ""];
    });
    const entry = {
      id: old?.id ?? "custom-" + Date.now(),
      name: fields.get("dish").trim(),
      category: fields.get("category"),
      time: Number(fields.get("time")),
      level: fields.get("level"),
      picture: Number(fields.get("picture")),
      servings: Number(fields.get("servings")),
      materials: fields
        .get("materials")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      steps,
    };
    if (
      save((d) => {
        d.recipes = [entry, ...d.recipes.filter((item) => item.id !== entry.id)];
      })
    ) {
      tab(false);
      details(entry);
    }
  };
}
$("#add").onclick = () => editor();
render();
