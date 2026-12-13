/* ==========================================================================
   Portfolio behaviour. You shouldn't need to edit this file:
   put your text, photos and YouTube links in content.js.
   ========================================================================== */
(() => {
  "use strict";

  const data = window.PORTFOLIO || {};
  const items = (data.activities || []).map((item, id) => ({ ...item, id }));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canTransition = typeof document.startViewTransition === "function" && !reduceMotion;

  /** Start a View Transition; ignore the harmless rejection when one interrupts another. */
  function startVT(update) {
    const t = document.startViewTransition(update);
    t.ready.catch(() => {});
    return t;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /** Tiny DOM helper: el("div", { class: "x" }, child1, "text") */
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "style") node.style.cssText = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat()) if (c != null) node.append(c);
    return node;
  }

  /* ---------- YouTube helpers ---------- */
  function youTubeId(url = "") {
    const m = String(url).match(
      /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/
    );
    if (m) return m[1];
    return /^[\w-]{11}$/.test(url) ? url : null; // bare ID also works
  }
  const ytThumb = (id, q = "maxresdefault") => `https://i.ytimg.com/vi/${id}/${q}.jpg`;

  items.forEach((it) => {
    // Each activity gets a link of its own: #a/<slug> opens it in the viewer.
    it.slug = (it.title || `activity-${it.id + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (it.type === "youtube") {
      it.videoId = youTubeId(it.url);
      if (!it.videoId) console.warn("Could not read a YouTube ID from:", it.url);
    }
  });
  const pad2 = (n) => String(n).padStart(2, "0");

  /** Screenshots of an item, as [{ src, caption }]. Accepts plain strings too. */
  const shotsOf = (it) => (it.shots || []).map((s) => (typeof s === "string" ? { src: s } : s));

  /** Thumbnail <img> for a card; falls back to the lower-res YouTube thumb when maxres doesn't exist. */
  function thumbImg(it) {
    const src = it.thumbnail || (it.type === "youtube" ? ytThumb(it.videoId) : it.src || shotsOf(it)[0]?.src);
    const img = el("img", { src, alt: it.title || "", loading: "lazy", decoding: "async" });
    if (it.type === "youtube" && !it.thumbnail) {
      img.addEventListener("load", () => {
        // YouTube serves a 120px grey placeholder when maxresdefault is missing.
        if (img.naturalWidth <= 120 && !img.dataset.fallback) {
          img.dataset.fallback = "1";
          img.src = ytThumb(it.videoId, "hqdefault");
          img.style.transform = "scale(1.34)"; // crop hqdefault's letterbox bars
        }
      });
    }
    return img;
  }

  /* ---------- Fill in profile content ---------- */
  const name = data.name || "Your Name";
  const initials = name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  document.title = `${name} — Portfolio`;
  $$("[data-initials]").forEach((n) => (n.textContent = initials));
  $$("[data-name-plain]").forEach((n) => (n.textContent = name));
  $("[data-year]").textContent = new Date().getFullYear();
  $("[data-role]").textContent = data.role || "";
  $("[data-tagline]").textContent = data.tagline || "";

  const title = $("[data-name]");
  // The trailing words named in `highlight` (default: the last word) are drawn in the accent colour.
  const words = name.split(/\s+/);
  const hiCount = (data.highlight || words[words.length - 1]).split(/\s+/).length;
  words.forEach((word, i) => {
    const accent = i >= words.length - hiCount ? " is-accent" : "";
    title.append(el("span", { class: "word" + accent }, el("span", { style: `--i:${i}` }, word)), " ");
  });

  /* ---------- Gallery ---------- */
  const grid = $("#grid");
  const gridEmpty = $("#gridEmpty");
  const filtersEl = $("#filters");
  const cards = new Map(); // id -> card element
  let activeFilter = "all";

  items.forEach((it) => {
    const sizeClass = it.size === "wide" ? " card--wide" : it.size === "tall" ? " card--tall" : "";
    const shotCount = shotsOf(it).length;
    const docClass = it.type !== "youtube" && !it.src && shotCount ? " card--doc" : "";
    const countLabel = shotCount > 1 && it.type !== "youtube" ? `${shotCount} screenshots` : null;
    const meta = [it.category, it.date, countLabel].filter(Boolean).join(" · ");
    const card = el(
      "button",
      {
        class: "card" + sizeClass + docClass,
        type: "button",
        "aria-label": `${it.type === "youtube" ? "Play video" : "View"}: ${it.title || ""}`,
        onclick: () => openLightbox(it.id),
      },
      thumbImg(it),
      it.type === "youtube" ? el("span", { class: "card__play", "aria-hidden": "true" }) : null,
      el(
        "span",
        { class: "card__info" },
        meta ? el("span", { class: "card__meta" }, meta) : null,
        el("span", { class: "card__title" }, it.title || "")
      )
    );
    cards.set(it.id, card);
    grid.append(card);
  });

  function matches(it, f) {
    if (f === "all") return true;
    if (f === "__photos") return it.type !== "youtube";
    if (f === "__videos") return it.type === "youtube";
    return it.category === f;
  }

  // Filter buttons: All / Photos / Videos / each category in content.js
  const categories = [...new Set(items.map((i) => i.category).filter(Boolean))];
  const filters = [
    { key: "all", label: "All" },
    ...(data.typeFilters === false
      ? []
      : [
          { key: "__photos", label: "Photos" },
          { key: "__videos", label: "Videos" },
        ]),
    ...categories.map((c) => ({ key: c, label: c })),
  ].filter((f) => items.some((it) => matches(it, f.key)));

  filters.forEach((f) => {
    const count = items.filter((it) => matches(it, f.key)).length;
    filtersEl.append(
      el(
        "button",
        {
          class: "filter" + (f.key === "all" ? " is-active" : ""),
          type: "button",
          role: "tab",
          "aria-selected": f.key === "all" ? "true" : "false",
          onclick: (e) => applyFilter(f.key, e.currentTarget),
        },
        f.label,
        el("sup", {}, String(count))
      )
    );
  });

  function applyFilter(key, btn) {
    if (key === activeFilter) return;
    activeFilter = key;
    $$(".filter", filtersEl).forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });

    const update = () => {
      let shown = 0;
      items.forEach((it) => {
        const card = cards.get(it.id);
        const show = matches(it, key);
        card.hidden = !show;
        if (show) shown++;
      });
      gridEmpty.hidden = shown > 0;
    };

    if (canTransition) {
      // Give each card a name only for the duration of this transition so they glide to new spots.
      cards.forEach((c, id) => {
        c.style.viewTransitionName = `card-${id}`;
        c.classList.add("is-in");
      });
      const t = startVT(update);
      t.finished.finally(() => cards.forEach((c) => (c.style.viewTransitionName = "")));
    } else {
      update();
      // Fallback: re-stagger the visible cards in.
      const visible = [...cards.values()].filter((c) => !c.hidden);
      visible.forEach((c, i) => {
        c.classList.remove("is-in");
        c.style.setProperty("--d", `${Math.min(i, 8) * 0.05}s`);
      });
      requestAnimationFrame(() => requestAnimationFrame(() => visible.forEach((c) => c.classList.add("is-in"))));
    }
  }

  /* ---------- Index (hero) + Reflections section ---------- */
  const heroIndex = $("#heroIndex");
  items.forEach((it, i) =>
    heroIndex.append(
      el("li", {}, el("a", { href: `#a/${it.slug}` }, el("span", {}, pad2(i + 1)), it.title || ""))
    )
  );

  const reflectionList = $("#reflectionList");
  const withReflection = items.filter((it) => it.reflection);
  withReflection.forEach((it) =>
    reflectionList.append(
      el(
        "li",
        { class: "reflection reveal", id: `r-${it.slug}` },
        el("span", { class: "reflection__num" }, pad2(it.id + 1)),
        el(
          "div",
          {},
          it.category ? el("p", { class: "reflection__meta" }, it.category) : null,
          el("h3", { class: "reflection__title" }, it.title || ""),
          el("p", { class: "reflection__text" }, it.reflection),
          el("a", { class: "reflection__link", href: `#a/${it.slug}` }, "View the activity →")
        )
      )
    )
  );
  if (!withReflection.length) {
    $("#reflections").remove();
    $$('a[href="#reflections"]').forEach((a) => a.remove());
  }

  /* ---------- Scroll reveal ---------- */
  const revealer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        revealer.unobserve(e.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  $$(".reveal").forEach((n, i) => {
    if (!n.closest(".hero")) n.style.setProperty("--d", `${(i % 3) * 0.08}s`);
    revealer.observe(n);
  });
  [...cards.values()].forEach((c, i) => {
    c.style.setProperty("--d", `${(i % 3) * 0.08}s`);
    revealer.observe(c);
  });

  /* ---------- Navigation ---------- */
  const nav = $("#nav");
  const navLinks = $("#navLinks");
  const navToggle = $("#navToggle");

  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sections = $$("main section[id]");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        $$("a", navLinks).forEach((a) => a.classList.toggle("is-active", a.hash === `#${e.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  function setMenu(open) {
    navLinks.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open);
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("is-locked", open);
  }
  navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("is-open")));
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  const lbMedia = $("#lbMedia");
  const lbTitle = $("#lbTitle");
  const lbDesc = $("#lbDesc");
  const lbMeta = $("#lbMeta");
  const lbLink = $("#lbLink");
  const lbPdf = $("#lbPdf");
  const lbReflection = $("#lbReflection");
  const lbReflectionText = $("#lbReflectionText");
  const lbToReflections = $("#lbToReflections");
  let current = null; // item id
  let lastFocus = null;

  const visibleItems = () => items.filter((it) => matches(it, activeFilter));

  function renderMedia(it) {
    lbMedia.replaceChildren();
    if (it.type === "youtube") {
      const params = new URLSearchParams({ autoplay: "1", rel: "0", modestbranding: "1", playsinline: "1" });
      if (it.start) params.set("start", it.start);
      const wrap = el("div", {
        class: "video",
        style: `background:#000 url('${ytThumb(it.videoId, "hqdefault")}') center/cover`,
      });
      wrap.append(
        el("iframe", {
          src: `https://www.youtube-nocookie.com/embed/${it.videoId}?${params}`,
          title: it.title || "YouTube video",
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen",
          referrerpolicy: "strict-origin-when-cross-origin",
          allowfullscreen: true,
        })
      );
      lbMedia.append(wrap);
      lbLink.href = `https://www.youtube.com/watch?v=${it.videoId}`;
      lbLink.hidden = false;
    } else {
      if (it.src) lbMedia.append(el("img", { src: it.src, alt: it.title || "" }));
      lbLink.hidden = true;
    }

    // Screenshots: shown as a scrollable stack, each with its own caption.
    const shots = shotsOf(it);
    const stacked = shots.length > 0 && (shots.length > 1 || it.type === "youtube" || it.src);
    lbMedia.classList.toggle("is-stack", Boolean(stacked));
    if (shots.length === 1 && !stacked) {
      lbMedia.append(el("img", { src: shots[0].src, alt: shots[0].caption || it.title || "" }));
    } else if (stacked) {
      shots.forEach((s, i) =>
        lbMedia.append(
          el(
            "figure",
            { class: "shot" },
            s.caption ? el("figcaption", {}, el("span", {}, String(i + 1).padStart(2, "0")), s.caption) : null,
            el("img", { src: s.src, alt: s.caption || `${it.title} screenshot ${i + 1}`, loading: "lazy" })
          )
        )
      );
    }
    lbMedia.scrollTop = 0;

    lbPdf.hidden = !it.pdf;
    if (it.pdf) lbPdf.href = it.pdf;
    lbMeta.textContent = [it.category, it.date].filter(Boolean).join(" · ");
    lbTitle.textContent = it.title || "";
    lbDesc.textContent = it.description || "";
    lbReflection.hidden = !it.reflection;
    lbReflectionText.textContent = it.reflection || "";
    lbToReflections.hidden = !it.reflection;
    if (it.reflection) lbToReflections.href = `#r-${it.slug}`;
    lb.scrollTop = 0;
    setHash(`#a/${it.slug}`);
  }

  function openLightbox(id) {
    const it = items[id];
    const card = cards.get(id);
    current = id;
    lastFocus = document.activeElement;
    renderMedia(it);
    togglePager();

    const show = () => {
      lb.hidden = false;
      lb.classList.remove("is-closing");
      document.body.classList.add("is-locked");
    };

    if (canTransition && onScreen(card)) {
      // Morph the clicked card into the lightbox media.
      lb.classList.add("vt");
      card.style.viewTransitionName = "lb-media";
      const t = startVT(() => {
        card.style.viewTransitionName = "";
        lbMedia.style.viewTransitionName = "lb-media";
        show();
      });
      t.finished.finally(() => (lbMedia.style.viewTransitionName = ""));
    } else {
      lb.classList.remove("vt");
      show();
    }
    $(".lightbox__close", lb).focus({ preventScroll: true });
  }

  function onScreen(card) {
    if (!card || card.hidden) return false;
    const r = card.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  }

  /** Replace the address-bar hash without adding history entries or scrolling. */
  function setHash(hash) {
    if (location.hash === hash) return;
    history.replaceState(null, "", location.pathname + location.search + hash);
  }

  function closeLightbox(animate = true) {
    if (lb.hidden) return;
    const card = cards.get(current);
    const done = () => {
      lb.hidden = true;
      lb.classList.remove("is-closing");
      lbMedia.replaceChildren(); // stops the video
      document.body.classList.remove("is-locked");
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    setHash("");

    if (animate && canTransition && onScreen(card)) {
      lbMedia.style.viewTransitionName = "lb-media";
      const t = startVT(() => {
        lbMedia.style.viewTransitionName = "";
        card.style.viewTransitionName = "lb-media";
        done();
      });
      t.finished.finally(() => (card.style.viewTransitionName = ""));
    } else {
      lb.classList.add("is-closing");
      setTimeout(done, reduceMotion ? 0 : 340);
    }
  }

  function step(dir) {
    const list = visibleItems();
    if (list.length < 2) return;
    const idx = list.findIndex((it) => it.id === current);
    const next = list[(idx + dir + list.length) % list.length];
    current = next.id;
    renderMedia(next);
    lbMedia.classList.remove("is-swapping");
    void lbMedia.offsetWidth; // restart the animation
    lbMedia.classList.add("is-swapping");
  }

  function togglePager() {
    const many = visibleItems().length > 1;
    $("#lbPrev").hidden = !many;
    $("#lbNext").hidden = !many;
  }

  $$("[data-close]", lb).forEach((b) => b.addEventListener("click", () => closeLightbox()));

  // "All reflections" in the viewer: close it, then glide to that activity's reflection.
  lbToReflections.addEventListener("click", (e) => {
    e.preventDefault();
    const target = $(lbToReflections.getAttribute("href"));
    closeLightbox(false);
    setTimeout(() => target && target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }), reduceMotion ? 0 : 360);
  });

  // Links like #a/inheritance (index, reflections, shared URLs) open that activity.
  function openFromHash() {
    const m = location.hash.match(/^#a\/(.+)$/);
    if (!m) return;
    const it = items.find((i) => i.slug === decodeURIComponent(m[1]));
    if (!it) return;
    if (!lb.hidden) {
      current = it.id;
      renderMedia(it);
      togglePager();
    } else openLightbox(it.id);
  }
  addEventListener("hashchange", openFromHash);
  $("#lbPrev").addEventListener("click", () => step(-1));
  $("#lbNext").addEventListener("click", () => step(1));

  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("is-open")) return setMenu(false);
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "Tab") {
      // keep focus inside the lightbox
      const focusables = $$("button:not([hidden]), a[href]:not([hidden]), iframe", lb);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Swipe left/right on touch screens
  let touchX = null;
  lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* ---------- Intro ---------- */
  const reveal = () => document.body.classList.add("is-loaded");
  if (document.readyState === "complete") requestAnimationFrame(reveal);
  else addEventListener("load", reveal);
  setTimeout(reveal, 2500); // never keep the curtain up if a slow image blocks "load"
  if (/^#a\//.test(location.hash)) setTimeout(openFromHash, 1200); // opened from a shared link
})();
