import { getPosts } from "../service/postService.js";
import { ID_EUYIN } from "../utils/id_legion.js";
import { updateColorRole } from "../utils/updateRole.js";

const box_posts_list = document.getElementById("box_posts_list");

async function render_posts_list(posts) {
  for (const key of posts) {
    const createdAt = moment(key.created_at).locale("es").fromNow();

    box_posts_list.innerHTML += `
      <div class="d-flex flex-column"">
        <div class="d-flex gap-3 align-items-center">
          <a href="profile.html?profile=${key.users.name}"><img style="width: 40px; height: 40px;" class="rounded" src="${key.users.avatar_url}"></a>
          <div class="d-flex flex-column">
            <a href="" class="text-decoration-none text-white title_global title_post fw-bold" style="font-size: 17px">${key.title}</a>
            <span style="font-size: 13px;">
              Por 
              <span style="color: ${updateColorRole(key.users.role_id)}">${key.users.name}</span>,
              <span>${createdAt}</span>
            </span>
          </div>
        </div>
      </div>
    `;

    console.log(updateColorRole(key.users.role_id));
  }
}

async function init() {
  const posts = await getPosts(ID_EUYIN);
  render_posts_list(posts);
}

init();
