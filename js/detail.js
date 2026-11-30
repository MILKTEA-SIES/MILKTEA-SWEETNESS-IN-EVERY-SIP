// ============================================================
// detail.js – TRANG CHI TIẾT SẢN PHẨM
// Địa chỉ: product-detail.html?id=1
// ============================================================
$(function () {
  const product = findProduct(getParam('id'));

  if (!product) {
    $('#detail').html('<div class="empty-state"><h2>Không tìm thấy sản phẩm</h2><a class="btn-mt" href="products.html">Về menu</a></div>');
    return;
  }

  // Tiêu đề tab và đường dẫn
  document.title = product.name + ' – MILKTEA';
  const category = CATEGORIES.find(function (c) { return c.id === product.category; });
  $('#breadcrumb').html(`<a href="index.html">Trang chủ</a> / <a href="products.html?cat=${category.id}">${category.name}</a> / ${product.name}`);

  // Nội dung chính: ảnh bên trái, thông tin và form chọn món bên phải
  const buttons = `
    <button type="submit" class="btn-mt">Thêm vào giỏ hàng</button>
    <button type="button" class="btn-mt accent" id="buy-now">Mua ngay</button>`;

  $('#detail').html(`
    <div class="row g-4 g-lg-5">
      <div class="col-lg-6"><img class="detail-img" src="${product.image}" alt="${product.name}"></div>
      <div class="col-lg-6">
        <h1>${product.name}</h1>
        <p class="detail-desc">${product.desc}</p>
        <div class="detail-price">${formatMoney(product.price)} <small>size S</small></div>
        ${optionForm(product, buttons)}
      </div>
    </div>`);

  // Thêm vào giỏ
  $('#detail').on('submit', '.option-form', function (event) {
    event.preventDefault();
    const options = readOptions($(this));
    addToCart(product, options);
    showToast('Đã thêm ' + options.quantity + ' × ' + product.name + ' vào giỏ');
  });

  // Mua ngay: thêm vào giỏ rồi chuyển sang trang thanh toán
  $('#detail').on('click', '#buy-now', function () {
    addToCart(product, readOptions($('#detail .option-form')));
    window.location.href = 'checkout.html';
  });

  // Gợi ý 4 món cùng danh mục
  let relatedHTML = '';
  const related = PRODUCTS.filter(function (p) { return p.category === product.category && p.id !== product.id; });
  for (const p of related.slice(0, 4)) relatedHTML += productCard(p);
  $('#related').html(relatedHTML);
});
