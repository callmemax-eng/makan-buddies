/* Project page: builds the title, description and a gallery that lays photos
   and videos out by their own shape (portrait, square or wide), with the
   caption over a dark gradient. Reads ?who=maxwell&p=sheep-campaign. */
(function () {
  const params = new URLSearchParams(location.search);
  const who = params.get("who");
  const slug = params.get("p");
  const people = { maxwell: "Maxwell", aleeya: "Aleeya" };
  const list = (window.MB_PROJECTS || {})[who] || [];
  const project = list.find((x) => x.slug === slug);
  const title = document.getElementById("project-title");
  const desc = document.getElementById("project-desc");
  const crumb = document.getElementById("project-crumb");
  const back = document.getElementById("project-back");
  const grid = document.getElementById("project-gallery");

  if (who && people[who]) {
    back.href = "menu.html#" + who + "-served";
    back.textContent = people[who] + "’s stall";
  }
  if (!project) {
    title.textContent = "We couldn’t find that dish";
    desc.textContent = "Head back to Our Menu and pick a project.";
    crumb.textContent = "Not found";
    return;
  }
  document.title = project.title + " | Makan Buddies";
  title.textContent = project.title;
  desc.textContent = project.description || project.summary;
  crumb.textContent = project.title;
  // Exactly four items sit in one row of four instead of leaving a column empty
  if (project.media.length === 4) grid.classList.add("project-gallery--four");

  // Placeholder shapes so the layout is visible before files are uploaded
  const shapes = ["4 / 5", "16 / 9", "1 / 1", "3 / 4", "4 / 3", "9 / 16"];
  const base = "assets/" + who + "/" + project.slug + "/";

  project.media.forEach((m, i) => {
    const isVideo = /\.(mp4|webm|mov)$/i.test(m.file);
    const fig = document.createElement("figure");
    fig.className = "project-item is-empty" + (m.wide ? " project-item--wide" : "");
    fig.style.setProperty("--shape", shapes[i % shapes.length]);

    const media = document.createElement(isVideo ? "video" : "img");
    media.src = base + m.file;
    if (isVideo) {
      // Short clips loop silently like moving photos; with reduced motion they wait for a press
      // sound: true = a full video with sound, play button and poster picture
      const still = m.sound || matchMedia("(prefers-reduced-motion: reduce)").matches;
      media.playsInline = true; media.preload = "metadata";
      if (m.poster) media.poster = base + m.poster;
      if (!m.sound) { media.muted = true; media.loop = true; }
      if (still) { media.controls = true; fig.classList.add("has-controls"); } else { media.autoplay = true; }
      media.setAttribute("aria-label", m.caption || "Video");
      media.addEventListener("loadedmetadata", () => fig.classList.remove("is-empty"));
    } else {
      media.alt = m.caption || "";
      media.addEventListener("load", () => fig.classList.remove("is-empty"));
    }

    const empty = document.createElement("div");
    empty.className = "slot-empty";
    empty.setAttribute("aria-hidden", "true");
    empty.innerHTML = "<b></b><span></span>";
    empty.querySelector("b").textContent = (isVideo ? "Video " : "Photo ") + (i + 1);
    empty.querySelector("span").textContent = base + m.file;

    const cap = document.createElement("figcaption");
    cap.textContent = m.caption || "";

    fig.append(media, empty, cap);
    grid.append(fig);
  });
})();
