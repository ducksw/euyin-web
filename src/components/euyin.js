import { getPosts } from "../service/postService.js";
import { ID_EUYIN } from "../utils/id_legion.js";
import { updateColorRole } from "../utils/updateRole.js";
import { supabase } from "../service/supabase.js";
import { hasContent } from "../utils/has_content.js";

const box_posts_list = document.getElementById("box_posts_list");
const box_new_topics = document.getElementById("box_new_topics");

async function checkSession(authUser) {
    if (!authUser) {
        box_new_topics.style.display = "none";
        return;
    }

    box_new_topics.style.display = "flex";
}

async function render_posts_list(posts) {
    if (!posts) {
        box_posts_list.innerHTML = "No hay temas publicados.";
        return;
    }

    const listPosts = [...posts].slice(0, 20).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    for (const key of listPosts) {
        const createdAt = moment(key.created_at).locale("es").fromNow();

        const countContent = hasContent(key.replies.length) ? 1 : 0;

        box_posts_list.innerHTML += `
            <div class="d-flex flex-column"">
                <div class="d-flex gap-3 justify-content-between align-items-center">
                <div class="d-flex gap-3">
                    <a href="profile.html?profile=${key.users.name}"><img style="width: 40px; height: 40px;" class="rounded" src="${key.users.avatar_url}"></a>
                    <div class="d-flex flex-column">
                    <a href="topic.html?thread=${key.id}" class="text-decoration-none text-white title_global title_post fw-bold" style="font-size: 17px; width: fit-content;">${key.title}</a>
                    <span style="font-size: 13px;">
                        Por 
                        <span style="color: ${updateColorRole(key.users.role_id)}">${key.users.name}</span>,
                        <span>${createdAt}</span>
                    </span>
                    </div>
                </div>

                <div class="d-flex">
                ${countContent}
                </div>
                </div>
            </div>
        `;
    }
}

async function init() {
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
