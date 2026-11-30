// ============================================================
// checkout.js – TRANG THANH TOÁN
// Quy trình: nhập thông tin → kiểm tra → lưu đơn hàng → xóa giỏ → thông báo
// ============================================================

// Cột phải: danh sách món và tổng tiền
function showOrderSummary() {
  const cart = getCart();
  if (cart.length === 0) {
    $('#order-summary').html('<p>Giỏ hàng trống. <a href="products.html">Chọn đồ uống</a></p>');
    return;
  }
  let html = '';
  for (const item of cart) {
    html += `
      <div class="order-line">
        <span>${item.quantity} × ${item.name}<br><span class="note">${optionText(item)}</span></span>
        <b>${formatMoney(item.price * item.quantity)}</b>
      </div>`;
  }
  $('#order-summary').html(html + summaryHTML());
}

// Bảng lịch sử đơn hàng
function showHistory() {
  const orders = getData('orders', []);
  if (orders.length === 0) {
    $('#order-history-list').html('<p class="note">Chưa có đơn hàng nào.</p>');
    return;
  }
  let rows = '';
  for (const o of orders) {
    rows += `<tr><td>${o.id}</td><td>${o.time}</td><td>${o.name}</td><td class="text-end">${o.cups}</td><td class="text-end">${formatMoney(o.total)}</td></tr>`;
  }
  $('#order-history-list').html(`
    <div class="table-responsive">
      <table class="table">
        <thead><tr><th>Mã đơn</th><th>Thời gian</th><th>Người nhận</th><th class="text-end">Số ly</th><th class="text-end">Tổng tiền</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`);
}

$(function () {
  showOrderSummary();
  showHistory();

  $('#checkout-form').on('submit', function (event) {
    event.preventDefault();

    const cart = getCart();
    if (cart.length === 0) {
      showToast('Giỏ hàng đang trống');
      return;
    }

    // ----- Kiểm tra dữ liệu -----
    const name = $('#c-name').val().trim();
    const phone = $('#c-phone').val().trim();
    const email = $('#c-email').val().trim();
    const address = $('#c-address').val().trim();

    let ok = true;
    ok = checkInput('c-name', name.length >= 2, 'Vui lòng nhập họ tên (ít nhất 2 ký tự)') && ok;
    ok = checkInput('c-phone', /^0\d{9}$/.test(phone), 'Số điện thoại gồm 10 số, bắt đầu bằng 0') && ok;
    ok = checkInput('c-email', /^\S+@\S+\.\S+$/.test(email), 'Email chưa đúng định dạng') && ok;
    ok = checkInput('c-address', address.length >= 8, 'Vui lòng nhập địa chỉ cụ thể') && ok;
    if (!ok) return;

    // ----- Tạo và lưu đơn hàng -----
    const totals = getTotals();
    let cups = 0;
    for (const item of cart) cups += item.quantity;

    const order = {
      id: 'MT' + Date.now().toString().slice(-6),     // mã đơn: MT + 6 số cuối thời gian
      time: new Date().toLocaleString('vi-VN'),
      name: name,
      phone: phone,
      email: email,
      address: address,
      note: $('#c-note').val().trim(),
      payment: $('input[name="payment"]:checked').val(),
      items: cart,
      cups: cups,
      total: totals.total
    };

    const orders = getData('orders', []);
    orders.unshift(order);           // đơn mới nhất đứng đầu
    saveData('orders', orders);

    // ----- Xóa giỏ hàng và mã giảm giá, giữ lại lịch sử -----
    saveCart([]);
    saveData('coupon', '');
    this.reset();
    showOrderSummary();
    showHistory();

    // ----- Thông báo thành công -----
    $('#success-code').text(order.id);
    $('#success-total').text(formatMoney(order.total));
    bootstrap.Modal.getOrCreateInstance(document.getElementById('success-modal')).show();
  });
});
