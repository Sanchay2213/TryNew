const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const result = document.getElementById("result");
const question = document.getElementById("question");
const buttons = document.querySelector(".buttons");

// initial NO position
noBtn.style.left = "180px";
noBtn.style.top = "70px";

// move NO when user gets close (not on click)
buttons.addEventListener("mousemove", (e) => {
  const rect = noBtn.getBoundingClientRect();

  const distance = Math.hypot(
    e.clientX - (rect.left + rect.width / 2),
    e.clientY - (rect.top + rect.height / 2)
  );

  if (distance < 100) {
    const maxX = buttons.clientWidth - noBtn.offsetWidth;
    const maxY = buttons.clientHeight - noBtn.offsetHeight;

    noBtn.style.left = `${Math.random() * maxX}px`;
    noBtn.style.top = `${Math.random() * maxY}px`;
  }
});

// YES click ❤️
yesBtn.addEventListener("click", () => {
  question.style.display = "none";
  buttons.style.display = "none";
  result.classList.remove("hidden");
});
