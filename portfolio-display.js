// Display EDIT-ME.js using the original Framer card designs.
(() => {
  const data = window.portfolio;
  if (!data) return;
  document.title = data.name + " — Computer Science Student";
  const root = document.getElementById("main");
  const listSelector = "#projects .framer-g1a5x4";
  // Identify the layouts by their artwork, never by a card's position.
  const layouts = {};
  for (const card of root.querySelector(listSelector).children) {
    const type = card.querySelector('[data-framer-name="Move"]') ? "game"
      : card.querySelector('[data-framer-name="Demand"]') ? "chart" : "plain";
    layouts[type] = card.cloneNode(true);
  }
  root.classList.add("has-project-data");
  const layer = name => '[data-framer-name="' + name + '"]';
  const words = (el, value) => {
    if (el && el.textContent.trim().replace(/\s+/g, " ") !== value) el.textContent = value;
  };
  function picture(parent, src, alt) {
    if (!src || !parent || parent.querySelector(".portfolio-photo")) return;
    const img = new Image();
    img.className = "portfolio-photo";
    img.alt = alt;
    img.onload = () => parent.classList.add("photo-ready");
    img.src = src;
    parent.append(img);
  }
  // A screenshot takes priority. Keep the illustration underneath if the file is missing.
  function previewType(item) {
    const choice = (item.illustration || "auto").trim().toLowerCase();
    if (["chart", "game", "receipt", "notes", "custom"].includes(choice)) return choice;
    const title = item.title.toLowerCase();
    if (/\b(notes?|notepad|notebook|journal|memo|todo|tasks?)\b/.test(title)) return "notes";
    if (/\b(forecast\w*|analytics|prediction|stockout)\b/.test(title)) return "chart";
    if (/\b(budget|expenses?|receipt|spending)\b/.test(title)) return "receipt";
    if (/\brock paper scissors\b/.test(title)) return "game";
    return "custom";
  }
  function drawPreview(card, item, kind) {
    const panel = card.querySelector(layer("Illustration"));
    card.dataset.preview = kind;
    if (kind === "notes" || kind === "custom") {
      const graphic = document.createElement("div");
      graphic.className = "project-art";
      graphic.setAttribute("aria-hidden", "true");
      if (kind === "notes") {
        graphic.innerHTML = `<svg width="156" height="102" viewBox="0 0 156 102" fill="none">
          <rect x="20" y="19" width="83" height="72" rx="9" fill="#438b79" transform="rotate(-12 61 55)"/>
          <rect x="38" y="12" width="86" height="82" rx="9" fill="#b2efda"/>
          <path d="M38 31h86" stroke="#68bca4" stroke-width="2"/>
          <path d="M55 7v11m17-11v11M89 7v11m17-11v11" stroke="#346b60" stroke-width="6" stroke-linecap="round"/>
          <path d="M53 45h36M53 57h51M53 69h28M53 81h38" stroke="#357364" stroke-width="4" stroke-linecap="round"/>
          <g class="note-pencil" transform="rotate(39 119 58)">
            <rect x="112" y="20" width="14" height="65" rx="4" fill="#ffc36c"/>
            <path d="M112 30h14v5h-14z" fill="#fff2cf"/>
            <path d="M112 83h14l-7 13z" fill="#ffefd1"/>
            <path d="M116 91h6l-3 5z" fill="#244339"/>
          </g>
        </svg>`;
      } else {
        const icon = document.createElement("span");
        icon.textContent = item.icon || item.title.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
        graphic.append(icon);
        const hash = Array.from(item.title).reduce((n,c) => (n*31+c.codePointAt(0))%360, 0);
        panel.style.setProperty("--project-hue", String(hash));
      }
      const label = document.createElement("strong");
      label.textContent = item.caption || (kind === "notes" ? "Quick notes" : item.title);
      graphic.append(label);
      panel.replaceChildren(graphic);
    }
    picture(panel, item.image, item.title);
  }
  function project(item) {
    const kind = previewType(item);
    const card = (layouts[kind] || layouts.plain).cloneNode(true);
    // Framer preserves spaces, including indentation from the HTML formatter.
    card.querySelectorAll("p, h3").forEach(el => {
      el.textContent = el.textContent.trim().replace(/\s+/g, " ");
    });
    card.removeAttribute("data-look");
    card.classList.add("editable-project");
    card.dataset.framerName = item.title;
    words(card.querySelector("h3"), item.title);
    words(card.querySelector(layer("Overview") + " p"), item.description);
    const tags = card.querySelector(layer("Stack"));
    const tag = tags.firstElementChild;
    tags.replaceChildren(...item.technologies.map(value => {
      const copy = tag.cloneNode(true);
      words(copy.querySelector("p"), value);
      return copy;
    }));
    const [source, demo] = card.querySelectorAll("a");
    source.href = item.github || data.github;
    if (item.demo) {
      demo.href = item.demo;
      demo.target = "_blank";
      words(demo.querySelector("p"), "Live demo ↗");
    }
    drawPreview(card, item, kind);
    return card;
  }
  // Each category keeps the original Framer pill design, even after resizing.
  const skillLists = '[data-framer-name="Skills"]';
  const pills = Array.from(root.querySelectorAll("#skills " + skillLists),
    list => list.firstElementChild.cloneNode(true));
  function displaySkills() {
    const groups = [data.stack.languages, data.stack.frontend,
      data.stack.backendAndDatabases, data.stack.tools];
    root.querySelectorAll("#skills " + skillLists).forEach((list, i) => {
      if (!groups[i] || !pills[i]) return;
      const labels = Array.from(list.querySelectorAll("p"), p => p.textContent.trim());
      if (JSON.stringify(labels) === JSON.stringify(groups[i])) return;
      list.replaceChildren(...groups[i].map(label => {
        const pill = pills[i].cloneNode(true);
        pill.querySelector("p").textContent = label;
        return pill;
      }));
    });
  }
  // Footer commands only display profile data or navigate to page sections.
  function mountTerminal() {
    const footer = root.querySelector("#contact");
    if (!footer || footer.querySelector(".shell")) return;
    const fragment = document.getElementById("terminal-template").content.cloneNode(true);
    const shell = fragment.querySelector(".shell");
    const input = shell.querySelector("input");
    const output = shell.querySelector(".shell-result");
    shell.querySelector(".shell-message").textContent = data.footerMessage;
    function run(value) {
      const command = value.trim().toLowerCase();
      input.value = "";
      output.replaceChildren();
      if (command === "clear") return;
      if (command === "cd ~" || command === "home") {
        location.hash = "home";
        return;
      }
      if (command === "projects") {
        const link = document.createElement("a");
        link.href = "#projects";
        link.textContent = "View projects ↑";
        output.append(data.projects.map(p => p.title).join(" · ") + "  ", link);
      } else if (command === "stack") {
        output.textContent = Object.values(data.stack).flat().join(" · ");
      } else if (command === "whoami") {
        output.textContent = data.name + " · " + data.college + " — " + data.headline;
      } else if (["github", "linkedin", "instagram"].includes(command)) {
        footer.querySelector('a[href*="' + command + '.com"]')?.click();
      } else {
        output.textContent = (command && command !== "help" ? "Unknown command. " : "") +
          "Try whoami, stack, projects, github, linkedin, instagram, clear or cd ~.";
      }
    }
    shell.querySelector("form").addEventListener("submit", event => {
      event.preventDefault();
      run(input.value);
    });
    for (const button of shell.querySelectorAll(".shell-actions button")) {
      button.addEventListener("click", () => run(button.textContent));
    }
    footer.querySelector(".framer-1vqsk7j").before(fragment);
    footer.append(footer.querySelector(".shell-top"));
    if (data.footerQuote) {
      const quote = document.createElement("p");
      quote.className = "footer-quote";
      quote.textContent = data.footerQuote;
      footer.append(quote);
    }
    footer.classList.add("with-shell");
    footer.setAttribute("role","contentinfo");
  }
  function refresh() {
    const set = (selector, value) => root.querySelectorAll(selector).forEach(el => words(el, value));
    mountTerminal();
    displaySkills();
    set(".framer-6i9pc6 > :first-child > :first-child p", data.leetcodeSolved);
    set(".framer-6i9pc6 > :nth-child(2) > :first-child p", data.cgpa);
    set("#achievements .framer-u6de4g > :first-child h3", data.leetcodeSolved);
    set("#achievements .framer-u6de4g > :last-child .framer-1os4ama p", data.hackathonDescription);
    const hackCard = root.querySelector("#achievements .framer-u6de4g > :last-child"); if (hackCard && !hackCard.querySelector(".hackathon-link")) { const link = document.createElement("a"); link.className = "hackathon-link"; link.href = "hackathons.html"; link.textContent = "View certificates →"; link.style.cssText = "position:absolute;left:28px;bottom:40px;color:#83c8b1;font-size:16px;text-decoration:none;z-index:2"; hackCard.append(link); }
    set("#education .framer-ld8nmm > :first-child p", data.studyYear);
    set("#education .framer-ld8nmm > :last-child p", data.cgpa + " CGPA · Class of " + data.graduationYear);
    set('#education .framer-wbu6zg > :last-child p', "Class of " + data.graduationYear);
    set("#home h1", "Hi, I’m " + data.name + ".");
    set(".framer-1jglxef p", data.headline);
    set(".framer-1eq4xov p", data.name);
    set(".framer-5o5pqi p", data.college);
    set(".framer-lrbrdw p", data.about);
    set(".framer-1ll7j6y p", data.moreAbout);
    set(".framer-1gslah7 p", "© 2026 " + data.name);
    set(".framer-pvv9zu p, .framer-1dhq9xd p", data.name.split(/\s+/).map(x => x[0]).join("").slice(0,2).toUpperCase());
    root.querySelectorAll(".framer-lfl6qi, .framer-1dhq9xd").forEach(el => picture(el, data.photo, data.name));
    root.querySelectorAll("a[href]").forEach(a => {
      if (a.closest("#projects")) return;
      for (const key of ["linkedin","github","instagram"]) {
        if (a.hostname.replace(/^www\./,"") === key + ".com" && a.getAttribute("href") !== data[key]) a.href = data[key];
      }
    });
    set(".framer-10m3sje p", String(data.projects.length));
    const list = root.querySelector(listSelector);
    if (list && (list.children.length !== data.projects.length || data.projects.some((item, i) => {
      const card = list.children[i];
      const kind = previewType(item);
      return card.dataset.preview !== kind || card.querySelector("h3")?.textContent.trim() !== item.title ||
        (kind === "notes" && !card.querySelector(".note-pencil"));
    }))) {
      list.dataset.edited = "true";
      list.replaceChildren(...data.projects.map(project));
    }
  }
  // Framer can recreate the page when the viewport changes.
  const watch = new MutationObserver(() => {
    watch.disconnect();
    refresh();
    watch.observe(root, {childList:true, subtree:true, characterData:true});
  });
  function start() {
    refresh();
    watch.observe(root, {childList:true, subtree:true, characterData:true});
  }
  if (document.readyState !== "loading") start();
  else document.addEventListener("DOMContentLoaded", start, {once:true});
})();