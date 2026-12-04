import { getUsers } from "./service/userService.js";
import { getNews } from "./service/newsService.js";
import { newsSkeleton } from "./utils/skeleton.js";
import { updateRole } from "./utils/updateRole.js";

const box_news = document.getElementById("box_news");
const box_new_users = document.getElementById("box_new_users");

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
  box_news.innerHTML = "";
  for (const key of news.slice(0, 10)) {
    const createdAt = `${moment(key.created_at).locale("es").format("MMM D, YYYY h:mm A")}`;

    box_news.innerHTML += `
      <div class="d-flex rounded flex-column bg-news p-2">
        <b style="font-size: 20px; color: brown;">${key.title}</b>
        <div class="parr mt-1">${key.content}</div>

        <div class="d-flex justify-content-between align-items-center mt-3 footer_news">
          <div class="d-flex gap-2 text-secondary">
            <span class="text-light">Por <a href="profile.html?profile=${key.users?.name}" class="text-decoration-none text-warning">${key.users?.name}</a></span> | 
            <span class="text-light">${createdAt}</span> |
            <a href="#" class="text-decoration-none text-warning">0 Comentario(s)</a>
          </div>

          <div class="btn-like">
            <img src="../src/image/hearth_icon.svg" alt="Like" width="20" height="20">
          </div>
        </div>
      </div>
    `;
  }
}

async function init() {
  box_news.innerHTML = newsSkeleton();

  try {
    const [users, news] = await Promise.all([
      getUsers(),
      getNews()
    ])

    if (news) {
      render_news(news);
    }

    if (users) {
      render_new_users(users);
    }

  } catch (error) {
    console.log(error);
  }
}

init();
