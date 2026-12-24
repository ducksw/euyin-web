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
let hasMainPost = false;

function hasContent(html) {
    if (!html) return false;

    const temp = document.createElement("div");
    temp.innerHTML = html;

    if (temp.querySelector("img, video, iframe, embed, object")) {
        return true;
    }

    return temp.textContent.replace(/\u00A0/g, " ").trim().length > 0;
}

function sortRepliesAsc(replies = []) {
    return [...replies].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

function escapeHtml(text = "") {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function extractPlainText(html = "") {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent.replace(/\s+/g, " ").trim();
}

function ensureQuoteStyles() {
    if (document.getElementById("forum-quote-style")) return;

    const style = document.createElement("style");
    style.id = "forum-quote-style";

    style.textContent = `
        .reply-content blockquote,
        #box_editor_reply blockquote,
        [contenteditable="true"] blockquote {
            background: #1B1B20 !important;
            border-left: 3px solid #4f4f4f !important;
            border-radius: 6px !important;
            padding: 10px 14px !important;
            margin: 0 0 12px 0 !important;
            color: #dee2e6 !important;
        }

        .reply-content blockquote > p:first-child,
        #box_editor_reply blockquote > p:first-child,
        [contenteditable="true"] blockquote > p:first-child {
            font-weight: 700;
            font-size: 13px;
            color: #f8f9fa;
            margin: 0 0 4px 0;
        }

        .reply-content blockquote > p:last-child,
        #box_editor_reply blockquote > p:last-child,
        [contenteditable="true"] blockquote > p:last-child {
            margin: 0;
            white-space: pre-wrap;
            word-break: break-word;
        }

        /* IMÁGENES DE TEMAS Y RESPUESTAS */

        .thread-attached-image {
            display: block;
            max-width: 100%;
            max-height: 500px;
            width: auto;
            height: auto;
            object-fit: contain;
            border-radius: 8px;
            cursor: zoom-in;
            border: 1px solid #333;
            transition: max-height 0.25s ease;
        }

        .thread-attached-image.expanded {
            max-height: none;
            cursor: zoom-out;
        }
    `;

    document.head.appendChild(style);
}

function renderActionBar({ targetType, targetId, authorName, postNumber }) {
    return `
        <div class="d-flex justify-content-between align-items-center pt-3 mt-4">
            <div class="d-flex align-items-center gap-2">
                <button
                    type="button"
                    class="btn btn-sm btn-dark border border-secondary border-opacity-25 px-3 py-1 rounded-pill"
                    data-action="react"
                    data-target-type="${targetType}"
                    data-target-id="${targetId}"
                >
                    Reaccionar
                </button>
            </div>

            <button
                type="button"
                class="btn btn-sm btn-link text-light text-decoration-none p-0"
                data-action="quote"
                data-target-type="${targetType}"
                data-target-id="${targetId}"
                data-author="${escapeHtml(authorName)}"
                data-post-number="${postNumber}"
            >
                Responder
            </button>
        </div>
    `;
}

function renderReply(reply, index, startNumber = 1) {
    const replyRole = updateRole(reply.users.role_id);
    const createdAt = moment(reply.created_at).locale("es").fromNow();
    const postNumber = startNumber + index;

    return `
        <div class="bg bg-prin p-3 rounded-custom border-custom-bottom"
             data-reply-id="${reply.id ?? ""}">

            <div class="d-flex flex-column flex-lg-row align-items-start gap-3 gap-lg-5">

                <div
                    class="d-flex flex-row flex-lg-column align-items-center flex-shrink-0"
                    style="min-width: 110px;"
                >
                    <img
                        style="width: 86px; height: 86px; object-fit: cover;"
                        class="rounded avatar_topic order-0 order-lg-1 mt-0 mt-lg-3 mr-3 mr-lg-0 me-3 me-lg-0"
                        src="${reply.users.avatar_url}"
                        alt="Avatar"
                    >

                    <div class="d-flex flex-row flex-lg-column align-items-baseline align-items-lg-center order-1 order-lg-0 data_topic">
                        <a
                            href=""
                            class="text-decoration-none text-light text-left text-start text-lg-center name_topic"
                        >
                            ${reply.users.name}
                        </a>

                        <span style="font-size: 13px;">
                            ${replyRole}
                        </span>
                    </div>
                </div>

                <div class="flex-grow-1 min-w-0 text-break w-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex align-items-center justify-content-between gap-2">
                            <span class="d-flex align-items-center"
                                  style="font-size: 13px; gap: 7px; color: darkgrey;">

                                <svg xmlns="http://www.w3.org/2000/svg"
                                     width="15" height="15" viewBox="0 0 24 24">
                                    <path d="M0 0h24v24H0z" fill="none" />
                                    <g fill="none" stroke="currentColor"
                                       stroke-linecap="round"
                                       stroke-linejoin="round"
                                       stroke-width="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="m15 16l-2.414-2.414A2 2 0 0 1 12 12.172V6" />
                                    </g>
                                </svg>

                                Publicado ${createdAt}
                            </span>

                            <span class="small fw-bold d-lg-none" style="color: #777;">
                                #${postNumber}
                            </span>
                        </div>

                        <div class="mt-2 mt-lg-3 reply-content">
                            ${reply.content ?? ""}
                        </div>

                        ${
                            reply.image_url
                                ? `
                                    <div class="mt-3">
                                        <img
                                            src="${reply.image_url}"
                                            alt="Imagen adjunta"
                                            class="thread-attached-image"
                                            loading="lazy"
                                        >
                                    </div>
                                `
                                : ""
                        }
                    </div>

                    ${renderActionBar({
                        targetType: "reply",
                        targetId: reply.id ?? "",
                        authorName: reply.users.name,
                        postNumber,
                    })}
                </div>

                <div class="small fw-bold d-none d-lg-block" style="color: #777;">
                    #${postNumber}
                </div>

            </div>
        </div>
    `;
}

function renderReplies(replies, scrollToEnd = false, hasThreadPost = hasMainPost) {
    reply_post.innerHTML = "";

    const startNumber = hasThreadPost ? 2 : 1;

    sortRepliesAsc(replies).forEach((reply, index) => {
        reply_post.insertAdjacentHTML("beforeend", renderReply(reply, index, startNumber));
    });

    if (scrollToEnd) {
        reply_post.lastElementChild?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }
}

async function refreshReplies() {
    const currentVersion = ++refreshVersion;

    try {
        const posts = await getPostsReplies(ID_EUYIN);

        if (currentVersion !== refreshVersion) return;

        const thread = posts.find((post) => post.id === id);

        if (!thread) return;

        hasMainPost = hasContent(thread.content);

        renderReplies(thread.replies, true, hasMainPost);
    } catch (error) {
        console.error("Error al actualizar respuestas:", error);
    }
}

const unsubscribeReplies = onRepliesUpdated(async () => {
    console.log("Actualización local de respuestas");
    await refreshReplies();
});

function buildQuoteBlockHtml(authorName, quoteText) {
    return `
        <blockquote id="blockquote">
            <p>${escapeHtml(authorName)} escribió:</p>
            <p>${escapeHtml(quoteText)}</p>
        </blockquote>
        <p><br></p>
    `;
}

function insertQuoteIntoEditor(authorName, quoteText) {
    ensureQuoteStyles();

    const editable = box_editor_reply?.querySelector('[contenteditable="true"]');
    const textarea = box_editor_reply?.querySelector("textarea");

    const quoteHtml = buildQuoteBlockHtml(authorName, quoteText);
    const quotePlain = `${authorName} wrote:\n${quoteText}\n\n`;

    if (editable) {
        const alreadyQuoted = Array.from(editable.querySelectorAll("blockquote")).some((bq) => bq.textContent.includes(`${authorName} wrote:`) && bq.textContent.includes(quoteText));

        if (alreadyQuoted) {
            box_editor_reply?.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
            return;
        }

        const wrapper = document.createElement("div");
        wrapper.innerHTML = quoteHtml;

        const afterPara = wrapper.lastElementChild || document.createElement("p");
        const blockquote = wrapper.firstElementChild;

        editable.focus();
        editable.prepend(afterPara);

        if (blockquote) {
            editable.prepend(blockquote);
        }

        editable.dispatchEvent(new Event("input", { bubbles: true }));
    } else if (textarea) {
        if (!textarea.value.includes(quotePlain.trim())) {
            textarea.value = `${quotePlain}${textarea.value}`;
            textarea.dispatchEvent(new Event("input", { bubbles: true }));
        }
    }

    box_editor_reply?.scrollIntoView({
        behavior: "smooth",
        block: "center",
    });
}

function handlePostActions(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const card = button.closest("[data-reply-id], [data-post-id]");
    const contentEl = card?.querySelector(".reply-content");
    const authorName = button.dataset.author ?? "";

    if (action === "react") {
        button.classList.toggle("active");

        button.dispatchEvent(
            new CustomEvent("thread:react", {
                bubbles: true,
                detail: {
                    targetType: button.dataset.targetType,
                    targetId: button.dataset.targetId,
                    active: button.classList.contains("active"),
                },
            }),
        );
    }

    if (action === "quote") {
        const snippet = extractPlainText(contentEl?.innerHTML ?? "").slice(0, 300);

        insertQuoteIntoEditor(authorName, snippet);
    }
}

/* EXPANDIR Y CONTRAER IMÁGENES */

function handleImageClick(event) {
    const image = event.target.closest(".thread-attached-image");

    if (!image) return;

    image.classList.toggle("expanded");
}

async function viewThread(posts) {
    const p = posts.find((item) => item.id === id);

    if (!p) {
        hasMainPost = false;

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
            <h1 class="title_topic" style="font-size: 24px; font-weight: 700;">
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

    hasMainPost = hasContent(p.content);

    if (hasMainPost || p.image_url) {
        thread_post_box.classList.remove("d-none");

        thread_post.innerHTML = `
            <div class="bg bg-prin p-3 rounded-custom border-custom-bottom"
                 data-post-id="${p.id ?? ""}">

                <div class="d-flex flex-column flex-lg-row align-items-start gap-3 gap-lg-5">

                    <div class="d-flex flex-row flex-lg-column align-items-center flex-shrink-0"
                         style="min-width: 110px;">

                        <img
                            style="width: 86px; height: 86px; object-fit: cover;"
                            class="rounded avatar_topic order-0 order-lg-1 mt-0 mt-lg-3 mr-3 mr-lg-0 me-3 me-lg-0"
                            src="${p.users.avatar_url}"
                            alt="Avatar"
                        >

                        <div class="d-flex flex-row flex-lg-column align-items-baseline align-items-lg-center order-1 order-lg-0 data_topic">
                            <a href=""
                               class="text-decoration-none text-light text-left text-start text-lg-center name_topic">
                                ${p.users.name}
                            </a>

                            <span style="font-size: 13px;">
                                ${role}
                            </span>
                        </div>
                    </div>

                    <div class="flex-grow-1 min-w-0 text-break w-100 d-flex flex-column justify-content-between">

                        <div>
                            <div class="d-flex align-items-center justify-content-between gap-2">

                                <span class="d-flex align-items-center"
                                      style="font-size: 13px; gap: 7px; color: darkgrey;">

                                    <svg xmlns="http://www.w3.org/2000/svg"
                                         width="15" height="15" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <g fill="none" stroke="currentColor"
                                           stroke-linecap="round"
                                           stroke-linejoin="round"
                                           stroke-width="2">
                                            <circle cx="12" cy="12" r="10" />
                                            <path d="m15 16l-2.414-2.414A2 2 0 0 1 12 12.172V6" />
                                        </g>
                                    </svg>

                                    Publicado ${createdAt}
                                </span>

                                <span class="small fw-bold d-lg-none" style="color: #777;">
                                    #1
                                </span>
                            </div>

                            <div class="mt-2 mt-lg-3 reply-content">
                                ${p.content ?? ""}
                            </div>

                            ${
                                p.image_url
                                    ? `
                                        <div class="mt-3">
                                            <img
                                                src="${p.image_url}"
                                                alt="Imagen adjunta"
                                                class="thread-attached-image"
                                                loading="lazy"
                                            >
                                        </div>
                                    `
                                    : ""
                            }
                        </div>

                        ${renderActionBar({
                            targetType: "thread",
                            targetId: p.id ?? "",
                            authorName: p.users.name,
                            postNumber: 1,
                        })}
                    </div>

                    <div class="small fw-bold d-none d-lg-block"
                         style="color: #777;">
                        #1
                    </div>

                </div>
            </div>
        `;
    } else {
        thread_post_box.classList.add("d-none");
    }

    renderReplies(p.replies, false, hasMainPost);
}

async function checkSession(authUser) {
    if (!authUser) {
        box_editor_reply.style.display = "none";
        return;
    }

    box_editor_reply.style.display = "flex";
}

async function init() {
    ensureQuoteStyles();

    title_thread_topic.innerHTML = threadHeaderSkeleton();
    thread_post.innerHTML = threadPostSkeleton();
    reply_post.innerHTML = replySkeleton(3);

    if (!id) return;

    try {
        const posts = await getPostsReplies(ID_EUYIN);

        console.log(posts);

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

/* EVENTOS */

thread_post?.addEventListener("click", handlePostActions);
reply_post?.addEventListener("click", handlePostActions);

/* Evento delegado para imágenes */
thread_post?.addEventListener("click", handleImageClick);
reply_post?.addEventListener("click", handleImageClick);

supabase.auth.onAuthStateChange((event, session) => {
    checkSession(session?.user ?? null);
});

init();
