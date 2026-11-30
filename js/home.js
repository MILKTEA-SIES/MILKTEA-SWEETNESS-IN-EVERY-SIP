// ============================================================
// home.js – TRANG CHỦ
// ============================================================
$(function () {
  // ----- Danh mục -----
  let catHTML = '';
  for (const c of CATEGORIES) {
    catHTML += `
      <div class="col-6 col-lg-3">
        <a class="cat-card" href="products.html?cat=${c.id}">
          <img src="${c.image}" alt="${c.name}">
          <h3>${c.name}</h3>
          <span>${c.desc}</span>
        </a>
      </div>`;
  }
  $('#home-categories').html(catHTML);

  // ----- Bán chạy (các món có tag 'best' + 3 món chọn thêm) -----
  let bestHTML = '';
  for (const p of PRODUCTS) {
    if (p.tag === 'best' || p.id === 3 || p.id === 6 || p.id === 22) bestHTML += productCard(p);
  }
  $('#home-best').html(bestHTML);

  // ----- Món mới -----
  let newHTML = '';
  for (const p of PRODUCTS) {
    if (p.tag === 'new') newHTML += productCard(p);
  }
  $('#home-new').html(newHTML);

  // ----- Carousel: tự chuyển mỗi 1 giây, dừng khi rê chuột -----
  const SPEED = 1000;              // đổi số này nếu muốn chậm hơn (đơn vị: mili giây)
  const track = $('.carousel-track');
  const total = $('.slide').length;
  let current = 0;
  let paused = false;

  // tạo các chấm vị trí
  for (let i = 0; i < total; i++) {
    $('.carousel-dots').append(`<button type="button" data-slide="${i}" aria-label="Banner ${i + 1}"></button>`);
  }

  function goToSlide(index) {
    current = (index + total) % total;               // quay vòng: sau ảnh cuối là ảnh đầu
    track[0].scrollTo({ left: current * track.width(), behavior: 'smooth' });
    $('.carousel-dots button').removeClass('active').eq(current).addClass('active');
  }

  $('.carousel-next').on('click', function () { goToSlide(current + 1); });
  $('.carousel-prev').on('click', function () { goToSlide(current - 1); });
  $('.carousel-dots').on('click', 'button', function () { goToSlide($(this).data('slide')); });

  // khi người dùng tự vuốt trên điện thoại, cập nhật chấm theo vị trí
  track.on('scroll', function () {
    const index = Math.round(track.scrollLeft() / track.width());
    $('.carousel-dots button').removeClass('active').eq(index).addClass('active');
    current = index;
  });

  $('.mt-carousel').on('mouseenter touchstart', function () { paused = true; });
  $('.mt-carousel').on('mouseleave touchend', function () { paused = false; });

  setInterval(function () {
    if (!paused) goToSlide(current + 1);
  }, SPEED);

  goToSlide(0);
});
