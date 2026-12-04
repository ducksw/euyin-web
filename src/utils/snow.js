const snowContainer = document.getElementById("snow-container");

function createSnowflake() {
  if (!snowContainer) return;

  const snowflake = document.createElement("span");

  snowflake.classList.add("snowflake");
  snowflake.innerHTML = "❄";

  const size = Math.random() * 12 + 8;
  const left = Math.random() * 100;
  const duration = Math.random() * 8 + 5;
  const delay = Math.random() * 5;

  snowflake.style.left = `${left}%`;
  snowflake.style.fontSize = `${size}px`;
  snowflake.style.animationDuration = `${duration}s`;
  snowflake.style.animationDelay = `${delay}s`;

  snowContainer.appendChild(snowflake);

  setTimeout(() => {
    snowflake.remove();
  }, (duration + delay) * 1000);
}

for (let i = 0; i < 1; i++) {
  createSnowflake();
}

setInterval(createSnowflake, 300);