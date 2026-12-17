export function hasContent(html) {
  if (!html) return false;

  const temp = document.createElement("div");
  temp.innerHTML = html;

  if (temp.querySelector("img, video, iframe, embed, object")) {
    return true;
  }

  return temp.textContent.replace(/\u00A0/g, " ").trim().length > 0;
}
