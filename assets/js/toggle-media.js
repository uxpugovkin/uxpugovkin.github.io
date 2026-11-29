/* ==========================================================================
   TOGGLE MEDIA — the Legacy block with the "AI scene" switch

   Used on MA.direct, Raiffeisen Bank and T-bank. One block holds two
   images of the legacy product and an "AI scene" switch:
   - a switch click flips aria-checked, which moves the knob
   Then the image whose data-ai matches the switch is shown; the other one
   gets aria-hidden="true", which the CSS fades out
   (assets/css/site/toggle-media.css) and screen readers skip.

   The starting state comes from the HTML: aria-checked on the switch.
   ========================================================================== */


// Sets up one toggle block
function setUpToggle(block) {
  var switchButton = block.querySelector('[role="switch"]');
  var images = block.querySelectorAll(".toggle-media__image");

  if (!switchButton) {
    return;
  }

  // Show the image that matches the switch, hide the other one
  function update() {
    var ai = switchButton.getAttribute("aria-checked");

    for (var i = 0; i < images.length; i++) {
      if (images[i].getAttribute("data-ai") === ai) {
        images[i].removeAttribute("aria-hidden");
      } else {
        images[i].setAttribute("aria-hidden", "true");
      }
    }
  }

  // A switch click flips the AI scene
  switchButton.addEventListener("click", function () {
    var isOnNow = switchButton.getAttribute("aria-checked") === "true";
    switchButton.setAttribute("aria-checked", isOnNow ? "false" : "true");
    update();
  });

  // Start in the state written in the HTML
  update();
}


// Go through every toggle block on the page
function startToggles() {
  var blocks = document.querySelectorAll(".toggle-media");
  for (var i = 0; i < blocks.length; i++) {
    setUpToggle(blocks[i]);
  }
}


// This file loads before the page content, so wait until the whole page
// is read before looking for toggles
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startToggles);
} else {
  startToggles();
}
