const form = document.getElementById("contactForm");
const result = document.getElementById("result");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9+()\-\s]{7,}$/;

function clearError(input) {
  document.getElementById(input.id + "-error").textContent = "";
  input.removeAttribute("aria-invalid");
}

function validateField(input) {
  const value = input.value.trim();

  if (input.required && value === "") {
    showError(input, "This field is required.");
    return false;
  }
  if (input.type === "email" && !emailPattern.test(value)) {
    showError(input, "Please enter a valid email, like name@example.com.");
    return false;
  }
  if (input.type === "tel" && !phonePattern.test(value)) {
    showError(input, "Please enter a valid phone number (digits, +, -, parentheses).");
    return false;
  }
  clearError(input);
  return true;
}
  const applyTheme = (dark) => {
    document.body.style.backgroundColor = dark ? "#1b1b1b" : "";
    document.body.style.color = dark ? "#f5f5dc" : "";
    toggle.setAttribute("aria-pressed", String(dark));
  };

  let isDark = false;
  try {
    isDark = localStorage.getItem("darkMode") === "true";
  } catch (e) {
    // storage unavailable; just use the default
  }
  applyTheme(isDark);

  toggle.addEventListener("click", () => {
    isDark = !isDark;
    applyTheme(isDark);
    try {
      localStorage.setItem("darkMode", String(isDark));
    } catch (e) {}
  });
 const topButton = document.createElement("button");
  topButton.type = "button";
  topButton.textContent = "↑ Top";
  topButton.setAttribute("aria-label", "Back to top");
  Object.assign(topButton.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    display: "none",
    padding: "10px 14px",
  });
  document.body.appendChild(topButton);

  window.addEventListener("scroll", () => {
    topButton.style.display = window.scrollY > 300 ? "block" : "none";
  });

  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
