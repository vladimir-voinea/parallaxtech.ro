// Parallax Technologies — small, dependency-free enhancements.
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Pointer parallax on the hero artwork. Decorative, mouse/pen only, off for reduced motion.
  var hero = document.querySelector(".hero-art");
  if (hero && !reduceMotion.matches) {
    var frame = 0;
    var px = 0;
    var py = 0;
    var apply = function () {
      frame = 0;
      hero.style.setProperty("--px", px.toFixed(3));
      hero.style.setProperty("--py", py.toFixed(3));
    };
    var queue = function () {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    var onMove = function (event) {
      if (event.pointerType === "touch") return;
      var rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      px = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      py = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      queue();
    };
    var reset = function () {
      px = 0;
      py = 0;
      queue();
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", reset, { passive: true });
    hero.addEventListener("pointercancel", reset, { passive: true });
    window.addEventListener("blur", reset);
  }

  // Copy the studio email address, with a selection fallback when Clipboard API is unavailable.
  var copyButton = document.getElementById("copy-email");
  var emailLink = document.getElementById("email-address");
  var copyStatus = document.getElementById("copy-status");
  if (copyButton && emailLink) {
    var idleLabel = copyButton.textContent;
    var resetTimer = 0;
    var announce = function (message) {
      if (copyStatus) copyStatus.textContent = message;
    };
    var done = function () {
      copyButton.textContent = "Copied";
      announce("Email address copied to clipboard.");
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        copyButton.textContent = idleLabel;
        announce("");
      }, 2400);
    };
    var selectFallback = function () {
      var range = document.createRange();
      range.selectNodeContents(emailLink);
      var selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
      copyButton.textContent = "Selected";
      announce("Email address selected. Copy it with your keyboard.");
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        copyButton.textContent = idleLabel;
        announce("");
      }, 2400);
    };
    copyButton.addEventListener("click", function () {
      var text = emailLink.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, selectFallback);
      } else {
        selectFallback();
      }
    });
  }
})();