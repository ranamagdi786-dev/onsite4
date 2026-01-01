// Scroll Reveal
const reveals = document.querySelectorAll('.reveal');

function revealElements() {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (top < windowHeight - 100) {
      el.classList.add('active');
    }
  });
}

// عند تحميل الصفحة مباشرة
window.addEventListener('DOMContentLoaded', revealElements);

// عند عمل Scroll
window.addEventListener('scroll', revealElements);


const toggle = document.getElementById("darkToggle");
const html = document.documentElement;
const sound = document.getElementById("toggleSound");

if (localStorage.theme === "dark") {
  html.classList.add("dark");
  toggle.checked = true;
}

toggle.addEventListener("change", () => {
  sound.currentTime = 0;
  sound.play();

  if (toggle.checked) {
    html.classList.add("dark");
    localStorage.theme = "dark";
  } else {
    html.classList.remove("dark");
    localStorage.theme = "light";
  }
});

