//script js
document.getElementById("magicBtn").addEventListener("click", () => {
  alert("hi bestie 😘 your JS works!");
});
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active"); // show/hide nav on mobile
});
const magicBtn = document.getElementById("magicBtn");
if (magicBtn) {
  magicBtn.addEventListener("click", () => {
    alert("hi bestie 😘 your JS works!");
  });
}

