import { register } from "./auth.js";

export default function Register() {

  setTimeout(() => {
    const form = document.getElementById("registerForm");
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    if (!form) return;

    form.onsubmit = async e => {
      e.preventDefault();

      try {
        await register(name.value, email.value, password.value);
      } catch (err) {
        alert(err.message);
      }
    };
  });

  return `
    <div class="card p-4 bg-dark text-light">
      <h3>Register</h3>
      <form id="registerForm">
        <input id="name" class="form-control mb-2" placeholder="Name" required>
        <input id="email" class="form-control mb-2" placeholder="Email" required>
        <input id="password" type="password" class="form-control mb-2" placeholder="Password" required>
        <button class="btn btn-success w-100">Create account</button>
      </form>
    </div>
  `;
}
