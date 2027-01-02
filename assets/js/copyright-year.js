/* Presentation-only calendar year range; legal notices remain static. */
(() => {
  "use strict";
  const year = new Date().getFullYear();
  for (const element of document.querySelectorAll("[data-copyright-start]")) {
    const start = Number(element.getAttribute("data-copyright-start"));
    if (!Number.isInteger(start) || start < 1000 || start > 9999 ||
        !Number.isInteger(year) || year < start || year > 9999) continue;
    element.textContent = year === start ? String(start) : `${start}–${year}`;
  }
})();
