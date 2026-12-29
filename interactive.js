// /* SLT website interactivity. Add before </body> on every page:
//    <script src="./interactive.js" defer></script> */
// (() => {
//   const $ = (s, root = document) => root.querySelector(s);
//   const $$ = (s, root = document) => [...root.querySelectorAll(s)];
//   const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

//   function make(tag, props = {}, parent) {
//     const el = Object.assign(document.createElement(tag), props);
//     if (parent) parent.append(el);
//     return el;
//   }

//   // Saved progress (works even if the browser blocks storage)
//   const store = {
//     get() { try { return JSON.parse(localStorage.getItem("slt-habits")) || []; } catch { return []; } },
//     set(v) { try { localStorage.setItem("slt-habits", JSON.stringify(v)); } catch {} }
//   };

//   make("style", { textContent: `
//     :root{--gold:#C2A23E;--dark:#00387B;--light:#f7f8f5}
//     .slt-progress{position:fixed;top:0;left:0;height:4px;width:100%;background:var(--gold);transform-origin:left;transform:scaleX(0);z-index:1001}
//     .slt-header{transition:padding .25s}.slt-header.small{padding-top:0}
//     .slt-logo img{transition:width .25s}.slt-header.small .slt-logo img{width:190px}
//     @media(max-width:768px){.slt-header.small .slt-logo img{width:140px}}
//     .slt-top{position:fixed;left:18px;bottom:18px;width:46px;height:46px;border-radius:50%;border:0;background:var(--dark);color:#fff;font-size:22px;z-index:999}
//     .slt-top[hidden]{display:none}
//     .slt-today{max-width:720px;margin:56px auto;padding:28px;text-align:center;border:2px solid var(--gold);border-radius:14px}
//     .slt-btn{border:2px solid var(--gold);background:var(--gold);color:#111;border-radius:30px;padding:8px 18px;font-weight:600}
//     .habit_box{cursor:pointer}
//     .slt-challenge{margin-top:16px;padding-top:16px;border-top:1px dashed var(--gold);cursor:auto}
//     .habit_box.done{border-color:#0f4d2a!important;background:#eef7f0!important}
//     .habit_box.done .habit_no{background:#0f4d2a!important}
//     .slt-meter{max-width:520px;margin:24px auto 0;text-align:center}.slt-meter progress{width:100%;height:14px;accent-color:#0f4d2a}
//     .slt-filters{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-bottom:32px}
//     .slt-filters button{background:#fff;color:#172c20}.slt-filters button[aria-pressed=true]{background:var(--gold)}
//     .art-card[hidden]{display:none}
//     .art-image,.main-team-image,.activity-card{cursor:zoom-in}
//     .slt-box{border:0;padding:0;background:transparent;color:#fff;text-align:center;max-width:94vw}
//     .slt-box::backdrop{background:rgba(0,15,35,.92)}
//     .slt-box img{max-width:92vw;max-height:74vh;border-radius:8px}
//     .slt-box button{margin:6px}
//   ` }, document.head);

//   /* 1. Scroll bar, shrinking header, back-to-top */
//   const bar = make("div", { className: "slt-progress" }, document.body);
//   const top = make("button", { className: "slt-top", textContent: "↑", hidden: true, ariaLabel: "Back to top" }, document.body);
//   top.onclick = () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
//   function onScroll() {
//     const max = document.documentElement.scrollHeight - innerHeight;
//     bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
//     top.hidden = scrollY < 500;
//     // Two different limits stop the header flickering
//     const header = $(".slt-header");
//     if (scrollY > 120) header?.classList.add("small");
//     else if (scrollY < 20) header?.classList.remove("small");
//   }
//   addEventListener("scroll", onScroll, { passive: true });
//   onScroll();

//   /* 2. Sections appear as you reach them */
//   if (!calm && "IntersectionObserver" in window) {
//     const seen = new IntersectionObserver(entries => entries.forEach(e => {
//       if (!e.isIntersecting) return;
//       seen.unobserve(e.target);
//       e.target.style.opacity = "";
//       e.target.animate([{ opacity: 0, translate: "0 30px" }, { opacity: 1, translate: "0 0" }], { duration: 600, easing: "ease-out" });
//     }), { threshold: 0.1 });
//     $$(".mission, .habit_box, .intro-content, .main-team-image, .activity-card, .art-card").forEach(el => {
//       el.style.opacity = "0";
//       seen.observe(el);
//     });
//   }

