const themes = [
  { name: "Light", message: "Switched to Light Theme" },
  { name: "Dark", message: "Switched to Dark Theme" },
  { name: "Blue", message: "Switched to Blue Theme" }
];

const button = document.getElementById("theme-switcher-button");
const dropdown = document.getElementById("theme-dropdown");
const status = document.getElementById("status");

button.addEventListener("click", () => {
  const isHidden = dropdown.hasAttribute("hidden");

  if (isHidden) {
    dropdown.removeAttribute("hidden");
    button.setAttribute("aria-expanded", "true");
  } else {
    dropdown.setAttribute("hidden", "");
    button.setAttribute("aria-expanded", "false");
  }
});

dropdown.querySelectorAll("li").forEach(item => {
  item.addEventListener("click", () => {
    const selectedTheme = item.textContent;

    themes.forEach(t => {
      document.body.classList.remove("theme-" + t.name.toLowerCase());
    });

    document.body.classList.add("theme-" + selectedTheme.toLowerCase());

    const themeObj = themes.find(t => t.name === selectedTheme);
    status.textContent = themeObj.message;

    dropdown.setAttribute("hidden", "");
    button.setAttribute("aria-expanded", "false");
  });
});