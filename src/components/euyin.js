import { getPosts } from "../service/postService.js";
import { ID_EUYIN } from "../utils/id_legion.js";
import { updateColorRole } from "../utils/updateRole.js";
import { supabase } from "../service/supabase.js";

import { postsListSkeleton } from "../utils/skeleton.js";
// import { hasContent } from "../utils/has_content.js";

const box_posts_list = document.getElementById("box_posts_list");
const box_new_topics = document.getElementById("box_new_topics");

async function checkSession(authUser) {
    if (!authUser) {
        box_new_topics.style.display = "none";
        return;
    }

    box_new_topics.style.display = "flex";
}

const DEFAULT_AVATAR = "../image/none.jpg";

function getAvatar(url) {
    const clean = typeof url === "string" ? url.trim() : "";
    if (!clean || clean === "null" || clean === "undefined") {
        return DEFAULT_AVATAR;
    }
    return clean;
}

function render_posts_list(posts) {
    if (!Array.isArray(posts) || posts.length === 0) {
        box_posts_list.innerHTML = "No hay temas publicados.";
        return;
    }

    const listPosts = [...posts].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 20);

    const postsHTML = listPosts
        .map((post) => {
            const createdAt = moment(post.created_at).locale("es").fromNow();

            const repliesCount = post.replies?.length ?? 0;
            const avatar = getAvatar(post.users.avatar_url);

            return `
                <div class="d-flex flex-column">
                    <div class="d-flex gap-3 justify-content-between align-items-center">

                        <div class="d-flex gap-3">
                            <a href="profile.html?profile=${encodeURIComponent(post.users.name)}">
                                <img
                                    style="width: 40px; height: 40px; object-fit: cover;"
                                    class="rounded"
                                    src="${avatar}"
                                    loading="lazy"
                                    alt="Avatar"
                                >
                            </a>

                            <div class="d-flex flex-column">
                                <a
                                    href="topic.html?thread=${post.id}"
                                    class="text-decoration-none text-white title_global title_post fw-bold"
                                    style="font-size: 17px; width: fit-content;"
                                >
                                    ${post.title}
                                </a>

                                <span style="font-size: 13px;">
                                    Por
                                    <span style="color: ${updateColorRole(post.users.role_id)}">
                                        ${post.users.name}
                                    </span>,
                                    <span>${createdAt}</span>
                                </span>
                            </div>
                        </div>

                        <div class="d-flex">
                            ${repliesCount}
                        </div>

                    </div>
                </div>
            `;
        })
        .join("");

    box_posts_list.innerHTML = postsHTML;
}

async function loadPosts() {
    const start = performance.now();

    const posts = await getPosts(ID_EUYIN);

    const received = performance.now();

    render_posts_list(posts);

    const rendered = performance.now();

    console.table({
        "Consulta Supabase": `${(received - start).toFixed(2)} ms`,
        Renderizado: `${(rendered - received).toFixed(2)} ms`,
        "Tiempo total": `${(rendered - start).toFixed(2)} ms`,
    });
}

loadPosts();

async function init() {
    box_posts_list.innerHTML = postsListSkeleton();

    const {
        data: { session },
    } = await supabase.auth.getSession();
    checkSession(session?.user ?? null);

    const posts = await getPosts(ID_EUYIN);
    render_posts_list(posts);

    console.log(posts);
}

supabase.auth.onAuthStateChange((event, session) => {
    checkSession(session?.user ?? null);
});

init();
