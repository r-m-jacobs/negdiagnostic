/*
  app.js — steps through the tree in tree.js, one screen at a time.
  You shouldn't need to edit this file to change questions or add videos.

  How it works:
  - The address bar's #hash holds the id of the current question or result
    (e.g. page.html#flare), so the browser's Back button works and you can
    link straight to any result, say from a video description.
  - `path` remembers the ids visited, so the result screen can show
    "How you got here".
*/
{
  const T = window.FILM_TREE;
  const N = T.nodes;
  const $ = id => document.getElementById(id);
  let path = [];          // ids visited, oldest first
  let moved = false;      // true once the visitor has clicked something

  // Treat all text from tree.js as plain text, never as HTML.
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- Little landscape sketches for the symptom buttons ---------- */
  let sketchCount = 0;
  function sketch(kind) {
    const id = "sk" + (++sketchCount);
    const base = '<rect width="120" height="80" fill="#bfd1dc"/><circle cx="92" cy="22" r="9" fill="#f6e6b2"/>' +
      '<path d="M0 58Q30 40 60 52T120 48V80H0Z" fill="#5f7a4e"/><rect x="28" y="38" width="3" height="15" fill="#4a3826"/>' +
      '<circle cx="29.5" cy="35" r="8.5" fill="#3d5c36"/>';
    let defs = "", art = base, over = "";
    switch (kind) {
      case "blank": over = '<rect width="120" height="80" fill="#050403"/>'; break;
      case "exposure":
        defs = `<linearGradient id="${id}"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".8"/></linearGradient>`;
        over = `<rect width="120" height="80" fill="url(#${id})"/>`; break;
      case "blur":
        defs = `<filter id="${id}"><feGaussianBlur stdDeviation="2.4"/></filter>`;
        art = `<g filter="url(#${id})">${base}</g>`; break;
      case "fog":
        defs = `<radialGradient id="${id}" cx="0" cy=".45" r=".9"><stop offset="0" stop-color="#ff4a12" stop-opacity=".95"/><stop offset=".55" stop-color="#ff8a2a" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>`;
        over = `<rect width="120" height="80" fill="url(#${id})"/>`; break;
      case "marks":
        over = '<path d="M22 0V80M71 0V80" stroke="#fff" stroke-width=".9"/><path d="M84 60q6-9 13-4t9-6" stroke="#fff" fill="none" stroke-width=".7"/><circle cx="48" cy="20" r="1.2" fill="#fff"/><circle cx="102" cy="68" r="1" fill="#fff"/><circle cx="12" cy="66" r=".9" fill="#fff"/>'; break;
      case "color": over = '<rect width="120" height="80" fill="#e8741c" opacity=".5"/>'; break;
      case "framing": over = `<g opacity=".5" transform="translate(30 -6)">${base}</g>`; break;
      case "partial": over = '<rect x="80" width="40" height="80" fill="#050403"/>'; break;
      default: return "";
    }
    return `<svg viewBox="0 0 120 80" aria-hidden="true"><defs>${defs}</defs>${art}${over}</svg>`;
  }

  /* ---------- Tree helpers ---------- */
  const links = id => [...(N[id].answers || []), ...(N[id].related || [])];

  // Most questions still to answer from this node, counting it (for the progress hint).
  const memo = {};
  function remaining(id, seen = new Set()) {
    const n = N[id];
    if (!n || !n.question || seen.has(id)) return 0;
    if (memo[id] != null) return memo[id];
    seen.add(id);
    const r = 1 + Math.max(...n.answers.map(a => remaining(a.next, new Set(seen))));
    return (memo[id] = r);
  }

  // Accepts a bare video ID or any usual YouTube link; returns the 11-character ID or "".
  function youtubeId(s) {
    s = String(s || "").trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);
    return m ? m[1] : "";
  }

  /* ---------- Screens ---------- */
  function showOnly(screen) {
    ["welcome", "question", "result"].forEach(s => $(s).hidden = s !== screen);
    $("nav").hidden = screen === "welcome";
  }

  function showWelcome() {
    showOnly("welcome");
    $("edge-right").textContent = "";
    if (moved) $("start-btn").focus();
  }

  function showQuestion(id) {
    const n = N[id];
    showOnly("question");
    $("q-text").textContent = n.question;
    $("q-note").hidden = !n.note;
    $("q-note").textContent = n.note || "";
    $("q-tip").hidden = !n.tip;
    $("q-tip").querySelector("span").textContent = n.tip || "";

    const pics = n.answers.some(a => a.sketch);
    $("q-answers").className = "answers" + (pics ? " pics" : "");
    $("q-answers").innerHTML = n.answers.map((a, i) =>
      `<button class="ans" type="button" data-i="${i}">${a.sketch ? sketch(a.sketch) : ""}<span>${esc(a.label)}</span></button>`
    ).join("");
    $("q-answers").querySelectorAll(".ans").forEach(b =>
      b.onclick = () => go(n.answers[+b.dataset.i].next));

    // Progress hint, written like edge printing on the film.
    const step = path.filter(p => N[p] && N[p].question).length;
    const left = remaining(id) - 1;
    $("edge-right").textContent = `Question ${step} · ` +
      (left <= 0 ? "last one" : `at most ${left} more`);
  }

  function list(el, items) {
    $(el).innerHTML = (items || []).map(x => `<li>${esc(x)}</li>`).join("");
  }

  function showResult(id) {
    const n = N[id];
    showOnly("result");
    const kind = n.kind || "cause";
    $("r-kind").className = "kind " + kind;
    $("r-kind").textContent = { cause: "Likely cause", maybe: "A few possible causes", info: "Good to know" }[kind];
    $("r-title").textContent = n.result;
    $("r-explain").textContent = n.explain || "";
    $("r-spot").textContent = n.spot || "";
    $("r-fix").textContent = n.fix || "";
    $("r-maybe").hidden = !(n.candidates || n.narrow);
    list("r-cands", n.candidates);
    list("r-narrow", n.narrow);
    $("edge-right").textContent = "Result";

    // Video: embedded when tree.js has an ID, a placeholder when it doesn't.
    const vid = youtubeId(n.youtube_id);
    if (vid) {
      $("r-video").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vid}?rel=0" title="${esc(n.result)}: video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      $("r-watch").hidden = false;
      $("r-watch").innerHTML = `<a href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener">Watch on YouTube</a>`;
    } else {
      $("r-video").innerHTML = '<div class="soon"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 20l18 12-18 12z" fill="currentColor"/></svg><span>A short video on this is coming soon.</span></div>';
      $("r-watch").hidden = true;
    }

    // Buttons to related branches ("More on photos that came out too dark").
    const rel = n.related || [];
    $("r-related").innerHTML = rel.map((r, i) =>
      `<button class="btn" type="button" data-i="${i}">${esc(r.label)} →</button>`).join("");
    $("r-related").querySelectorAll("button").forEach(b =>
      b.onclick = () => go(rel[+b.dataset.i].next));

    // How you got here: each question and the answer picked.
    const steps = [];
    for (let i = 0; i < path.length - 1; i++) {
      const from = N[path[i]], pick = links(path[i]).find(l => l.next === path[i + 1]);
      if (!from || !pick) continue;
      const asked = from.question || `From “${from.result}”`;
      steps.push(`<li><span class="q">${esc(asked)}</span><br><span class="a">${esc(pick.label)}</span></li>`);
    }
    $("r-path").innerHTML = steps.length ? steps.join("")
      : '<li>You came straight to this page. Press Start over to go through the questions.</li>';
  }

  /* ---------- Moving around ---------- */
  function go(id) { moved = true; location.hash = id; }   // hashchange calls route()

  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id || !N[id]) { path = []; showWelcome(); return; }
    const last = path[path.length - 1];
    if (last === id) { /* same screen, e.g. after a reload */ }
    else if (path[path.length - 2] === id) path.pop();                     // went back
    else if (last && links(last).some(l => l.next === id)) path.push(id);   // went forward
    else path = [id];                                                       // arrived by link
    N[id].question ? showQuestion(id) : showResult(id);
    if (moved) {
      const h = N[id].question ? $("q-text") : $("r-title");
      h.focus({ preventScroll: true });
      const top = document.querySelector(".strip").getBoundingClientRect().top;
      if (top < 0) document.querySelector(".strip").scrollIntoView({ block: "start" });
    }
  }

  function restart() {
    path = [];
    if (location.hash === "#" + T.start) { moved = true; route(); }   // already there: redraw
    else go(T.start);
  }
  $("start-btn").onclick = restart;
  $("restart-btn").onclick = restart;
  $("back-btn").onclick = () => {
    moved = true;
    if (path.length > 1) location.hash = path[path.length - 2];
    else location.hash = "";
  };
  $("site-title").onclick = e => { e.preventDefault(); moved = true; location.hash = ""; };
  addEventListener("hashchange", route);

  /* ---------- Fill in the fixed bits from tree.js ---------- */
  const site = T.site || {};
  if (site.title) { $("site-title").textContent = site.title; }
  $("byline").textContent = site.byline || "";
  if (site.homeUrl) { $("home-link").href = site.homeUrl; $("home-link").textContent = site.homeLabel || site.homeUrl; }
  else $("home-link").hidden = true;
  $("hero-sketches").innerHTML = ["blur", "fog", "exposure", "color"].map(sketch).join("");

  /* ---------- Start ---------- */
  // On claude.ai previews, keep the visitor's path if the page reloads.
  const hot = window.claude && window.claude.hot;
  if (hot) hot.snapshot(() => ({ path }));
  const boot = d => {
    const here = decodeURIComponent(location.hash.slice(1));
    if (d && Array.isArray(d.path) && d.path[d.path.length - 1] === here) path = d.path.filter(p => N[p]);
    route();
  };
  hot && hot.ready ? hot.ready(boot) : boot(hot && hot.data || {});
}
