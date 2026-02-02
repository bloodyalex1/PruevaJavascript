import { apiFetch } from "./api.js";
import { getSession } from "./auth.js";

export default function Events() {

  let editingId = null;
  const session = getSession();

  setTimeout(() => {
    loadEvents();
    setForm();
  });

  async function loadEvents() {
    const events = await apiFetch(`/events?ownerId=${session.id}`);

    document.getElementById("eventList").innerHTML = events
      .map(e => `
        <li class="list-group-item bg-dark text-light d-flex justify-content-between">
          <div>
            <strong>${e.title}</strong> – ${e.date}<br>
            <small>${e.description || ""}</small>
          </div>
          <div>
            <button class="btn btn-sm btn-warning me-1" data-edit="${e.id}">Edit</button>
            <button class="btn btn-sm btn-danger" data-delete="${e.id}">Delete</button>
          </div>
        </li>
      `)
      .join("");

    events.forEach(e => {
      document.querySelector(`[data-edit="${e.id}"]`).onclick = () => fillForm(e);
      document.querySelector(`[data-delete="${e.id}"]`).onclick = () => deleteEvent(e.id);
    });
  }

  function fillForm(event) {
    editingId = event.id;

    title.value = event.title;
    date.value = event.date;
    description.value = event.description;

    document.querySelector("#eventForm button").textContent = "Update";
  }

  async function deleteEvent(id) {
    if (!confirm("Delete this event?")) return;

    await apiFetch(`/events/${id}`, {
      method: "DELETE"
    });

    loadEvents();
  }

  function setForm() {
    const form = document.getElementById("eventForm");
    window.title = document.getElementById("title");
    window.date = document.getElementById("date");
    window.description = document.getElementById("description");
    const button = form.querySelector("button");

    form.onsubmit = async e => {
      e.preventDefault();

      const data = {
        title: title.value,
        date: date.value,
        description: description.value,
        ownerId: session.id
      };

      if (!editingId) {
        // POST
        await apiFetch("/events", {
          method: "POST",
          body: JSON.stringify(data)
        });
      } else {
        // PUT
        await apiFetch(`/events/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(data)
        });

        editingId = null;
        button.textContent = "Save";
      }

      form.reset();
      loadEvents();
    };
  }

  return `
    <div class="row">
      <div class="col-md-5">
        <div class="card p-3 bg-dark text-light">
          <h4>My Events</h4>
          <form id="eventForm">
            <input id="title" class="form-control mb-2" placeholder="Title" required>
            <input id="date" type="date" class="form-control mb-2" required>
            <textarea id="description" class="form-control mb-2" placeholder="Description"></textarea>
            <button class="btn btn-info w-100">Save</button>
          </form>
        </div>
      </div>

      <div class="col-md-7">
        <ul id="eventList" class="list-group"></ul>
      </div>
    </div>
  `;
}
