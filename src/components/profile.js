import { getUserProfile } from "../service/userService.js";
import { listenUserStatus } from "../service/userRealtime.js";
import { getReplies } from "../service/replyService.js";
import { getPosts } from "../service/postService.js";

import { hasContent } from "../utils/has_content.js";
import { ID_EUYIN } from "../utils/id_legion.js";
import { isUserOnline } from "../utils/userOnline.js";
import { updateRole } from "../utils/updateRole.js";
import { profileSkeleton } from "../utils/skeleton.js";

let unsubscribeStatus;
let statusInterval;
let currentLastSeen;

const params = new URLSearchParams(window.location.search);
const username = params.get("profile");

const box_profile = document.getElementById("box_profile");

const nav_user_name = document.getElementById("nav_user_name");
nav_user_name.innerHTML = `${username}`;

function updateUserStatus(lastSeen) {
    const estado_user = document.getElementById("estado_user");
    const circle = document.getElementById("circle_status");
    const last_seen_element = document.getElementById("last_seen_user");

    const online = isUserOnline(lastSeen);

    if (estado_user) {
        estado_user.textContent = online ? "En línea" : "Desconectado";

        estado_user.classList.toggle("online", online);
        estado_user.classList.toggle("offline", !online);
    }

    if (circle) {
        circle.classList.toggle("online", online);
        circle.classList.toggle("offline", !online);
    }

    if (last_seen_element) {
        last_seen_element.textContent = online ? "En este momento" : lastSeen ? moment(lastSeen).locale("es").fromNow() : "";
    }
}

function renderProfile(user) {
    box_profile.innerHTML = "";

    let pv = "";

    const role = updateRole(user.role_id);
    currentLastSeen = user.last_seen;
    console.log("Current Last Seen:", currentLastSeen);

    if (user.is_private == false) {
        pv = "Público";
    } else {
        pv = "Privado";
    }

    const joined_user = moment(user.created_at).locale("es").format("MMMM D, YYYY");

    let imp_id = `#${String(user.imperio_id).padStart(4, "0")}`;

    box_profile.innerHTML = `
    <div class="d-flex w-100 header_profile bg-prin">
      <div class="d-flex w-100 align-items-center gap-2">

        <div class="avatar_container">
          <a href="#">
            <img
              src="${user.avatar_url || "../src/image/default-avatar.png"}"
              class="user_avatar"
              id="user_avatar"
            >
          </a>

          <div id="circle_status" class="circle_status"></div>
        </div>

        <div class="d-flex flex-column">
          <span id="user_name">${user.name || "Usuario"}</span>
          <span class="user_role">${role}</span>
        </div>
      </div>
    </div>

    <div style="width: 100%; height: 1px; background-color: #222222;"></div>

    <div class="info_data">
      <div class="d-flex flex-column">
        <b>POSTS</b>
        <span id="cant_posts">0</span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>SE UNIÓ</b>
        <span>${joined_user}</span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>ESTADO</b>
        <span id="estado_user">Unknown</span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>ÚLTIMA VISITA</b>
        <span id="last_seen_user"></span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>PROFILE</b>
        <span>${pv}</span>
      </div>
      <div class="line"></div>
      <div class="d-flex flex-column">
        <b>ID IMPERIO</b>
        <span>${imp_id}</span>
      </div>
    </div>
  `;

    updateUserStatus(currentLastSeen);

    if (statusInterval) {
        clearInterval(statusInterval);
    }

    statusInterval = setInterval(() => {
        updateUserStatus(currentLastSeen);
    }, 5000);

    if (unsubscribeStatus) unsubscribeStatus();

    unsubscribeStatus = listenUserStatus(user.id, (lastSeen) => {
        currentLastSeen = lastSeen;
        updateUserStatus(currentLastSeen);
    });
}

async function init() {
    box_profile.innerHTML = profileSkeleton();

    if (!username) {
        box_profile.textContent = "Perfil no especificado.";
        return;
    }

    const user = await getUserProfile(username);

    if (!user) {
        box_profile.textContent = "No se encontró este perfil.";
        return;
    }

    renderProfile(user);

    const replies = await getReplies();
    const posts = await getPosts(ID_EUYIN);

    const repliesContent = replies.filter((replies_user_id) => replies_user_id.user_id == user.id);
    const postUser = posts.filter((post) => post.users.id == user.id);
    const postsWithContent = postUser.filter((post) => hasContent(post.content));

    // CONTANDO LOS TEMAS CON PUBLICACIONES + LAS RESPUESTAS DE CADA TEMA
    const all_posts = repliesContent.length + postsWithContent.length;

    cant_posts.textContent = all_posts;
}

init();
