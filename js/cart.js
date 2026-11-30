// ============================================================
// cart.js – TRANG GIỎ HÀNG
// ============================================================

// Vẽ lại toàn bộ giỏ hàng
function showCart() {
  const cart = getCart();

  if (cart.length === 0) {
    $('#cart-view').html(`
      <div class="box empty-state">
        <h2>Giỏ hàng đang trống</h2>
        <p>Chọn một ly trà sữa thật ngon nhé.</p>
        <a class="btn-mt" href="products.html">Xem menu</a>
      </div>`);
    return;
  }

  // Danh sách món
  let rows = '';
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    rows += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <b>${item.name}</b>
          <div class="note">${optionText(item)}</div>
          <div class="note">${formatMoney(item.price)} / ly</div>
        </div>
        <div class="cart-right">
          <div class="qty">
            <button type="button" class="cart-minus" data-index="${i}">−</button>
            <span>${item.quantity}</span>
            <button type="button" class="cart-plus" data-index="${i}">+</button>
          </div>
          <b>${formatMoney(item.price * item.quantity)}</b>
          <span>
            <button type="button" class="link-btn cart-edit" data-index="${i}">Đổi tùy chọn</button> ·
            <button type="button" class="link-btn cart-remove" data-index="${i}">Xóa</button>
          </span>
        </div>
      </div>`;
  }

  $('#cart-view').html(`
    <div class="row g-4">
      <div class="col-lg-8">
        <div class="box">
          ${rows}
          <button type="button" class="link-btn" id="clear-cart">Xóa toàn bộ giỏ hàng</button>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="box">
          <h2 class="box-title">Tóm tắt đơn hàng</h2>
          ${summaryHTML()}
          <form id="coupon-form" class="coupon-form">
            <input class="form-control" id="coupon-input" placeholder="Mã giảm giá" value="${getTotals().code}">
            <button class="btn-mt outline" type="submit">Áp dụng</button>
          </form>
          <div id="coupon-message" class="small"></div>
          <p class="note">Mã thử: MILKTEA10 · GIAM20K · FREESHIP</p>
          <a class="btn-mt w-100 mt-2" href="checkout.html">Tiến hành thanh toán</a>
          <a class="btn-mt outline w-100 mt-2" href="products.html">Tiếp tục mua</a>
        </div>
      </div>
    </div>`);
}

$(function () {
  showCart();

  // Tăng / giảm số lượng (giảm về 0 thì xóa dòng)
  $('#cart-view').on('click', '.cart-plus, .cart-minus', function () {
    const cart = getCart();
    const index = $(this).data('index');
    cart[index].quantity += $(this).hasClass('cart-plus') ? 1 : -1;
    if (cart[index].quantity < 1) cart.splice(index, 1);
    saveCart(cart);
    showCart();
  });

  // Xóa 1 dòng
  $('#cart-view').on('click', '.cart-remove', function () {
    const cart = getCart();
    cart.splice($(this).data('index'), 1);
    saveCart(cart);
    showCart();
    showToast('Đã xóa khỏi giỏ hàng');
  });

  // Đổi tùy chọn: xóa dòng cũ rồi mở hộp chọn món để chọn lại
  $('#cart-view').on('click', '.cart-edit', function () {
    const cart = getCart();
    const item = cart.splice($(this).data('index'), 1)[0];
    saveCart(cart);
    showCart();
    openQuickAdd(item.productId);
  });

  // Xóa toàn bộ
  $('#cart-view').on('click', '#clear-cart', function () {
    saveCart([]);
    showCart();
  });

  // Áp dụng mã giảm giá
  $('#cart-view').on('submit', '#coupon-form', function (event) {
    event.preventDefault();
    const code = $('#coupon-input').val().trim().toUpperCase();
    if (COUPONS[code]) {
      saveData('coupon', code);
      showCart();
      $('#coupon-message').attr('class', 'small text-success').text('Đã áp dụng: ' + COUPONS[code].text);
    } else {
      $('#coupon-message').attr('class', 'small text-danger').text('Mã giảm giá không hợp lệ');
    }
  });

  // Khi thêm món từ hộp chọn nhanh (nút "Đổi tùy chọn") thì vẽ lại giỏ
  $(document).on('cart-updated', showCart);
});
