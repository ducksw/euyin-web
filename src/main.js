/**
 * @file main.js
 * @description Este archivo contiene la lógica principal de la aplicación, incluyendo la carga y renderización.
 */

import { getUsers } from "./service/userService.js";
import { getNews } from "./service/newsService.js";
import { newsSkeleton, usersSkeleton } from "./utils/skeleton.js";
import { updateRole } from "./utils/updateRole.js";

const box_news = document.getElementById("box_news");
const box_new_users = document.getElementById("box_new_users");
const box_legiones = document.getElementById("box_legiones");

const icon_arrow = document.querySelector(".icon_arrow");

function render_new_users(users) {
  box_new_users.innerHTML = "";

  const newUsers = [...users].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 3);

  for (const key of newUsers) {
    box_new_users.innerHTML += `
      <div class="d-flex flex-column">
        <div class="d-flex gap-2">
          <a href="profile.html?profile=${encodeURIComponent(key.name)}">
            <img class="rounded" src="${key.avatar_url}" style="max-width: 100%; width: 30px; height: 30px;">
          </a>

          <div class="d-flex flex-column">
            <a href="profile.html?profile=${encodeURIComponent(key.name)}" class="text-decoration-none text-light">
              <b style="font-size: 16px;">${key.name}</b>
            </a>

            <!-- ROL -->
            <span class="role-badge">${updateRole(key.role_id)}</span>

            <div class="d-flex flex-column">
              <span style="font-size: 13px" class="mt-1">Se unió: ${moment(key.created_at).format("dddd [a las] hh:mm A")}</span>

              <span style="font-size: 13px" class="mt-1">
                ID IMPERIO: #${String(key.imperio_id).padStart(4, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

function render_news(news) {
  if (!box_news) return;

  box_news.innerHTML = news
    .slice(0, 10)
    .map((key) => {
      const createdAt = moment(key.created_at).locale("es").format("MMM D, YYYY h:mm A");

      return ` <div class="d-flex rounded flex-column bg-news p-2 box_only_posts" style="cursor: pointer;" data-post-id="${key.id}">
        <div class="d-flex justify-content-between align-items-center">
          <b style="font-size: 20px; color: brown;">
            ${key.title}
          </b>
          <span>CONFIG</span>
        </div>

        <div class="parr mt-1">${key.content}</div>

        <div class="d-flex justify-content-between align-items-center mt-3 footer_news">
          <div class="d-flex gap-2 text-secondary">
            <span class="text-light">
              Por
              <a href="profile.html?profile=${key.users?.name}"
                 class="text-decoration-none text-warning">
                ${key.users?.name ?? "Usuario"}
              </a>
            </span>

            <div class="d-flex gap-1 align-items-center text-light">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <g fill="none">
                  <path fill="currentColor" d="M3.01 5.46c0-.95 0-1.42.3-1.7c.29-.3.76-.3 1.7-.3H19c.94 0 1.41 0 1.7.3c.3.28.3.75.3 1.7V6.7c0 .94 0 1.41-.3 1.7c-.29.3-.76.3-1.7.3H5c-.94 0-1.41 0-1.7-.3C3 8.11 3 7.64 3 6.7z" opacity=".2" />
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.01 21.44H13c3.77 0 5.66 0 6.83-1.17C21 19.09 21 17.21 21 13.44v-1.98c0-3.77 0-5.66-1.17-6.83S16.77 3.46 13 3.46h-2c-3.77 0-5.66 0-6.83 1.17S3 7.69 3 11.46v1.98c0 3.77 0 5.65 1.17 6.83s3.06 1.17 6.83 1.17M7.69 1.76v3.4m8.68-3.4v3.4m4.2 3.54H3.83" />
                </g>
              </svg>

              <span style="color: grey;">${createdAt}</span>
            </div>

            <a href="#" class="d-flex align-items-center gap-1 text-decoration-none text-light">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2">
                  <path stroke-linejoin="round" d="M14 19c3.771 0 5.657 0 6.828-1.172S22 14.771 22 11s0-5.657-1.172-6.828S17.771 3 14 3h-4C6.229 3 4.343 3 3.172 4.172S2 7.229 2 11s0 5.657 1.172 6.828c.653.654 1.528.943 2.828 1.07" />
                  <path d="M14 19c-1.236 0-2.598.5-3.841 1.145c-1.998 1.037-2.997 1.556-3.489 1.225s-.399-1.355-.212-3.404L6.5 17.5" />
                </g>
              </svg>

              <span style="color: grey;">0</span>
            </a>
          </div>

          <div class="btn-like">
            <img src="./src/image/hearth_icon.svg"
                 alt="Like" width="20" height="20">
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

box_news?.addEventListener("click", (event) => {
  // Ignorar enlaces y botones
  if (event.target.closest("a, button, .btn-like")) {
    return;
  }

  // Ignorar selección de texto
  const selection = window.getSelection();

  if (selection?.toString().trim()) {
    return;
  }

  const post = event.target.closest(".box_only_posts");

  if (!post) return;

  const id = post.dataset.postId;

  window.location.href = `post.html?id=${id}`;
});

icon_arrow.addEventListener("click", () => {
  box_legiones.classList.toggle("hidden");
  icon_arrow.classList.toggle("arrow-active");
});

async function init() {
  // box_news.innerHTML = newsSkeleton();
  box_new_users.innerHTML = usersSkeleton();

  try {
    const [users, news] = await Promise.all([getUsers(), getNews()]);

    // if (news) {
    //   render_news(news);
    // }

    if (users) {
      render_new_users(users);
    }
  } catch (error) {
    console.log(error);
  }
}

init();
