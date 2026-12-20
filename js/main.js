/* ============================================================
   Makan Buddies: interactions
   1. Welcome pop-up (Home)
   2. Background switcher and dish pattern (Home, applied on every page)
   3. Fun-fact reveal (Characters)
   4. Tiffin accordion: one tier open at a time (About)
   ============================================================ */

// 1. Welcome pop-up: shows once per visit (per browser tab session)
const welcome = document.getElementById("welcome");
if (welcome && typeof welcome.showModal === "function") {
  let seen = false;
  try { seen = sessionStorage.getItem("mb-welcomed") === "yes"; } catch (e) {}
  if (!seen) {
    setTimeout(() => welcome.showModal(), 400);
    welcome.addEventListener("close", () => {
      try { sessionStorage.setItem("mb-welcomed", "yes"); } catch (e) {}
    });
  }
}

// 2. Background switcher: remembers the choice across pages and visits
const bgButtons = document.querySelectorAll(".bg-option[data-bg]");
const savedBg = document.documentElement.dataset.bg || "";
bgButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.dataset.bg === savedBg));
  button.addEventListener("click", () => {
    const choice = button.dataset.bg;
    if (choice) {
      document.documentElement.dataset.bg = choice;
    } else {
      delete document.documentElement.dataset.bg;
    }
    try { localStorage.setItem("mb-bg", choice); } catch (e) {}
    bgButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  });
});

// 2b. Dish pattern: your favourite dish repeated across the page background
const dishButtons = document.querySelectorAll(".dish-option");
const savedDish = document.documentElement.dataset.dish || "";
dishButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.dataset.dish === savedDish));
  button.addEventListener("click", () => {
    const choice = button.dataset.dish;
    if (choice) {
      document.documentElement.dataset.dish = choice;
    } else {
      delete document.documentElement.dataset.dish;
    }
    try { localStorage.setItem("mb-dish", choice); } catch (e) {}
    dishButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  });
});

// 3. Fun facts: tap a buddy to show or hide its fact
document.querySelectorAll(".buddy-stage-button").forEach((button) => {
  const fact = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    fact.hidden = open;
  });
});

// 4. Tiffin accordion: opening one tier closes the others
// (Newer browsers do this from the shared name="tiffin"; this covers older ones.)
const tiers = document.querySelectorAll(".tiffin details");
tiers.forEach((tier) => {
  tier.addEventListener("toggle", () => {
    if (!tier.open) return;
    tiers.forEach((other) => { if (other !== tier) other.open = false; });
  });
});

/* Hanging signs on Home: swing away from where the pointer comes in */
document.querySelectorAll(".hanger").forEach((hanger) => {
  const swing = (dir) => {
    hanger.style.setProperty("--dir", dir);
    hanger.classList.remove("swing");
    void hanger.offsetWidth; // restart the animation
    hanger.classList.add("swing");
  };
  hanger.addEventListener("pointerenter", (e) => {
    const box = hanger.getBoundingClientRect();
    swing(e.clientX < box.left + box.width / 2 ? -1 : 1);
  });
  hanger.addEventListener("focusin", () => swing(1));
  hanger.addEventListener("animationend", () => hanger.classList.remove("swing"));
});

/* Our Menu gallery: a slot shows its photo or video once the file is uploaded,
   and a friendly placeholder until then */
document.querySelectorAll(".gallery-item").forEach((item) => {
  const media = item.querySelector("img, video");
  const show = () => item.classList.remove("is-empty");
  if (media.tagName === "IMG") {
    if (media.complete && media.naturalWidth) show();
    media.addEventListener("load", show);
  } else {
    if (media.readyState >= 1) show();
    media.addEventListener("loadedmetadata", show);
  }
});

// Buddy animations: respect reduced-motion by pausing on the poster frame.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => document.querySelectorAll('.buddy-video').forEach(v => {
    if (reduce.matches) { v.pause(); v.removeAttribute('autoplay'); } else { v.play().catch(() => {}); }
  });
  sync();
  reduce.addEventListener?.('change', sync);
})();

/* Our Menu: open Aleeya's stall when the link points at it (e.g. from a project page) */
(() => {
  const m = location.hash.match(/^#(maxwell|aleeya)/);
  const tab = m && document.getElementById(m[1] + "-tab");
  if (!tab || !window.bootstrap) return;
  bootstrap.Tab.getOrCreateInstance(tab).show();
  const target = document.querySelector(location.hash);
  if (target) setTimeout(() => target.scrollIntoView(), 200);
})();
