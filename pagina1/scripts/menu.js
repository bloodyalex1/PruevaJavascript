const cart = [];

fetch("http://localhost:3000/products")
  .then(res => res.json())
  .then(products => {
    const menu = document.getElementById("menu");

    products.forEach(p => {
      menu.innerHTML += `
        <div class="col-md-4 mb-3">
          <div class="card">
            <div class="card-body">
              <h5>${p.name}</h5>
              <p>$${p.price}</p>
              <button class="btn btn-primary btn-sm"
                onclick="addToCart(${p.id}, '${p.name}', ${p.price})">
                Agregar
              </button>
            </div>
          </div>
        </div>`;
    });
  });

function addToCart(id, name, price) {
  cart.push({ id, name, price });
  renderCart();
}

function renderCart() {
  const cartList = document.getElementById("cart");
  cartList.innerHTML = "";
  cart.forEach(item => {
    cartList.innerHTML += `
      <li class="list-group-item d-flex justify-content-between">
        ${item.name}
        <span>$${item.price}</span>
      </li>`;
  });
}

document.getElementById("confirmOrder").addEventListener("click", async () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const order = {
    userId: user.id,
    items: cart,
    total: cart.reduce((a, b) => a + b.price, 0),
    status: "Completed",
    date: new Date().toLocaleString()
  };

  await fetch("http://localhost:3000/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  });

  alert("Orden completada");
  location.href = "orders.html";
});
