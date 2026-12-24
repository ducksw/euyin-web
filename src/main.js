/**
 * @file main.js
 * @description Este archivo contiene la lógica principal de la aplicación.
 */

import { getUsers } from "./service/userService.js";
import { getPosts } from "./service/postService.js";
import { getReplies } from "./service/replyService.js";

import { usersSkeleton } from "./utils/skeleton.js";
import { updateRole } from "./utils/updateRole.js";
import { ID_EUYIN } from "./utils/id_legion.js";
import { hasContent } from "./utils/has_content.js";

import { updateColorRole } from "./utils/updateRole.js";

// ELEMENTOS DOM
const box_new_users = document.getElementById("box_new_users");
const topics_euyin = document.getElementById("topics_euyin");
const posts_euyin = document.getElementById("posts_euyin");

const cant_stats_posts = document.getElementById("cant_stats_posts");
const cant_stats_replies = document.getElementById("cant_stats_replies");
const cant_stats_users = document.getElementById("cant_stats_users");

const recent_activity_euyin = document.getElementById("recent_activity_euyin");

async function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;

    try {
        const registration = await navigator.serviceWorker.register("./service-worker.js");

        console.log("SW registrado:", registration);
        console.log("Estado:", registration.active?.state);
    } catch (error) {
        console.error("Error SW:", error);
    }
}

registerServiceWorker();

// USUARIOS RECIENTES
function render_new_users(users) {
    box_new_users.innerHTML = "";

    const newUsers = [...users].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 3);

    for (const key of newUsers) {
        box_new_users.innerHTML += `
            <div class="d-flex flex-column">
                <div class="d-flex gap-2">
                    <a href="profile.html?profile=${encodeURIComponent(key.name)}">
                        <img
                            class="rounded"
                            src="${key.avatar_url}"
                            style="max-width: 100%; width: 30px; height: 30px;"
                        >
                    </a>

                    <div class="d-flex flex-column">
                        <a
                            href="profile.html?profile=${encodeURIComponent(key.name)}"
                            class="text-decoration-none text-light"
                        >
                            <b style="font-size: 16px;">${key.name}</b>
                        </a>

                        <span class="role-badge">
                            ${updateRole(key.role_id)}
                        </span>

                        <div class="d-flex flex-column">
                            <span style="font-size: 13px" class="mt-1">
                                Se unió: ${moment(key.created_at).format("dddd [a las] hh:mm A")}
                            </span>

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

async function recent_activity(posts) {
    if (!posts.length) {
        recent_activity_euyin.innerHTML = "Sin actividad reciente";
        return;
    }

    const view_activity = posts.map((post) => {
        const rl = updateColorRole(post.users.role_id);
        const created_at = moment(post.created_at).locale("es").fromNow();

        return `
            <div class="d-flex flex-column"> 
                <a href="./topic.html?thread=${post.id}" class="text-decoration-none title_recent" style="width: fit-content;"><b class="info_recent" style="font-size: 14px;">${post.title}</b></a>
                <div class="info_recent">
                    Por <span style="color: ${rl};">${post.users.name}</span>, <span>${created_at}</span>
                </div>
            </div>
        `;
    });

    recent_activity_euyin.innerHTML = view_activity;
}

// INICIALIZAR APLICACIÓN
async function init() {
    box_new_users.innerHTML = usersSkeleton();

    try {
        const [users, posts, replies] = await Promise.all([getUsers(), getPosts(ID_EUYIN), getReplies()]);

        if (posts) {
            const postsWithContent = posts.filter((post) => hasContent(post.content));

            const cantidadConContent = postsWithContent.length;

            topics_euyin.textContent = `${posts.length} temas`;
            posts_euyin.textContent = `${cantidadConContent + replies.length} posts`;

            cant_stats_posts.textContent = posts.length;
            cant_stats_replies.textContent = replies.length + cantidadConContent;
            cant_stats_users.textContent = users.length;

            const post_recent = [...posts].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 1);
            recent_activity(post_recent);
        }

        if (users) {
            render_new_users(users);
        }
    } catch (error) {
        console.error("Error al inicializar EUYIN:", error);
    }
}

// EJECUTAR
registerServiceWorker();
init();
