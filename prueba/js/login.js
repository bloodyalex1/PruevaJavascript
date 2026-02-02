import { login } from "./auth.js";

export default function Login() {

  setTimeout(() => {
    const form = document.getElementById("loginForm");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const remember = document.getElementById("remember");

    if (!form) return;

    form.onsubmit = async e => {
      e.preventDefault();

      try {
        await login(
          email.value,
          password.value,
          remember.checked
        );
      } catch (err) {
        alert(err.message);
      }
    };
  });

  return `
    <div class="card p-4 bg-dark text-light">
      <h3>Login</h3>
      <form id="loginForm">
        <input id="email" class="form-control mb-2" placeholder="Email" required>
        <input id="password" type="password" class="form-control mb-2" placeholder="Password" required>

        <div class="form-check mb-2">
          <input id="remember" class="form-check-input" type="checkbox" checked>
          <label class="form-check-label">Remember me</label>
        </div>

        <button class="btn btn-primary w-100">Login</button>
        <a href="#/register" class="d-block mt-3 text-info">Register</a>
      </form>
    </div>
  `;
}
