import { TextEditor } from "./textEditor.js";
import { getUserId } from "../utils/getUserId.js";
import { createReply } from "../service/replyService.js";
import { notifyRepliesUpdated } from "../service/threadEvents.js";

const params = new URLSearchParams(window.location.search);
const threadId = params.get("thread");

const replyEditorContainer = document.querySelector("#editor");
const btn_reply = document.getElementById("btn_reply");

const replyEditor = TextEditor();
replyEditorContainer.append(replyEditor);

function getNormalizedReplyHTML(html) {
    if (!html) return null;

    const temp = document.createElement("div");
    temp.innerHTML = html;

    if (temp.querySelector("img, video, iframe, embed, object")) {
        return html;
    }

    const cleanText = temp.textContent.replace(/\u00A0/g, " ").trim();

    return cleanText.length > 0 ? html : null;
}

async function handleReplySubmit() {
    if (!threadId) {
        console.warn("No se encontró el ID del tema");
        return;
    }

    const rawHtml = replyEditor.getHTML();
    const content = getNormalizedReplyHTML(rawHtml);

    if (!content) {
        alert("DEBES ESCRIBIR ALGO");
        console.log("La respuesta no puede estar vacía");
        return;
    }

    const userId = await getUserId();

    if (!userId) return;

    btn_reply.disabled = true;

    try {
        const reply = await createReply({
            postId: threadId,
            userId,
            content,
        });

        if (!reply) return;

        console.log("Respuesta publicada:", reply);

        notifyRepliesUpdated();
    } catch (error) {
        console.error("Error al publicar respuesta:", error);
    } finally {
        btn_reply.disabled = false;
    }
}

btn_reply.onclick = handleReplySubmit;
