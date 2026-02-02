const user = JSON.parse(localStorage.getItem("user"));
const API = "http://localhost:3001/appointments";

function loadAppointments() {
  fetch(`${API}?patientId=${user.id}`)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("myAppointments");
      list.innerHTML = "";

      data.forEach(a => {
        list.innerHTML += `
          <li class="list-group-item">
            ${a.date} - ${a.reason}
            <span class="badge ms-2 ${
              a.status === "Accepted" ? "bg-success" : "bg-warning"
            }">
              ${a.status}
            </span>
          </li>
        `;
      });
    });
}

// POST
document.getElementById("schedule").addEventListener("click", async () => {
  const appointment = {
    patientId: user.id,
    date: document.getElementById("date").value,
    reason: document.getElementById("reason").value,
    status: "Pending"
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appointment)
  });

  loadAppointments();
});

loadAppointments();
