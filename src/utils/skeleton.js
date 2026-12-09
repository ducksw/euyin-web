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

export function usersSkeleton(cantidad = 3) {
  return Array.from({ length: cantidad }, () => `
    <div class="d-flex flex-column placeholder-glow">
      <div class="d-flex gap-2">
        <span class="placeholder bg-secondary rounded flex-shrink-0" style="width: 30px; height: 30px;"></span>

        <div class="d-flex flex-column flex-grow-1">
          <!-- Nombre skeleton -->
          <span class="placeholder bg-secondary col-5 mb-1" style="height: 19px;"></span>

          <!-- ROL skeleton -->
          <span class="placeholder bg-secondary col-3 rounded mb-1" style="height: 18px;"></span>

          <div class="d-flex flex-column">
            <!-- Fecha "Se unió" skeleton -->
            <span class="placeholder bg-secondary col-8 mt-1" style="height: 15px;"></span>

            <!-- ID IMPERIO skeleton -->
            <span class="placeholder bg-secondary col-4 mt-1" style="height: 15px;"></span>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

export function profileSkeleton(cantidad = 1) {
  return Array.from({ length: cantidad }, () => `
    <div class="d-flex w-100 header_profile bg-prin placeholder-glow">
      <div class="d-flex w-100 align-items-center gap-2">

        <!-- Avatar skeleton -->
        <div class="avatar_container flex-shrink-0">
          <span class="placeholder user_avatar bg-secondary  d-block"></span>
        </div>

        <!-- Nombre y Rol skeleton -->
        <div class="d-flex flex-column flex-grow-1">
          <span class="placeholder col-4 mb-1 bg-secondary" style="height: 20px;"></span>
          <span class="placeholder col-2 rounded bg-secondary" style="height: 16px;"></span>
        </div>
      </div>
    </div>

    <div style="width: 100%; height: 1px; background-color: #222222;"></div>

    <div class="info_data placeholder-glow">
      <div class="d-flex flex-column">
        <b>POSTS</b>
        <span class="placeholder mt-1 bg-secondary" style="width: 30px; height: 16px;"></span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>SE UNIÓ</b>
        <span class="placeholder mt-1 bg-secondary" style="width: 90px; height: 16px;"></span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>ESTADO</b>
        <span class="placeholder mt-1" style="width: 65px; height: 16px; background-color: lightgreen;""></span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>ÚLTIMA VISITA</b>
        <span class="placeholder mt-1 bg-secondary" style="width: 85px; height: 16px;"></span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>PROFILE</b>
        <span class="placeholder mt-1 bg-secondary" style="width: 50px; height: 16px;"></span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>ID IMPERIO</b>
        <span class="placeholder mt-1 bg-secondary" style="width: 55px; height: 16px;"></span>
      </div>
    </div>
  `).join("");
}
