(function () {
  "use strict";

  var MEDIA = "assets/media/";
  var projects = (window.PROJECTS || []).filter(function (p) { return !p.hidden; });
  // Every gallery shows its clips first, then the stills, keeping each group's order from projects.js.
  projects.forEach(function (p) {
    var isClip = function (m) { return typeof m !== "string"; };
    p.media = p.media.filter(isClip).concat(p.media.filter(function (m) { return !isClip(m); }));
  });
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(d) { var p = d.split("-"); return MONTHS[+p[1] - 1] + " " + p[0]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function src(m) { return typeof m === "string" ? m : m.src; }
  function playLabel(p) { return p.play.type === "video" ? "Watch here" : "Play here"; }
  var CAT = { games: "Game", apps: "App", art: "Art & Design" };

  $("#year").textContent = new Date().getFullYear();
  $("#projCount").dataset.count = projects.filter(function (p) { return p.category !== "art"; }).length;
  // Whole years since the first role in EXPERIENCE (the NovaLearn internship).
  (function () {
    var starts = [];
    (window.EXPERIENCE || []).forEach(function (c) { c.roles.forEach(function (r) { starts.push(r.start); }); });
    if (!starts.length) return;
    var first = starts.sort()[0].split("-"), d = new Date();
    var months = (d.getFullYear() - +first[0]) * 12 + (d.getMonth() + 1 - +first[1]);
    $("#yearsCount").dataset.count = Math.floor(months / 12);
  })();

  /* ---------- Analytics ---------- */
  // GoatCounter counts the page itself; these record the extra things a single page can't show:
  // which projects get opened (as /work/<slug>) and which buttons get clicked (as events).
  // count.js loads async, so anything counted before it arrives waits for the page load.
  function track(o) {
    var send = function () { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count(o); };
    if (window.goatcounter && window.goatcounter.count) send();
    else window.addEventListener("load", send, { once: true });
  }

  // slug -> the other projects in its group (window.RELATED in projects.js)
  var related = {};
  (window.RELATED || []).forEach(function (group) {
    group.forEach(function (slug) {
      // A project can sit in several groups: it links to everyone it shares a group with.
      related[slug] = (related[slug] || []).concat(group.filter(function (o) { return o !== slug && (related[slug] || []).indexOf(o) < 0; }));
    });
  });

  /* ---------- Theme ---------- */
  $("#themeToggle").addEventListener("click", function () {
    var root = document.documentElement;
    var next = (root.dataset.theme || "light") === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- Nav ---------- */
  var nav = $("#nav");
  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navLinks = $$(".nav__links a");
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["about", "experience", "work", "journey", "contact"].forEach(function (id) { spy.observe(document.getElementById(id)); });

  /* ---------- Typed roles ---------- */
  (function () {
    var el = $("#typed");
    var roles = ["Software Engineer", "Programmer", "Interactive Developer", "Game Developer", "Creative Coder"];
    if (reduceMotion) return;
    var r = 0, i = roles[0].length, deleting = true;
    function tick() {
      var word = roles[r];
      if (deleting) {
        i--;
        if (i === 0) { deleting = false; r = (r + 1) % roles.length; }
      } else {
        i++;
        if (i === roles[r].length) { deleting = true; el.textContent = roles[r]; return setTimeout(tick, 1900); }
      }
      el.textContent = roles[r].slice(0, i) || " ";
      setTimeout(tick, deleting ? 45 : 85);
    }
    setTimeout(tick, 2200);
  })();

  /* ---------- Hero particles: sparks that drift and scatter from the cursor ---------- */
  (function () {
    var canvas = $("#heroFx");
    var ctx = canvas.getContext("2d");
    var hero = canvas.parentElement;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, sparks = [], mouse = { x: -9999, y: -9999 }, running = false, visible = true;
    // Sparks use the theme's teal, cyan and turquoise, re-read whenever the theme changes.
    var colors = [];
    function readColors() {
      var cs = getComputedStyle(document.documentElement);
      colors = ["--accent", "--accent-2", "--accent-3"].map(function (v) { return cs.getPropertyValue(v).trim(); });
      if (document.documentElement.dataset.theme === "dark") colors.push("#ffffff");
      sparks.forEach(function (p) { p.c = colors[(Math.random() * colors.length) | 0]; });
    }
    new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    function resize() {
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, W * H / 16000));
      sparks = [];
      for (var k = 0; k < n; k++) sparks.push(make(Math.random() * W, Math.random() * H));
    }
    function make(x, y, burst) {
      var a = Math.random() * Math.PI * 2, s = burst ? 2 + Math.random() * 5 : .15 + Math.random() * .35;
      return { x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (burst ? 0 : .15), r: burst ? 1.5 + Math.random() * 2.5 : .6 + Math.random() * 1.8,
        c: colors[(Math.random() * colors.length) | 0], life: burst ? 1 : -1, tw: Math.random() * 6.28 };
    }
    function star(x, y, r) {
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.4); ctx.quadraticCurveTo(x, y, x + r * 2.4, y);
      ctx.quadraticCurveTo(x, y, x, y + r * 2.4); ctx.quadraticCurveTo(x, y, x - r * 2.4, y);
      ctx.quadraticCurveTo(x, y, x, y - r * 2.4); ctx.fill();
    }
    function frame() {
      if (!visible) { running = false; return; }
      ctx.clearRect(0, 0, W, H);
      for (var k = sparks.length - 1; k >= 0; k--) {
        var p = sparks[k];
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { var f = (14000 - d2) / 14000 * .6; var d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.x += p.vx; p.y += p.vy;
        if (p.life < 0) {
          p.vx *= .96; p.vy *= .96;
          p.vx += (Math.random() - .5) * .02; p.vy += (Math.random() - .5) * .02 - .004;
          if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
          if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
        } else {
          p.vx *= .94; p.vy = p.vy * .94 + .05; p.life -= .018;
          if (p.life <= 0) { sparks.splice(k, 1); continue; }
        }
        p.tw += .05;
        ctx.globalAlpha = p.life > 0 ? p.life : .35 + Math.sin(p.tw) * .3;
        ctx.fillStyle = p.c;
        if (p.r > 1.6) star(p.x, p.y, p.r); else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    function start() { if (!running && !reduceMotion) { running = true; requestAnimationFrame(frame); } }

    hero.addEventListener("pointermove", function (e) { var b = canvas.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
    hero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
    hero.addEventListener("pointerdown", function (e) {
      if (e.target.closest("a, button, .card-char")) return;
      var b = canvas.getBoundingClientRect();
      for (var k = 0; k < 26; k++) sparks.push(make(e.clientX - b.left, e.clientY - b.top, true));
    });
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); }).observe(hero);
    window.addEventListener("resize", resize);
    readColors();
    resize();
    // With reduced motion, draw a single still frame of sparks instead of animating.
    if (reduceMotion) { visible = false; frame(); ctx.globalAlpha = .5; sparks.forEach(function (p) { ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }); ctx.globalAlpha = 1; } else start();

    // Exposed so the combo easter egg can set off a burst.
    window.__burst = function (x, y, n) { var b = canvas.getBoundingClientRect(); for (var k = 0; k < (n || 60); k++) sparks.push(make(x - b.left, y - b.top, true)); start(); };
  })();

  /* ---------- Hero wall: my work playing behind the intro ---------- */
  // Small 220px-tall versions of the card clips (assets/media/hero/), loaded after the page so they
  // never hold up the first paint. Rows drift sideways and pause while the hero is off screen.
  (function () {
    var wall = $("#heroWall"); if (!wall) return;
    // Every clip of every project, dealt out round-robin (each project's 1st clip, then each one's 2nd...)
    // so clips from the same project don't sit side by side.
    var skipHero = window.HERO_SKIP || [];
    var first = window.HERO_FIRST || [], last = window.HERO_LAST || [];
    function rank(p) { var i = first.indexOf(p.slug); return i > -1 ? i : last.indexOf(p.slug) > -1 ? 999 : 100; }
    var ordered = projects.slice().sort(function (a, b) { return rank(a) - rank(b); }); // stable: same rank keeps grid order
    var lists = ordered.map(function (p) {
      var seen = {}, out = [];
      [p.preview].concat(p.media.map(function (m) { return m.clip ? m.src : null; })).forEach(function (f) {
        if (f && !seen[f] && skipHero.indexOf(f) < 0) { seen[f] = 1; out.push(reduceMotion ? p.cover : "hero/" + f); }
      });
      // At most two per project, so no game fills the wall with near-identical footage.
      return out.slice(0, reduceMotion ? 1 : 2);
    });
    // Dealt in three groups (featured studio work, everything else, the edge ones), round-robin within each.
    var items = [];
    [[0, 99], [100, 100], [999, 999]].forEach(function (g) {
      var group = lists.filter(function (l, i) { var r = rank(ordered[i]); return r >= g[0] && r <= g[1]; });
      for (var round = 0; group.some(function (l) { return l.length > round; }); round++)
        group.forEach(function (l) { if (l[round]) items.push(l[round]); });
    });
    var small = window.matchMedia("(max-width: 760px)").matches;
    var ROWS = small ? 4 : 3, PER = small ? 6 : 99;
    // Desktop: the left of the wall sits under the intro text, so each row's scroll starts part-way
    // (a negative animation delay) with its lead clips right beside the profile card.
    var AR = window.HERO_AR || {}, H = 190, GAP = 14;
    function widthOf(f) { return (AR[f.replace(/^hero\//, "")] || 16 / 9) * H; }
    function delays(rows) {
      var card = $(".card-char");
      if (small || reduceMotion || !card) return rows.map(function () { return 0; });
      var wl = wall.getBoundingClientRect().left, c = card.getBoundingClientRect();
      return rows.map(function (row, r) {
        var copy = row.reduce(function (s, f) { return s + widthOf(f) + GAP; }, 0);
        var dur = row.length * 10 + r * 15;
        if (r % 2) { // drifts right: lead clip starts just right of the card
          return dur * ((c.right + GAP - wl) / copy);
        } // drifts left: lead clip ends at the card's left edge
        var T = c.left - GAP - widthOf(row[0]) - wl;
        return dur * ((copy - T) / copy);
      }).map(function (t) { return Math.max(0, t); });
    }
    function build() {
      var rows = [];
      for (var r = 0; r < ROWS; r++) rows.push([]);
      // HERO_ROWS picks which projects lead each row (top, middle, bottom); everything else is dealt after them.
      var lead = window.HERO_ROWS || [], taken = [];
      lead.slice(0, ROWS).forEach(function (slugs, r) {
        slugs.forEach(function (slug) {
          var i = ordered.findIndex(function (p) { return p.slug === slug; });
          if (i > -1) lists[i].forEach(function (f) { rows[r].push(f); taken.push(f); });
        });
      });
      var k = 0;
      items.forEach(function (f) {
        if (taken.indexOf(f) > -1) return;
        var row = rows[k++ % ROWS]; if (row.length < PER) row.push(f);
      });
      // Rows loop, so a row's last clip sits right before its first one. Put the HERO_LAST clips in the
      // middle of the row instead, as far as possible from the lead clips beside the card.
      var lastFiles = [];
      lists.forEach(function (l, i) { if (rank(ordered[i]) === 999) lastFiles = lastFiles.concat(l); });
      var card = $(".card-char"), cr = card && card.getBoundingClientRect();
      rows = rows.map(function (row, r) {
        var tail = row.filter(function (f) { return lastFiles.indexOf(f) > -1; });
        if (!tail.length) return row;
        var rest = row.filter(function (f) { return lastFiles.indexOf(f) < 0; }), at = Math.ceil(rest.length / 2);
        if (!small && !reduceMotion && cr) {
          // desktop: just past the right edge of the screen at load, counted from where the lead clip starts
          var x = r % 2 ? cr.right + GAP : cr.left - GAP - widthOf(rest[0]);
          for (at = 0; at < rest.length && x < window.innerWidth + 40; at++) x += widthOf(rest[at]) + GAP;
        }
        return rest.slice(0, at).concat(tail, rest.slice(at));
      });
      render(rows, delays(rows));
    }
    function render(rows, delay) {
      wall.innerHTML = rows.map(function (row, r) {
        // No src yet: feed() gives each clip its src as its row drifts it near the screen.
        var tiles = row.map(function (f) { return '<img data-src="' + MEDIA + f + '" alt="" decoding="async" width="' + Math.round(widthOf(f)) + '" height="' + H + '">'; }).join("");
        // Two copies back to back so the row loops without a seam.
        return '<div class="wall__row' + (r % 2 ? " wall__row--rev" : "") + '"><div class="wall__track" style="animation-duration:' + Math.round(row.length * 10 + r * 15) + 's;animation-delay:-' + delay[r].toFixed(2) + 's">'  + tiles + tiles + "</div></div>";
      }).join("");
      requestAnimationFrame(function () { wall.classList.add("is-on"); feed(); });
    }
    // The browser's own lazy loading doesn't see clips scrolled off to the side inside the rows, so it
    // fetched nearly the whole wall up front. Instead, give a clip its src once it's within LEAD px of
    // the screen. Rows drift about 30-40px a second, so checking once a second keeps well ahead.
    var LEAD = 400, feeder = 0, onScreen = true;
    function feed() {
      var waiting = wall.querySelectorAll("img[data-src]");
      if (!waiting.length) { clearInterval(feeder); feeder = 0; return; }
      if (onScreen) {
        var right = window.innerWidth + LEAD;
        waiting.forEach(function (img) {
          var b = img.getBoundingClientRect();
          if (b.right > -LEAD && b.left < right) { img.src = img.getAttribute("data-src"); img.removeAttribute("data-src"); }
        });
      }
      if (!feeder) feeder = setInterval(feed, 1000);
    }
    if (document.readyState === "complete") setTimeout(build, 200);
    else window.addEventListener("load", function () { setTimeout(build, 200); }, { once: true });
    new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; wall.classList.toggle("is-paused", !onScreen); }).observe(wall);
  })();

  /* ---------- Tilt ---------- */
  function tilt(el, max) {
    if (!finePointer || reduceMotion) return;
    el.addEventListener("pointermove", function (e) {
      var b = el.getBoundingClientRect();
      var px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
      el.style.setProperty("--ry", ((px - .5) * max * 2).toFixed(2) + "deg");
      el.style.setProperty("--rx", ((.5 - py) * max * 2).toFixed(2) + "deg");
      el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    });
    el.addEventListener("pointerleave", function () { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); });
  }
  $$(".tilt").forEach(function (el) { tilt(el, 9); });

  /* ---------- Reveal + counters + skill bars ---------- */
  var revealer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      $$("[data-count]", e.target).forEach(countUp);
      revealer.unobserve(e.target);
    });
  }, { threshold: .15 });
  $$(".reveal").forEach(function (el) { revealer.observe(el); });

  function countUp(el) {
    var to = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0), t0 = null, dur = 1200;
    if (reduceMotion) { el.textContent = to.toFixed(dec); return; }
    requestAnimationFrame(function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - k, 3));
      el.textContent = v.toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
    });
  }


  /* ---------- Project grid ---------- */
  // Tool logos on the card thumbnail, read from the project's engine line ("Unity · C# · WebGL").
  var LOGOS = { "Unity": "unity", "Unreal Engine": "unreal", "PlayCanvas": "playcanvas", "C#": "csharp", "C++": "cpp",
    "JavaScript": "javascript", "React": "react", "React 19": "react", "Next.js": "nextjs", "TypeScript": "typescript", "three.js": "threejs", "HTML5": "html5", "Clip Studio Paint": "clipstudio", "Adobe Animate": "animate", "Java": "java", "NetBeans": "netbeans",
    "Claude": "claude", "ChatGPT": "chatgpt", "Tripo": "tripo" };
  var AI_TAGS = { "Claude Code": "Claude", "Codex": "ChatGPT", "ChatGPT": "ChatGPT", "Tripo": "Tripo" };
  function toolLogos(p) {
    // AI tools come from the tags (Claude Code, Codex / ChatGPT); everything else from the engine line
    var tools = String(p.engine || "").split(/\s*·\s*/).filter(function (t) { return LOGOS[t]; });
    (p.tags || []).forEach(function (t) { var k = AI_TAGS[t]; if (k && tools.indexOf(k) < 0) tools.push(k); });
    if (!tools.length) return "";
    return '<span class="proj__tools">' + tools.map(function (t) {
      return '<img src="' + MEDIA + "logos/" + LOGOS[t] + '.png" alt="' + esc(t) + '" title="' + esc(t) + '" width="26" height="26" loading="lazy">';
    }).join("") + "</span>";
  }
  var grid = $("#grid");
  grid.innerHTML = projects.map(function (p, i) {
    return '<button class="proj tilt-soft' + (p.featured ? " proj--featured" : "") + '" type="button" data-cat="' + p.category + '" data-i="' + i + '" aria-label="Open ' + esc(p.title) + '">' +
      '<div class="proj__media">' +
        '<img src="' + MEDIA + (p.featured && p.coverLarge ? p.coverLarge : p.cover) + '" alt="" loading="lazy" decoding="async" width="800" height="500">' +
        (p.preview ? '<img class="proj__preview" data-src="' + MEDIA + p.preview + '" alt="">' : "") +
        (p.preview ? '<span class="proj__play">' + (finePointer ? "Hover to preview" : "Preview") + "</span>" : "") +
        (p.play ? '<span class="proj__playable">▶ ' + playLabel(p) + "</span>" : "") +
        toolLogos(p) +
        (p.featured ? '<span class="proj__ribbon badge">Featured</span>' : p.confidential ? '<span class="proj__ribbon proj__client proj__secret">Confidential</span>' : (p.client ? '<span class="proj__ribbon proj__client">Freelance</span>' : "")) +
      "</div>" +
      '<div class="proj__body">' +
        '<div class="proj__meta"><b>' + esc(p.kind) + "</b><span>" + (p.dateLabel ? esc(p.dateLabel) : fmtDate(p.date)) + "</span>" + "</div>" +
        '<h3 class="proj__title">' + esc(p.title) + "</h3>" +
        '<p class="proj__short">' + esc(p.short) + "</p>" +
        '<span class="proj__more">' + (p.category === "art" ? "View artwork" : "View project") + '</span>' +
      "</div></button>";
  }).join("");

  // On touch screens there is no hover, so clips play while the card is mostly on screen.
  var autoplay = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var pv = $(".proj__preview", e.target);
      if (e.isIntersecting && !pv.src) pv.src = pv.dataset.src;
      e.target.classList.toggle("is-playing", e.isIntersecting);
    });
  }, { threshold: .7 });
  $$(".proj", grid).forEach(function (card) {
    tilt(card, 4);
    var pv = $(".proj__preview", card);
    card.addEventListener("click", function () { openProject(+card.dataset.i, 0, true); });
    if (!pv) return;
    // Phone-recorded clips are tall: fit them inside the card instead of cropping to a sliver.
    pv.addEventListener("load", function () { pv.classList.toggle("is-tall", pv.naturalHeight > pv.naturalWidth); });
    if (!finePointer) { if (!reduceMotion) autoplay.observe(card); return; }
    card.addEventListener("pointerenter", function () {
      if (!pv.src) pv.src = pv.dataset.src;
      card.classList.add("is-playing");
      $(".proj__play", card).textContent = "Previewing";
    });
    card.addEventListener("pointerleave", function () {
      card.classList.remove("is-playing");
      $(".proj__play", card).textContent = "Hover to preview";
    });
  });

  // Filters, plus a "Show all" button so the page doesn't start with every card.
  var filterBtns = $$("#filters button"), moreBtn = $("#gridMore");
  var LIMIT = 9, gridState = { f: "all", all: false };
  function applyGrid(animate) {
    var f = gridState.f, n = 0, total = 0;
    $$(".proj", grid).forEach(function (card, idx) {
      var match = f === "all" || card.dataset.cat === f;
      if (match) total++;
      var show = match && (gridState.all || n < LIMIT);
      if (show) n++;
      var wasHidden = card.classList.contains("is-hidden");
      card.classList.toggle("is-hidden", !show);
      // Only the featured card spans two columns when everything is shown.
      card.classList.toggle("proj--featured", show && f === "all" && !!projects[idx].featured);
      if (show && (animate === "all" || (animate === "new" && wasHidden))) {
        card.classList.remove("is-entering"); void card.offsetWidth;
        card.style.animationDelay = (animate === "new" ? 0 : Math.min(n * 40, 400)) + "ms"; card.classList.add("is-entering");
      }
    });
    moreBtn.hidden = gridState.all || total <= LIMIT;
    $("#artInsta").hidden = f !== "art"; // Instagram link for the art filter
    moreBtn.textContent = "Show all " + total + " →";
  }
  filterBtns.forEach(function (b) {
    var f = b.dataset.filter;
    $("sup", b).textContent = f === "all" ? projects.length : projects.filter(function (p) { return p.category === f; }).length;
    b.addEventListener("click", function () {
      filterBtns.forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      gridState.f = f; gridState.all = false;
      applyGrid("all");
    });
  });
  moreBtn.addEventListener("click", function () { gridState.all = true; applyGrid("new"); });
  applyGrid(false);

  /* ---------- Experience ---------- */
  var experience = window.EXPERIENCE || [];
  var now = new Date(), NOW = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
  // Inclusive month count, the way LinkedIn shows "1 yr 9 mos".
  function span(start, end) {
    var a = start.split("-"), b = (end || NOW).split("-");
    var m = (+b[0] - +a[0]) * 12 + (+b[1] - +a[1]) + 1, y = Math.floor(m / 12), r = m % 12;
    return [y ? y + (y > 1 ? " yrs" : " yr") : "", r ? r + (r > 1 ? " mos" : " mo") : ""].filter(Boolean).join(" ");
  }
  var MEDIA_EXP = "assets/media/";
  function thumbOf(src) { return src.replace(/^exp\//, "exp/thumbs/"); }
  function earliest(c) { return c.roles.reduce(function (x, r) { return r.start < x ? r.start : x; }, c.roles[0].start); }
  function latest(c) { return c.roles.some(function (r) { return !r.end; }) ? null : c.roles.reduce(function (x, r) { return r.end > x ? r.end : x; }, c.roles[0].end); }
  $("#experienceList").innerHTML = experience.map(function (c) {
    var current = !c.education && latest(c) === null;
    var ph = c.photos || [], SHOW = 3, ci = experience.indexOf(c);
    return '<article class="exp__co reveal">' +
      '<header class="exp__head">' +
        (c.logo ? '<img class="exp__logo exp__logo--img" src="' + MEDIA_EXP + c.logo + '" alt="' + esc(c.company) + ' logo" width="52" height="52" loading="lazy">'
                : '<span class="exp__logo" aria-hidden="true">' + esc(c.company.charAt(0)) + "</span>") +
        "<div><h3>" + (c.url ? '<a class="exp__site" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.company) + ' <span aria-hidden="true">↗</span></a>' : esc(c.company)) +
          (current ? ' <span class="exp__now">Current</span>' : "") + "</h3>" +
        '<p class="exp__meta">' + esc(c.place) + " · " + (c.years || span(earliest(c), latest(c))) + "</p></div>" +
      "</header>" +
      (ph.length ? '<div class="exp__photos">' + ph.slice(0, SHOW).map(function (src, k) {
        var more = k === SHOW - 1 && ph.length > SHOW ? ph.length - SHOW : 0;
        return '<button type="button" class="exp__photo" data-co="' + ci + '" data-k="' + k + '" aria-label="Open photo ' + (k + 1) + " of " + ph.length + '">' +
          '<img src="' + MEDIA_EXP + thumbOf(src) + '" alt="" width="64" height="64" loading="lazy">' + (more ? '<span class="exp__more">+' + more + "</span>" : "") + "</button>";
      }).join("") + '<button type="button" class="exp__seemore" data-co="' + ci + '" data-k="0">See more →</button></div>' : "") +
      '<ol class="exp__roles">' + c.roles.map(function (r) {
        return '<li class="exp__role">' +
          "<h4>" + esc(r.title) + "</h4>" +
          '<p class="exp__when"><b>' + esc(r.type) + "</b> · " + (r.years ? esc(r.years) : fmtDate(r.start) + " – " + (r.end ? fmtDate(r.end) : "Present") + " · " + span(r.start, r.end)) + "</p>" +
          (r.text ? '<p class="exp__text">' + esc(r.text) + "</p>" : "") +
          '<ul class="chips">' + r.skills.map(function (k) { return "<li>" + esc(k) + "</li>"; }).join("") + "</ul>" +
        "</li>";
      }).join("") + "</ol>" +
      (c.projects.length ? '<p class="exp__projects"><span>Projects here:</span> ' + c.projects.map(function (slug) {
        var i = projects.findIndex(function (p) { return p.slug === slug; });
        return i < 0 ? "" : '<button type="button" class="exp__proj" data-i="' + i + '">' + esc(projects[i].title) + " →</button>";
      }).join("") + "</p>" : "") +
    "</article>";
  }).join("");
  $$(".exp__co").forEach(function (el) { revealer.observe(el); });
  $$(".exp__proj").forEach(function (b) { b.addEventListener("click", function () { openProject(+b.dataset.i, 0, true); }); });

  /* ---------- Photo box (experience photos) ---------- */
  var pbox = $("#photobox"), pboxImg = $("#photoboxImg"), pcur = { c: 0, k: 0 };
  function showPhoto(k) {
    var list = experience[pcur.c].photos;
    pcur.k = (k + list.length) % list.length;
    pboxImg.src = MEDIA_EXP + list[pcur.k];
    pboxImg.alt = experience[pcur.c].company + " photo " + (pcur.k + 1);
    $("#photoboxCount").textContent = (pcur.k + 1) + " / " + list.length;
    $("#photoboxThumbs").innerHTML = list.map(function (src, k) {
      return '<button type="button" data-k="' + k + '" aria-current="' + (k === pcur.k) + '" aria-label="Photo ' + (k + 1) + '"><img src="' + MEDIA_EXP + thumbOf(src) + '" alt=""></button>';
    }).join("");
  }
  $$(".exp__photo, .exp__seemore").forEach(function (b) {
    b.addEventListener("click", function () {
      pcur.c = +b.dataset.co;
      $("#photoboxTitle").textContent = experience[pcur.c].company;
      showPhoto(+b.dataset.k);
      pbox.showModal();
    });
  });
  $("#photoboxThumbs").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) showPhoto(+b.dataset.k); });
  $$("[data-pstep]", pbox).forEach(function (b) { b.addEventListener("click", function () { showPhoto(pcur.k + +b.dataset.pstep); }); });
  $("[data-pclose]", pbox).addEventListener("click", function () { pbox.close(); });
  pbox.addEventListener("click", function (e) { if (e.target === pbox) pbox.close(); });
  pbox.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") showPhoto(pcur.k - 1);
    if (e.key === "ArrowRight") showPhoto(pcur.k + 1);
  });

  /* ---------- Timeline ---------- */
  var ICON_CAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/></svg>';
  var ICON_WORK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>';
  function tlBadge(c, icon) {
    return c && c.logo ? '<img class="tl__icon tl__logo" src="' + MEDIA_EXP + c.logo + '" alt="' + esc(c.company) + ' logo" loading="lazy">' : '<span class="tl__icon">' + icon + "</span>";
  }
  var school = experience.filter(function (c) { return c.education; })[0];
  var edu = [
    { date: "2020-11", title: "BCS (Hons.) Multimedia Computing", sub: "UiTM Shah Alam, Selangor · 2020 to 2023 · CGPA 3.64" }
  ];
  var work = [];
  experience.forEach(function (c) { if (!c.education) c.roles.forEach(function (r) { work.push({ c: c, r: r }); }); });
  // cat matches a Journey filter button: work, edu, or the project category.
  var events = edu.map(function (e) { return { type: "edu", cat: "edu", date: e.date, pic: school && school.logo ? MEDIA_EXP + school.logo : "", html: '<button class="tl__card" type="button" data-exp>' + tlBadge(school, ICON_CAP) + '<span><span class="tl__date">' + e.date.slice(0, 4) + '</span><span class="tl__title">' + esc(e.title) + '</span><span class="tl__sub">' + esc(e.sub) + "</span></span></button>" }; })
    .concat(projects.map(function (p, i) {
      return { type: "proj", cat: p.category, date: p.date, pic: MEDIA + p.cover, html: '<button class="tl__card" type="button" data-i="' + i + '"><img class="tl__thumb" src="' + MEDIA + p.cover + '" alt="" loading="lazy"><span><span class="tl__date">' + (p.dateLabel ? esc(p.dateLabel) : fmtDate(p.date)) + '</span><span class="tl__title">' + esc(p.title) + '</span><span class="tl__sub">' + esc(p.kind) + " · " + esc(p.engine) + "</span></span></button>" };
    }))
    .concat(work.map(function (w) {
      return { type: "work", cat: "work", date: w.r.start, pic: w.c.logo ? MEDIA_EXP + w.c.logo : "", html: '<button class="tl__card" type="button" data-exp>' + tlBadge(w.c, ICON_WORK) + '<span><span class="tl__date">' + fmtDate(w.r.start) + " – " + (w.r.end ? fmtDate(w.r.end) : "Present") + '</span><span class="tl__title">' + esc(w.r.title) + '</span><span class="tl__sub">' + esc(w.c.company) + " · " + esc(w.r.type) + "</span></span></button>" };
    }))
    .sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  var tlEl = $("#timeline");
  // One collapsible group per year, newest open, so the section stays short until someone digs in.
  // Rebuilt for each filter so the cards keep alternating left and right with no gaps.
  function renderTimeline(f, animate) {
    var shown = events.filter(function (e) { return f === "all" || e.cat === f; });
    var years = [];
    shown.forEach(function (e) {
      var y = e.date.slice(0, 4), g = years[years.length - 1];
      if (!g || g.y !== y) years.push(g = { y: y, items: [] });
      g.items.push(e);
    });
    tlEl.innerHTML = years.map(function (g, gi) {
      // Summary line like "1 role · 3 games · 1 artwork", plus a few thumbnails.
      var n = {};
      g.items.forEach(function (e) { n[e.cat] = (n[e.cat] || 0) + 1; });
      var WORDS = { work: ["role", "roles"], edu: ["degree started", "degrees started"], games: ["game", "games"], apps: ["app", "apps"], art: ["artwork", "artworks"] };
      var bits = ["work", "edu", "games", "apps", "art"].filter(function (k) { return n[k]; }).map(function (k) { return k === "edu" ? "Started degree" : n[k] + " " + WORDS[k][n[k] > 1 ? 1 : 0]; });
      var pics = g.items.slice(0, 5).map(function (e) { return e.pic ? '<img src="' + e.pic + '" alt="" loading="lazy">' : ""; }).join("");
      return '<details class="tl-year' + (animate ? " tl--enter" : " reveal") + '"' + (gi === 0 ? " open" : "") + (animate ? ' style="animation-delay:' + Math.min(gi * 60, 400) + 'ms"' : "") + ">" +
        '<summary><span class="tl-year__y">' + g.y + '</span><span class="tl-year__n">' + bits.join(" · ") + '</span><span class="tl-year__pics" aria-hidden="true">' + pics + '</span><span class="tl-year__chev" aria-hidden="true"></span></summary>' +
        '<ol class="timeline">' + g.items.map(function (e) {
          return '<li class="tl' + (e.type === "edu" ? " tl--edu" : e.type === "work" ? " tl--work" : "") + '">' + e.html + "</li>";
        }).join("") + "</ol>" +
        '<button type="button" class="tl-year__collapse">Collapse ' + g.y + " ↑</button></details>";
    }).join("");
    if (!animate) $$(".tl-year", tlEl).forEach(function (d) { revealer.observe(d); });
    $$(".tl-year", tlEl).forEach(function (d) {
      d.addEventListener("toggle", syncToggleAll);
      // Closing from the bottom of a long year: bring its header back into view.
      $(".tl-year__collapse", d).addEventListener("click", function () {
        d.open = false;
        if (d.getBoundingClientRect().top < 70) window.scrollTo({ top: d.getBoundingClientRect().top + window.scrollY - 90, behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
    syncToggleAll();
    $$("button.tl__card", tlEl).forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.hasAttribute("data-exp")) document.getElementById("experience").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        else openProject(+b.dataset.i, 0, true);
      });
    });
  }
  // One button to open or close every year at once.
  var toggleAll = $("#tlToggleAll");
  function syncToggleAll() {
    var ds = $$(".tl-year", tlEl), allOpen = ds.length && ds.every(function (d) { return d.open; });
    toggleAll.textContent = allOpen ? "Collapse all ↑" : "Expand all ↓";
    toggleAll.dataset.open = allOpen ? "1" : "";
  }
  toggleAll.addEventListener("click", function () {
    var open = !toggleAll.dataset.open;
    $$(".tl-year", tlEl).forEach(function (d) { d.open = open; });
    if (!open) { var j = document.getElementById("journey"); if (j.getBoundingClientRect().top < 0) j.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
    syncToggleAll();
  });
  renderTimeline("all", false);
  var tlBtns = $$("#tlFilters button");
  tlBtns.forEach(function (b) {
    var f = b.dataset.filter;
    var n = events.filter(function (e) { return f === "all" || e.cat === f; }).length;
    $("sup", b).textContent = n;
    if (!n) b.hidden = true;
    b.addEventListener("click", function () {
      tlBtns.forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      renderTimeline(f, true);
    });
  });

  /* ---------- Project viewer ---------- */
  var dlg = $("#viewer"), img = $("#viewerImg"), thumbs = $("#viewerThumbs");
  var cur = { p: 0, m: 0 }, lastFocus = null;

  function openProject(pi, mi, push) {
    var p = projects[pi]; if (!p) return;
    cur.p = pi;
    $("#viewerTitle").textContent = p.title;
    $("#viewerMeta").innerHTML = "<b>" + esc(p.kind) + "</b><span>" + (p.dateLabel ? esc(p.dateLabel) : fmtDate(p.date)) + "</span><span>" + CAT[p.category] + "</span>" + (p.client ? "<span>Freelance</span>" : "");
    // First paragraph up front, the rest behind "See more".
    $("#viewerBody").innerHTML = "<p>" + esc(p.body[0]) + "</p>" +
      (p.body.length > 1 ? '<div class="viewer__rest" id="viewerRest" hidden>' + p.body.slice(1).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>" +
        '<button type="button" class="viewer__morebtn" id="viewerMore" aria-expanded="false">See more</button>' : "") +
      (p.clientAssets ? '<p class="viewer__note">The art assets were provided by the client and are AI-generated. I developed the game.</p>' : "");
    [["#viewerPrev", -1, "Previous"], ["#viewerNext", 1, "Next"]].forEach(function (d) {
      var q = projects[(pi + d[1] + projects.length) % projects.length];
      // "project" / "artwork" drops away on narrow screens to keep the bar on one line.
      var label = d[2] + '<span class="viewer__step-kind">' + (q.category === "art" ? " artwork" : " project") + "</span>";
      $(".viewer__step-label", $(d[0])).innerHTML = d[1] < 0 ? "← " + label : label + " →";
      $(".viewer__step-title", $(d[0])).textContent = q.title;
    });
    $("#viewerTags").innerHTML = p.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    var rel = (related[p.slug] || []).map(function (slug) {
      return projects.findIndex(function (q) { return q.slug === slug; });
    }).filter(function (i) { return i > -1; });
    $("#viewerRelated").hidden = !rel.length;
    $("#viewerRelatedList").innerHTML = rel.map(function (i) {
      var q = projects[i];
      return '<button type="button" class="rel" data-rel="' + i + '"><img src="' + MEDIA + q.cover + '" alt=""><span><b>' + esc(q.title) + '</b><span>' + esc(q.kind) + "</span></span></button>";
    }).join("");
    $("#viewerLinks").innerHTML = p.links.map(function (l, k) { return '<a class="btn' + (k ? " btn--ghost" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>"; }).join("");
    thumbs.innerHTML = p.media.map(function (m, k) {
      var clip = typeof m !== "string";
      return '<button type="button" data-k="' + k + '" class="' + (clip ? "is-clip" : "") + '" aria-label="' + (clip ? "Clip " : "Image ") + (k + 1) + '"><img src="' + MEDIA + "thumbs/" + src(m) + '" alt="" loading="lazy"></button>';
    }).join("");
    showMedia(mi || 0);
    if (!dlg.open) { lastFocus = document.activeElement; dlg.showModal(); document.body.style.overflow = "hidden"; }
    dlg.scrollTop = 0;
    var rest = $("#viewerRest"); if (rest) rest.hidden = true;
    if (push) history.replaceState(null, "", "#work/" + p.slug);
    track({ path: "/work/" + p.slug, title: p.title });
    document.dispatchEvent(new CustomEvent("project:open", { detail: { slug: p.slug } })); // pack.js shows the card slot
  }
  function showMedia(k) {
    var list = projects[cur.p].media, n = list.length;
    cur.m = (k + n) % n;
    var m = list[cur.m], p = projects[cur.p];
    stopEmbed();
    img.src = MEDIA + src(m);
    img.alt = p.title + ", " + (typeof m === "string" ? "image " : "clip ") + (cur.m + 1);
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    $("#viewerClip").hidden = typeof m === "string";
    $("#viewerPlay").hidden = !p.play && !outLink(p);
    $("#viewerCount").textContent = (cur.m + 1) + " / " + n;
    $$(".viewer__nav", $("#viewer")).forEach(function (b) { b.hidden = n < 2; });
    $("#viewerCount").hidden = n < 2;
    $$("button", thumbs).forEach(function (b, i) { b.setAttribute("aria-current", i === cur.m ? "true" : "false"); });
    var active = thumbs.children[cur.m];
    if (active) thumbs.scrollTo({ left: active.offsetLeft - thumbs.clientWidth / 2 + active.clientWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
    // Warm the next image so arrowing through feels instant.
    var nx = list[(cur.m + 1) % n]; if (typeof nx === "string") (new Image()).src = MEDIA + nx;
  }
  // A small pill in the corner of the gallery starts the game or video in place of the GIFs;
  // pressing it again (or moving to another slide) closes it and brings the gallery back.
  var embed = $("#viewerEmbed"), playBtn = $("#viewerPlay");
  // Work that can't run inside the page: its first "Play / View / Watch" link, opened in a new tab.
  function outLink(p) { return p.links.filter(function (l) { return /^(play|view|watch)/i.test(l.label); })[0]; }
  function setPlayLabel() {
    var p = projects[cur.p], out = !p.play && outLink(p);
    playBtn.classList.toggle("is-on", !embed.hidden);
    playBtn.classList.toggle("is-out", !!out);
    if (out) {
      // "Play on itch.io (password: malam13)" -> label plus the note on a second line
      var m = out.label.match(/^(.*?)\s*\((.*)\)$/);
      $("#viewerPlayLabel").innerHTML = esc(m ? m[1] : out.label) + " ↗" + (m ? "<small>" + esc(m[2]) + "</small>" : "");
      return;
    }
    $("#viewerPlayLabel").textContent = !embed.hidden ? "Back to gallery" : p.play && p.play.type === "video" ? "Watch here" : "Play here";
  }
  function startEmbed() {
    var p = projects[cur.p];
    // Portrait (phone) games get a frame of their own shape instead of being stretched wide.
    var shape = p.play.w ? ' style="aspect-ratio:' + p.play.w + " / " + p.play.h + '"' : "";
    embed.innerHTML = '<iframe src="' + esc(p.play.src) + '" title="' + esc(p.title) + '"' + shape + ' allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope" allowfullscreen></iframe>';
    embed.hidden = false; setPlayLabel();
    track({ path: (p.play.type === "video" ? "watch: " : "play: ") + p.title, event: true });
  }
  function stopEmbed() { embed.innerHTML = ""; embed.hidden = true; if (projects[cur.p]) setPlayLabel(); }
  playBtn.addEventListener("click", function () {
    var p = projects[cur.p], out = !p.play && outLink(p);
    if (out) {
      window.open(out.url, "_blank", "noopener");
      track({ path: "link: " + p.title + " – " + out.label.replace(/\s*\(.*\)/, "") + " (gallery button)", title: out.url, event: true });
      return;
    }
    if (embed.hidden) startEmbed(); else stopEmbed();
  });
  function closeViewer() { if (dlg.open) dlg.close(); }
  dlg.addEventListener("close", function () {
    if (dlg.open) return; // reopened before this queued event ran
    document.body.style.overflow = "";
    img.removeAttribute("src");
    stopEmbed();
    if (location.hash.indexOf("#work/") === 0) history.replaceState(null, "", "#work");
    if (lastFocus) lastFocus.focus();
  });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) return closeViewer();
    if (e.target.closest("#viewerMore")) {
      var rest = $("#viewerRest"), btn = $("#viewerMore"), open = rest.hidden;
      rest.hidden = !open; btn.textContent = open ? "See less" : "See more"; btn.setAttribute("aria-expanded", open);
      return;
    }
    var r = e.target.closest("[data-rel]");
    if (r) return openProject(+r.dataset.rel, 0, true);
    var t = e.target.closest("[data-close],[data-step],[data-k],[data-proj]");
    if (!t) return;
    if (t.hasAttribute("data-close")) closeViewer();
    else if (t.dataset.step) showMedia(cur.m + +t.dataset.step);
    else if (t.dataset.k) showMedia(+t.dataset.k);
    else if (t.dataset.proj) openProject((cur.p + +t.dataset.proj + projects.length) % projects.length, 0, true);
  });
  // Count clicks on a project's outbound links (itch.io, YouTube, guides).
  $("#viewerLinks").addEventListener("click", function (e) {
    var a = e.target.closest("a"); if (!a) return;
    track({ path: "link: " + projects[cur.p].title + " – " + a.textContent.replace(" ↗", "").replace(/\s*\(.*\)/, ""), title: a.href, event: true });
  });
  dlg.addEventListener("keydown", function (e) {
    if (!embed.hidden) return;
    if (e.key === "ArrowRight") { e.preventDefault(); showMedia(cur.m + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); showMedia(cur.m - 1); }
  });
  // Swipe on touch screens
  (function () {
    var x0 = null, stage = $(".viewer__stage");
    stage.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (x0 === null || !embed.hidden) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) showMedia(cur.m + (dx < 0 ? 1 : -1));
    });
  })();

  // Deep links: #work/<slug>
  function fromHash() {
    var m = location.hash.match(/^#work\/([\w-]+)/);
    if (!m) return;
    var i = projects.findIndex(function (p) { return p.slug === m[1]; });
    if (i > -1) openProject(i, 0, false);
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();

  /* ---------- Copy email ---------- */
  var toastEl = $("#toast"), toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2200); }
  $$(".socials a").forEach(function (a) {
    a.addEventListener("click", function () { track({ path: "contact: " + a.textContent, event: true }); });
  });
  $("#copyEmail").addEventListener("click", function () {
    track({ path: "contact: copy email", event: true });
    var email = this.dataset.email;
    var done = function () { toast("Email copied: " + email); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(email).then(done, fallback); else fallback();
    function fallback() {
      var t = document.createElement("textarea"); t.value = email; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast(email); }
      document.body.removeChild(t);
    }
  });

  /* ---------- Easter egg: the Konami code ---------- */
  (function () {
    var seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    var pos = 0, recent = [], keys = $$(".footer__egg kbd");
    function paint() { keys.forEach(function (k, i) { k.classList.toggle("is-hit", i < pos); }); }
    document.addEventListener("keydown", function (e) {
      if (dlg.open || /input|textarea/i.test(e.target.tagName)) return;
      if (e.repeat) return; // holding a key down shouldn't count as extra presses
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      // Progress is the longest run of recent keys that matches the start of the code,
      // so an extra arrow (up up up down ...) keeps you on track instead of starting over.
      recent.push(k); recent = recent.slice(-seq.length);
      pos = 0;
      for (var n = recent.length; n > 0; n--) {
        if (recent.slice(-n).join() === seq.slice(0, n).join()) { pos = n; break; }
      }
      paint();
      if (pos === seq.length) { pos = 0; recent = []; setTimeout(paint, 900); combo(); }
    });
    function combo() {
      var el = document.createElement("div");
      el.className = "combo"; el.textContent = "10-HIT COMBO!";
      document.body.appendChild(el);
      setTimeout(function () { el.remove(); }, 1900);
      if (!reduceMotion) { document.body.classList.remove("shake"); void document.body.offsetWidth; document.body.classList.add("shake"); }
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      setTimeout(function () { if (window.__burst) window.__burst(window.innerWidth / 2, window.innerHeight * .42, 140); }, 350);
      toast("Achievement unlocked: Old-school gamer");
    }
  })();
})();