//   /* 3. Home page: habit of the day */
//   const habits = [
//     ["Be Proactive", "Fix one small problem today without being asked."],
//     ["Begin With the End in Mind", "Write one goal for this week and why it matters."],
//     ["Put First Things First", "Finish your most important task before anything fun."],
//     ["Think Win-Win", "Solve one disagreement so both sides gain something."],
//     ["Seek First to Understand", "Let someone finish speaking, then repeat their point back."],
//     ["Synergize", "Ask a classmate with a different strength to help you."],
//     ["Sharpen the Saw", "Spend 20 minutes on exercise, reading or rest."]
//   ];
//   const home = $("#home");
//   if (home) {
//     let i = new Date().getDay();
//     const card = make("section", { className: "slt-today" });
//     home.after(card);
//     const title = make("h2", {}, card);
//     const text = make("p", { ariaLive: "polite" }, card);
//     const next = make("button", { className: "slt-btn", textContent: "Show another habit" }, card);
//     const show = () => {
//       title.textContent = `Habit ${i % 7 + 1}: ${habits[i % 7][0]}`;
//       text.textContent = habits[i % 7][1];
//     };
//     next.onclick = () => { i++; show(); };
//     show();
//   }

//   /* 4. 7 Habits page: open a challenge and track progress */
//   const boxes = $$(".habit_box");
//   if (boxes.length === 7) {
//     let done = store.get();
//     const meter = make("div", { className: "slt-meter" });
//     $(".habit_text").append(meter);
//     const label = make("p", { ariaLive: "polite" }, meter);
//     const progress = make("progress", { max: 7, ariaLabel: "Habits completed" }, meter);
//     const update = () => {
//       progress.value = done.length;
//       label.textContent = done.length === 7
//         ? "All 7 habits practised. You are a Lighthouse leader!"
//         : `Tap a habit for a challenge. ${done.length} of 7 practised.`;
//     };

//     boxes.forEach((box, i) => {
//       const panel = make("div", { className: "slt-challenge", hidden: true }, box);
//       make("p", { textContent: habits[i][1] }, panel);
//       const tick = make("button", { className: "slt-btn" }, panel);
//       const paint = () => {
//         const isDone = done.includes(i);
//         box.classList.toggle("done", isDone);
//         tick.textContent = isDone ? "Done ✓ (undo)" : "I did this";
//       };
//       box.tabIndex = 0;
//       box.setAttribute("aria-expanded", "false");
//       const toggle = () => {
//         panel.hidden = !panel.hidden;
//         box.setAttribute("aria-expanded", String(!panel.hidden));
//       };
//       box.onclick = e => { if (!panel.contains(e.target)) toggle(); };
//       box.onkeydown = e => {
//         if (e.target === box && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(); }
//       };
//       tick.onclick = () => {
//         done = done.includes(i) ? done.filter(n => n !== i) : [...done, i];
//         store.set(done);
//         paint();
//         update();
//       };
//       paint();
//     });
//     update();
//   }

//   /* 5. Gallery filters */
//   const cards = $$(".art-card");
//   if (cards.length) {
//     const typesOf = card => $(".art-category", card).textContent.split("/").map(t => t.trim());
//     const filters = make("div", { className: "slt-filters" });
//     $(".art-grid").before(filters);
//     ["All", ...new Set(cards.flatMap(typesOf))].forEach(type => {
//       const b = make("button", { className: "slt-btn", textContent: type, ariaPressed: String(type === "All") }, filters);
//       b.onclick = () => {
//         $$("button", filters).forEach(x => x.ariaPressed = String(x === b));
//         cards.forEach(c => c.hidden = type !== "All" && !typesOf(c).includes(type));
//       };
//     });
//   }

//   /* 6. Full-screen photo viewer (gallery and team pages) */
//   const frames = $$(".art-image, .main-team-image, .activity-card");
//   if (frames.length) {
//     const box = make("dialog", { className: "slt-box" }, document.body);
//     const big = make("img", {}, box);
//     const caption = make("p", {}, box);
//     const button = (text, fn) => make("button", { className: "slt-btn", textContent: text, onclick: fn }, box);
//     let list = [], at = 0;
//     const show = n => {
//       at = (n + list.length) % list.length;
//       const img = $("img", list[at]);
//       const holder = list[at].closest(".art-card") || list[at];
//       big.src = img.src;
//       big.alt = img.alt;
//       caption.textContent = [$("h2, h3", holder), $(".artist-name", holder)]
//         .filter(Boolean).map(el => el.textContent).join(" by ");
//       if (!holder.classList.contains("art-card")) caption.textContent = $("h2, h3", holder)?.textContent || "";
//     };
//     button("← Previous", () => show(at - 1));
//     button("Close", () => box.close());
//     button("Next →", () => show(at + 1));

