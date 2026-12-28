// /* SLT Assistant add-on. Load AFTER chatbot-ai.js. */
// (function () {
//   "use strict";
//   const panel = document.querySelector(".slt-chat-panel");
//   if (!panel) return;
//   const $ = s => panel.querySelector(s);
//   const messages = $(".slt-chat-messages"), form = $(".slt-chat-form"),
//         input = $(".slt-chat-input"), send = $(".slt-chat-send");
//   const synth = window.speechSynthesis;
//   let lastQuestion = "", timer = null;

//   function button(cls, icon, label, onClick) {
//     const b = document.createElement("button");
//     b.type = "button"; b.className = cls; b.title = label;
//     b.setAttribute("aria-label", label);
//     b.innerHTML = '<i class="' + icon + '"></i>';
//     b.addEventListener("click", onClick);
//     return b;
//   }
//   function ask(text) {
//     if (input.disabled) return;
//     input.value = text;
//     form.requestSubmit();
//   }
//   form.addEventListener("submit", () => { if (input.value.trim()) lastQuestion = input.value.trim(); }, true);

//   // Full-screen toggle
//   const expand = button("slt-chat-iconbtn", "fa-solid fa-expand", "Expand chat", () => {
//     const big = panel.classList.toggle("expanded");
//     expand.innerHTML = '<i class="fa-solid fa-' + (big ? "compress" : "expand") + '"></i>';
//   });
//   $(".slt-chat-header").insertBefore(expand, $(".slt-chat-close"));

//   // Extensions
//   const TOOLS = [
//     ["fa-brain", "Quiz me", () => ask("quiz")],
//     ["fa-star", "Habit of the day", () => ask("Habit " + (Math.floor(Date.now() / 86400000) % 7 + 1))],
//     ["fa-stopwatch", "Focus timer (25 min)", focusTimer],
//     ["fa-download", "Save this chat", saveChat],
//     ["fa-moon", "Dark mode", () => panel.classList.toggle("dark")]
//   ];
//   const menu = document.createElement("div");
//   menu.className = "slt-tools";
//   menu.hidden = true;
//   TOOLS.forEach(([icon, label, run]) => {
//     const b = button("slt-tool", "fa-solid " + icon, label, () => { menu.hidden = true; run(); });
//     b.append(" " + label);
//     menu.appendChild(b);
//   });
//   panel.appendChild(menu);
//   form.prepend(button("slt-round", "fa-solid fa-plus", "Extensions", () => { menu.hidden = !menu.hidden; }));
//   input.addEventListener("focus", () => { menu.hidden = true; });

//   // Voice input (only where the browser supports it)
//   const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
//   if (Rec) {
//     const rec = new Rec();
//     rec.lang = "en-US";
//     const mic = button("slt-round", "fa-solid fa-microphone", "Speak your question", () => {
//       if (mic.classList.contains("live")) return rec.stop();
//       try { rec.start(); mic.classList.add("live"); } catch (e) {}
//     });
//     rec.onresult = e => ask(e.results[0][0].transcript);
//     rec.onend = () => mic.classList.remove("live");
//     form.insertBefore(mic, send);
//   }

//   // Read aloud and ask again, added when an answer finishes
//   new MutationObserver(records => {
//     records.forEach(r => r.addedNodes.forEach(node => {
//       if (!node.classList || !node.classList.contains("slt-copy")) return;
//       const msg = node.parentElement, question = lastQuestion;
//       const bar = document.createElement("div");
//       bar.className = "slt-actions";
//       if (synth) bar.appendChild(button("slt-copy", "fa-solid fa-volume-high", "Read aloud", () => {
//         if (synth.speaking) return synth.cancel();
//         synth.speak(new SpeechSynthesisUtterance(msg.querySelector(".slt-body").innerText));
//       }));
//       if (question) bar.appendChild(button("slt-copy", "fa-solid fa-arrows-rotate", "Ask again", () => ask(question)));
//       bar.appendChild(node);
//       msg.appendChild(bar);
//     }));
//   }).observe(messages, { childList: true, subtree: true });

//   $(".slt-chat-close").addEventListener("click", () => synth && synth.cancel());

//   function focusTimer() {
//     let bar = $(".slt-timer");
//     if (bar) { clearInterval(timer); bar.remove(); return; }
//     bar = document.createElement("button");
//     bar.type = "button"; bar.className = "slt-timer";
//     bar.addEventListener("click", focusTimer);
//     panel.insertBefore(bar, messages);
//     const end = Date.now() + 25 * 60000;
//     const tick = () => {
//       const s = Math.max(0, Math.round((end - Date.now()) / 1000));
//       bar.textContent = s
//         ? "Focus " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " (tap to stop)"
//         : "Time for a break! Tap to close.";
//       if (!s) clearInterval(timer);
//     };
//     timer = setInterval(tick, 1000); tick();
//   }

