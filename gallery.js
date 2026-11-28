const preview = document.querySelector("#preview");
const screenshots = [...document.querySelectorAll(".screenshot")];
const picture = preview.querySelector("img");
const title = preview.querySelector("h2");
const position = preview.querySelector(".position");
let current = 0;

function showScreenshot(index) {
  current = (index + screenshots.length) % screenshots.length;
  const link = screenshots[current];
  picture.src = link.href;
  picture.alt = link.querySelector("img").alt;
  title.textContent = link.closest("figure").querySelector("strong").textContent;
  position.textContent = `${current + 1} / ${screenshots.length}`;
}

if (typeof preview.showModal === "function") {
  screenshots.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showScreenshot(index);
      preview.showModal();
    });
  });

  for (const button of preview.querySelectorAll("[data-direction]")) {
    button.addEventListener("click", () => {
      showScreenshot(current + Number(button.dataset.direction));
    });
  }

  preview.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showScreenshot(current - 1);
    if (event.key === "ArrowRight") showScreenshot(current + 1);
  });
}
