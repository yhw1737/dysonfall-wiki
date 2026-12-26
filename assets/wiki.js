// 좁은 화면의 목록
const nav = document.getElementById("nav");
const menu = document.querySelector(".menu");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
  found.hidden = true;
});

// 차례. 제목이 둘 이상일 때만 나온다
const toc = document.querySelector(".toc");
const heads = document.querySelectorAll(".body h2[id], .body h3[id]");
if (toc && heads.length > 1) {
  for (const head of heads) {
    const link = Object.assign(document.createElement("a"), { href: `#${head.id}`, textContent: head.textContent });
    const row = document.createElement("li");
    if (head.tagName === "H3") row.className = "deep";
    row.append(link);
    toc.querySelector("ol").append(row);
  }
  toc.hidden = false;
}
for (const table of document.querySelectorAll(".body table")) {
  const box = Object.assign(document.createElement("div"), { className: "scroll" });
  table.replaceWith(box);
  box.append(table);
}

// 패치 고르기. 같은 쪽의 그 패치 글로 간다
const patch = document.getElementById("patch");
patch.addEventListener("change", () => { location.href = patch.value; });
const newest = document.querySelector("[data-newest]");
if (newest) newest.href = patch.options[0].value;

// 검색. 처음 누를 때 한 번만 받는다
const find = document.getElementById("find");
const found = document.getElementById("found");
let pages;
const load = () => (pages ??= fetch(document.body.dataset.index).then((r) => r.json()).catch(() => []));
find.addEventListener("focus", load);
find.addEventListener("input", async () => {
  const word = find.value.trim().toLowerCase();
  const all = await load();
  if (word !== find.value.trim().toLowerCase()) return;
  const hits = word ? all.filter((one) => `${one.title} ${one.text}`.toLowerCase().includes(word)) : [];
  hits.sort((a, b) => b.title.toLowerCase().includes(word) - a.title.toLowerCase().includes(word));
  found.replaceChildren(...hits.slice(0, 12).map((one) => {
    const link = Object.assign(document.createElement("a"), { href: one.url, textContent: one.title });
    const at = one.text.toLowerCase().indexOf(word);
    if (at >= 0) link.append(Object.assign(document.createElement("small"), { textContent: one.text.slice(Math.max(0, at - 20), at + 50) }));
    const row = document.createElement("li");
    row.append(link);
    return row;
  }));
  if (word && !hits.length) found.replaceChildren(Object.assign(document.createElement("li"), { textContent: document.body.dataset.none }));
  found.hidden = !word;
});
document.addEventListener("click", (e) => { if (!e.target.closest(".search")) found.hidden = true; });

// 첫 화면의 그림: 별과 고리
const sky = document.getElementById("sky");
if (sky) {
  const g = sky.getContext("2d");
  const { width: w, height: h } = sky;
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const dot = (x, y, c, a, s = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), s, s); };
  const [cx, cy] = [w * 0.72, h * 0.46];
  for (let i = 0; i < 110; i++) dot(rand() * w, rand() * h, "#e8e3d1", 0.2 + rand() * 0.6);
  for (let i = 0; i < 1500; i++) {
    const d = rand() ** 2 * 60, t = rand() * 6.283;
    dot(cx + Math.cos(t) * d, cy + Math.sin(t) * d * 0.8, "#f5ad3d", 0.12);
  }
  for (const [r, n, tint] of [[34, 210, "#c99655"], [58, 260, "#a88452"], [92, 330, "#7d6a4c"]]) {
    for (let i = 0; i < n; i++) {
      const t = rand() * 6.283;
      // 끊긴 곳
      if (Math.sin(t * 3 + r) > 0.72) continue;
      const k = r + (rand() - 0.5) * 7;
      const [x, y] = [Math.cos(t) * k, Math.sin(t) * k * 0.34];
      dot(cx + x * 0.97 - y * 0.24, cy + x * 0.24 + y * 0.97, tint, 0.5 + rand() * 0.5);
    }
  }
  for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) if (x * x + y * y < 38) dot(cx + x, cy + y, "#ffd98f", 1);
}