//   function saveChat() {
//     const text = [...messages.querySelectorAll(".slt-msg")].map(m =>
//       (m.classList.contains("user") ? "You: " : "Assistant: ") +
//       (m.querySelector(".slt-body") || m).innerText).join("\n\n");
//     const a = document.createElement("a");
//     a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
//     a.download = "slt-chat.txt";
//     a.click();
//     setTimeout(() => URL.revokeObjectURL(a.href), 1000);
//   }
// })();

/* SLT Assistant add-on. Load AFTER chatbot-ai.js. */
(function () {
  "use strict";
  const panel = document.querySelector(".slt-chat-panel");
  if (!panel) return;
  const $ = s => panel.querySelector(s);
  const messages = $(".slt-chat-messages"), form = $(".slt-chat-form"),
        input = $(".slt-chat-input"), send = $(".slt-chat-send");
  const synth = window.speechSynthesis;
  let lastQuestion = "", timer = null;

  function button(cls, icon, label, onClick) {
    const b = document.createElement("button");
    b.type = "button"; b.className = cls; b.title = label;
    b.setAttribute("aria-label", label);
    b.innerHTML = '<i class="' + icon + '"></i>';
    b.addEventListener("click", onClick);
    return b;
  }
  function ask(text) {
    if (input.disabled) return;
    input.value = text;
    form.requestSubmit();
  }
  form.addEventListener("submit", () => { if (input.value.trim()) lastQuestion = input.value.trim(); }, true);

  // Full-screen toggle
  const expand = button("slt-chat-iconbtn", "fa-solid fa-expand", "Expand chat", () => {
    const big = panel.classList.toggle("expanded");
    expand.innerHTML = '<i class="fa-solid fa-' + (big ? "compress" : "expand") + '"></i>';
  });
  $(".slt-chat-header").insertBefore(expand, $(".slt-chat-close"));

  // Extensions
  const TOOLS = [
    ["fa-brain", "Quiz me", () => ask("quiz")],
    ["fa-star", "Habit of the day", () => ask("Habit " + (Math.floor(Date.now() / 86400000) % 7 + 1))],
    ["fa-stopwatch", "Focus timer (25 min)", focusTimer],
    ["fa-download", "Save this chat", saveChat],
    ["fa-moon", "Dark mode", () => panel.classList.toggle("dark")]
  ];
  const menu = document.createElement("div");
  menu.className = "slt-tools";
  menu.hidden = true;
  TOOLS.forEach(([icon, label, run]) => {
    const b = button("slt-tool", "fa-solid " + icon, label, () => { menu.hidden = true; run(); });
    b.append(" " + label);
    menu.appendChild(b);
  });
  panel.appendChild(menu);
  form.prepend(button("slt-round", "fa-solid fa-plus", "Extensions", () => { menu.hidden = !menu.hidden; }));
  input.addEventListener("focus", () => { menu.hidden = true; });

  // Voice input (only where the browser supports it)
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Rec) {
    const rec = new Rec();
    rec.lang = "en-US";
    const mic = button("slt-round", "fa-solid fa-microphone", "Speak your question", () => {
      if (mic.classList.contains("live")) return rec.stop();
      try { rec.start(); mic.classList.add("live"); } catch (e) {}
    });
    rec.onresult = e => ask(e.results[0][0].transcript);
    rec.onend = () => mic.classList.remove("live");
    form.insertBefore(mic, send);
  }

  // Read aloud and ask again, added when an answer finishes
  new MutationObserver(records => {
    records.forEach(r => r.addedNodes.forEach(node => {
      if (!node.classList || !node.classList.contains("slt-copy")) return;
      const msg = node.parentElement, question = lastQuestion;
      const bar = document.createElement("div");
      bar.className = "slt-actions";
      if (synth) bar.appendChild(button("slt-copy", "fa-solid fa-volume-high", "Read aloud", () => {
        if (synth.speaking) return synth.cancel();
        synth.speak(new SpeechSynthesisUtterance(msg.querySelector(".slt-body").innerText));
      }));
      if (question) bar.appendChild(button("slt-copy", "fa-solid fa-arrows-rotate", "Ask again", () => ask(question)));
      bar.appendChild(node);
      msg.appendChild(bar);
    }));
  }).observe(messages, { childList: true, subtree: true });

  $(".slt-chat-close").addEventListener("click", () => synth && synth.cancel());

  function focusTimer() {
    let bar = $(".slt-timer");
    if (bar) { clearInterval(timer); bar.remove(); return; }
    bar = document.createElement("button");
    bar.type = "button"; bar.className = "slt-timer";
    bar.addEventListener("click", focusTimer);
    panel.insertBefore(bar, messages);
    const end = Date.now() + 25 * 60000;
    const tick = () => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      bar.textContent = s
        ? "Focus " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " (tap to stop)"
        : "Time for a break! Tap to close.";
      if (!s) clearInterval(timer);
    };
    timer = setInterval(tick, 1000); tick();
  }

  function saveChat() {
    const text = [...messages.querySelectorAll(".slt-msg")].map(m =>
      (m.classList.contains("user") ? "You: " : "Assistant: ") +
      (m.querySelector(".slt-body") || m).innerText).join("\n\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = "slt-chat.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
})();

