const PHOTOS = Array.from({ length: 13 }, (_, i) => `assets/gallery/photo-${String(i+1).padStart(2,"0")}.jpg`);

const sidebar = document.getElementById("photoSidebar");
const main = document.getElementById("photoMain");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let idx = 0;

function render() {
  sidebar.innerHTML = PHOTOS.map((src, i) =>
    `<button type="button" class="${i===idx?"active":""}" data-i="${i}" style="background-image:url('${src}')" aria-label="Photo ${i+1}"></button>`
  ).join("");
  sidebar.querySelectorAll("button").forEach(b =>
    b.addEventListener("click", () => show(+b.dataset.i))
  );
}
function show(i) {
  idx = (i + PHOTOS.length) % PHOTOS.length;
  main.src = PHOTOS[idx];
  sidebar.querySelectorAll("button").forEach((b, j) => b.classList.toggle("active", j === idx));
  const active = sidebar.querySelector("button.active");
  if (active) active.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

prevBtn.addEventListener("click", () => show(idx - 1));
nextBtn.addEventListener("click", () => show(idx + 1));
document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(idx - 1);
  else if (e.key === "ArrowRight") show(idx + 1);
});

render();
show(0);
