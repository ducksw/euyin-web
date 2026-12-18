/**
 * @file main.js
 * @description Este archivo contiene la lógica principal de la aplicación, incluyendo la carga y renderización.
 */

import { getUsers } from "./service/userService.js";
import { getPosts } from "./service/postService.js";
import { getReplies } from "./service/replyService.js";

import { usersSkeleton } from "./utils/skeleton.js";
import { updateRole } from "./utils/updateRole.js";
import { ID_EUYIN } from "./utils/id_legion.js";
import { hasContent } from "./utils/has_content.js";

const box_new_users = document.getElementById("box_new_users");
const box_legiones = document.getElementById("box_legiones");
const topics_euyin = document.getElementById("topics_euyin");
const posts_euyin = document.getElementById("posts_euyin");

const cant_stats_posts = document.getElementById("cant_stats_posts");
const cant_stats_replies = document.getElementById("cant_stats_replies");
const cant_stats_users = document.getElementById("cant_stats_users");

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

// icon_arrow.addEventListener("click", () => {
//     box_legiones.classList.toggle("hidden");
//     icon_arrow.classList.toggle("arrow-active");
// });

async function init() {
    box_new_users.innerHTML = usersSkeleton();

    try {
        const [users, posts, replies] = await Promise.all([getUsers(), getPosts(ID_EUYIN), getReplies()]);

        if (posts) {
            const postsWithContent = posts.filter((post) => hasContent(post.content));
            const cantidadConContent = postsWithContent.length;

            topics_euyin.textContent = `${posts.length} temas`;
            posts_euyin.textContent = `${cantidadConContent + replies.length} posts`;

            // STATS VIEW
            cant_stats_posts.textContent = posts.length;
            cant_stats_replies.textContent = replies.length + cantidadConContent;
            cant_stats_users.textContent = users.length;
        }

        if (users) {
            render_new_users(users);
        }
    } catch (error) {
        console.log(error);
    }
}

init();
