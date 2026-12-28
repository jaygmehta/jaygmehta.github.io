document.addEventListener("DOMContentLoaded", () => {
  const grids = document.querySelectorAll(".grid");
  if (!grids.length || typeof window.Masonry !== "function") {
    return;
  }

  grids.forEach((grid) => {
    const masonry = new window.Masonry(grid, {
      gutter: 10,
      horizontalOrder: true,
      itemSelector: ".grid-item",
    });

    if (typeof window.imagesLoaded === "function") {
      const tracker = window.imagesLoaded(grid);
      if (tracker && typeof tracker.on === "function") {
        tracker.on("progress", () => masonry.layout());
        return;
      }
    }

    masonry.layout();
  });
});
