// ============================================================
// main.js – CÁC HÀM DÙNG CHUNG CHO CẢ 7 TRANG
// Thứ tự nạp trong HTML: jQuery → Bootstrap → data.js → main.js → file JS của trang
//
//   1. Lưu trữ (LocalStorage)
//   2. Hàm tiện ích nhỏ
//   3. Giỏ hàng
//   4. Yêu thích
//   5. Vẽ giao diện dùng chung (thẻ sản phẩm, form chọn món, tóm tắt tiền)
//   6. Hộp chọn món khi bấm "+ Thêm"
//   7. Sự kiện dùng chung
// ============================================================


// ---------- 1. LƯU TRỮ ----------
// Đọc dữ liệu đã lưu. Nếu chưa có thì trả về giá trị mặc định.
function getData(key, defaultValue) {
  try {
    const text = localStorage.getItem('milktea-' + key);
    return text ? JSON.parse(text) : defaultValue;
  } catch (error) {
    return defaultValue;
  }
}

// Lưu dữ liệu (tự chuyển mảng / object thành chuỗi JSON)
function saveData(key, value) {
  try {
    localStorage.setItem('milktea-' + key, JSON.stringify(value));
  } catch (error) {
    console.log('Không lưu được dữ liệu', error);
  }
}


// ---------- 2. HÀM TIỆN ÍCH NHỎ ----------
// 45000 -> "45.000đ"
function formatMoney(number) {
  return number.toLocaleString('vi-VN') + 'đ';
}

// Tìm sản phẩm theo id
function findProduct(id) {
  return PRODUCTS.find(function (p) { return p.id == id; });
}

// Bỏ dấu tiếng Việt để tìm kiếm: "Trà Đào" -> "tra dao"
function removeAccents(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}

