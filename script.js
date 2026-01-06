const nameInput = document.querySelector("#nameInput");
const banner = document.querySelector("#banner");

nameInput.addEventListener("input", () => {
  const name = nameInput.value.trim();
  if (!name) return;

  const hour = new Date().getHours();
  let greeting = "";
  let timeClass = "";

  if (hour < 12) {
    greeting = "Good Morning";
    timeClass = "morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
    timeClass = "day";
  } else {
    greeting = "Good Evening";
    timeClass = "night";
  }

  // Reset Animation

  banner.className = "banner"; // Removes ALL existing classes. Keeps only the base class "banner"
  // CSS animations do NOT replay if the class is already present. Browser says: “Animation already ran, no need to run again”. So we remove fade-in first.

  void banner.offsetWidth; // force reflow. We don’t care about the width value. “Force browser to reflow RIGHT NOW”.

  // Apply new classes + text
  banner.classList.add(timeClass, "fade-in");
  banner.textContent = `${greeting}, ${name}!`;
});
