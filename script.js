// Theme toggle: follows the OS until the visitor picks a theme, then remembers it.
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const osDark = matchMedia("(prefers-color-scheme: dark)");

const isDark = () =>
  root.hasAttribute("data-theme") ? root.getAttribute("data-theme") === "dark" : osDark.matches;

function labelThemeToggle() {
  themeToggle.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme");
}

themeToggle.addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("paperroom-theme", next);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
  labelThemeToggle();
});
osDark.addEventListener("change", labelThemeToggle);
labelThemeToggle();
themeToggle.hidden = false;

// Hero mockup: switch between the redacted copy and the original.
const redactToggle = document.getElementById("redactToggle");
redactToggle.addEventListener("click", () => {
  const redacted = redactToggle.dataset.active !== "true";
  redactToggle.dataset.active = String(redacted);
  redactToggle.setAttribute("aria-pressed", String(redacted));
  document.getElementById("redactLabel").textContent = redacted ? "Redaction On" : "Vault Original";
  document.getElementById("docSheet").classList.toggle("show-original", !redacted);
  document.getElementById("docPill").textContent = redacted ? "3 secrets deleted" : "Original in vault";
});

// Sign-up: until an email provider is connected, say so instead of dropping the address.
const signup = document.getElementById("signup");
signup.addEventListener("submit", (event) => {
  if (!signup.hasAttribute("data-placeholder")) return;
  event.preventDefault();
  document.getElementById("signupStatus").textContent = "Sign-up isn't open yet. Please check back soon.";
});
