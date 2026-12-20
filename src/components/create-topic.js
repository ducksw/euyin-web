import { TextEditor } from "./textEditor.js";
import { createPost } from "../service/postService.js";
import { ID_EUYIN } from "../utils/id_legion.js";
import { getUserId } from "../utils/getUserId.js";

const editorContainer = document.querySelector("#editor");
const btn_post = document.getElementById("btn_post");
const input_title = document.getElementById("input_title");

const textEditor = TextEditor();
editorContainer.append(textEditor);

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

async function createa_post() {
    const html = textEditor.getHTML();
    // const plainText = textEditor.getText().trim();
    const title = input_title.value.trim();

    if (!title) {
        console.warn("El título está vacío");
        return;
    }

    // if (!plainText) {
    //   console.warn("El contenido está vacío");
    //   return;
    // }

    const normalizedContent = normalizeEditorHTML(html);

    const userId = await getUserId();
    if (!userId) return;

    const post = await createPost({
        legionId: ID_EUYIN,
        userId,
        title,
        content: normalizedContent,
    });

    if (!post) return;

    console.log("Publicación creada:", post);
}

btn_post.onclick = createa_post;
