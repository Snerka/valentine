const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const music = document.getElementById("music");

// move NO button randomly
function moveNo() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

// PC hover
noBtn.addEventListener("mouseenter", moveNo);

// Mobile touch
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNo();
});

// Just in case someone clicks it
noBtn.addEventListener("click", moveNo);

// YES button
yesBtn.addEventListener("click", () => {
  page1.classList.remove("active");
  page2.classList.add("active");
  music.play();
});
