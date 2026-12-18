/* ============================================================
   Makan Rush!  A catching game for Makan Buddies
   Flow (from the game flow chart):
   1. Start screen: rules and a Play button
   2. Game starts: 60 seconds, 3 lives, score 0
   3. Items fall from the top; the player moves the plate
   4. Food: +10 points and its name pops up. Chilli padi: -1 life
   5. Time and lives left? Keep playing (back to 3)
   6. No: game over, show score and high score, Play again or I'm full
   Pause (button, P or Esc) stops mid-game: Resume, Restart or Quit
   ============================================================ */

(() => {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // ---------- Screens and HUD (HTML laid over the canvas) ----------
  const startScreen = document.getElementById("game-start");
  const overScreen = document.getElementById("game-over");
  const playButton = document.getElementById("game-play");
  const againButton = document.getElementById("game-again");
  const hudScore = document.getElementById("hud-score");
  const hudLives = document.getElementById("hud-lives");
  const hudTime = document.getElementById("hud-time");
  const finalScore = document.getElementById("final-score");
  const finalBest = document.getElementById("final-best");
  const finalNote = document.getElementById("final-note");
  // The receipt under the game
  const receiptTitle = document.getElementById("receipt-title");
  const receiptMeta = document.getElementById("receipt-meta");
  const receiptLines = document.getElementById("receipt-lines");
  const receiptTotals = document.getElementById("receipt-totals");
  const receiptNote = document.getElementById("receipt-note");
  const pauseScreen = document.getElementById("game-pause");
  const pauseButton = document.getElementById("game-pause-button");
  const resumeButton = document.getElementById("game-resume");
  const restartButton = document.getElementById("game-restart");
  const quitButton = document.getElementById("game-quit");
  const fullButton = document.getElementById("game-full");

  // ---------- Colours come from the site's tokens, never hard-coded ----------
  const css = getComputedStyle(document.documentElement);
  const color = (name) => css.getPropertyValue(name).trim();
  const INK = color("--ink");
  const LEAF_DEEP = color("--leaf-deep");
  const SAMBAL_DEEP = color("--sambal-deep");
  const SAMBAL = color("--sambal");
  const YOLK = color("--yolk");

  // ---------- The game world is 800 x 600, scaled to fit the screen ----------
  const W = 800;
  const H = 600;
  const GAME_SECONDS = 60;
  const START_LIVES = 3;
  const BEST_KEY = "mb-rush-best";

  // ---------- Items ----------
  const load = (src) => { const img = new Image(); img.src = src; return img; };
  const FOODS = [
    { name: "Roti canai", img: load("assets/game/roti.svg"), points: 10 },
    { name: "Satay", img: load("assets/game/satay.svg"), points: 10 },
    { name: "Cendol", img: load("assets/game/cendol.svg"), points: 10 },
    { name: "Kuih lapis", img: load("assets/game/kuih-lapis.svg"), points: 10 },
    { name: "Karipap", img: load("assets/game/karipap.svg"), points: 10 },
    { name: "Laksa", img: load("assets/game/laksa.svg"), points: 10 },
    { name: "Rendang ayam", img: load("assets/game/rendang.svg"), points: 10 },
  ];
  const CHILLI = { name: "Chilli padi", img: load("assets/game/chilli.svg"), chilli: true };
  const plateImg = load("assets/game/plate.svg");

  const ITEM_SIZE = 64;
  const PLATE_W = 160;
  const PLATE_H = 44;
  const PLATE_Y = H - 70;
  const PLATE_SPEED = 620; // pixels per second with the keyboard

  // ---------- State ----------
  let state = "start"; // start | playing | paused | over
  let score, lives, timeLeft, items, popups, spawnTimer, plateX, targetX, caught, lastTime, rafId;
  const keys = { left: false, right: false };

  function reset() {
    score = 0;
    lives = START_LIVES;
    timeLeft = GAME_SECONDS;
    items = [];
    popups = [];
    spawnTimer = 0;
    plateX = W / 2;
    targetX = null;
    caught = Object.fromEntries(FOODS.map((f) => [f.name, 0]));
    updateHud();
  }

  // ---------- Difficulty: faster and busier as the clock runs down ----------
  function progress() { return 1 - timeLeft / GAME_SECONDS; } // 0 at start, 1 at the end
  function spawnEvery() { return 0.9 - 0.5 * progress(); }    // seconds between items
  function fallSpeed() { return 170 + 230 * progress(); }      // pixels per second
  function chilliChance() { return 0.22 + 0.13 * progress(); }

  function spawn() {
    const isChilli = Math.random() < chilliChance();
    const kind = isChilli ? CHILLI : FOODS[Math.floor(Math.random() * FOODS.length)];
    items.push({
      kind,
      x: ITEM_SIZE / 2 + Math.random() * (W - ITEM_SIZE),
      y: -ITEM_SIZE,
      speed: fallSpeed() * (0.85 + Math.random() * 0.3),
      spin: (Math.random() - 0.5) * 2,
      angle: Math.random() * Math.PI,
    });
  }

  // ---------- Main loop ----------
  function frame(now) {
    // Seconds since the last frame. On a slow device this is bigger, so the
    // clock stays honest; the movement is done in small steps so nothing
    // jumps through the plate.
    let dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.25));
    lastTime = now;
    while (state === "playing" && dt > 0) {
      const step = Math.min(dt, 1 / 60);
      update(step);
      dt -= step;
    }
    draw();
    rafId = requestAnimationFrame(frame);
  }

  function update(dt) {
    // Timer
    timeLeft = Math.max(0, timeLeft - dt);

    // Plate: keyboard moves it; mouse or touch pulls it towards the pointer
    if (keys.left) plateX -= PLATE_SPEED * dt;
    if (keys.right) plateX += PLATE_SPEED * dt;
    if (targetX !== null && !keys.left && !keys.right) {
      plateX += (targetX - plateX) * Math.min(1, dt * 14);
    }
    plateX = Math.max(PLATE_W / 2, Math.min(W - PLATE_W / 2, plateX));

    // Spawning
    spawnTimer -= dt;
    if (spawnTimer <= 0) { spawn(); spawnTimer = spawnEvery(); }

    // Falling and catching
    for (const item of items) {
      item.y += item.speed * dt;
      item.angle += item.spin * dt;
      const onPlate =
        item.y + ITEM_SIZE / 2 >= PLATE_Y - PLATE_H / 2 &&
        item.y - ITEM_SIZE / 2 <= PLATE_Y &&
        Math.abs(item.x - plateX) < PLATE_W / 2 + ITEM_SIZE / 4;
      if (onPlate && !item.done) {
        item.done = true;
        if (item.kind.chilli) {
          lives -= 1;
          popups.push({ text: "Pedas! -1 life", x: item.x, y: PLATE_Y - 40, life: 1, color: SAMBAL_DEEP });
          canvas.classList.remove("shake"); void canvas.offsetWidth; canvas.classList.add("shake");
        } else {
          score += item.kind.points;
          caught[item.kind.name] += 1;
          popups.push({ text: `+10 ${item.kind.name}`, x: item.x, y: PLATE_Y - 40, life: 1, color: LEAF_DEEP });
        }
      }
      if (item.y - ITEM_SIZE > H) item.done = true;
    }
    items = items.filter((item) => !item.done);

    // Popups float up and fade
    for (const p of popups) { p.y -= 60 * dt; p.life -= dt; }
    popups = popups.filter((p) => p.life > 0);

    updateHud();

    // Step 5: time left and lives left?
    if (timeLeft <= 0 || lives <= 0) endGame();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const t = performance.now() / 1000;
    for (const item of items) {
      if (item.kind.chilli) drawFlare(item.x, item.y, t);
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.angle);
      if (item.kind.img.complete) ctx.drawImage(item.kind.img, -ITEM_SIZE / 2, -ITEM_SIZE / 2, ITEM_SIZE, ITEM_SIZE);
      ctx.restore();
    }
    if (plateImg.complete) ctx.drawImage(plateImg, plateX - PLATE_W / 2, PLATE_Y - PLATE_H / 2, PLATE_W, PLATE_H);
    ctx.textAlign = "center";
    ctx.font = "600 24px Fredoka, system-ui, sans-serif";
    for (const p of popups) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.lineWidth = 6;
      ctx.strokeStyle = color("--die");
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color || INK;
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;
  }

  // A pulsing warning flare behind every chilli padi, so it stands out
  function drawFlare(x, y, t) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 8);
    ctx.save();
    ctx.translate(x, y);
    // spiky rays
    ctx.rotate(t * 1.5);
    ctx.fillStyle = YOLK;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    const spikes = 10, outer = 50 + pulse * 6, inner = 30;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 ? inner : outer;
      const a = (i / (spikes * 2)) * Math.PI * 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    // hot red core
    ctx.globalAlpha = 0.35 + pulse * 0.25;
    ctx.fillStyle = SAMBAL;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function updateHud() {
    hudScore.textContent = `Score ${score}`;
    hudLives.textContent = `Lives ${lives}`;
    const s = Math.ceil(timeLeft);
    hudTime.textContent = `0:${String(s).padStart(2, "0")}`;
    if (s === 60) hudTime.textContent = "1:00";
  }

  // ---------- Start, end, play again ----------
  function startGame() {
    reset();
    state = "playing";
    startScreen.hidden = true;
    overScreen.hidden = true;
    pauseScreen.hidden = true;
    pauseButton.hidden = false;
    canvas.focus();
  }

  // Stop mid-game
  function pauseGame() {
    if (state !== "playing") return;
    state = "paused";
    keys.left = keys.right = false;
    pauseScreen.hidden = false;
    resumeButton.focus();
  }
  function resumeGame() {
    if (state !== "paused") return;
    state = "playing";
    pauseScreen.hidden = true;
    lastTime = performance.now();
    canvas.focus();
  }
  // Back to the start screen without playing
  function toStart() {
    reset();
    state = "start";
    items = [];
    overScreen.hidden = true;
    pauseScreen.hidden = true;
    pauseButton.hidden = true;
    startScreen.hidden = false;
    playButton.focus();
  }

  function endGame() {
    state = "over";
    pauseButton.hidden = true;
    let best = 0;
    try { best = Number(localStorage.getItem(BEST_KEY)) || 0; } catch (e) {}
    const isNewBest = score > best;
    if (isNewBest) {
      best = score;
      try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) {}
    }
    finalScore.textContent = score;
    finalBest.textContent = best;
    finalNote.textContent = lives <= 0 ? "Too much chilli padi!" : "Time’s up!";
    if (isNewBest && score > 0) finalNote.textContent += " New high score!";
    printReceipt(best, isNewBest && score > 0);
    overScreen.hidden = false;
    againButton.focus();
  }

  // ---------- The receipt: what you caught, like a mamak bill ----------
  function row(cells, icon) {
    const tr = document.createElement("tr");
    cells.forEach((text, i) => {
      const td = document.createElement(i === 0 ? "th" : "td");
      if (i === 0) {
        td.scope = "row";
        if (icon) {
          const img = document.createElement("img");
          img.className = "receipt-icon"; img.src = icon; img.alt = "";
          td.append(img);
        }
      }
      td.append(text);
      tr.append(td);
    });
    return tr;
  }

  function printReceipt(best, isNewBest) {
    const now = new Date();
    receiptTitle.textContent = "Your receipt";
    receiptMeta.textContent = `${now.toLocaleDateString("en-GB")}, ${now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}. Table 1, Makan Rush!`;
    receiptLines.replaceChildren();
    let lines = 0;
    for (const food of FOODS) {
      const n = caught[food.name];
      if (!n) continue;
      receiptLines.append(row([food.name, `${n} × ${food.points}`, `${n * food.points}`], food.img.getAttribute("src")));
      lines += 1;
    }
    const chillies = START_LIVES - lives;
    if (chillies > 0) receiptLines.append(row(["Chilli padi", `${chillies} × 1 life`, `−${chillies} ${chillies === 1 ? "life" : "lives"}`], CHILLI.img.getAttribute("src")));
    if (!lines && !chillies) receiptLines.append(row(["Nothing caught", "", "0"]));
    receiptTotals.replaceChildren(
      row(["Total", "", `${score} points`]),
      row(["High score", "", `${best} points`])
    );
    receiptNote.textContent = isNewBest ? "New high score! Terima kasih, come makan again." : "Terima kasih, come makan again.";
  }

  playButton.addEventListener("click", startGame);
  againButton.addEventListener("click", startGame);
  pauseButton.addEventListener("click", pauseGame);
  resumeButton.addEventListener("click", resumeGame);
  restartButton.addEventListener("click", startGame);
  quitButton.addEventListener("click", toStart);
  fullButton.addEventListener("click", toStart);

  // ---------- Controls ----------
  window.addEventListener("keydown", (e) => {
    if ((e.key === "p" || e.key === "P" || e.key === "Escape") && (state === "playing" || state === "paused")) {
      e.preventDefault();
      state === "playing" ? pauseGame() : resumeGame();
      return;
    }
    if (state !== "playing") return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { keys.left = true; e.preventDefault(); }
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { keys.right = true; e.preventDefault(); }
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
  });

  // Mouse and touch: convert screen position to game-world position
  function pointerToWorld(e) {
    const rect = canvas.getBoundingClientRect();
    return ((e.clientX - rect.left) / rect.width) * W;
  }
  canvas.addEventListener("pointermove", (e) => { if (state === "playing") targetX = pointerToWorld(e); });
  canvas.addEventListener("pointerdown", (e) => { if (state === "playing") targetX = pointerToWorld(e); });

  // Pause when the tab is hidden, so the timer is fair
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseGame();
  });

  // ---------- Sharp on retina screens ----------
  function fitCanvas() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  fitCanvas();

  reset();
  lastTime = performance.now();
  rafId = requestAnimationFrame(frame);

  // game.html?play skips the start screen: handy for the live demo
  if (new URLSearchParams(location.search).has("play")) startGame();
})();
