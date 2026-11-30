// ============================================================
// products.js – TRANG SẢN PHẨM: tìm kiếm, lọc, sắp xếp
// Có thể mở sẵn bộ lọc bằng địa chỉ:
//   products.html?q=tra dao   products.html?cat=matcha   products.html?fav=1
// ============================================================
$(function () {
  // ----- Vẽ ô chọn danh mục -----
  let catHTML = '';
  for (const c of CATEGORIES) {
    catHTML += `<label class="opt"><input type="checkbox" class="filter-cat" value="${c.id}"> ${c.name}</label>`;
  }
  $('#filter-category').html(catHTML);

  // ----- Đọc bộ lọc từ địa chỉ trang -----
  if (getParam('q')) $('#search-input').val(getParam('q'));
  if (getParam('cat')) $('.filter-cat[value="' + getParam('cat') + '"]').prop('checked', true);
  if (getParam('fav') === '1') $('#filter-fav').prop('checked', true);

  // ----- Lọc và hiển thị -----
  function showProducts() {
    const keyword = removeAccents($('#search-input').val().trim());
    const price = $('input[name="price"]:checked').val();
    const sort = $('#sort-select').val();
    const onlyFav = $('#filter-fav').is(':checked');

    const categories = [];
    $('.filter-cat:checked').each(function () { categories.push($(this).val()); });

    // Giữ lại các món thỏa mọi điều kiện
    let list = PRODUCTS.filter(function (p) {
      if (categories.length > 0 && !categories.includes(p.category)) return false;
      if (keyword && !removeAccents(p.name).includes(keyword)) return false;
      if (price === 'low' && p.price >= 40000) return false;
      if (price === 'mid' && (p.price < 40000 || p.price > 45000)) return false;
      if (price === 'high' && p.price <= 45000) return false;
      if (onlyFav && !isFavorite(p.id)) return false;
      return true;
    });

    // Sắp xếp
    if (sort === 'asc') list.sort(function (a, b) { return a.price - b.price; });
    if (sort === 'desc') list.sort(function (a, b) { return b.price - a.price; });
    if (sort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name, 'vi'); });

    // Hiển thị
    $('#result-count').text(list.length + ' / ' + PRODUCTS.length + ' món');
    if (list.length === 0) {
      $('#product-list').html(`
        <div class="col-12 empty-state">
          <h3>Không tìm thấy đồ uống phù hợp</h3>
          <p>Thử bỏ bớt bộ lọc hoặc tìm bằng tên khác.</p>
          <button class="btn-mt outline" id="clear-filters">Xóa bộ lọc</button>
        </div>`);
      return;
    }
    let html = '';
    for (const p of list) html += productCard(p);
    $('#product-list').html(html);
  }

  // ----- Mỗi khi đổi bộ lọc thì lọc lại -----
  $('#search-input').on('input', showProducts);
  $('#sort-select, #filter-fav, input[name="price"]').on('change', showProducts);
  $('#filter-category').on('change', '.filter-cat', showProducts);

  $(document).on('click', '#clear-filters', function () {
    $('#search-input').val('');
    $('.filter-cat, #filter-fav').prop('checked', false);
    $('input[name="price"][value="all"]').prop('checked', true);
    showProducts();
  });

  showProducts();
});
