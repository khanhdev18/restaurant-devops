const API = "http://localhost:5000/api";

// LOGIN
function login() {
  const u = username.value;
  const p = password.value;

  if (u === "admin" && p === "123") {
    localStorage.setItem("token", "ok");
    window.location = "dashboard.html";
  } else {
    alert("Sai tài khoản");
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location = "index.html";
}

// LOAD MENU
function loadMenu() {
  fetch(API + "/menu")
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById("menuTable");
      table.innerHTML = "";

      data.forEach(item => {
        table.innerHTML += `
          <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>
              <button class="btn btn-warning btn-sm" onclick="editMenu(${item.id}, '${item.name}', ${item.price})">Sửa</button>
              <button class="btn btn-danger btn-sm" onclick="deleteMenu(${item.id})">Xóa</button>
            </td>
          </tr>
        `;
      });
    });
}

// ADD
function addMenu() {
  fetch(API + "/menu", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      name: name.value,
      price: price.value
    })
  }).then(loadMenu);
}

// DELETE
function deleteMenu(id) {
  fetch(API + "/menu/" + id, { method: "DELETE" })
    .then(loadMenu);
}

// EDIT
function editMenu(id, oldName, oldPrice) {
  const newName = prompt("Tên:", oldName);
  const newPrice = prompt("Giá:", oldPrice);

  fetch(API + "/menu/" + id, {
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ name: newName, price: newPrice })
  }).then(loadMenu);
}