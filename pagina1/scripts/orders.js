const user = JSON.parse(localStorage.getItem("user"));

fetch(`http://localhost:3000/orders?userId=${user.id}`)
  .then(res => res.json())
  .then(orders => {
    const tbody = document.getElementById("orders");

    orders.forEach(o => {
      tbody.innerHTML += `
        <tr>
          <td>${o.date}</td>
          <td>$${o.total}</td>
          <td>${o.status}</td>
        </tr>`;
    });
  });