// Lấy tham số trên địa chỉ trang: product-detail.html?id=3 -> getParam('id') = "3"
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// Thông báo nhỏ hiện ở cuối màn hình trong 2 giây
function showToast(message) {
  $('#toast').text(message).addClass('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(function () { $('#toast').removeClass('show'); }, 2000);
}

// Kiểm tra một ô nhập liệu: nếu sai thì tô đỏ và hiện lỗi bên dưới
function checkInput(inputId, isValid, errorMessage) {
  const input = $('#' + inputId);
  if (isValid) {
    input.removeClass('is-invalid');
    input.next('.invalid-feedback').text('');
  } else {
    input.addClass('is-invalid');
    input.next('.invalid-feedback').text(errorMessage);
  }
  return isValid;
}


// ---------- 3. GIỎ HÀNG ----------
function getCart() {
  // Chỉ lấy các dòng hợp lệ (bỏ qua dữ liệu cũ bị thiếu giá)
  return getData('cart', []).filter(function (item) { return typeof item.price === 'number'; });
}

function saveCart(cart) {
  saveData('cart', cart);
  updateHeaderCount();
}

// Giá 1 ly = giá gốc + giá size + giá các topping
function getPrice(product, size, toppings) {
  let price = product.price;
  for (const s of SIZES) {
    if (s.name === size) price += s.price;
  }
  for (const t of TOPPINGS) {
    if (toppings.includes(t.name)) price += t.price;
  }
  return price;
}

// Thêm vào giỏ.
// Hai ly cùng món nhưng khác size / đường / đá / topping sẽ thành 2 dòng riêng.
// Nếu trùng hết thì chỉ cộng thêm số lượng.
function addToCart(product, options) {
  const cart = getCart();
  const toppings = options.toppings.slice().sort();
  const key = [product.id, options.size, options.sugar, options.ice, toppings.join('+')].join('|');

  let item = cart.find(function (i) { return i.key === key; });
  if (item) {
    item.quantity += options.quantity;
  } else {
    cart.push({
      key: key,
      productId: product.id,
      name: product.name,
      image: product.image,
      size: options.size,
      sugar: options.sugar,
      ice: options.ice,
      toppings: toppings,
      quantity: options.quantity,
      price: getPrice(product, options.size, toppings)
    });
  }
  saveCart(cart);
}

// Tính tiền: tạm tính, giảm giá, phí giao, tổng cộng
function getTotals() {
  const cart = getCart();
  let subtotal = 0;
  for (const item of cart) {
    subtotal += item.price * item.quantity;
  }

  let shipping = (subtotal === 0 || subtotal >= FREE_SHIP_FROM) ? 0 : SHIPPING_FEE;
  let discount = 0;
  let message = '';

  const code = getData('coupon', '');
  const coupon = COUPONS[code];
  if (coupon) {
    if (coupon.type === 'percent') {
      discount = Math.round(subtotal * coupon.value / 100);
    }
    if (coupon.type === 'money') {
      if (subtotal >= coupon.min) discount = coupon.value;
      else message = 'Mã ' + code + ' cần đơn từ ' + formatMoney(coupon.min);
    }
    if (coupon.type === 'freeship') {
      shipping = 0;
    }
  }

  return {
    subtotal: subtotal,
    discount: discount,
    shipping: shipping,
    total: subtotal - discount + shipping,
    code: coupon ? code : '',
    message: message
  };
}

// Mô tả tùy chọn của 1 dòng giỏ hàng: "Size M · 50% đường · Ít đá · Trân châu đen"
function optionText(item) {
  let text = 'Size ' + item.size + ' · ' + item.sugar + ' đường · ' + item.ice;
  if (item.toppings.length > 0) text += ' · ' + item.toppings.join(', ');
  return text;
}

// Cập nhật số trên biểu tượng giỏ hàng và yêu thích ở header
function updateHeaderCount() {
  let count = 0;
  for (const item of getCart()) count += item.quantity;
  $('#cart-count').text(count);
  $('#fav-count').text(getData('favorites', []).length);
}


// ---------- 4. YÊU THÍCH ----------
function isFavorite(id) {
  return getData('favorites', []).includes(id);
}

function toggleFavorite(id) {
  let list = getData('favorites', []);
  if (list.includes(id)) {
    list = list.filter(function (x) { return x !== id; });
  } else {
    list.push(id);
  }
  saveData('favorites', list);
  updateHeaderCount();
  return list.includes(id);
}


// ---------- 5. VẼ GIAO DIỆN DÙNG CHUNG ----------

// Thẻ sản phẩm (dùng ở trang chủ, trang sản phẩm, trang chi tiết)
function productCard(p) {
  let label = '';
  if (p.tag === 'best') label = '<span class="p-label">Bán chạy</span>';
  if (p.tag === 'new') label = '<span class="p-label new">Mới</span>';

  return `
    <div class="col-6 col-md-4 col-xl-3">
      <div class="p-card">
        ${label}
        <button class="p-fav ${isFavorite(p.id) ? 'active' : ''}" data-fav="${p.id}" title="Yêu thích">
          <img src="assets/icons/heart.svg" alt="Yêu thích">
        </button>
        <a class="p-pic" href="product-detail.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
        <h3><a href="product-detail.html?id=${p.id}">${p.name}</a></h3>
        <div class="p-price">từ ${formatMoney(p.price)}</div>
        <div class="p-actions">
          <a class="btn-mt outline" href="product-detail.html?id=${p.id}">Chi tiết</a>
          <button class="btn-mt" data-quick="${p.id}">+ Thêm</button>
        </div>
      </div>
    </div>`;
}

// Form chọn size, đường, đá, topping, số lượng.
// Dùng chung cho trang chi tiết và hộp chọn nhanh.
// buttons: HTML các nút đặt ở cuối form.
function optionForm(p, buttons) {
  let sizeHTML = '';
  for (const s of SIZES) {
    const extra = s.price > 0 ? ' <small>+' + formatMoney(s.price) + '</small>' : '';
    sizeHTML += `<label class="chip"><input type="radio" name="size" value="${s.name}" ${s.name === 'M' ? 'checked' : ''}><span>${s.name}${extra}</span></label>`;
  }

  let sugarHTML = '';
  for (const s of SUGARS) {
    sugarHTML += `<label class="chip"><input type="radio" name="sugar" value="${s}" ${s === '50%' ? 'checked' : ''}><span>${s}</span></label>`;
  }

  let iceHTML = '';
  for (const i of ICES) {
    iceHTML += `<label class="chip"><input type="radio" name="ice" value="${i}" ${i === 'Bình thường' ? 'checked' : ''}><span>${i}</span></label>`;
  }

  let toppingHTML = '';
  for (const t of TOPPINGS) {
    toppingHTML += `<label class="chip"><input type="checkbox" name="topping" value="${t.name}"><span>${t.name} <small>+${formatMoney(t.price)}</small></span></label>`;
  }

  return `
    <form class="option-form" data-id="${p.id}">
      <div class="opt-group"><h4>Kích thước</h4>${sizeHTML}</div>
      <div class="opt-group"><h4>Lượng đường</h4>${sugarHTML}</div>
      <div class="opt-group"><h4>Lượng đá</h4>${iceHTML}</div>
      <div class="opt-group"><h4>Topping <small>(chọn nhiều)</small></h4>${toppingHTML}</div>
      <div class="opt-group"><h4>Số lượng</h4>
        <div class="qty">
          <button type="button" class="qty-minus">−</button>
          <input type="number" name="quantity" value="1" min="1" max="20" aria-label="Số lượng">
          <button type="button" class="qty-plus">+</button>
        </div>
      </div>
      <div class="total-box"><span>Thành tiền</span><b class="form-total">${formatMoney(p.price + 6000)}</b></div>
      <div class="d-flex gap-2 flex-wrap">${buttons}</div>
    </form>`;
}

// Đọc các lựa chọn trong form
function readOptions(form) {
  const toppings = [];
  form.find('input[name="topping"]:checked').each(function () {
    toppings.push($(this).val());
  });
  return {
    size: form.find('input[name="size"]:checked').val(),
    sugar: form.find('input[name="sugar"]:checked').val(),
    ice: form.find('input[name="ice"]:checked').val(),
    toppings: toppings,
    quantity: Math.max(1, Math.min(20, parseInt(form.find('input[name="quantity"]').val()) || 1))
  };
}

// Tính lại "Thành tiền" mỗi khi người dùng đổi lựa chọn
function updateFormTotal(form) {
  const product = findProduct(form.data('id'));
  const o = readOptions(form);
  const total = getPrice(product, o.size, o.toppings) * o.quantity;
  form.find('.form-total').text(formatMoney(total));
}

// Khối tóm tắt tiền (trang giỏ hàng và trang thanh toán)
function summaryHTML() {
  const t = getTotals();
  let html = '<div class="summary">';
  html += `<div><span>Tạm tính</span><span>${formatMoney(t.subtotal)}</span></div>`;
  if (t.discount > 0) html += `<div><span>Giảm giá (${t.code})</span><span>−${formatMoney(t.discount)}</span></div>`;
  html += `<div><span>Phí giao hàng</span><span>${t.shipping > 0 ? formatMoney(t.shipping) : 'Miễn phí'}</span></div>`;
  if (t.message) html += `<p class="text-danger small mb-1">${t.message}</p>`;
  if (t.subtotal > 0 && t.subtotal < FREE_SHIP_FROM && t.shipping > 0) {
    html += `<p class="note">Mua thêm ${formatMoney(FREE_SHIP_FROM - t.subtotal)} để được miễn phí giao hàng.</p>`;
  }
  html += `<div class="grand-total"><span>Tổng cộng</span><span>${formatMoney(t.total)}</span></div>`;
  html += '</div>';
  return html;
}


// ---------- 6. HỘP CHỌN MÓN KHI BẤM "+ THÊM" ----------
function openQuickAdd(id) {
  const p = findProduct(id);
  const buttons = `
    <button type="submit" class="btn-mt">Thêm vào giỏ hàng</button>
    <a class="btn-mt outline" href="product-detail.html?id=${p.id}">Xem trang chi tiết</a>`;

  $('#quick-body').html(`
    <button type="button" class="btn-close quick-close" data-bs-dismiss="modal" aria-label="Đóng"></button>
    <div class="row g-4">
      <div class="col-md-5">
        <img class="quick-img" src="${p.image}" alt="${p.name}">
      </div>
      <div class="col-md-7">
        <h2 class="quick-title">${p.name}</h2>
        <p class="detail-desc">${p.desc}</p>
        <div class="detail-price">${formatMoney(p.price)} <small>size S</small></div>
        ${optionForm(p, buttons)}
      </div>
    </div>`);

  bootstrap.Modal.getOrCreateInstance(document.getElementById('quick-modal')).show();
}


// ---------- 7. SỰ KIỆN DÙNG CHUNG (chạy khi trang tải xong) ----------
$(function () {
  // Thêm hộp chọn món và ô thông báo vào cuối trang
  $('body').append(`
    <div class="modal fade" id="quick-modal" tabindex="-1" aria-label="Chọn món">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content"><div class="modal-body" id="quick-body"></div></div>
      </div>
    </div>
    <div id="toast" class="mt-toast" role="status"></div>`);

  updateHeaderCount();

  // Đánh dấu menu của trang đang xem
  const page = $('body').data('page');
  $('.navbar .nav-link[data-page="' + page + '"]').addClass('active');

  // Bấm "+ Thêm" trên thẻ sản phẩm -> mở hộp chọn món
  $(document).on('click', '[data-quick]', function () {
    openQuickAdd($(this).data('quick'));
  });

  // Bấm trái tim -> thêm / bỏ yêu thích
  $(document).on('click', '[data-fav]', function () {
    const id = $(this).data('fav');
    const liked = toggleFavorite(id);
    $(this).toggleClass('active', liked);
    showToast(liked ? 'Đã thêm vào yêu thích' : 'Đã bỏ yêu thích');
  });

  // Đổi lựa chọn trong form -> tính lại tiền
  $(document).on('change input', '.option-form', function () {
    updateFormTotal($(this));
  });

  // Nút − / + số lượng
  $(document).on('click', '.qty-minus, .qty-plus', function () {
    const input = $(this).siblings('input');
    let value = parseInt(input.val()) || 1;
    value += $(this).hasClass('qty-plus') ? 1 : -1;
    input.val(Math.max(1, Math.min(20, value)));
    updateFormTotal($(this).closest('.option-form'));
  });

  // Gửi form trong hộp chọn nhanh -> thêm vào giỏ
  $(document).on('submit', '#quick-body .option-form', function (event) {
    event.preventDefault();
    const form = $(this);
    const product = findProduct(form.data('id'));
    const options = readOptions(form);
    addToCart(product, options);
    bootstrap.Modal.getInstance(document.getElementById('quick-modal')).hide();
    showToast('Đã thêm ' + options.quantity + ' × ' + product.name + ' vào giỏ');
    $(document).trigger('cart-updated');   // trang giỏ hàng nghe sự kiện này để vẽ lại
  });

  // Người dùng sửa lại ô bị lỗi -> bỏ viền đỏ
  $(document).on('input change', '.is-invalid', function () {
    $(this).removeClass('is-invalid');
  });

  // Ô tìm kiếm trên header -> chuyển sang trang sản phẩm
  $('#header-search').on('submit', function (event) {
    event.preventDefault();
    const keyword = $('#header-search-input').val().trim();
    window.location.href = 'products.html?q=' + encodeURIComponent(keyword);
  });
});
