import { getPostsReplies } from "../service/postService.js";
import { ID_EUYIN } from "../utils/id_legion.js";
import { updateColorRole, updateRole } from "../utils/updateRole.js";
import { listenReplies } from "../service/postRealtime.js";
import { onRepliesUpdated } from "../service/threadEvents.js";
import { supabase } from "../service/supabase.js";
import { threadHeaderSkeleton, threadPostSkeleton, replySkeleton } from "../utils/skeleton.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("thread");

const title_thread = document.getElementById("title_thread");
const title_thread_topic = document.getElementById("title_thread_topic");
const thread_post = document.getElementById("thread_post");
const reply_post = document.getElementById("reply_post");
const thread_post_box = document.getElementById("thread_post_box");

const box_editor_reply = document.getElementById("box_editor_reply");

let repliesChannel = null;
let refreshVersion = 0;

function hasContent(html) {
    if (!html) return false;

    const temp = document.createElement("div");
    temp.innerHTML = html;

    if (temp.querySelector("img, video, iframe, embed, object")) {
        return true;
    }

    return temp.textContent.replace(/\u00A0/g, " ").trim().length > 0;
}

function renderReply(reply) {
    const replyRole = updateRole(reply.users.role_id);
    const createdAt = moment(reply.created_at).locale("es").fromNow();

    return `
    <div class="bg bg-prin p-3 rounded-custom border-custom-bottom">
        <div class="d-flex flex-column flex-lg-row align-items-start gap-3 gap-lg-5">

          <div
            class="d-flex flex-row flex-lg-column align-items-center flex-shrink-0"
            style="min-width: 110px;"
          >
            <img
              style="width: 86px; height: 86px; object-fit: cover;"
              class="rounded order-0 order-lg-1 mt-0 mt-lg-3 mr-3 mr-lg-0 me-3 me-lg-0"
              src="${reply.users.avatar_url}"
              alt="Avatar"
            >

            <div class="d-flex flex-row flex-lg-column align-items-baseline align-items-lg-center order-1 order-lg-0" style="gap: 8px;">
              <a
                href=""
                class="text-decoration-none text-light text-left text-start text-lg-center"
                style="font-size: 18px; font-weight: bold;"
              >
                ${reply.users.name}
              </a>

              <span style="font-size: 13px;">
                ${replyRole}
              </span>
            </div>
          </div>

          <div class="flex-grow-1 min-w-0 text-break w-100">
            <small>${createdAt}</small>

            <div class="mt-2 mt-lg-3">
              ${reply.content}
            </div>
          </div>

        </div>
      </div>
    
    `;
}

async function refreshReplies() {
    const currentVersion = ++refreshVersion;

    try {
        const posts = await getPostsReplies(ID_EUYIN);

        if (currentVersion !== refreshVersion) return;

        const thread = posts.find((post) => post.id === id);

        if (!thread) return;

        reply_post.innerHTML = "";

        thread.replies.forEach((reply) => {
            reply_post.insertAdjacentHTML("beforeend", renderReply(reply));
        });
    } catch (error) {
        console.error("Error al actualizar respuestas:", error);
    }
}

const unsubscribeReplies = onRepliesUpdated(async () => {
    console.log("Actualización local de respuestas");
    await refreshReplies();
});

async function viewThread(posts) {
    const p = posts.find((item) => item.id === id);

    if (!p) {
        title_thread.innerHTML = "";
        title_thread_topic.innerHTML = "";
        thread_post.innerHTML = "";
        reply_post.innerHTML = "";
        thread_post_box.classList.add("d-none");
        return;
    }

    const createdAt = moment(p.created_at).locale("es").fromNow();
    const role = updateRole(p.users.role_id);

    title_thread.textContent = p.title;

    title_thread_topic.innerHTML = `
      <div class="d-flex flex-column">
        <h1 style="font-size: 24px; font-weight: 700;">
          ${p.title}
        </h1>

        <span style="font-size: 13px;">
          Por
          <span style="color: ${updateColorRole(p.users.role_id)}">
            ${p.users.name}
          </span>,
          <span>${createdAt}</span>
        </span>
      </div>
    `;

    thread_post.innerHTML = "";
    reply_post.innerHTML = "";

    if (hasContent(p.content)) {
        thread_post_box.classList.remove("d-none");

        thread_post.innerHTML = `
            <div class="bg bg-prin p-3 rounded-custom border-custom-bottom">
      <div class="d-flex flex-column flex-md-row align-items-start gap-4 gap-md-5">

        <div
          class="d-flex flex-column align-items-center flex-shrink-0"
          style="min-width: 110px;"
        >
          <div class="d-flex flex-column align-items-center">
            <a
              href=""
              class="text-decoration-none text-light text-center"
              style="font-size: 18px; font-weight: bold;"
            >
              ${p.users.name}
            </a>

            <span style="font-size: 13px;">
              ${role}
            </span>
          </div>

          <img
            style="width: 86px; height: 86px; object-fit: cover;"
            class="rounded mt-3"
            src="${p.users.avatar_url}"
            alt="Avatar"
          >
        </div>

        <div class="flex-grow-1 min-w-0 text-break">
          <small>${createdAt}</small>

          <div class="mt-3">
            ${p.content}
          </div>
        </div>

      </div>
    </div>

    `;
    } else {
        thread_post_box.classList.add("d-none");
    }

    p.replies.forEach((reply) => {
        reply_post.insertAdjacentHTML("beforeend", renderReply(reply));
    });
}

async function checkSession(authUser) {
    if (!authUser) {
        box_editor_reply.style.display = "none";
        return;
    }

    box_editor_reply.style.display = "flex";
}

async function init() {
    title_thread_topic.innerHTML = threadHeaderSkeleton();
    thread_post.innerHTML = threadPostSkeleton();
    reply_post.innerHTML = replySkeleton(3);

    if (!id) return;

    try {
        const posts = await getPostsReplies(ID_EUYIN);

        const {
            data: { session },
        } = await supabase.auth.getSession();
        checkSession(session?.user ?? null);

        await viewThread(posts);

        if (repliesChannel) {
            await supabase.removeChannel(repliesChannel);
            repliesChannel = null;
        }

        repliesChannel = listenReplies(id, async () => {
            await refreshReplies();
        });
    } catch (error) {
        console.error("Error al inicializar el thread:", error);
    }
}

supabase.auth.onAuthStateChange((event, session) => {
    checkSession(session?.user ?? null);
});

init();
