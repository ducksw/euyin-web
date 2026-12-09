import { getNews } from "../service/newsService.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const box_only_posts = document.getElementById("box_only_posts");

function viewPost(post) {
  // FILTRAR NOTICIA POR ID
  const news = post.filter((item) => item.id === id)[0];

  box_only_posts.innerHTML = `
    <div class="d-flex flex-column p-2 bg-news rounded">
      <b style="font-size: 20px; color: brown;">${news.title}</b>
      <div class="parr mt-1">${news.content}</div>
    </div>
  `;

  console.log(news);
}

async function init() {
  viewPost(await getNews());
}

init();
