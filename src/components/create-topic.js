import { TextEditor } from "./textEditor.js";
import { createPost } from "../service/postService.js";
import { ID_EUYIN } from "../utils/id_legion.js";
import { getUserId } from "../utils/getUserId.js";

const editorContainer = document.querySelector("#editor");
const btn_post = document.getElementById("btn_post");
const input_title = document.getElementById("input_title");

const textEditor = TextEditor();
editorContainer.append(textEditor);

// =====================================
// NORMALIZAR CONTENIDO
// =====================================

function normalizeEditorHTML(html) {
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
// CREAR PUBLICACIÓN
// =====================================

async function createa_post() {
    const title = input_title.value.trim();
    const html = textEditor.getHTML();

    // OBTENER IMAGEN
    const image = textEditor.getImage();

    // VALIDAR TÍTULO
    if (!title) {
        alert("Debes escribir un título");
        input_title.focus();
        return;
    }

    // NORMALIZAR CONTENIDO
    const normalizedContent = normalizeEditorHTML(html);

    // PERMITIR TEXTO O IMAGEN
    // if (!normalizedContent && !image) {
    //     alert("Debes escribir algo o adjuntar una imagen");
    //     return;
    // }

    // OBTENER USUARIO
    const userId = await getUserId();

    if (!userId) return;

    btn_post.disabled = true;

    try {
        const post = await createPost({
            legionId: ID_EUYIN,
            userId,
            title,
            content: normalizedContent || "",
            image,
        });

        if (!post) {
            alert("No se pudo crear la publicación");
            return;
        }

        console.log("Publicación creada:", post);

        // LIMPIAR CAMPOS
        input_title.value = "";
        textEditor.clear();
    } catch (error) {
        console.error("Error al crear publicación:", error);
        alert(error.message || "Ocurrió un error al publicar");
    } finally {
        btn_post.disabled = false;
    }
}

// =====================================
// EVENTO DEL BOTÓN
// =====================================

btn_post.onclick = createa_post;
