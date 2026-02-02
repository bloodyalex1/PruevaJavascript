// ===============================
// PROTECCIÓN DE SESIÓN
// ===============================
if (!sessionStorage.getItem("session")) {
  location.href = "login.html";
}

// ===============================
// CONSTANTES
// ===============================
const API = "http://localhost:3000/tasks";
const list = document.getElementById("taskList");

// ===============================
// GET - CARGAR TAREAS
// ===============================
function loadTasks() {
  fetch(API)
    .then(res => res.json())
    .then(tasks => {
      list.innerHTML = "";

      tasks.forEach(task => {
        const li = document.createElement("li");
        li.className =
          "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
          <div>
            <strong>${task.title}</strong>
            <span class="badge bg-secondary ms-2">${task.priority}</span>
            ${
              task.completed
                ? '<span class="badge bg-success ms-2">Done</span>'
                : '<span class="badge bg-warning ms-2">Pending</span>'
            }
          </div>
          <div>
            <button class="btn btn-sm btn-warning me-1 toggle-btn"
              data-id="${task.id}"
              data-completed="${task.completed}">
              ✔
            </button>
            <button class="btn btn-sm btn-danger delete-btn"
              data-id="${task.id}">
              ✖
            </button>
          </div>
        `;

        list.appendChild(li);
      });

      // ===============================
      // EVENTOS ✔ (PATCH)
      // ===============================
      document.querySelectorAll(".toggle-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          toggleTask(
            btn.dataset.id,
            btn.dataset.completed === "true"
          );
        });
      });

      // ===============================
      // EVENTOS ✖ (DELETE)
      // ===============================
      document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          deleteTask(btn.dataset.id);
        });
      });
    });
}

// ===============================
// POST - CREAR TAREA
// ===============================
document.getElementById("addTask").addEventListener("click", async () => {
  const title = document.getElementById("title").value;
  const priority = document.getElementById("priority").value;

  if (!title) {
    alert("Escribe un título");
    return;
  }

  const newTask = {
    title,
    priority,
    completed: false
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newTask)
  });

  document.getElementById("title").value = "";
  loadTasks();
});

// ===============================
// PATCH - CAMBIAR ESTADO
// ===============================
async function toggleTask(id, completed) {
  await fetch(`${API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !completed })
  });

  loadTasks();
}

// ===============================
// DELETE - ELIMINAR
// ===============================
async function deleteTask(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  loadTasks();
}

// ===============================
// PUT - ACTUALIZAR TODO (EJEMPLO)
// ===============================
async function updateTaskFull(id) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Tarea actualizada",
      priority: "Media",
      completed: false
    })
  });

  loadTasks();
}

// ===============================
// LOGOUT
// ===============================
document.getElementById("logout").addEventListener("click", () => {
  sessionStorage.clear();
  localStorage.clear();
  location.href = "login.html";
});

// ===============================
// INICIAL
// ===============================
loadTasks();
