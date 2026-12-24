(() => {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Optional video CDN preconnect for faster first byte
  if (cfg.videoCdnOrigin) {
    try {
      const pre = document.createElement("link");
      pre.rel = "preconnect";
      pre.href = cfg.videoCdnOrigin;
      pre.crossOrigin = "anonymous";
      document.head.appendChild(pre);
    } catch (_) {}
  }

  // Trigger hero headline & crayon sweeps immediately on load
  requestAnimationFrame(() => {
    $("#hero-h")?.classList.add("in");
  });

  // ---------- 1. Hero Bio (with artful crayon highlights) ----------
  $("#intro").innerHTML = cfg.profile.introHtml;
  $("#pitch").innerHTML = cfg.profile.pitchHtml;
  $("#expertise-row").innerHTML = cfg.profile.expertise
    .map((item) => `<li>${esc(item)}</li>`)
    .join("");

  // ---------- Scrolling Ticker ----------
  const STAR8 =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0l1.6 8.1L20.5 3.5l-4.6 6.9L24 12l-8.1 1.6 4.6 6.9-6.9-4.6L12 24l-1.6-8.1-6.9 4.6 4.6-6.9L0 12l8.1-1.6-4.6-6.9 6.9 4.6z"/></svg>';
  const tickerUnit = cfg.tickerItems
    .map((it) => `<span>${it.italic ? `<em>${esc(it.text)}</em>` : esc(it.text)}${STAR8}</span>`)
    .join("");
  $("#ticker-track").innerHTML = tickerUnit.repeat(4);

  // ---------- 2. Bordered "Featured work" Brand Box (staggered pop-in on scroll) ----------
  const brandBox = $("#brand-box");
  $("#brand-disclaimer").textContent = cfg.featuredDisclaimer;

  const needsWhiteText = (hex) => {
    const c = (hex || "").replace("#", "");
    if (c.length !== 6) return false;
    const r = parseInt(c.slice(0, 2), 16);
    const g = parseInt(c.slice(2, 4), 16);
    const b = parseInt(c.slice(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 < 155;
  };

  $("#brand-grid").innerHTML = cfg.featuredBrands
    .map((b, i) => {
      const cls = needsWhiteText(b.accent) ? "brand-pill dark-txt-off" : "brand-pill";
      return `<span class="${cls}" style="--bc:${esc(b.accent)};--stagger:${i * 75}ms" data-accent="${esc(b.accent)}">${esc(b.name)}<small>${esc(b.tag)}</small></span>`;
    })
    .join("");

  $$(".brand-pill").forEach((pill) => {
    pill.addEventListener("pointerenter", () => brandBox.style.setProperty("--box-shadow", pill.dataset.accent));
    pill.addEventListener("pointerleave", () => brandBox.style.removeProperty("--box-shadow"));
  });

  // ---------- Animated Real Numbers Strip (scroll count-up + crayon swoosh) ----------
  $("#stats-strip").innerHTML = cfg.numbers
    .map(
      (n, i) => `
      <div class="stat-card rv" style="--sc:${n.color};--sd:${i * 90}ms">
        <span class="stat-num" data-count="${n.value}" data-suffix="${esc(n.suffix)}">${n.value}${esc(n.suffix)}</span>
        <svg class="stat-swoosh" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">
          <path d="M3,10 Q28,3 54,9 T97,6" fill="none" stroke="${n.stroke}" stroke-width="4.5" stroke-linecap="round"/>
        </svg>
        <p>${esc(n.label)}</p>
      </div>`
    )
    .join("");

  function animateCounter(el) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    const dur = 1050;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // ---------- 3. Videos: Top 3 Row (Bluehost, AppBlock, Perplexity) + More Reels (Intro, Cluely, future uploads) ----------
  const featuredWrap = $("#featured-videos");
  const moreHead = $("#more-videos-head");
  const videoGrid = $("#video-grid");
  const cols = $$("#video-grid .vcol");
  const filterBar = $("#filter-bar");
  const preloadCount = cfg.preloadCount ?? 3;
  const videosById = new Map(cfg.videos.map((v) => [v.id, v]));
  const cardEls = [];

  const watchLabel = $("#hero-watch-label");
  if (watchLabel) watchLabel.textContent = `Watch ${cfg.videos.length} videos`;
  const countLabel = $("#work-count-label");
  if (countLabel) countLabel.textContent = `${cfg.videos.length} videos.`;

  const topRowVideos = cfg.videos.filter((v) => v.topRow);
  const moreVideos = cfg.videos.filter((v) => !v.topRow);

  const filters = [
    { id: "all", label: `All (${cfg.videos.length})` },
    { id: "intro", label: "Intro" },
    { id: "spec", label: `Spec / Mock (${cfg.videos.filter((v) => v.filter === "spec").length})` },
  ];
  filterBar.innerHTML = filters
    .map(
      (f, i) =>
        `<button class="filter-chip" type="button" data-filter="${f.id}" aria-pressed="${i === 0}">${esc(f.label)}</button>`
    )
    .join("");

  function makeCard(v, idx) {
    const eager = idx < preloadCount;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vcard rv rv-card";
    btn.dataset.videoId = v.id;
    btn.dataset.filter = v.filter;
    btn.style.order = String(idx);
    btn.style.transitionDelay = `${(idx % 4) * 70}ms`;
    btn.style.setProperty("--va", v.accent || "#C7F938");
    btn.style.setProperty("--vs", v.shadow || v.accent || "#C7F938");
    btn.setAttribute("aria-label", `Play ${v.title}${v.isSpec ? " (spec concept)" : ""}`);

    btn.innerHTML = `
      <img
        class="vcard-cover"
        src="${esc(v.coverUrl)}"
        alt="${esc(v.title)}"
        loading="${eager ? "eager" : "lazy"}"
        decoding="${eager ? "sync" : "async"}"
      />
      <video
        class="vcard-preview"
        muted
        loop
        playsinline
        preload="none"
        data-src="${esc(v.videoUrl)}"
      ></video>
      <div class="vcard-shade" aria-hidden="true"></div>
      <span class="vcard-badge" data-badge="${esc(v.badge)}">${esc(v.badge)}</span>
      <span class="vcard-play" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 4l14 8-14 8z"/></svg>
      </span>
      <div class="vcard-ui">
        <b>${esc(v.title)}</b>
        <small>${esc(v.subtitle)}</small>
      </div>
    `;
    return btn;
  }

  topRowVideos.forEach((v, idx) => {
    const card = makeCard(v, idx);
    featuredWrap.appendChild(card);
    cardEls.push(card);
  });

  moreVideos.forEach((v, idx) => {
    const card = makeCard(v, topRowVideos.length + idx);
    cols[idx % cols.length].appendChild(card);
    cardEls.push(card);
  });

  if (!moreVideos.length) {
    moreHead.style.display = "none";
    videoGrid.style.display = "none";
  }

  // Clear entrance delay once revealed so hover snaps instantaneously
  cardEls.forEach((card) => {
    card.addEventListener("transitionend", (e) => {
      if (e.propertyName === "opacity" && card.classList.contains("in")) {
        card.style.transitionDelay = "0ms";
      }
    });
  });

  let activeFilter = "all";
  const visibleCards = () => cardEls.filter((c) => !c.classList.contains("hide"));

  filterBar.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    $$(".filter-chip", filterBar).forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    cardEls.forEach((card) => {
      card.classList.toggle("hide", activeFilter !== "all" && card.dataset.filter !== activeFilter);
    });
    const showTop = topRowVideos.some((v) => activeFilter === "all" || v.filter === activeFilter);
    const showMore = moreVideos.some((v) => activeFilter === "all" || v.filter === activeFilter);
    featuredWrap.style.display = showTop ? "" : "none";
    moreHead.style.display = showMore && activeFilter === "all" ? "" : "none";
    videoGrid.style.display = showMore ? "" : "none";
  });

  // ---------- Instant Video Engine (Direct MP4 + HLS `.m3u8` + Pre-warm) ----------
  const isHls = (url) => /\.m3u8(\?|$)/i.test(url || "");
  let hlsPromise = null;

  function loadHls() {
    if (window.Hls) return Promise.resolve(window.Hls);
    if (!hlsPromise) {
      hlsPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js";
        s.onload = () => resolve(window.Hls);
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return hlsPromise;
  }

  function attachSrc(vid, url) {
    if (!url) return;
    if (isHls(url) && !vid.canPlayType("application/vnd.apple.mpegurl")) {
      loadHls()
        .then((Hls) => {
          if (!Hls.isSupported()) return;
          if (vid._hls) vid._hls.destroy();
          const hls = new Hls({ maxBufferLength: 10 });
          hls.loadSource(url);
          hls.attachMedia(vid);
          vid._hls = hls;
        })
        .catch(() => {});
    } else if (vid.getAttribute("src") !== url) {
      vid.src = url;
    }
  }

  const warmPool = new Map();
  const MAX_WARM = 5;

  function prewarmVideo(v) {
    if (!v || !v.videoUrl) return null;
    if (warmPool.has(v.videoUrl)) {
      const hit = warmPool.get(v.videoUrl);
      warmPool.delete(v.videoUrl);
      warmPool.set(v.videoUrl, hit);
      return hit;
    }
    const vid = document.createElement("video");
    vid.preload = "auto";
    vid.playsInline = true;
    vid.controls = true;
    vid.loop = true;
    if (v.coverUrl) vid.poster = v.coverUrl;
    attachSrc(vid, v.videoUrl);
    try {
      vid.load();
    } catch (_) {}

    const entry = { vid, v };
    warmPool.set(v.videoUrl, entry);
    if (warmPool.size > MAX_WARM) {
      const oldestKey = warmPool.keys().next().value;
      const oldest = warmPool.get(oldestKey);
      if (oldest && !oldest.vid.parentNode) {
        if (oldest.vid._hls) oldest.vid._hls.destroy();
        oldest.vid.removeAttribute("src");
        try {
          oldest.vid.load();
        } catch (_) {}
      }
      warmPool.delete(oldestKey);
    }
    return entry;
  }

  const warmFirst = () => cfg.videos.slice(0, preloadCount).forEach(prewarmVideo);
  if ("requestIdleCallback" in window) {
    requestIdleCallback(warmFirst, { timeout: 1500 });
  } else {
    setTimeout(warmFirst, 400);
  }

  cardEls.forEach((card) => {
    const id = card.dataset.videoId;
    const v = videosById.get(id);
    const preview = card.querySelector(".vcard-preview");

    const enter = () => {
      prewarmVideo(v);
      if (window.matchMedia("(hover: hover)").matches && preview && !isHls(v.videoUrl)) {
        if (!preview.getAttribute("src") && preview.dataset.src) preview.src = preview.dataset.src;
        preview
          .play()
          .then(() => card.classList.add("is-previewing"))
          .catch(() => {});
      }
    };
    const leave = () => {
      if (preview) {
        preview.pause();
        card.classList.remove("is-previewing");
      }
    };

    card.addEventListener("pointerenter", enter, { passive: true });
    card.addEventListener("pointerleave", leave, { passive: true });
    card.addEventListener("touchstart", () => prewarmVideo(v), { passive: true });
    card.addEventListener("focus", () => prewarmVideo(v), { passive: true });
    card.addEventListener("click", () => {
      leave();
      openLightbox(id, card);
    });
  });

  // ---------- Lightbox ----------
  const lb = $("#lightbox");
  const lbFrame = $("#lb-frame");
  const lbGlow = $("#lb-glow");
  const lbSpinner = $("#lb-spinner");
  const lbBadge = $("#lb-badge");
  const lbTitle = $("#lb-title");
  const lbCap = $("#lb-cap");
  const lbClose = $("#lb-close");
  const lbPrev = $("#lb-prev");
  const lbNext = $("#lb-next");

  let playlist = [];
  let activeIdx = -1;
  let activeVid = null;
  let spinTimer = null;
  let returnFocus = null;

  function showVideo(v) {
    clearTimeout(spinTimer);
    lbSpinner.classList.remove("show");
    if (activeVid) {
      activeVid.pause();
      activeVid.remove();
      activeVid = null;
    }

    lbBadge.textContent = v.badge;
    lbTitle.textContent = v.isSpec ? `${v.title} — ${v.subtitle}` : v.title;
    lbCap.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(playlist.length).padStart(2, "0")}`;
    lbGlow.style.setProperty("--lb-color", v.accent || "#2B5CFF");
    lbFrame.style.setProperty("--lb-color", v.shadow || v.accent || "#C7F938");

    const entry = prewarmVideo(v);
    if (!entry) return;
    const vid = entry.vid;
    vid.muted = false;
    vid.controls = true;
    vid.loop = true;
    vid.playsInline = true;
    try {
      vid.currentTime = 0;
    } catch (_) {}

    if (vid.readyState < 2) spinTimer = setTimeout(() => lbSpinner.classList.add("show"), 180);
    const done = () => {
      clearTimeout(spinTimer);
      lbSpinner.classList.remove("show");
    };
    vid.oncanplay = done;
    vid.onplaying = done;
    vid.onerror = done;

    lbFrame.insertBefore(vid, lbSpinner);
    activeVid = vid;
    vid.play().catch(() => {
      vid.muted = true;
      vid.play().catch(() => {});
    });

    if (playlist.length > 1) {
      prewarmVideo(playlist[(activeIdx + 1) % playlist.length]);
      prewarmVideo(playlist[(activeIdx - 1 + playlist.length) % playlist.length]);
    }
  }

  function openLightbox(videoId, trigger) {
    returnFocus = trigger || document.activeElement;
    playlist = visibleCards().map((c) => videosById.get(c.dataset.videoId)).filter(Boolean);
    activeIdx = playlist.findIndex((v) => v.id === videoId);
    if (activeIdx < 0) return;
    lb.classList.add("open");
    document.body.classList.add("lb-open");
    showVideo(playlist[activeIdx]);
    lbClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    clearTimeout(spinTimer);
    lbSpinner.classList.remove("show");
    lb.classList.remove("open");
    document.body.classList.remove("lb-open");
    if (activeVid) {
      activeVid.pause();
      activeVid.remove();
      activeVid = null;
    }
    if (returnFocus && typeof returnFocus.focus === "function") returnFocus.focus({ preventScroll: true });
  }

  function step(dir) {
    if (!playlist.length) return;
    activeIdx = (activeIdx + dir + playlist.length) % playlist.length;
    showVideo(playlist[activeIdx]);
  }

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => step(-1));
  lbNext.addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });
  window.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
    if (e.key === " " && activeVid && e.target === document.body) {
      e.preventDefault();
      activeVid.paused ? activeVid.play().catch(() => {}) : activeVid.pause();
    }
  });

  // ---------- 4. Proof Pills ----------
  const extIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  $("#proof-pills").innerHTML = cfg.proof
    .map((p, i) => {
      const inner = `<span class="proof-dot" style="--pdot:${esc(p.dot)}"></span><span>${esc(p.label)}</span>${p.url ? extIcon : ""}`;
      return p.url
        ? `<a class="proof-pill rv" style="--pd:${i * 70}ms" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
        : `<span class="proof-pill rv" style="--pd:${i * 70}ms">${inner}</span>`;
    })
    .join("");

  // ---------- 5. Pricing ----------
  $("#pricing-grid").innerHTML = cfg.pricing
    .map(
      (p, i) => `
      <article class="pcard theme-${esc(p.theme)} rv" style="--kd:${i * 95}ms">
        <div class="pcard-top">
          <span class="pcard-name">${esc(p.name)}</span>
          ${p.featured ? `<span class="pcard-tag">HERO AD</span>` : ""}
        </div>
        <div class="pcard-price">${esc(p.price)}</div>
        <div class="pcard-unit">${esc(p.unit)}</div>
        <p class="pcard-desc">${esc(p.desc)}</p>
        <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <div class="pcard-cta">
          <a class="pcard-btn" href="#contact" data-pick-pkg="${esc(p.name)}">Book ${esc(p.name)}</a>
        </div>
      </article>`
    )
    .join("");

  $$("[data-pick-pkg]").forEach((a) => {
    a.addEventListener("click", () => {
      const sel = $("#f-package");
      const target = a.dataset.pickPkg.toLowerCase();
      const match = Array.from(sel.options).find((o) => o.value.toLowerCase().includes(target));
      if (match) sel.value = match.value;
    });
  });

  // ---------- 6. Contact Tiles + Form -> Gmail ----------
  $("#contact-tiles").innerHTML = `
    <a class="ctile" href="${esc(cfg.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer">
      <small>Instagram</small>
      <div class="ctile-row"><b>${esc(cfg.contact.instagramHandle)}</b><span>↗</span></div>
    </a>
    <div class="ctile">
      <small>Email</small>
      <div class="ctile-row">
        <a href="mailto:${esc(cfg.contact.email)}"><b>${esc(cfg.contact.email)}</b></a>
        <button class="copy-btn" type="button" id="copy-email">COPY</button>
      </div>
    </div>
  `;

  // Zero location mention in footer
  $("#foot-left").textContent = `${cfg.profile.name} · Apps, Education, Health & Everyday UGC`;
  $("#foot-right").textContent = `${cfg.profile.degree} · ${cfg.profile.company}`;

  const toast = $("#toast");
  let toastTimer = null;
  function showToast(msg) {
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.add("show");
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
  }

  $("#copy-email").addEventListener("click", () => {
    navigator.clipboard
      ?.writeText(cfg.contact.email)
      .then(() => showToast("Email copied"))
      .catch(() => showToast(cfg.contact.email));
  });

  const form = $("#brief-form");
  const formCard = $("#form-card");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries());
      if (data._honey) return;

      const btn = $("#form-submit");
      const label = btn.querySelector("span");
      btn.disabled = true;
      label.textContent = "Sending...";

      const mailtoSubject = encodeURIComponent(`UGC Brief — ${data.brand} (${data.package})`);
      const mailtoBody = encodeURIComponent(
        `Hi Ashutosh,\n\nName: ${data.first_name} ${data.last_name}\nEmail: ${data.email}\nBrand: ${data.brand}\nPackage: ${data.package}\n\nDetails:\n${data.message}`
      );
      const mailtoHref = `mailto:${cfg.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

      try {
        const res = await fetch(cfg.contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Form submit failed");
        formCard.innerHTML = `
          <div class="form-done">
            <h3>Brief sent!</h3>
            <p>Thanks ${esc(data.first_name)} — your message for <b>${esc(data.brand)}</b> is on its way to ${esc(cfg.contact.email)}. I'll reply fast.</p>
          </div>`;
      } catch (_) {
        formCard.innerHTML = `
          <div class="form-done">
            <h3>Almost sent</h3>
            <p>Direct send couldn't reach the relay right now (common on local preview before confirmation). Click below to send this exact brief straight from your email app.</p>
            <a class="btn btn-cobalt" href="${mailtoHref}">Open Gmail / Email Draft →</a>
          </div>`;
      }
    });
  }

  // ---------- Scroll Reveals + Number Count-Up ----------
  const rvObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        rvObserver.unobserve(en.target);
        const counter = en.target.querySelector?.("[data-count]");
        if (counter) animateCounter(counter);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );
  $$(".rv").forEach((el) => rvObserver.observe(el));

  // ---------- Smooth Scroll Colour Transitions + Progress + Masonry Parallax ----------
  const sections = $$("[data-theme-target]");
  const themeObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((en) => en.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) document.body.dataset.theme = visible[0].target.dataset.themeTarget;
    },
    { rootMargin: "-32% 0px -38% 0px", threshold: [0, 0.2, 0.5, 0.8] }
  );
  sections.forEach((s) => themeObserver.observe(s));

  const progressFill = $("#progress-fill");
  const topbar = $("#topbar");
  let lastY = window.scrollY;
  let tick = false;

  const onScroll = () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressFill.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;

      if (y > 160 && y > lastY + 5 && !lb.classList.contains("open")) {
        topbar.classList.add("up");
      } else if (y < lastY - 5 || y <= 80) {
        topbar.classList.remove("up");
      }
      lastY = y;

      if (window.innerWidth > 760) {
        const rect = $("#work").getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const offset = (window.innerHeight * 0.5 - rect.top) * 0.14;
          cols.forEach((col) => {
            const f = parseFloat(col.dataset.parallax || "0");
            col.style.transform = `translate3d(0, ${(offset * f * 10).toFixed(1)}px, 0)`;
          });
        }
      } else {
        cols.forEach((col) => (col.style.transform = ""));
      }

      tick = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
