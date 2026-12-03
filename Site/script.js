// Wannapat — portfolio.
// The project cards for both pages come from WORKS below (Figma order, left
// to right, top to bottom; the homepage shows the first 8). The nav clock
// shows the time in Bangkok; on the homepage the nav turns black once the
// landing has scrolled away; on the All Work page the filters show one group
// of projects at a time.
(() => {
  // The page's width without the scrollbar (100vw counts it), which every
  // size in styles.css is scaled to, so the layout fits between the edges.
  const root = document.documentElement;
  const setWidth = () => root.style.setProperty("--vw", `${root.clientWidth}px`);
  setWidth();
  new ResizeObserver(setWidth).observe(root);

  // A picture, video or plain coloured box placed in Figma px inside its
  // frame: { src | video | fill, x, y, w, h } (r: turned that many degrees;
  // fit / pos: how it fills its box; op: opacity; poster: what a video shows
  // until it plays). Shared with project.js.
  const px = (v) => `calc(${v} * var(--u))`;
  // Videos only play while they're on screen (and load once they're near
  // it), so a page full of them doesn't keep the computer or phone busy
  // decoding the ones scrolled out of sight.
  const onScreen = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
  }, { rootMargin: "200px 0px" });
  window.mediaEl = (it, className) => {
    let el;
    if (it.video) {
      el = document.createElement("video");
      el.setAttribute("muted", "");
      Object.assign(el, { muted: true, loop: true, playsInline: true, preload: "metadata", src: it.video });
      if (it.poster) el.poster = it.poster;
      el.setAttribute("aria-hidden", "true");
      onScreen.observe(el);
    } else if (it.fill) {
      el = document.createElement("div");
      el.style.background = it.fill;
    } else {
      el = document.createElement("img");
      Object.assign(el, { src: it.src, alt: "", loading: "lazy" });
    }
    el.className = className;
    Object.assign(el.style, {
      left: px(it.x), top: px(it.y), width: px(it.w), height: px(it.h),
      objectFit: it.fit || "cover", objectPosition: it.pos || "",
      rotate: it.r ? `${it.r}deg` : "", opacity: it.op ?? "",
    });
    return el;
  };

  // slug: its own page (project.html?work=…, from projects.js); none yet for
  // Patday, The World of Knobs and The Kindergarten's Club Activities.
  // w: the card's width (the picture is always 348 tall); bg: the frame's
  // colour; pics: what's in the frame, from its top-left corner.
  // Suwan_Kiri_4K_fast and Beautifools_4K aren't in the site yet: until
  // they're added as assets/cards/suwan-kiri.mp4 and beautifools.mp4, each
  // card shows the frame Figma has for that video (its poster).
  const C = "assets/cards";
  const WORKS = [
    { name: "Suwan Kiri National Park", slug: "suwan-kiri", type: "Visual Identity", year: 2025, group: "graphics",
      w: 563, bg: "#000", pics: [{ video: `${C}/suwan-kiri.mp4`, poster: `${C}/suwan-kiri-poster.jpg`, x: 0, y: 16, w: 563, h: 317 }] },
    { name: "Trok & Ngo", slug: "trok-ngo", type: "Visual Identity", year: 2026, group: "graphics",
      w: 447, pics: [{ video: `${C}/trok-ngo.mp4`, x: -87, y: 0, w: 618, h: 348 }] },
    { name: "Werdinsel", slug: "werdinsel", type: "Visual Identity", year: 2026, group: "graphics",
      w: 330, bg: "#000", pics: [{ video: "assets/work/werdinsel/poster.mp4", x: 68, y: 30, w: 192, h: 287 }] },
    { name: "Wander & Wonder", slug: "wander-wonder", type: "Graphics", year: 2026, group: "graphics",
      w: 680, pics: [
        { src: `${C}/wander-wonder.png`, x: 0, y: -25, w: 707, h: 398 },
        { src: `${C}/wander-wonder-logo.png`, x: -89.2, y: -57.18, w: 356, h: 200, fit: "fill" },
      ] },
    { name: "Chubiacorallium", slug: "chubiacorallium", type: "Installation", year: 2026, group: "craft",
      w: 680, pics: [{ src: `${C}/chubiacorallium.jpg`, x: -29, y: 0, w: 719, h: 540 }] },
    { name: "Cycle of Circle", slug: "cycle-of-circle", type: "Motion", year: 2026, group: "others",
      w: 330, pics: [{ video: "assets/cycle-of-circle.mp4", x: 0, y: 0, w: 330, h: 348 }] },
    { name: "Beautifools", slug: "beautifools", type: "Illustration/Website/Motion", year: 2026, group: "graphics",
      w: 330, bg: "#000", pics: [{ video: `${C}/beautifools.mp4`, poster: `${C}/beautifools-poster.jpg`, x: 57, y: -18, w: 216, h: 384 }] },
    { name: "Passage Upon the Sea", slug: "passage", type: "Exhibition/Graphic", year: 2026, group: "graphics",
      w: 680, pics: [
        { src: `${C}/passage-photo.jpg`, x: -17, y: -128, w: 714, h: 476 },
        { src: `${C}/passage-logo.png`, x: -123, y: -27, w: 714, h: 401 },
      ] },
    { name: "Patday", type: "Lettering Design/Craft", year: 2025, group: "craft",
      w: 330, bg: "#000", pics: [{ src: `${C}/patday.jpg`, x: -21, y: 72, w: 373, h: 204 }] },
    { name: "Fish Builder", slug: "fish-builder", type: "Craft", year: 2026, group: "craft",
      w: 330, pics: [{ video: "assets/fish-builder.mp4", x: -28, y: 24, w: 387, h: 280 }] },
    { name: "Imagine", slug: "imagine", type: "Craft", year: 2025, group: "craft",
      w: 330, bg: "#000", pics: [{ src: `${C}/imagine.jpg`, x: 56, y: 20, w: 218, h: 308 }] },
    { name: "Commbain", slug: "commbain", type: "Exhibition", year: 2026, group: "craft",
      w: 447, pics: [{ src: `${C}/commbain.jpg`, x: 0, y: -149, w: 456, h: 684 }] },
    { name: "Early ripe, Early rotten", slug: "early-ripe", type: "Installation", year: 2026, group: "craft",
      w: 563, pics: [{ src: `${C}/early-ripe.jpg`, x: -120, y: -57, w: 788, h: 443 }] },
    { name: "Cloudprint", slug: "cloudprint", type: "Website/Graphics", year: 2026, group: "graphics",
      w: 505, bg: "#fdcdca", pics: [{ src: `${C}/cloudprint-logo.svg`, x: 89, y: 144, w: 327, h: 60.6, fit: "fill" }] },
    { name: "The World of Knobs", type: "Infographic", year: 2026, group: "graphics",
      w: 505, bg: "#000", pics: [{ src: `${C}/world-of-knobs.jpg`, x: 49, y: 29, w: 407, h: 289 }] },
    { name: "Backyard", slug: "backyard", type: "3D", year: 2025, group: "others",
      w: 563, pics: [{ src: `${C}/backyard.jpg`, x: -28, y: 0, w: 619, h: 348 }] },
    { name: "The Kindergarten’s Club Activities", type: "Lettering Design", year: 2026, group: "graphics",
      w: 447, bg: "#000", pics: [{ src: `${C}/kindergarten.jpg`, x: 19, y: 58, w: 410, h: 231 }] },
  ];

  // Projects with a page, in order, for "Next" on each project's page.
  window.workOrder = WORKS.filter((w) => w.slug).map((w) => w.slug);

  // ---------- Cards ----------

  const grid = document.querySelector(".grid");
  const limit = Number(grid?.dataset.limit) || WORKS.length;

  const cards = WORKS.slice(0, limit).map((w) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.setProperty("--cw", w.w);
    card.dataset.group = w.group;
    // The picture opens the project's page (when it has one).
    const media = document.createElement(w.slug ? "a" : "div");
    media.className = "card__media";
    if (w.slug) {
      media.href = `project.html?work=${w.slug}`;
      media.setAttribute("aria-label", w.name);
    }
    if (w.bg) media.style.background = w.bg;
    // Everything in the frame zooms together on hover (styles.css).
    const zoom = document.createElement("div");
    zoom.className = "card__zoom";
    w.pics.forEach((p) => zoom.append(window.mediaEl(p, "card__pic")));
    media.append(zoom);
    card.append(media);
    card.insertAdjacentHTML("beforeend",
      `<h3 class="card__name"></h3><p class="card__year">${w.year}</p><p class="card__type"></p>`);
    card.querySelector(".card__name").textContent = w.name;
    card.querySelector(".card__type").textContent = w.type;
    grid?.append(card);
    return card;
  });

  // ---------- Filters (All Work page) ----------

  const filters = document.querySelectorAll(".filters button");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.group;
      filters.forEach((b) => {
        b.classList.toggle("is-current", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      cards.forEach((c) => { c.hidden = group !== "all" && c.dataset.group !== group; });
    });
  });

  // ---------- Underline what's clicked ----------

  // Home / Work / About in the nav: the one clicked takes the underline (About
  // has no page yet, so it just stays underlined). "View All Work" too.
  const navLinks = document.querySelectorAll(".nav__link");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      if (link.getAttribute("href") === "#") e.preventDefault();
      navLinks.forEach((l) => l.classList.toggle("is-current", l === link));
    });
  });
  // "View All Work" / "Back to the top": underlined when clicked. Back to the
  // top drops the underline again once it has taken you up.
  // Back to the top scrolls up without adding a "#" step to the browser
  // history, so a project's Back button still goes to the page before it.
  document.querySelectorAll(".work__more, .to-top").forEach((more) => {
    more.addEventListener("click", (e) => {
      more.classList.add("is-current");
      if (more.getAttribute("href") !== "#") return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      const done = () => {
        if (window.scrollY > 0) return;
        window.removeEventListener("scroll", done);
        setTimeout(() => more.classList.remove("is-current"), 300);
      };
      window.addEventListener("scroll", done, { passive: true });
    });
  });

  // ---------- Nav ----------

  // The time in Bangkok, ticking: "Bangkok, TH   12.00.00".
  const clock = document.querySelector(".nav__clock");
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  });
  const tick = () => { clock.textContent = `Bangkok, TH   ${time.format(new Date()).replaceAll(":", ".")}`; };
  tick();
  setInterval(tick, 1000);

  // A 30% white band behind the nav, shown once the page has scrolled and
  // work is passing under the bar (on the homepage: once the landing has
  // gone). It's its own element so the nav's blend doesn't invert it.
  const band = document.createElement("div");
  band.className = "nav-band";
  band.setAttribute("aria-hidden", "true");
  document.querySelector(".nav")?.before(band);
  const landing = document.querySelector(".landing");
  const showBand = () => {
    const under = landing
      ? landing.getBoundingClientRect().bottom <= band.offsetHeight
      : window.scrollY > 0;
    band.classList.toggle("is-shown", under);
  };
  window.addEventListener("scroll", showBand, { passive: true });
  window.addEventListener("resize", showBand);
  showBand();

  // Homepage: white over the landing video, black once it has gone under the nav.
  const nav = document.querySelector(".nav--over-landing");
  if (nav && landing) {
    const update = () => nav.classList.toggle("is-dark", landing.getBoundingClientRect().bottom <= nav.offsetHeight);
    window.addEventListener("scroll", update, { passive: true });

    // Landing easing as you scroll (styles.css): --p goes 0 → 1 over the
    // landing's height; --p-in is the same eased in (slow, then faster), so
    // the logo starts fading gently.
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let raf = 0;
      const ease = () => {
        raf = 0;
        const p = Math.min(1, Math.max(0, window.scrollY / landing.offsetHeight));
        landing.style.setProperty("--p", p.toFixed(4));
        landing.style.setProperty("--p-in", Math.min(1, (p * 2) ** 2).toFixed(4));
      };
      window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(ease); }, { passive: true });
      ease();
    }
    window.addEventListener("resize", update);
    update();
  }
})();
