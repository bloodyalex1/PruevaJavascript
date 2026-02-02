document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("email").value;

  const res = await fetch(`http://localhost:3000/users?email=${email}`);
  const data = await res.json();

  if (data.length) {
    localStorage.setItem("user", JSON.stringify(data[0]));
    location.href = "./orders.html";
  } else {
    alert("Usuario no encontrado");
  }
});
