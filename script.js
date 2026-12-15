/* LIFE MIX PROSHOT: page behaviour. All content lives in config.js. */
(function () {
  "use strict";

  var cfg = window.LIFEMIX_CONFIG;
  if (!cfg || !cfg.products || !cfg.products.length) return;

  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement;
  var products = cfg.products;
  var count = products.length;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  var stage = $("stage"), hero = $("hero"), dotsBox = $("dots"), infoBox = $("info");
  var cta = $("cta"), toggle = $("toggle"), live = $("live"), toast = $("toast");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  root.style.setProperty("--slide-ms", cfg.carousel.slideDuration + "ms");
  root.style.setProperty("--move-ms", cfg.carousel.transitionDuration + "ms");

  /* ------------------------------------------------------------------
     Notices and links
     ------------------------------------------------------------------ */
  var toastTimer;
  function notify(text) {
    clearTimeout(toastTimer);
    toast.textContent = text;
    toast.classList.add("is-on");
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 3600);
  }

  // Only complete web addresses count as configured; anything else is
  // treated as empty so a typo can never produce a broken link.
  function cleanUrl(value) {
    var v = String(value || "").trim();
    return /^https?:\/\/[^\s/]+\.[^\s]+$/i.test(v) ? v : "";
  }

  function whatsappUrl() {
    var n = String(cfg.contact.whatsappNumber || "").replace(/\D/g, "").replace(/^00/, "");
    if (/^0\d{10}$/.test(n)) n = "90" + n.slice(1);        // 05XX... to 905XX...
    else if (/^5\d{9}$/.test(n)) n = "90" + n;             // 5XX...  to 905XX...
    if (!/^[1-9]\d{9,14}$/.test(n)) return "";
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(cfg.contact.whatsappMessage || "");
  }

  // A configured link is a normal link. An empty one behaves as a button
  // that shows the matching notice.
  function setLink(el, url, notice) {
    el._notice = url ? "" : notice;
    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener";
      el.removeAttribute("role");
      el.removeAttribute("tabindex");
    } else {
      el.removeAttribute("href");
      el.removeAttribute("target");
      el.removeAttribute("rel");
      el.setAttribute("role", "button");
      el.tabIndex = 0;
    }
    if (el._bound) return;
    el._bound = true;
    el.addEventListener("click", function (e) {
      if (!el._notice) return;
      e.preventDefault();
      notify(el._notice);
    });
    el.addEventListener("keydown", function (e) {
      if (el._notice && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        notify(el._notice);
      }
    });
  }

  function videoUrl(p) { return cleanUrl(cfg.videos[p.videoKey]); }

  var contactLinks = {
    whatsapp:  [whatsappUrl(), cfg.messages.whatsappSoon],
    instagram: [cleanUrl(cfg.contact.instagramUrl), cfg.messages.socialSoon],
    facebook:  [cleanUrl(cfg.contact.facebookUrl), cfg.messages.socialSoon],
    website:   [cleanUrl(cfg.contact.websiteUrl), cfg.messages.socialSoon]
  };
  Array.prototype.forEach.call(document.querySelectorAll("[data-link]"), function (el) {
    var link = contactLinks[el.getAttribute("data-link")];
    setLink(el, link[0], link[1]);
  });

  /* ------------------------------------------------------------------
     Build slides, text, indicators and background layers
     ------------------------------------------------------------------ */
  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function rgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return (n >> 16) + " " + ((n >> 8) & 255) + " " + (n & 255);
  }

  var atmosphere = $("atmosphere");
  var items = products.map(function (p, i) {
    var it = { p: p, state: "idle", promise: null };

    // Slide: the first one already exists in the HTML for a fast first paint.
    it.slide = i === 0 ? stage.querySelector("[data-first]") : make("div", "slide");
    if (i === 0) {
      it.link = it.slide.querySelector(".poster");
      it.img = it.slide.querySelector("img");
    } else {
      it.link = make("a", "poster");
      it.img = make("img");
      it.img.width = 1122; it.img.height = 1402;
      it.img.draggable = false;
      it.link.appendChild(it.img);
      it.slide.appendChild(it.link);
      stage.appendChild(it.slide);
    }
    it.img.alt = p.name + " ürün görseli";
    it.slide.setAttribute("role", "group");
    it.slide.setAttribute("aria-roledescription", "slayt");
    it.slide.setAttribute("aria-label", (i + 1) + " / " + count + ": " + p.name);
    it.link.setAttribute("aria-label", p.name + " ürün videosunu izle");
    setLink(it.link, videoUrl(p), cfg.messages.videoSoon);

    // Text
    it.info = i === 0 ? infoBox.querySelector(".info") : make("div", "info");
    it.info.textContent = "";
    it.info.style.setProperty("--tint", p.theme.tint);   // keeps its own colour while fading out
    it.info.appendChild(make("h2", "info-name", p.name));
    it.info.appendChild(make("p", "info-tag", p.tagline));
    it.info.appendChild(make("p", "info-ing", p.ingredients));
    if (i > 0) infoBox.appendChild(it.info);

    // Background layer
    it.air = i === 0 ? atmosphere.querySelector(".air") : make("div", "air");
    it.air.style.setProperty("--a-deep", p.theme.deep);
    it.air.style.setProperty("--a-mid", p.theme.mid);
    it.air.style.setProperty("--a-glow", rgb(p.theme.accent));
    it.air.style.setProperty("--lx", p.theme.light[0]);
    it.air.style.setProperty("--ly", p.theme.light[1]);
    if (i > 0) atmosphere.appendChild(it.air);

    // Indicator
    it.dot = make("button", "dot");
    it.dot.type = "button";
    it.dot.setAttribute("aria-label", p.name + " ürününü göster");
    it.bar = make("b");
    it.dot.appendChild(make("i")).appendChild(it.bar);
    it.dot.addEventListener("click", function () { go(i, true); });
    it.bar.addEventListener("animationend", function () {
      // Never let autoplay replace a choice whose picture is still loading.
      if (i === index && goal === index) go(i + 1, false);
    });
    dotsBox.appendChild(it.dot);
    return it;
  });

  /* ------------------------------------------------------------------
     Images: a slide is only shown once its picture is decoded
     ------------------------------------------------------------------ */
  function load(i) {
    var it = items[mod(i)];
    if (it.promise && it.state !== "failed") return it.promise;
    it.state = "loading";
    it.promise = new Promise(function (resolve) {
      function done(ok) {
        if (it.state !== "loading") return;
        it.state = ok ? "ready" : "failed";
        it.slide.classList.toggle("is-failed", !ok);
        layout(0);
        resolve(ok);
      }
      function decoded() {
        if (!it.img.decode) return done(true);
        it.img.decode().then(function () { done(true); }, function () { done(it.img.naturalWidth > 0); });
      }
      it.img.onload = decoded;
      it.img.onerror = function () { done(false); };
      if (it.img.getAttribute("src") !== it.p.image || it.slide.classList.contains("is-failed")) it.img.src = it.p.image;
      if (it.img.complete) { if (it.img.naturalWidth) decoded(); else done(false); }
    });
    return it.promise;
  }

  /* ------------------------------------------------------------------
     Carousel
     ------------------------------------------------------------------ */
  var index = 0, request = 0;
  var goal = 0;   // where we are heading; differs from index only while a picture loads
  var pausedByUser = reduced.matches, touching = false, hovering = false, focused = false;

  function mod(n) { return ((n % count) + count) % count; }

  // Shortest signed distance from the active slide, so the line-up loops.
  function offset(i) {
    var d = mod(i - index);
    return d > count / 2 ? d - count : d;
  }

  // drag is measured in slides: -1 is a full step to the left.
  function layout(drag) {
    items.forEach(function (it, i) {
      var x = offset(i) + drag, a = Math.abs(x);
      var known = it.state === "ready" || it.state === "failed" || i === index;
      it.slide.style.transform = "translate3d(" + (x * 95) + "%,0,0) scale(" + (1 - Math.min(a, 1) * 0.15) + ")";
      it.slide.style.opacity = !known || a >= 1.9 ? 0 : 1 - Math.min(a, 1) * 0.62;
      it.slide.style.zIndex = 10 - Math.round(a * 2);
    });
  }

  function render() {
    var p = items[index].p;
    items.forEach(function (it, i) {
      var on = i === index;
      it.slide.inert = !on;
      if (on) it.dot.classList.remove("is-pending");
      if (on) it.slide.removeAttribute("aria-hidden"); else it.slide.setAttribute("aria-hidden", "true");
      it.info.classList.toggle("is-on", on);
      it.air.classList.toggle("is-on", on);
      if (on) it.dot.setAttribute("aria-current", "true"); else it.dot.removeAttribute("aria-current");
    });
    root.style.setProperty("--deep", p.theme.deep);
    root.style.setProperty("--mid", p.theme.mid);
    root.style.setProperty("--accent", p.theme.accent);
    root.style.setProperty("--on-accent", p.theme.onAccent);
    root.style.setProperty("--tint", p.theme.tint);
    if (themeMeta) themeMeta.content = p.theme.deep;
    setLink(cta, videoUrl(p), cfg.messages.videoSoon);
    cta.setAttribute("aria-label", "Ürünü Keşfet: " + p.name);
    layout(0);
  }

  // The indicator's fill animation is the timer. Moving to another slide
  // starts a fresh fill, so the countdown and the bar cannot disagree.
  function go(target, manual) {
    target = mod(target);
    var mine = ++request;
    goal = target;
    items.forEach(function (it, i) { it.dot.classList.toggle("is-pending", i === goal && goal !== index); });
    if (target === index) {
      var bar = items[index].bar;          // same slide chosen again: restart its countdown
      bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
      layout(0);
      return;
    }
    load(target).then(function () {
      if (mine !== request) return;
      index = target;
      render();
      if (manual) live.textContent = items[index].p.name + ", " + (index + 1) + " / " + count;
      load(index + 1);
      load(index - 1);
    });
  }

  function sync() {
    var playing = !pausedByUser && !touching && !hovering && !focused && !document.hidden;
    root.classList.toggle("is-playing", playing);
    toggle.setAttribute("aria-label", pausedByUser ? "Otomatik geçişi başlat" : "Otomatik geçişi duraklat");
    toggle.querySelector("use").setAttribute("href", pausedByUser ? "#i-play" : "#i-pause");
  }

  $("prev").addEventListener("click", function () { go(goal - 1, true); });
  $("next").addEventListener("click", function () { go(goal + 1, true); });
  toggle.addEventListener("click", function () { pausedByUser = !pausedByUser; sync(); });

  hero.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(goal - 1, true); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(goal + 1, true); }
  });
  hero.addEventListener("focusin", function (e) {
    var visible = true;
    try { visible = e.target.matches(":focus-visible"); } catch (err) { /* older browsers */ }
    focused = visible && e.target !== toggle;
    sync();
  });
  hero.addEventListener("focusout", function () { focused = false; sync(); });
  document.addEventListener("visibilitychange", sync);
  if (reduced.addEventListener) reduced.addEventListener("change", function () { pausedByUser = reduced.matches; sync(); });

  /* ---- Swipe and drag ---- */
  var startX = 0, startY = 0, startT = 0, dx = 0, pointer = null, dragging = false, swallowClick = false;

  stage.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hovering = true; sync(); } });
  stage.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { hovering = false; sync(); } });
  stage.addEventListener("dragstart", function (e) { e.preventDefault(); });

  stage.addEventListener("pointerdown", function (e) {
    if (!e.isPrimary || e.button > 0) return;
    pointer = e.pointerId; startX = e.clientX; startY = e.clientY; startT = e.timeStamp;
    dx = 0; dragging = false; swallowClick = false; touching = true;
    sync();
  });
  window.addEventListener("pointermove", function (e) {
    if (e.pointerId !== pointer) return;
    dx = e.clientX - startX;
    if (!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - startY)) {
      dragging = true;
      stage.classList.add("is-dragging");
      load(index + 1); load(index - 1);
    }
    if (dragging) layout(Math.max(-1, Math.min(1, dx / (items[index].slide.offsetWidth * 0.95))));
  });
  function release(e) {
    if (e.pointerId !== pointer) return;
    pointer = null; touching = false;
    if (dragging) {
      dragging = false; swallowClick = true;
      setTimeout(function () { swallowClick = false; }, 60);
      stage.classList.remove("is-dragging");
      var speed = Math.abs(dx) / Math.max(1, e.timeStamp - startT);
      var far = Math.abs(dx) > items[index].slide.offsetWidth * 0.22 || (speed > 0.35 && Math.abs(dx) > 24);
      if (far && e.type !== "pointercancel") go(index + (dx < 0 ? 1 : -1), true);
      else layout(0);
    }
    sync();
  }
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);

  stage.addEventListener("click", function (e) {
    if (swallowClick) { e.preventDefault(); e.stopPropagation(); return; }
    // A tap beside the active picture moves towards that neighbour.
    if (!items[index].link.contains(e.target)) {
      var box = items[index].slide.getBoundingClientRect();
      if (e.clientX < box.left) go(index - 1, true);
      else if (e.clientX > box.right) go(index + 1, true);
    }
  }, true);

  /* ------------------------------------------------------------------
     Start: Spark first, then its neighbours once it is on screen
     ------------------------------------------------------------------ */
  render();
  load(0).then(function () {
    sync();
    load(1).then(function () { load(count - 1); });
  });
})();
