import { getUsers } from "./service/userService.js";
import { getNews } from "./service/newsService.js";
import { newsSkeleton } from "./utils/skeleton.js";

const box_news = document.getElementById("box_news");

function render_news(news) {
  box_news.innerHTML = "";
  for (const key of news) {
    const createdAt = `${moment(key.created_at).locale("es").format("MMM D, YYYY h:mm A")}`;

    box_news.innerHTML += `
      <div class="d-flex rounded flex-column bg-news p-2">
        <b style="font-size: 20px; color: brown;">${key.title}</b>
        <div class="parr mt-1">${key.content}</div>

        <div class="d-flex small mt-3">
          <div class="d-flex gap-2 text-secondary">
            <span class="text-light">Por <a href="" class="text-decoration-none text-warning">${key.users?.name}</a></span> | 
            <span class="text-light">${createdAt}</span>
          </div>
        </div>
      </div>
    `;
  }
}

async function init() {
  box_news.innerHTML = newsSkeleton();

  try {
    const [users, news] = await Promise.all([
      getUsers(),
      getNews()
    ])

    render_news(news);
  } catch (error) {
    console.log(error);
  }
}

init();
