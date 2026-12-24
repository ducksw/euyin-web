import { Editor } from "https://esm.sh/@tiptap/core";
import StarterKit from "https://esm.sh/@tiptap/starter-kit";
import { TextStyle } from "https://esm.sh/@tiptap/extension-text-style";
import { Color } from "https://esm.sh/@tiptap/extension-color";
import Underline from "https://esm.sh/@tiptap/extension-underline";

export function TextEditor() {
    const container = document.createElement("div");
    container.className = "text-editor-container";

    const toolbar = document.createElement("div");
    toolbar.className = "text-editor-toolbar";

    const editorArea = document.createElement("div");
    editorArea.className = "text-editor";
    editorArea.dataset.placeholder = "Escribe tu publicación...";

    // EDITOR TIPTAP
    const editor = new Editor({
        element: editorArea,
        extensions: [StarterKit, TextStyle, Color, Underline],
        content: "<p></p>",
    });

    // BOTONES
    function createButton(icon, title, onClick) {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = icon;
        button.title = title;

        button.addEventListener("mousedown", (e) => {
            e.preventDefault();
        });

        button.addEventListener("click", onClick);

        return button;
    }

    // ENCABEZADOS H1, H2, H3, P
    const blocks = [
        { icon: "H1", title: "Título 1", level: 1 },
        { icon: "H2", title: "Título 2", level: 2 },
        { icon: "H3", title: "Título 3", level: 3 },
        { icon: "P", title: "Párrafo", level: null },
    ];

    const blockButtons = [];

    blocks.forEach(({ icon, title, level }) => {
        const btn = createButton(icon, title, () => {
            if (level) {
                editor.chain().focus().toggleHeading({ level }).run();
            } else {
                editor.chain().focus().setParagraph().run();
            }

            syncToolbar();
        });

        btn.dataset.level = level ?? "p";

        blockButtons.push(btn);
        toolbar.append(btn);
    });

    // SEPARADOR
    const sep1 = document.createElement("span");
    sep1.className = "text-editor-separator";
    toolbar.append(sep1);

    // NEGRITA, CURSIVA, SUBRAYADO, TACHADO
    const marks = [
        {
            icon: "B",
            title: "Negrita",
            mark: "bold",
            cmd: () => editor.chain().focus().toggleBold().run(),
        },
        {
            icon: "I",
            title: "Cursiva",
            mark: "italic",
            cmd: () => editor.chain().focus().toggleItalic().run(),
        },
        {
            icon: "U",
            title: "Subrayado",
            mark: "underline",
            cmd: () => editor.chain().focus().toggleUnderline().run(),
        },
        {
            icon: "S",
            title: "Tachado",
            mark: "strike",
            cmd: () => editor.chain().focus().toggleStrike().run(),
        },
    ];

    const markButtons = [];

    marks.forEach(({ icon, title, mark, cmd }) => {
        const btn = createButton(icon, title, () => {
            cmd();
            syncToolbar();
        });

        btn.dataset.mark = mark;

        markButtons.push(btn);
        toolbar.append(btn);
    });

    // SEPARADOR
    const sep2 = document.createElement("span");
    sep2.className = "text-editor-separator";
    toolbar.append(sep2);

    // COLORES
    const colors = [
        { color: "#FFFFFF", name: "Blanco" },
        { color: "#EF4444", name: "Rojo" },
        { color: "#F97316", name: "Naranja" },
        { color: "#EAB308", name: "Amarillo" },
        { color: "#22C55E", name: "Verde" },
        { color: "#3B82F6", name: "Azul" },
        { color: "#A855F7", name: "Morado" },
        { color: "#EC4899", name: "Rosa" },
        { color: "#9CA3AF", name: "Gris" },
    ];

    const colorGroup = document.createElement("div");
    colorGroup.className = "text-editor-colors";

    colors.forEach(({ color, name }) => {
        const btn = createButton("", name, () => {
            editor.chain().focus().setColor(color).run();
            syncToolbar();
        });

        btn.classList.add("text-editor-color");
        btn.style.backgroundColor = color;
        btn.dataset.color = color;

        colorGroup.append(btn);
    });

    toolbar.append(colorGroup);

    // LISTAS
    const ulBtn = createButton("•", "Lista", () => {
        editor.chain().focus().toggleBulletList().run();
        syncToolbar();
    });

    const olBtn = createButton("1.", "Lista numerada", () => {
        editor.chain().focus().toggleOrderedList().run();
        syncToolbar();
    });

    toolbar.append(ulBtn, olBtn);

    // =====================================
    // IMÁGENES
    // =====================================

    const imageInput = document.createElement("input");

    imageInput.type = "file";
    imageInput.accept = "image/png,image/jpeg,image/webp";
    imageInput.hidden = true;

    const imagePreview = document.createElement("div");
    imagePreview.className = "text-editor-image-preview";

    let selectedImage = null;
    let previewUrl = null;

    // BOTÓN PARA ADJUNTAR IMAGEN
    const imageButton = createButton("📷", "Adjuntar imagen", () => {
        imageInput.click();
    });

    toolbar.append(imageButton);

    // SELECCIONAR IMAGEN
    imageInput.addEventListener("change", () => {
        const file = imageInput.files[0];

        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            alert("Formato de imagen no permitido.");
            imageInput.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("La imagen no puede superar los 5 MB.");
            imageInput.value = "";
            return;
        }

        selectedImage = file;

        // LIBERAR VISTA PREVIA ANTERIOR
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        previewUrl = URL.createObjectURL(file);

        // CREAR VISTA PREVIA
        imagePreview.innerHTML = "";

        const previewContainer = document.createElement("div");
        previewContainer.className = "text-editor-image-item";

        const img = document.createElement("img");
        img.src = previewUrl;
        img.alt = "Imagen adjunta";

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-image";
        removeButton.textContent = "✕";
        removeButton.title = "Eliminar imagen";

        removeButton.addEventListener("click", () => {
            container.clearImage();
        });

        previewContainer.append(img, removeButton);
        imagePreview.append(previewContainer);
    });

    // =====================================
    // SINCRONIZAR TOOLBAR
    // =====================================

    function syncToolbar() {
        blockButtons.forEach((btn) => {
            const lvl = btn.dataset.level;

            if (lvl === "p") {
                btn.classList.toggle("active", editor.isActive("paragraph"));
            } else {
                btn.classList.toggle(
                    "active",
                    editor.isActive("heading", {
                        level: Number(lvl),
                    }),
                );
            }
        });

        markButtons.forEach((btn) => {
            btn.classList.toggle("active", editor.isActive(btn.dataset.mark));
        });

        ulBtn.classList.toggle("active", editor.isActive("bulletList"));

        olBtn.classList.toggle("active", editor.isActive("orderedList"));

        colorGroup.querySelectorAll("button").forEach((btn) => {
            btn.classList.toggle(
                "active",
                editor.isActive("textStyle", {
                    color: btn.dataset.color,
                }),
            );
        });
    }

    editor.on("selectionUpdate", syncToolbar);
    editor.on("update", syncToolbar);

    syncToolbar();

    // =====================================
    // MÉTODOS PÚBLICOS
    // =====================================

    container.getHTML = () => editor.getHTML();

    container.getJSON = () => editor.getJSON();

    container.getText = () => editor.getText();

    container.getImage = () => selectedImage;

    container.clear = () => {
        editor.commands.clearContent(true);
        container.clearImage();
        syncToolbar();
    };

    container.clearImage = () => {
        selectedImage = null;
        imageInput.value = "";

        imagePreview.innerHTML = "";

        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            previewUrl = null;
        }
    };

    container.destroy = () => {
        container.clearImage();
        editor.destroy();
    };

    // AGREGAR ELEMENTOS
    container.append(toolbar, editorArea, imagePreview, imageInput);

    return container;
}
