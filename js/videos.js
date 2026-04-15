const VIDEOS = [
  { title: "法國五月美食薈 x 張敬軒 Le French GourMay feat. Hins Cheung", duration: "03:29", src: "assets/videos/video-01.mp4", thumb: "assets/thumbs/video-01.jpg" },
  { title: "Masa Hong Kong",                                              duration: "01:40", src: "assets/videos/video-02.mp4", thumb: "assets/thumbs/video-02.jpg" },
  { title: "Perrier x Perfume Trees Gin",                                 duration: "01:00", src: "assets/videos/video-03.mp4", thumb: "assets/thumbs/video-03.jpg" },
  { title: "Relais & Châteaux - Chef Vicky Lau Tate Dining Room Hong Kong", duration: "01:57", src: "assets/videos/video-04.mp4", thumb: "assets/thumbs/video-04.jpg" },
  { title: "HK Ballet Season 2020_21",                                    duration: "02:14", src: "assets/videos/video-05.mp4", thumb: "assets/thumbs/video-05.jpg" },
  { title: "Fook Lam Moon | The mooncake",                                duration: "01:14", src: "assets/videos/video-06.mp4", thumb: "assets/thumbs/video-06.jpg" },
  { title: "Lumieres Festival Hong Kong",                                 duration: "02:17", src: "assets/videos/video-07.mp4", thumb: "assets/thumbs/video-07.jpg" },
  { title: "Vinexpo Hong Kong 2018 – The largest ever showcase of Australian wine overseas", duration: "02:55", src: "assets/videos/video-08.mp4", thumb: "assets/thumbs/video-08.jpg" }
];

const player = document.getElementById("player");
const video = document.getElementById("video");
const poster = document.getElementById("poster");
const playOverlay = document.getElementById("playOverlay");
const thumbGrid = document.getElementById("thumbGrid");

let currentIdx = 0;

function renderThumbs() {
  thumbGrid.innerHTML = VIDEOS.map((v, i) => `
    <div class="thumb${i === currentIdx ? " active" : ""}" data-idx="${i}" style="background-image:url('${v.thumb}')" role="button" tabindex="0" aria-label="Play ${v.title}">
      <div class="thumb-meta">
        <div class="title">${v.title}</div>
        <span class="dur">${v.duration}</span>
      </div>
    </div>
  `).join("");
  thumbGrid.querySelectorAll(".thumb").forEach(el => {
    el.addEventListener("click", () => load(+el.dataset.idx, true));
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); load(+el.dataset.idx, true); } });
  });
}

function load(idx, autoplay) {
  currentIdx = idx;
  const v = VIDEOS[idx];
  video.src = v.src;
  poster.style.backgroundImage = `url('${v.thumb}')`;
  player.classList.remove("playing");
  thumbGrid.querySelectorAll(".thumb").forEach((el, i) => el.classList.toggle("active", i === idx));
  if (autoplay) {
    video.play().then(() => player.classList.add("playing")).catch(() => {});
  }
}

playOverlay.addEventListener("click", () => {
  video.play().then(() => player.classList.add("playing")).catch(() => {});
});

video.addEventListener("play", () => player.classList.add("playing"));
video.addEventListener("pause", () => { if (video.currentTime === 0) player.classList.remove("playing"); });
video.addEventListener("ended", () => {
  player.classList.remove("playing");
  if (currentIdx < VIDEOS.length - 1) load(currentIdx + 1, true);
});

renderThumbs();
load(0, false);
