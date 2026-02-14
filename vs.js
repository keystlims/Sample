const intro = document.getElementById("intro");
const content = document.getElementById("content");
const music = document.getElementById("bgMusic");

intro.addEventListener("click", () => {
  intro.style.display = "none";
  content.classList.remove("hidden");
  music.play();

  hearts();
  roses();
  fireworks();
});

/* Hearts */
function hearts() {
  setInterval(() => {
    const h = document.createElement("div");
    h.innerHTML = "❤️";
    h.style.position = "fixed";
    h.style.left = Math.random() * 100 + "vw";
    h.style.bottom = "-10px";
    h.style.fontSize = "20px";
    h.style.animation = "floatUp 6s linear";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 6000);
  }, 600);
}

/* Roses */
function roses() {
  setInterval(() => {
    const r = document.createElement("div");
    r.innerHTML = "🌹";
    r.style.position = "fixed";
    r.style.left = Math.random() * 100 + "vw";
    r.style.top = "-10px";
    r.style.fontSize = "22px";
    r.style.animation = "floatUp 8s linear";
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 8000);
  }, 1200);
}

/* Fireworks */
function fireworks() {
  setInterval(() => {
    const f = document.createElement("div");
    f.style.position = "fixed";
    f.style.left = Math.random() * 100 + "vw";
    f.style.top = Math.random() * 50 + "vh";
    f.style.width = "8px";
    f.style.height = "8px";
    f.style.background = "gold";
    f.style.borderRadius = "50%";
    f.style.animation = "burst 1.5s ease-out";
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 1500);
  }, 2000);
}