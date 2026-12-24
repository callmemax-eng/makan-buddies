/* ============================================================
   Makan Buddies: the buddies show you around
   Teh Tarik-kun and Nasi Lemak-chan guide visitors in two ways:

   A. Page helper (every page): the pair sit in the bottom-right
      corner, bouncing gently. Tap them and one of them pops up a
      speech bubble with a tip for the page you are on.
   B. Guided tour (Home, once per visit): after the welcome pop-up
      closes, they hop from stop to stop (each menu link, then the
      background pickers) and explain what is there.
      "Show me around" plays it again.

   Everything here is built by this script, so with JavaScript off
   the page simply has no buddies in the corner.
   Styles: the "Buddy guides" section at the end of css/style.css.
   ============================================================ */
(() => {
  "use strict";

  /* ---------- 1. Who talks, and what they say ---------- */

  const BUDDIES = {
    teh: { name: "Teh Tarik-kun", src: "assets/buddies/teh-tarik-kun.svg" },
    nasi: { name: "Nasi Lemak-chan", src: "assets/buddies/nasi-lemak-chan.svg" },
  };

  // Tips for the page helper, by page file name. They take turns talking.
  const TIPS = {
    "index.html": [
      { who: "teh", text: "New here? Tap “Show me around” and we’ll hop you through every page again." },
      { who: "nasi", text: "Scroll down to Pick your vibe and Pick your dish. Your pick follows you to every page!" },
    ],
    "characters.html": [
      { who: "nasi", text: "Tap my picture, or Teh Tarik-kun’s, and we’ll tell you a fun fact about our food." },
      { who: "teh", text: "Keep scrolling to see why we’re better together, like breakfast at the mamak." },
    ],
    "menu.html": [
      { who: "teh", text: "Use the two tabs at the top to switch between Maxwell’s stall and Aleeya’s stall." },
      { who: "nasi", text: "Each stall has a CV, and What I served further down opens the photos and videos. Jom, have a look." },
    ],
    "game.html": [
      { who: "nasi", text: "Move the plate with the arrow keys, your mouse or your finger. Catch the food, dodge the chilli padi!" },
      { who: "teh", text: "You get 60 seconds and 3 lives. Press P to pause. Finish a round and your receipt prints below." },
    ],
    "about.html": [
      { who: "teh", text: "The questions are a tiffin carrier. Tap a tier to open it, one at a time." },
      { who: "nasi", text: "Want to know who did what? Open “Who did what?” in the tiffin." },
    ],
    "styleguide.html": [
      { who: "teh", text: "This is our style sheet: every colour, font and sticker the site is made from." },
    ],
  };

  // Tour stops on Home. `target` is a CSS selector for what the buddies point at.
  //   nav: true    the target is in the menu, so on phones we open the menu first
  //   phone: true  this stop is only shown when the menu is folded up (phones)
  //   corner: true the last stop: the buddies hop into their helper corner
  const TOUR = [
    { who: "teh", target: ".hero-buddies",
      text: "Hi! I’m Teh Tarik-kun, and this is Nasi Lemak-chan. We’re your makan guides today. Jom, follow us!" },
    { who: "nasi", target: ".site-nav .navbar-toggler", phone: true,
      text: "On a phone, the menu hides behind this button. We’ll open it for you." },
    { who: "nasi", target: '.site-nav .nav-link[href="index.html"]', nav: true,
      text: "Home is where you are now. Lost? Tap Home and you’re back at the start." },
    { who: "teh", target: '.site-nav .nav-link[href="characters.html"]', nav: true,
      text: "Characters is all about us lah. Tap either of us there for a fun fact." },
    { who: "nasi", target: '.site-nav .nav-link[href="menu.html"]', nav: true,
      text: "Our Menu has Maxwell’s and Aleeya’s portfolios: their projects, CVs and work they’re proud of." },
    { who: "teh", target: '.site-nav .nav-link[href="game.html"]', nav: true,
      text: "Makan Rush! is our game. Catch the food, dodge the chilli padi. Can beat our score or not?" },
    { who: "nasi", target: '.site-nav .nav-link[href="about.html"]', nav: true,
      text: "About Us shows who made all this, plus a tiffin full of answers." },
    { who: "teh", target: ".bg-picker",
      text: "Pick your vibe and your dish down here. Whatever you choose follows you to every page." },
    { who: "nasi", corner: true,
      text: "That’s the tour! We’ll wait in this corner. Tap us on any page for a tip." },
  ];

  /* ---------- 2. Small helpers ---------- */

  const page = location.pathname.split("/").pop() || "index.html";
  const isHome = page === "index.html";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), Math.max(lo, hi));
  const store = {
    get(key) { try { return sessionStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { sessionStorage.setItem(key, value); } catch (e) { /* private mode */ } },
  };

  // Make an element in one line: el("p", "class-name", { id: "x" })
  function el(tag, className, attrs = {}) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }
  function buddyImg(who) {
    return el("img", "guide-face guide-face--" + who, { src: BUDDIES[who].src, alt: "" });
  }

  /* ---------- 3. Page helper: the pair in the corner ---------- */

  const helper = el("div", "guides");
  const helperButton = el("button", "guides-buddies", {
    type: "button",
    "aria-expanded": "false",
    "aria-controls": "guides-bubble",
    "aria-label": "Ask the buddies for a tip about this page",
  });
  helperButton.append(buddyImg("teh"), buddyImg("nasi"));

  const helperBubble = el("div", "guide-bubble guides-bubble", {
    id: "guides-bubble", role: "dialog", "aria-labelledby": "guides-speaker", tabindex: "-1",
  });
  helperBubble.hidden = true;
  const helperSpeaker = el("p", "guide-speaker", { id: "guides-speaker" });
  const helperText = el("p", "guide-text", { "aria-live": "polite" });
  const helperActions = el("div", "guide-actions");
  const anotherTip = el("button", "guide-link", { type: "button" });
  anotherTip.textContent = "Another tip";
  // Replay the tour: a button on Home, a link to Home everywhere else
  const replay = isHome ? el("button", "guide-link", { type: "button" })
                        : el("a", "guide-link", { href: "index.html?tour" });
  replay.textContent = "Show me around";
  const helperClose = el("button", "button button--small", { type: "button" });
  helperClose.textContent = "Got it";
  const tips = TIPS[page] || TIPS["index.html"];
  if (tips.length > 1) helperActions.append(anotherTip);
  helperActions.append(replay, helperClose);
  helperBubble.append(helperSpeaker, helperText, helperActions);
  helper.append(helperBubble, helperButton);
  document.body.append(helper);

  let tipIndex = 0;
  function showTip() {
    const tip = tips[tipIndex % tips.length];
    helperSpeaker.textContent = BUDDIES[tip.who].name + " says";
    helperSpeaker.dataset.who = tip.who;
    helperText.textContent = tip.text;
    helper.dataset.talking = tip.who; // the speaker gives a little hop
  }
  function openHelper() {
    showTip();
    helperBubble.hidden = false;
    helperButton.setAttribute("aria-expanded", "true");
    helperBubble.focus(); // focus moves into the bubble...
  }
  function closeHelper(returnFocus = true) {
    if (helperBubble.hidden) return;
    helperBubble.hidden = true;
    helperButton.setAttribute("aria-expanded", "false");
    delete helper.dataset.talking;
    if (returnFocus) helperButton.focus(); // ...and back to the buddies when it closes
  }

  helperButton.addEventListener("click", () => (helperBubble.hidden ? openHelper() : closeHelper()));
  helperClose.addEventListener("click", () => closeHelper());
  anotherTip.addEventListener("click", () => { tipIndex += 1; showTip(); });
  if (isHome) replay.addEventListener("click", () => { closeHelper(false); startTour(); });
  helper.addEventListener("keydown", (e) => { if (e.key === "Escape") closeHelper(); });
  // Tapping anywhere else on the page closes the bubble too
  document.addEventListener("pointerdown", (e) => {
    if (!helper.contains(e.target)) closeHelper(false);
  });

  // Makan Rush!: step out of the way while a round is being played,
  // so the buddies never sit on the game or its controls
  const pauseButton = document.getElementById("game-pause-button");
  if (pauseButton) {
    const sync = () => {
      helper.classList.toggle("is-away", !pauseButton.hidden);
      if (!pauseButton.hidden) closeHelper(false);
    };
    new MutationObserver(sync).observe(pauseButton, { attributes: true, attributeFilter: ["hidden"] });
    sync();
  }

  /* ---------- 4. Guided tour (Home only) ---------- */

  if (!isHome) return;

  // Two buddy "actors" that hop over the page, a spotlight, and a bubble
  const spot = el("div", "tour-spot", { "aria-hidden": "true" });
  const actors = { teh: el("div", "tour-actor"), nasi: el("div", "tour-actor") };
  actors.teh.append(buddyImg("teh"));
  actors.nasi.append(buddyImg("nasi"));
  Object.values(actors).forEach((a) => a.setAttribute("aria-hidden", "true"));

  const bubble = el("div", "guide-bubble tour-bubble", {
    role: "dialog", "aria-label": "Tour of Makan Buddies", tabindex: "-1",
  });
  const speaker = el("p", "guide-speaker");
  const text = el("p", "guide-text", { "aria-live": "polite" });
  const actions = el("div", "guide-actions");
  const counter = el("p", "tour-count");
  const back = el("button", "guide-link", { type: "button" });
  back.textContent = "Back";
  const next = el("button", "button button--small", { type: "button" });
  const skip = el("button", "guide-link", { type: "button" });
  skip.textContent = "Skip tour";
  const head = el("div", "tour-head");
  head.append(speaker, counter);
  actions.append(skip, back, next);
  bubble.append(head, text, actions);
  const layer = el("div", "tour");
  layer.hidden = true;
  layer.append(spot, actors.teh, actors.nasi, bubble);
  document.body.append(layer);

  const menu = document.getElementById("site-menu");
  const toggler = document.querySelector(".site-nav .navbar-toggler");
  const menuIsFolded = () => toggler && getComputedStyle(toggler).display !== "none";

  let steps = [];       // the stops for this screen size
  let index = 0;
  let running = false;
  let busy = false;     // true while the buddies are mid-hop
  let returnTo = null;  // where focus goes back to when the tour ends
  const pos = { teh: null, nasi: null }; // where each actor stands now (screen pixels)

  // Open or close the folded phone menu, and wait until it has finished sliding
  function setMenu(open) {
    if (!menu || !window.bootstrap || !menuIsFolded()) return Promise.resolve();
    const shown = menu.classList.contains("show");
    if (open === shown) return Promise.resolve();
    return new Promise((done) => {
      const event = open ? "shown.bs.collapse" : "hidden.bs.collapse";
      const finish = () => { menu.removeEventListener(event, finish); done(); };
      menu.addEventListener(event, finish);
      setTimeout(finish, 600); // in case the event never comes
      const collapse = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
      open ? collapse.show() : collapse.hide();
    });
  }

  // Scroll so the target sits just under the sticky nav, with room below it for the bubble
  function scrollToTarget(target) {
    if (target.closest(".site-nav")) return Promise.resolve();
    const navBottom = document.querySelector(".site-nav").getBoundingClientRect().bottom;
    const delta = target.getBoundingClientRect().top - navBottom - 24;
    if (Math.abs(delta) < 8) return Promise.resolve();
    return new Promise((done) => {
      const finish = () => { window.removeEventListener("scrollend", finish); done(); };
      window.addEventListener("scrollend", finish);
      setTimeout(finish, 900);
      window.scrollBy({ top: delta, behavior: reduceMotion.matches ? "auto" : "smooth" });
    });
  }

  // Work out where the actors stand and where the bubble goes for a stop
  function layout(step) {
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const size = actors.teh.offsetWidth || 64;
    const gap = 8;
    const margin = 12;
    const bubbleW = bubble.offsetWidth;
    const bubbleH = bubble.offsetHeight;

    if (step.corner) {
      // Land exactly where the helper sits, bubble above them
      const box = helperButton.getBoundingClientRect();
      const teh = { x: box.left, y: box.bottom - size };
      return {
        spot: box, teh, nasi: { x: teh.x + size * 0.8, y: teh.y },
        bubble: { x: clamp(box.right - bubbleW, margin, vw - bubbleW - margin), y: box.top - bubbleH - gap * 2 },
        tail: "down",
      };
    }

    const box = step.el.getBoundingClientRect();
    const pairW = size * 1.8;
    const x = clamp(box.left + box.width / 2 - pairW / 2, margin, vw - pairW - margin);
    const roomBelow = vh - box.bottom;
    const need = size + bubbleH + gap * 3;
    const below = roomBelow >= need || roomBelow >= box.top; // pick the roomier side
    const standY = below ? box.bottom + gap : box.top - gap - size;
    const bubbleY = below ? standY + size + gap : standY - gap - bubbleH;
    const bubbleX = clamp(box.left + box.width / 2 - bubbleW / 2, margin, vw - bubbleW - margin);
    return {
      spot: box,
      teh: { x, y: clamp(standY, margin, vh - size - margin) },
      nasi: { x: x + size * 0.8, y: clamp(standY, margin, vh - size - margin) },
      bubble: { x: bubbleX, y: clamp(bubbleY, margin, vh - bubbleH - margin) },
      tail: below ? "up" : "down",
    };
  }

  // The hop: crouch (squash), take off (stretch), arc over, land (squash), settle
  function hop(who, to, delay) {
    const actor = actors[who];
    const from = pos[who] || to;
    pos[who] = to;
    const place = (p, sx = 1, sy = 1) => `translate(${p.x}px, ${p.y}px) scale(${sx}, ${sy})`;
    if (reduceMotion.matches) {
      // Less motion: no hopping, the buddy just fades out and back in at the new spot
      actor.style.transform = place(to);
      return actor.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay }).finished.catch(() => {});
    }
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const height = clamp(distance * 0.35, 40, 160); // longer jumps go higher
    const at = (t) => ({
      x: from.x + (to.x - from.x) * t,
      y: from.y + (to.y - from.y) * t - 4 * height * t * (1 - t), // a parabola
    });
    const frames = [
      { offset: 0, transform: place(from) },
      { offset: 0.14, transform: place(from, 1.18, 0.82) },  // crouch
      { offset: 0.28, transform: place(at(0.15), 0.86, 1.16) }, // stretch on take-off
      { offset: 0.45, transform: place(at(0.45), 0.96, 1.04) },
      { offset: 0.6, transform: place(at(0.7), 1, 1) },
      { offset: 0.76, transform: place(at(0.95), 0.9, 1.12) }, // stretch coming down
      { offset: 0.86, transform: place(to, 1.22, 0.8) },     // squash on landing
      { offset: 1, transform: place(to) },
    ];
    actor.style.transform = place(to);
    return actor.animate(frames, { duration: 720, delay, easing: "linear" }).finished.catch(() => {});
  }

  function placeSpot(box) {
    const pad = 6;
    spot.style.transform = `translate(${box.left - pad}px, ${box.top - pad}px)`;
    spot.style.width = box.width + pad * 2 + "px";
    spot.style.height = box.height + pad * 2 + "px";
  }

  function placeBubble(spotAt, tail, who) {
    bubble.style.transform = `translate(${spotAt.x}px, ${spotAt.y}px)`;
    bubble.dataset.tail = tail;
    // Point the tail at whoever is talking
    const actor = pos[who];
    if (actor) {
      const size = actors.teh.offsetWidth || 64;
      const tailX = clamp(actor.x + size / 2 - spotAt.x, 24, bubble.offsetWidth - 24);
      bubble.style.setProperty("--tail-x", tailX + "px");
    }
  }

  function fillBubble(step) {
    speaker.textContent = BUDDIES[step.who].name;
    speaker.dataset.who = step.who;
    text.textContent = step.text;
    counter.textContent = `${index + 1} of ${steps.length}`;
    back.hidden = index === 0;
    next.textContent = index === steps.length - 1 ? "Done" : "Next";
    Object.entries(actors).forEach(([who, a]) => a.classList.toggle("is-talking", who === step.who));
  }

  // Go to stop number i: open/close the phone menu, scroll, hop, show the bubble
  async function go(i) {
    if (busy) return;
    busy = true;
    index = i;
    const step = steps[index];
    bubble.classList.remove("is-shown");

    await setMenu(Boolean(step.nav));
    step.el = step.corner ? helperButton : document.querySelector(step.target);
    if (!step.corner && !step.el) { busy = false; return go(index + 1 < steps.length ? index + 1 : index); }
    if (!step.corner) await scrollToTarget(step.el);

    fillBubble(step); // fill first so the bubble has its real size for the layout
    const spotAt = layout(step);
    spot.classList.toggle("is-corner", Boolean(step.corner));
    placeSpot(spotAt.spot);
    // The speaker jumps first, the other follows a beat later
    const other = step.who === "teh" ? "nasi" : "teh";
    await Promise.all([hop(step.who, spotAt[step.who], 0), hop(other, spotAt[other], 110)]);
    placeBubble(spotAt.bubble, spotAt.tail, step.who);
    bubble.classList.add("is-shown");
    // Focus moves into the bubble (once it is visible, or the browser refuses)
    if (!bubble.contains(document.activeElement)) next.focus({ preventScroll: true });
    busy = false;
  }

  // Keep everything lined up if the window is resized or scrolled by hand
  let frame = 0;
  function relayout() {
    if (!running || busy) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const step = steps[index];
      const spotAt = layout(step);
      placeSpot(spotAt.spot);
      ["teh", "nasi"].forEach((who) => {
        pos[who] = spotAt[who];
        actors[who].style.transform = `translate(${spotAt[who].x}px, ${spotAt[who].y}px)`;
      });
      placeBubble(spotAt.bubble, spotAt.tail, step.who);
    });
  }
  window.addEventListener("resize", relayout);
  window.addEventListener("scroll", relayout, { passive: true });

  function startTour() {
    if (running) return;
    running = true;
    store.set("mb-toured", "yes");
    // (started from the helper's "Show me around", focus goes back to the buddies)
    const from = document.activeElement;
    returnTo = !from || from === document.body || helper.contains(from) ? helperButton : from;
    const folded = menuIsFolded();
    steps = TOUR.filter((s) => !s.phone || folded).map((s) => ({ ...s }));
    layer.hidden = false;
    // The buddies jump out of their corner to start
    const start = helperButton.getBoundingClientRect();
    const size = actors.teh.offsetWidth || 64;
    pos.teh = { x: start.left, y: start.bottom - size };
    pos.nasi = { x: start.left + size * 0.8, y: start.bottom - size };
    helper.classList.add("is-away");
    window.scrollTo({ top: 0, behavior: "auto" });
    go(0);
  }

  async function endTour() {
    if (!running) return;
    running = false;
    bubble.classList.remove("is-shown");
    layer.hidden = true;
    busy = false;
    await setMenu(false);
    helper.classList.remove("is-away");
    (returnTo && document.contains(returnTo) ? returnTo : helperButton).focus({ preventScroll: true });
  }

  next.addEventListener("click", () => (index === steps.length - 1 ? endTour() : go(index + 1)));
  back.addEventListener("click", () => go(Math.max(0, index - 1)));
  skip.addEventListener("click", endTour);
  layer.addEventListener("keydown", (e) => { if (e.key === "Escape") endTour(); });

  /* ---------- 5. When does the tour start? ----------
     Once per visit, and only after the welcome pop-up has closed.
     index.html?tour (the "Show me around" link on other pages) always starts it. */
  const asked = new URLSearchParams(location.search).has("tour");
  if (!asked && store.get("mb-toured") === "yes") return;
  const welcome = document.getElementById("welcome");
  const welcomePending = welcome && typeof welcome.showModal === "function"
    && store.get("mb-welcomed") !== "yes";
  if (welcomePending) {
    welcome.addEventListener("close", () => wait(350).then(startTour), { once: true });
  } else {
    wait(600).then(startTour);
  }
})();
