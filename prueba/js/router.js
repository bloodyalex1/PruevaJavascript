import { getSession, logout } from "./auth.js";
import Login from "./login.js";
import Register from "./register.js";
import Events from "./events.js";

const routes = {
  "/": Login,
  "/register": Register,
  "/events": Events
};

export function router() {
  const path = location.hash.replace("#", "") || "/";
  const session = getSession();

  const logoutBtn = document.getElementById("logoutBtn");

  if (path === "/events" && !session) {
    location.hash = "#/";
    return;
  }

  if (session) {
    logoutBtn.classList.remove("d-none");
    logoutBtn.onclick = logout;
  } else {
    logoutBtn.classList.add("d-none");
  }

  document.getElementById("app").innerHTML = routes[path]();
}
