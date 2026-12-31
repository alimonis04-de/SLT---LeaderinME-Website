/* SLT Assistant: phone behaviour. Load LAST. */
(function () {
  "use strict";
  const panel = document.querySelector(".slt-chat-panel");
  if (!panel) return;
  const input = panel.querySelector(".slt-chat-input");
  const phone = matchMedia("(max-width: 600px), (max-height: 500px) and (pointer: coarse)");
  const touch = matchMedia("(pointer: coarse)");

  // Stop the keyboard popping up by itself; tapping the box still opens it
  input.focus = function (options) {
    if (!touch.matches) HTMLElement.prototype.focus.call(input, options);
  };

  // Keep the chat above the keyboard and lock the page behind it
  const vv = window.visualViewport;
  function fit() {
    const full = phone.matches && panel.classList.contains("open");
    document.documentElement.style.overflow = full ? "hidden" : "";
    panel.style.height = full && vv ? vv.height + "px" : "";
    panel.style.top = full && vv ? vv.offsetTop + "px" : "";
  }
  if (vv) {
    vv.addEventListener("resize", fit);
    vv.addEventListener("scroll", fit);
  }
  phone.addEventListener("change", fit);
  new MutationObserver(fit).observe(panel, { attributes: true, attributeFilter: ["class"] });
})();