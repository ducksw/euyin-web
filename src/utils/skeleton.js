export function newsSkeleton(cantidad = 10) {
    return Array.from(
        { length: cantidad },
        () => `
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
  `,
    ).join("");
}

export function usersSkeleton(cantidad = 3) {
    return Array.from(
        { length: cantidad },
        () => `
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
  `,
    ).join("");
}

export function profileSkeleton(cantidad = 1) {
    return Array.from(
        { length: cantidad },
        () => `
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
  `,
    ).join("");
}

function render_posts_skeleton(count = 5) {
    const skeletonItem = `
        <div class="d-flex flex-column placeholder-glow">
            <div class="d-flex gap-3 justify-content-between align-items-center">

                <div class="d-flex gap-3 align-items-center flex-grow-1">
                    <!-- Avatar skeleton (40x40px) -->
                    <span
                        class="placeholder rounded flex-shrink-0"
                        style="width: 40px; height: 40px;"
                    ></span>

                    <div class="d-flex flex-column flex-grow-1">
                        <!-- Título del post -->
                        <span class="placeholder col-7 mb-1" style="height: 20px;"></span>

                        <!-- Autor y fecha -->
                        <span class="placeholder col-4" style="height: 14px;"></span>
                    </div>
                </div>

                <!-- Contador de respuestas -->
                <div class="d-flex flex-shrink-0">
                    <span class="placeholder rounded" style="width: 24px; height: 18px;"></span>
                </div>

            </div>
        </div>
    `;
}

export function postsListSkeleton(cantidad = 20) {
    return Array.from(
        { length: cantidad },
        () => `
            <div class="d-flex flex-column placeholder-glow">
                <div class="d-flex gap-3 justify-content-between align-items-center">

                    <div class="d-flex gap-3 align-items-center flex-grow-1">
                        <!-- Avatar skeleton (40x40px) -->
                        <span
                            class="placeholder rounded bg-secondary flex-shrink-0"
                            style="width: 40px; height: 40px;"
                        ></span>

                        <div class="d-flex flex-column flex-grow-1">
                            <!-- Título del post -->
                            <span class="placeholder col-7 mb-1 bg-secondary" style="height: 20px;"></span>

                            <!-- Autor y fecha -->
                            <span class="placeholder col-4 bg-secondary" style="height: 14px;"></span>
                        </div>
                    </div>

                    <!-- Contador de respuestas -->
                    <div class="d-flex flex-shrink-0">
                        <span class="placeholder rounded bg-secondary" style="width: 24px; height: 18px;"></span>
                    </div>

                </div>
            </div>
        `,
    ).join("");
}

export function threadHeaderSkeleton(cantidad = 1) {
    return Array.from(
        { length: cantidad },
        () => `
            <div class="d-flex flex-column placeholder-glow">
                <span class="placeholder col-8 mb-2 bg-secondary" style="height: 28px;"></span>
                <span class="placeholder col-4 bg-secondary" style="height: 15px;"></span>
            </div>
        `,
    ).join("");
}

export function threadPostSkeleton(cantidad = 1) {
    return Array.from(
        { length: cantidad },
        () => `
            <div class="bg bg-prin p-3 rounded-custom border-custom-bottom placeholder-glow">
                <div class="d-flex flex-column flex-md-row align-items-start gap-4 gap-md-5">

                    <div
                        class="d-flex flex-column align-items-center flex-shrink-0"
                        style="min-width: 110px;"
                    >
                        <div class="d-flex flex-column align-items-center w-100">
                            <span class="placeholder col-9 mb-1 bg-secondary" style="height: 22px;"></span>
                            <span class="placeholder col-6 bg-secondary" style="height: 15px;"></span>
                        </div>

                        <span
                            class="placeholder rounded mt-3 bg-secondary d-block"
                            style="width: 86px; height: 86px;"
                        ></span>
                    </div>

                    <div class="flex-grow-1 min-w-0 w-100">
                        <span class="placeholder col-12 mb-2 bg-secondary" style="height: 16px;"></span>
                        <span class="placeholder col-11 mb-2 bg-secondary" style="height: 16px;"></span>
                        <span class="placeholder col-9 mb-2 bg-secondary" style="height: 16px;"></span>
                        <span class="placeholder col-6 bg-secondary" style="height: 16px;"></span>
                    </div>

                </div>
            </div>
        `,
    ).join("");
}

export function replySkeleton(cantidad = 3) {
    return Array.from(
        { length: cantidad },
        () => `
            <div class="bg bg-prin p-3 rounded-custom border-custom-bottom placeholder-glow">
                <div class="d-flex flex-column flex-md-row align-items-start gap-4 gap-md-5">

                    <div
                        class="d-flex flex-column align-items-center flex-shrink-0"
                        style="min-width: 110px;"
                    >
                        <div class="d-flex flex-column align-items-center w-100">
                            <span class="placeholder col-9 mb-1 bg-secondary" style="height: 22px;"></span>
                            <span class="placeholder col-6 bg-secondary" style="height: 15px;"></span>
                        </div>

                        <span
                            class="placeholder rounded mt-3 bg-secondary d-block"
                            style="width: 86px; height: 86px;"
                        ></span>
                    </div>

                    <div class="flex-grow-1 min-w-0 w-100">
                        <span class="placeholder col-3 bg-secondary d-block" style="height: 13px;"></span>

                        <div class="mt-3">
                            <span class="placeholder col-12 mb-2 bg-secondary" style="height: 16px;"></span>
                            <span class="placeholder col-10 mb-2 bg-secondary" style="height: 16px;"></span>
                            <span class="placeholder col-7 bg-secondary" style="height: 16px;"></span>
                        </div>
                    </div>

                </div>
            </div>
        `,
    ).join("");
}
