const text = document.querySelector("#textnput");
const counterCard = document.querySelector("#counterCard");

const MAX_LIMIT = 100;

textInput.addEventListener("input", () => {
  const text = textInput.value;
  const count = [...text].length; // spread used
  const remaining = MAX_LIMIT - count;

  let statusClass = "";

  if (count <= 79) {
    statusClass = "safe";
  } else if (count <= 100) {
    statusClass = "warning";
  } else {
    statusClass = "danger";
  }

  counterCard.animation = "card";
  void counterCard.offsetWidth; // to restart animation

  counterCard.classList.add(statusClass, "animate");
  counterCard.innerHTML = `
    <p>Characters: ${count}</p>
    <p>Remaining: ${remaining}</p>
  `;
});
