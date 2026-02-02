const API = "http://localhost:3001/appointments";
const list = document.getElementById("appointments");

// GET
function loadAppointments() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      list.innerHTML = "";

      data.forEach(a => {
        list.innerHTML += `
          <li class="list-group-item d-flex justify-content-between">
            ${a.date} - ${a.reason}
            <button class="btn btn-sm btn-success accept-btn"
              data-id="${a.id}">
              Aceptar
            </button>
          </li>
        `;
      });

      document.querySelectorAll(".accept-btn").forEach(btn => {
        btn.addEventListener("click", () => accept(btn.dataset.id));
      });
    });
}

// PATCH
async function accept(id) {
  await fetch(`${API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "Accepted" })
  });

  loadAppointments();
}

loadAppointments();