//     frames.forEach(frame => {
//       frame.tabIndex = 0;
//       frame.setAttribute("role", "button");
//       const open = () => {
//         list = frames.filter(f => !f.closest("[hidden]"));
//         show(list.indexOf(frame));
//         box.showModal();
//       };
//       frame.onclick = open;
//       frame.onkeydown = e => {
//         if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
//       };
//     });
//     box.onkeydown = e => {
//       if (e.key === "ArrowLeft") show(at - 1);
//       if (e.key === "ArrowRight") show(at + 1);
//     };
//     box.onclick = e => { if (e.target === box) box.close(); };
//   }
// })();
/* SLT website interactivity. Add before </body> on every page:
   <script src="./interactive.js" defer></script> */
(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function make(tag, props = {}, parent) {
    const el = Object.assign(document.createElement(tag), props);
    if (parent) parent.append(el);
    return el;
  }

  // Saved progress (works even if the browser blocks storage)
  const store = {
    get() { try { return JSON.parse(localStorage.getItem("slt-habits")) || []; } catch { return []; } },
    set(v) { try { localStorage.setItem("slt-habits", JSON.stringify(v)); } catch {} }
  };

  make("style", { textContent: `
    .slt-progress{position:fixed;top:0;left:0;height:4px;width:100%;background:#C2A23E;transform-origin:left;transform:scaleX(0);z-index:1001}
    .slt-header{transition:padding .25s}.slt-header.small{padding-top:0}
    .slt-logo img{transition:width .25s}.slt-header.small .slt-logo img{width:190px}
    @media(max-width:768px){.slt-header.small .slt-logo img{width:140px}}
    .slt-top{position:fixed;left:18px;bottom:18px;width:46px;height:46px;border-radius:50%;border:0;background:#00387B;color:#fff;font-size:22px;z-index:999}
    .slt-top[hidden]{display:none}
    .slt-today{width:100%;padding:56px 24px;text-align:center;background:rgb(0,56,123);color:#fff;border-top:3px solid #C2A23E;border-bottom:3px solid #C2A23E}
    .slt-today h2{color:#C2A23E;font-weight:700}
    .slt-today p{color:#fff;font-size:18px}
    .slt-btn{border:2px solid #C2A23E;background:#C2A23E;color:#111;border-radius:30px;padding:8px 18px;font-weight:600}
    .habit_box{cursor:pointer}
    .slt-challenge{margin-top:16px;padding-top:16px;border-top:1px dashed #C2A23E;cursor:auto}
    .habit_box.done{border-color:#0f4d2a!important;background:#eef7f0!important}
    .habit_box.done .habit_no{background:#0f4d2a!important}
    .slt-meter{max-width:520px;margin:24px auto 0;text-align:center}.slt-meter progress{width:100%;height:14px;accent-color:#0f4d2a}
    .slt-filters{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-bottom:32px}
    .slt-filters button{background:#fff;color:#172c20}.slt-filters button[aria-pressed=true]{background:#C2A23E}
    .art-card[hidden]{display:none}
    .art-image,.main-team-image,.activity-card{cursor:zoom-in}
    .slt-box{border:0;padding:0;background:transparent;color:#fff;text-align:center;max-width:94vw}
    .slt-box::backdrop{background:rgba(0,15,35,.92)}
    .slt-box img{max-width:92vw;max-height:74vh;border-radius:8px}
    .slt-box button{margin:6px}
  ` }, document.head);

  /* 1. Scroll bar, shrinking header, back-to-top */
  const bar = make("div", { className: "slt-progress" }, document.body);
  const top = make("button", { className: "slt-top", textContent: "↑", hidden: true, ariaLabel: "Back to top" }, document.body);
  top.onclick = () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    top.hidden = scrollY < 500;
    // Two different limits stop the header flickering
    const header = $(".slt-header");
    if (scrollY > 120) header?.classList.add("small");
    else if (scrollY < 20) header?.classList.remove("small");
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. Sections appear as you reach them */
  if (!calm && "IntersectionObserver" in window) {
    const seen = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target);
      e.target.style.opacity = "";
      e.target.animate([{ opacity: 0, translate: "0 30px" }, { opacity: 1, translate: "0 0" }], { duration: 600, easing: "ease-out" });
    }), { threshold: 0.1 });
    $$(".mission, .habit_box, .intro-content, .main-team-image, .activity-card, .art-card").forEach(el => {
      el.style.opacity = "0";
      seen.observe(el);
    });
  }

  /* 3. Home page: habit of the day */
  const habits = [
    ["Be Proactive", "Fix one small problem today without being asked."],
    ["Begin With the End in Mind", "Write one goal for this week and why it matters."],
    ["Put First Things First", "Finish your most important task before anything fun."],
    ["Think Win-Win", "Solve one disagreement so both sides gain something."],
    ["Seek First to Understand", "Let someone finish speaking, then repeat their point back."],
    ["Synergize", "Ask a classmate with a different strength to help you."],
    ["Sharpen the Saw", "Spend 20 minutes on exercise, reading or rest."]
  ];
  const home = $("#home");
  if (home) {
    let i = new Date().getDay();
    const card = make("section", { className: "slt-today" });
    home.after(card);
    const title = make("h2", {}, card);
    const text = make("p", { ariaLive: "polite" }, card);
    const next = make("button", { className: "slt-btn", textContent: "Show another habit" }, card);
    const show = () => {
      title.textContent = `Habit ${i % 7 + 1}: ${habits[i % 7][0]}`;
      text.textContent = habits[i % 7][1];
    };
    next.onclick = () => { i++; show(); };
    show();
  }

  /* 4. 7 Habits page: open a challenge and track progress */
  const boxes = $$(".habit_box");
  if (boxes.length === 7) {
    let done = store.get();
    const meter = make("div", { className: "slt-meter" });
    $(".habit_text").append(meter);
    const label = make("p", { ariaLive: "polite" }, meter);
    const progress = make("progress", { max: 7, ariaLabel: "Habits completed" }, meter);
    const update = () => {
      progress.value = done.length;
      label.textContent = done.length === 7
        ? "All 7 habits practised. You are a Lighthouse leader!"
        : `Tap a habit for a challenge. ${done.length} of 7 practised.`;
    };

    boxes.forEach((box, i) => {
      const panel = make("div", { className: "slt-challenge", hidden: true }, box);
      make("p", { textContent: habits[i][1] }, panel);
      const tick = make("button", { className: "slt-btn" }, panel);
      const paint = () => {
        const isDone = done.includes(i);
        box.classList.toggle("done", isDone);
        tick.textContent = isDone ? "Done ✓ (undo)" : "I did this";
      };
      box.tabIndex = 0;
      box.setAttribute("aria-expanded", "false");
      const toggle = () => {
        panel.hidden = !panel.hidden;
        box.setAttribute("aria-expanded", String(!panel.hidden));
      };
      box.onclick = e => { if (!panel.contains(e.target)) toggle(); };
      box.onkeydown = e => {
        if (e.target === box && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(); }
      };
      tick.onclick = () => {
        done = done.includes(i) ? done.filter(n => n !== i) : [...done, i];
        store.set(done);
        paint();
        update();
      };
      paint();
    });
    update();
  }

  /* 5. Gallery filters */
  const cards = $$(".art-card");
  if (cards.length) {
    const typesOf = card => $(".art-category", card).textContent.split("/").map(t => t.trim());
    const filters = make("div", { className: "slt-filters" });
    $(".art-grid").before(filters);
    ["All", ...new Set(cards.flatMap(typesOf))].forEach(type => {
      const b = make("button", { className: "slt-btn", textContent: type, ariaPressed: String(type === "All") }, filters);
      b.onclick = () => {
        $$("button", filters).forEach(x => x.ariaPressed = String(x === b));
        cards.forEach(c => c.hidden = type !== "All" && !typesOf(c).includes(type));
      };
    });
  }

  /* 6. Full-screen photo viewer (gallery and team pages) */
  const frames = $$(".art-image, .main-team-image, .activity-card");
  if (frames.length) {
    const box = make("dialog", { className: "slt-box" }, document.body);
    const big = make("img", {}, box);
    const caption = make("p", {}, box);
    const button = (text, fn) => make("button", { className: "slt-btn", textContent: text, onclick: fn }, box);
    let list = [], at = 0;
    const show = n => {
      at = (n + list.length) % list.length;
      const img = $("img", list[at]);
      const holder = list[at].closest(".art-card") || list[at];
      big.src = img.src;
      big.alt = img.alt;
      caption.textContent = [$("h2, h3", holder), $(".artist-name", holder)]
        .filter(Boolean).map(el => el.textContent).join(" by ");
      if (!holder.classList.contains("art-card")) caption.textContent = $("h2, h3", holder)?.textContent || "";
    };
    button("← Previous", () => show(at - 1));
    button("Close", () => box.close());
    button("Next →", () => show(at + 1));

    frames.forEach(frame => {
      frame.tabIndex = 0;
      frame.setAttribute("role", "button");
      const open = () => {
        list = frames.filter(f => !f.closest("[hidden]"));
        show(list.indexOf(frame));
        box.showModal();
      };
      frame.onclick = open;
      frame.onkeydown = e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      };
    });
    box.onkeydown = e => {
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    };
    box.onclick = e => { if (e.target === box) box.close(); };
  }
})();