/* ---------- Version 2: disclaimer, typing text, activities ---------- */
(function () {
  "use strict";
  const panel = document.querySelector(".slt-chat-panel");
  if (!panel) return;
  const messages = panel.querySelector(".slt-chat-messages"),
        input = panel.querySelector(".slt-chat-input"),
        menu = panel.querySelector(".slt-tools");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    n.className = cls; if (text) n.textContent = text;
    return n;
  };

  panel.appendChild(el("p", "slt-note", "SLT Assistant can make mistakes. It is designed to answer specific questions related to this program only."));
  input.dir = "auto";

  // Typewriter placeholder in several languages
  const hints = ["Ask me anything...", "Need help? Ask your SLT Assistant.", "Ask. Learn. Lead.", "Ready to lead? Ask me...", "Grow. Lead. Inspire."];
  let h = 0, i = 0;
  (function type() {
    const chars = Array.from(hints[h]);
    input.placeholder = chars.slice(0, ++i).join("");
    if (i < chars.length) return setTimeout(type, 70);
    i = 0; h = (h + 1) % hints.length;
    setTimeout(type, 2000);
  })();

  function confetti() {
    if (calm) return;
    for (let n = 0; n < 40; n++) {
      const c = el("i", "slt-confetti");
      c.style.left = Math.random() * 100 + "%";
      c.style.background = ["#C2A23E", "#00387B", "#e4572e", "#2a9d8f"][n % 4];
      c.style.animationDelay = Math.random() * .6 + "s";
      panel.appendChild(c);
      setTimeout(() => c.remove(), 2800);
    }
  }

  // Right-to-left support and quiz celebration
  new MutationObserver(records => records.forEach(r => {
    r.addedNodes.forEach(n => {
      if (!n.classList) return;
      if (n.classList.contains("slt-msg")) n.dir = "auto";
      if (n.classList.contains("slt-copy") && /Quiz finished/.test(messages.lastElementChild.textContent)) confetti();
    });
  })).observe(messages, { childList: true, subtree: true });

  function card(title) {
    panel.querySelector(".slt-card")?.remove();
    const box = el("div", "slt-card");
    const close = el("button", "slt-card-close", "Close");
    close.type = "button";
    close.onclick = () => box.remove();
    box.append(el("strong", "", title), close);
    panel.appendChild(box);
    return box;
  }

  function breathe() {
    const box = card("Calm breathing");
    const circle = el("div", "slt-breath"), label = el("p", "", "Breathe in");
    box.append(circle, label);
    const start = Date.now();
    const t = setInterval(() => {
      if (!box.isConnected) return clearInterval(t);
      label.textContent = (Date.now() - start) % 8000 < 4000 ? "Breathe in" : "Breathe out";
    }, 250);
  }

  function goals() {
    const box = card("My 3 big goals today");
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem("sltGoals")) || []; } catch (e) {}
    const data = [0, 1, 2].map(n => saved[n] || { text: "", done: false });
    const save = () => { try { localStorage.setItem("sltGoals", JSON.stringify(data)); } catch (e) {} };
    data.forEach((g, n) => {
      const row = el("label", "slt-goal"), tick = el("input", ""), text = el("input", "");
      tick.type = "checkbox"; tick.checked = g.done;
      tick.setAttribute("aria-label", "Goal " + (n + 1) + " done");
      text.value = g.text; text.placeholder = "Goal " + (n + 1); text.dir = "auto";
      tick.onchange = () => { g.done = tick.checked; save(); if (data.every(x => x.done)) confetti(); };
      text.oninput = () => { g.text = text.value; save(); };
      row.append(tick, text);
      box.appendChild(row);
    });
  }

  [["🫁 Breathing exercise", breathe], ["🎯 My goals today", goals]].forEach(([label, run]) => {
    const b = el("button", "slt-tool", label);
    b.type = "button";
    b.onclick = () => { menu.hidden = true; run(); };
    menu.appendChild(b);
  });
})();