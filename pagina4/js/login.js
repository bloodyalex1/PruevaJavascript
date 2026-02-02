document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("email").value;

  const res = await fetch(`http://localhost:3001/users?email=${email}`);
  const data = await res.json();

  if (!data.length) {
    alert("Usuario no existe");
    return;
  }

  const user = data[0];
  localStorage.setItem("user", JSON.stringify(user));
  sessionStorage.setItem("session", "active");

  if (user.role === "patient") {
    location.href = "patient.html";
  } else {
    location.href = "doctor.html";
  }
});
