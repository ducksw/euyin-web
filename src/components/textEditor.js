import { Editor } from "https://esm.sh/@tiptap/core";
import StarterKit from "https://esm.sh/@tiptap/starter-kit";
import { TextStyle } from "https://esm.sh/@tiptap/extension-text-style";
import { Color } from "https://esm.sh/@tiptap/extension-color";

export function TextEditor() {
  const container = document.createElement("div");
  container.className = "text-editor-container";

  const toolbar = document.createElement("div");
  toolbar.className = "text-editor-toolbar";

  const editorArea = document.createElement("div");
  editorArea.className = "text-editor";
  editorArea.dataset.placeholder = "Escribe tu publicación...";

  const editor = new Editor({
    element: editorArea,
    extensions: [StarterKit, TextStyle, Color],
    content: "<p></p>",
  });

  function createButton(icon, title, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = icon;
    button.title = title;
    button.addEventListener("mousedown", (e) => e.preventDefault());
    button.addEventListener("click", onClick);
    return button;
  }

  // H1, H2, H3, P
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

  const sep1 = document.createElement("span");
  sep1.className = "text-editor-separator";
  toolbar.append(sep1);

  // B, I, U, S
  const marks = [
    { icon: "B", title: "Negrita", mark: "bold", cmd: () => editor.chain().focus().toggleBold().run() },
    { icon: "I", title: "Cursiva", mark: "italic", cmd: () => editor.chain().focus().toggleItalic().run() },
    { icon: "U", title: "Subrayado", mark: "underline", cmd: () => editor.chain().focus().toggleUnderline().run() },
    { icon: "S", title: "Tachado", mark: "strike", cmd: () => editor.chain().focus().toggleStrike().run() },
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

  const sep2 = document.createElement("span");
  sep2.className = "text-editor-separator";
  toolbar.append(sep2);

  // Colores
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

  // Listas
  const ulBtn = createButton("•", "Lista", () => {
    editor.chain().focus().toggleBulletList().run();
    syncToolbar();
  });
  const olBtn = createButton("1.", "Lista numerada", () => {
    editor.chain().focus().toggleOrderedList().run();
    syncToolbar();
  });
  toolbar.append(ulBtn, olBtn);

  function syncToolbar() {
    blockButtons.forEach((btn) => {
      const lvl = btn.dataset.level;
      if (lvl === "p") {
        btn.classList.toggle("active", editor.isActive("paragraph"));
      } else {
        btn.classList.toggle("active", editor.isActive("heading", { level: Number(lvl) }));
      }
    });

    markButtons.forEach((btn) => {
      btn.classList.toggle("active", editor.isActive(btn.dataset.mark));
    });

    ulBtn.classList.toggle("active", editor.isActive("bulletList"));
    olBtn.classList.toggle("active", editor.isActive("orderedList"));

    colorGroup.querySelectorAll("button").forEach((btn) => {
      btn.classList.toggle("active", editor.isActive("textStyle", { color: btn.dataset.color }));
    });
  }

  editor.on("selectionUpdate", syncToolbar);
  editor.on("update", syncToolbar);
  syncToolbar();

  container.append(toolbar, editorArea);

  container.getHTML = () => editor.getHTML();
  container.getJSON = () => editor.getJSON();
  container.getText = () => editor.getText();
  container.clear = () => {
    editor.commands.clearContent(true);
    syncToolbar();
  };
  return container;
}
