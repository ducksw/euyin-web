import { createNews, getNews } from "../service/newsService.js";

const input_title = document.getElementById("input_title");
const input_content = document.getElementById("input_content");
const input_image = document.getElementById("input_image");
const btn_news_public = document.getElementById("btn_news_public");

async function panel_news() {
  const news = await createNews({
    title: input_title.value,
    content: input_content.value,
    image: input_image || null,
  });

  if (news) {
    console.log("NUEVA NOTICIA", news);
  }
}

async function init() {
  const news = await getNews();

  btn_news_public.onclick = () => {
    panel_news();
  }
}

init()

/*
const news = await createNews({
  title: "HOLA",
  content: "OSIIIIIII",
  image: null,
});

if (news) {
  console.log("NOTICIA CREADA", news);
}

export {
  news
}
*/
