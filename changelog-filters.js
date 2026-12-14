// Changelog: lets readers hide the filters panel and use the full width.
// Adds a toggle button next to the panel, and remembers the choice in the browser.
(function () {
  var KEY = "dust-changelog-filters";
  var ATTR = "data-changelog-filters";
  var BUTTON_ID = "changelog-filters-toggle";
  var root = document.documentElement;

  var ICON =
    '<svg class="{cls}" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/><path d="{arrow}"/></svg>';

  function sidePanel() {
    var filters = document.getElementById("changelog-filters");
    return filters ? filters.closest('[data-layout-item="side-panel"]') : null;
  }

  function isClosed() {
    return root.getAttribute(ATTR) === "closed";
  }

  // Open: the button sits in the left padding of the panel. Closed: at the right edge.
  function place() {
    var button = document.getElementById(BUTTON_ID);
    var panel = sidePanel();
    if (!button || !panel || !panel.parentElement) return;
    var edge = panel.parentElement.getBoundingClientRect().right;
    var rem = parseFloat(getComputedStyle(root).fontSize) || 16;
    var offset = isClosed() ? 0 : 19 * rem - button.offsetWidth - 0.25 * rem;
    button.style.right = Math.max(root.clientWidth - edge + offset, 0) + "px";
  }

  function setState(closed) {
    root.setAttribute(ATTR, closed ? "closed" : "open");
    var button = document.getElementById(BUTTON_ID);
    if (button) {
      var label = closed ? "Show filters" : "Hide filters";
      button.setAttribute("aria-expanded", String(!closed));
      button.setAttribute("aria-label", label);
      button.title = label;
    }
    place();
  }

  function setup() {
    var panel = sidePanel();
    var button = document.getElementById(BUTTON_ID);
    if (!panel) {
      if (button) button.remove();
      root.removeAttribute(ATTR);
      return;
    }
    if (!button) {
      button = document.createElement("button");
      button.id = BUTTON_ID;
      button.type = "button";
      button.innerHTML =
        ICON.replace("{cls}", "icon-hide").replace("{arrow}", "m8 9 3 3-3 3") +
        ICON.replace("{cls}", "icon-show").replace("{arrow}", "m10 15-3-3 3-3");
      document.body.appendChild(button);
    }
    var saved = null;
    try {
      saved = window.localStorage.getItem(KEY);
    } catch (e) {}
    setState(saved === "closed");
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || !target.closest || !target.closest("#" + BUTTON_ID)) return;
    var closed = !isClosed();
    try {
      window.localStorage.setItem(KEY, closed ? "closed" : "open");
    } catch (e) {}
    setState(closed);
  });

  function run() {
    setup();
    // The panel can render a moment after the page: check again.
    setTimeout(setup, 300);
    setTimeout(setup, 1000);
  }

  window.addEventListener("resize", place);
  window.addEventListener("mintlify:navigate", run);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
