// ======= TẢI THÔNG TIN NGƯỜI DÙNG =======
function loadProfile() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
    alert("Bạn cần đăng nhập trước!");
    window.location.href = "index.html";
    return;
  }

  // Điền thông tin người dùng
  document.getElementById("name").value = user.name;
  document.getElementById("email").value = user.email;

  // Lắng nghe sự kiện lưu form
  const form = document.getElementById("profileForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    updateProfile();
  });

  // Hiển thị danh sách đơn hàng
  loadOrders(user.email);
}

// ======= CẬP NHẬT THÔNG TIN =======
function updateProfile() {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const name = document.getElementById("name").value.trim();
  const newPassword = document.getElementById("password").value.trim();

  users = users.map(u => {
    if (u.email === currentUser.email) {
      u.name = name;
      if (newPassword) u.password = newPassword;
    }
    return u;
  });

  currentUser.name = name;
  if (newPassword) currentUser.password = newPassword;

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  alert("Cập nhật thông tin thành công!");
  document.getElementById("password").value = "";
}

// ======= HIỂN THỊ DANH SÁCH ĐƠN HÀNG =======
function loadOrders(email) {
  const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
  const userOrders = allOrders.filter(o => o.email === email);
  const tableBody = document.getElementById("orderTableBody");

  tableBody.innerHTML = "";

  if (userOrders.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5" class="text-muted">Bạn chưa có đơn hàng nào.</td></tr>`;
    return;
  }

  userOrders.forEach(order => {
    const row = `
      <tr>
        <td>${order.id}</td>
        <td>${order.product}</td>
        <td>${order.quantity}</td>
        <td>${order.total.toLocaleString("vi-VN")}₫</td>
        <td><span class="badge bg-${order.status === "Đang giao" ? "warning" : "success"}">${order.status}</span></td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// ======= QUAY LẠI =======
function goBack() {
  window.location.href = "main.html";
}

// ======= ĐĂNG XUẤT =======
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "main.html";
}
