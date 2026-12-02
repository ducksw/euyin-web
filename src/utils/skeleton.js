export function newsSkeleton(cantidad = 10) {
  return Array.from({ length: cantidad }, () => `
    <div class="d-flex rounded flex-column bg-news p-2 placeholder-glow" aria-hidden="true">
      <span class="placeholder col-7 bg-secondary rounded mb-2" style="height: 24px;"></span>

      <div class="parr mt-1">
        <span class="placeholder col-12 bg-secondary rounded"></span>
        <span class="placeholder col-9 bg-secondary rounded"></span>
      </div>

      <div class="d-flex small mt-3">
        <div class="d-flex gap-2 w-100">
          <span class="placeholder col-3 bg-secondary rounded"></span>
          <span class="placeholder col-2 bg-secondary rounded"></span>
        </div>
      </div>
    </div>
  `).join("");
}
