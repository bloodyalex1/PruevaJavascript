import { apiFetch } from "./api.js";

const SESSION_KEY = "session";
const REMEMBER_KEY = "rememberUser";

export function getSession() {
  // 1. sesión activa
  let session = sessionStorage.getItem(SESSION_KEY);

  // 2. si no hay sesión pero sí usuario recordado
  if (!session) {
    const remembered = localStorage.getItem(REMEMBER_KEY);
    if (remembered) {
      sessionStorage.setItem(SESSION_KEY, remembered);
      session = remembered;
    }
  }

  return session ? JSON.parse(session) : null;
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(REMEMBER_KEY); // logout total
  location.hash = "#/";
}

export async function login(email, password, remember = true) {
  const users = await apiFetch("/users");

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) throw new Error("Invalid credentials");

  const data = JSON.stringify(user);

  sessionStorage.setItem(SESSION_KEY, data);

  if (remember) {
    localStorage.setItem(REMEMBER_KEY, data);
  }

  location.hash = "#/events";
}

export async function register(name, email, password) {
  if (!name || !email || !password) {
    throw new Error("All fields required");
  }

  await apiFetch("/users", {
    method: "POST",
    body: JSON.stringify({
      name,
      email,
      password,
      role: "user"
    })
  });

  location.hash = "#/";
}
