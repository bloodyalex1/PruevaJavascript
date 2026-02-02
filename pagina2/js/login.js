document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`http://localhost:3000/users?email=${email}&password=${password}`);
  const data = await res.json();

  if (data.length) {
    localStorage.setItem("user", JSON.stringify(data[0])); // persistente
    sessionStorage.setItem("session", "active"); // solo sesión
    location.href = "dashboard.html";
  } else {
    alert("Credenciales incorrectas");
  }
});
