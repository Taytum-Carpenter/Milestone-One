const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navigation a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.setAttribute("aria-current", "page");
      link.style.fontWeight = "bold";
      link.style.textDecoration = "underline";
    }
  });
 document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });
 const footer = document.querySelector("footer");
  if (footer) {
    footer.textContent = `Created by Taytum Carpenter © ${new Date().getFullYear()}`;
  }
const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.textContent = "Toggle dark mode";
  toggle.style.margin = "12px 0";
  document.querySelector("header").appendChild(toggle);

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
