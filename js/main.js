{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const press = (group, active) =>
    group.forEach((b) => b.setAttribute("aria-pressed", String(b === active)));

  // Filter places
  const filters = $$("[data-filter]");
  filters.forEach((btn) => btn.addEventListener("click", () => {
    const tag = btn.dataset.filter;
    press(filters, btn);
    $("#sights").classList.toggle("filtered", tag !== "all");
    $$(".sight").forEach((s) => {
      s.hidden = tag !== "all" && !s.dataset.tags.split(" ").includes(tag);
    });
  }));

  // Day tabs, with arrow-key support
  const tabs = $$("[role=tab]");
  const selectDay = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectDay(tab));
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      selectDay(next);
      next.focus();
    });
  });

  // Seasons
  const seasons = {
    spring: ["14 to 26°C", "March to May", "Peach blossom and new tea", "The prettiest time on the lake, and the spring tea harvest. Showers are common.", "A light jacket, an umbrella and comfortable shoes."],
    summer: ["29 to 34°C", "June to August", "Lotus flowers and late nights", "The lotus is in bloom, but it's hot, humid and often wet. Go out early and rest at midday.", "Sunscreen, a hat, a water bottle and breathable clothes."],
    autumn: ["17 to 28°C", "September to November", "Osmanthus in the air", "Milder days and sweet-smelling osmanthus trees. Our pick for a first visit.", "Layers for cooler evenings, and shoes for the tea hills."],
    winter: ["8 to 11°C", "December to February", "Quiet lake, hot tea", "Cold and damp, with fewer people. If it snows, head straight for the Broken Bridge.", "A warm coat, a scarf and waterproof shoes."],
  };
  const seasonButtons = $$("[data-season]");
  seasonButtons.forEach((btn) => btn.addEventListener("click", () => {
    const [temp, months, title, text, pack] = seasons[btn.dataset.season];
    press(seasonButtons, btn);
    $("#s-temp").textContent = temp;
    $("#s-months").textContent = `${months}, approximate daytime highs`;
    $("#s-title").textContent = title;
    $("#s-text").textContent = text;
    $("#s-pack").textContent = pack;
  }));

  // Taxi card
  $$(".driver").forEach((btn) => btn.addEventListener("click", () => {
    $("#taxi-name").textContent = btn.dataset.name;
    $("#taxi-zh").textContent = btn.dataset.zh;
    $("#taxi").showModal();
  }));

  // Spoken phrases, using the visitor's built-in Chinese voice
  $$(".say").forEach((btn) => btn.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const line = new SpeechSynthesisUtterance(btn.dataset.zh);
    line.lang = "zh-CN";
    line.rate = 0.85;
    line.onstart = () => btn.classList.add("on");
    line.onend = line.onerror = () => btn.classList.remove("on");
    speechSynthesis.speak(line);
  }));
}
