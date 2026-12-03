// One project's page: project.html?work=<slug> draws that project from
// projects.js — the info on the left, then its pictures and videos placed as
// in Figma, "Next" to the following project and "Back to the top" under
// them. "Back" / "Next" turn black on hover; clicking Back underlines it and
// goes back to the page you came from.
(() => {
  const slug = new URLSearchParams(location.search).get("work");
  const page = window.projectPages?.[slug];
  if (!page) { location.replace("work.html"); return; }

  // "Back to the top" sits 113 below the lowest block; the page ends 248
  // below that (Figma).
  const bottom = Math.max(...page.blocks.map(({ at: [, y, , h] }) => y + h));
  const toTop = bottom + 113;

  document.title = `${page.name} — Wannapat`;
  const root = document.documentElement.style;
  root.setProperty("--page-h", toTop + 248);
  root.setProperty("--to-top", toTop);
  root.setProperty("--back-top", page.backTop || 99);

  // ---------- Info on the left ----------

  const info = document.querySelector(".project-info");
  info.querySelector(".project-info__name").textContent = page.title || page.name;
  info.querySelector(".project-info__year").textContent = page.year;
  info.querySelector(".project-info__type").textContent = page.type;
  const text = info.querySelector(".project-info__body");
  page.body.forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para;
    text.append(p);
  });
  if (page.collaborators) {
    const team = info.querySelector(".project-info__team");
    team.hidden = false;
    page.collaborators.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      team.querySelector("ul").append(li);
    });
  }

  // ---------- Pictures ----------

  const collage = document.querySelector(".collage");
  page.blocks.forEach(({ at: [x, y, w, h], bg, clip = true, items }) => {
    const block = document.createElement("div");
    block.className = "collage__block";
    for (const [k, v] of Object.entries({ x, y, w, h })) block.style.setProperty(`--${k}`, v);
    block.style.background = bg || "";
    if (!clip) block.style.overflow = "visible";
    items.forEach((it) => block.append(window.mediaEl(it, "collage__pic")));
    collage.append(block);
  });

  // Phones (styles.css, under 768 wide): the pictures go one row under
  // another in a 353-wide column (Figma "D3-Homepage-Mobile" 2797:1746).
  // A row is the blocks that sit side by side on the desktop page; it keeps
  // its layout, scaled from 1030 to 353. Rows are 20 apart, except between
  // two rows of several blocks (a grid), which keep their own scaled gap.
  const k = 353 / 1030;
  const rows = [];
  [...collage.children]
    .map((el, i) => ({ el, b: page.blocks[i] }))
    .sort((a, b) => a.b.at[1] - b.b.at[1])
    .forEach((it) => {
      const [, y, , h] = it.b.at;
      const row = rows.at(-1);
      if (row && y < row.bottom - 1) { row.items.push(it); row.bottom = Math.max(row.bottom, y + h); }
      else rows.push({ top: y, bottom: y + h, items: [it] });
    });
  let cursor = 0;
  rows.forEach((row, i) => {
    const prev = rows[i - 1];
    if (prev) {
      const grid = prev.items.length > 1 && row.items.length > 1;
      cursor += grid ? (row.top - prev.bottom) * k : 20;
    }
    row.items.forEach(({ el, b: { at: [x, y] } }) => {
      el.style.setProperty("--mx", ((x - 380) * k).toFixed(2));
      el.style.setProperty("--my", (cursor + (y - row.top) * k).toFixed(2));
    });
    cursor += (row.bottom - row.top) * k;
  });
  collage.style.setProperty("--mh", cursor.toFixed(2));

  // ---------- Back / Next ----------

  const back = document.querySelector(".back__link");
  document.querySelector(".back__title").textContent = page.name;
  // Back goes to the page you were on before this one (the homepage, All
  // Work, About or the previous project), or to All Work if this page was
  // opened on its own.
  back.addEventListener("click", (e) => {
    e.preventDefault();
    back.classList.add("is-clicked");
    setTimeout(() => {
      if (history.length > 1) history.back();
      else location.href = back.href;
    }, 150);
  });
  // Coming back to this page from the browser cache: drop the underline.
  window.addEventListener("pageshow", () => back.classList.remove("is-clicked"));

  // The next project in All Work's order, round to the first after the last.
  const order = window.workOrder || [];
  const next = order[(order.indexOf(slug) + 1) % order.length];
  document.querySelector(".next").href = `project.html?work=${next}`;
})();
