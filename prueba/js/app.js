import { router } from "./router.js";
import { logout, getSession } from "./auth.js";

window.addEventListener("hashchange", router);
window.addEventListener("load", router);

function setupLogout() {
  const logoutBtn = document.getElementById("logoutBtn");

  if (!logoutBtn) return;

  logoutBtn.onclick = logout;
}

setInterval(() => {
  const logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;

  logoutBtn.classList.toggle("d-none", !getSession());
}, 300);

window.addEventListener("load", setupLogout);
window.addEventListener("hashchange", setupLogout);
