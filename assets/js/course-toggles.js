document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('[data-toggle="collapse"]').forEach((trigger) => {
    if (trigger.dataset.courseToggleBound === "true") {
      return;
    }
    trigger.dataset.courseToggleBound = "true";

    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const selector = trigger.getAttribute("data-target") || trigger.getAttribute("href");
      if (!selector || !selector.startsWith("#")) {
        return;
      }

      const target = document.querySelector(selector);
      if (!target) {
        return;
      }

      const shouldOpen = !target.classList.contains("show");
      target.classList.toggle("show", shouldOpen);
      trigger.setAttribute("aria-expanded", String(shouldOpen));
    });
  });
});
