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

// =====================================
// NORMALIZAR CONTENIDO
// =====================================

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

// =====================================
// PUBLICAR RESPUESTA
// =====================================

async function handleReplySubmit() {
    if (!threadId) {
        console.warn("No se encontró el ID del tema");
        return;
    }

    const rawHtml = replyEditor.getHTML();
    const content = getNormalizedReplyHTML(rawHtml);

    // OBTENER IMAGEN
    const image = replyEditor.getImage();

    // PERMITIR TEXTO O IMAGEN
    if (!content && !image) {
        alert("DEBES ESCRIBIR ALGO O ADJUNTAR UNA IMAGEN");
        return;
    }

    const userId = await getUserId();

    if (!userId) return;

    btn_reply.disabled = true;

    try {
        const reply = await createReply({
            postId: threadId,
            userId,
            content: content || "",
            image,
        });

        if (!reply) {
            alert("No se pudo publicar la respuesta");
            return;
        }

        console.log("Respuesta publicada:", reply);

        // LIMPIAR EDITOR
        replyEditor.clear();

        // ACTUALIZAR RESPUESTAS
        notifyRepliesUpdated();
    } catch (error) {
        console.error("Error al publicar respuesta:", error);
        alert(error.message || "Ocurrió un error al publicar");
    } finally {
        btn_reply.disabled = false;
    }
}

// =====================================
// EVENTO DEL BOTÓN
// =====================================

btn_reply.onclick = handleReplySubmit;
