fetch("http://localhost:3000/orders")
  .then(res => res.json())
  .then(orders => {
    const list = document.getElementById("adminOrders");

    orders.forEach(o => {
      list.innerHTML += `
        <li class="list-group-item">
          Orden #${o.id} - $${o.total} - ${o.status}
        </li>`;
    });
  });
