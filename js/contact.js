// ============================================================
// contact.js – TRANG LIÊN HỆ
// Bản demo: tin nhắn chỉ được lưu trên trình duyệt, chưa gửi tới cửa hàng.
// ============================================================
$(function () {
  $('#contact-form').on('submit', function (event) {
    event.preventDefault();

    const name = $('#k-name').val().trim();
    const phone = $('#k-phone').val().trim();
    const email = $('#k-email').val().trim();
    const subject = $('#k-subject').val();
    const message = $('#k-message').val().trim();

    let ok = true;
    ok = checkInput('k-name', name.length >= 2, 'Vui lòng nhập họ tên (ít nhất 2 ký tự)') && ok;
    ok = checkInput('k-phone', /^0\d{9}$/.test(phone), 'Số điện thoại gồm 10 số, bắt đầu bằng 0') && ok;
    ok = checkInput('k-email', /^\S+@\S+\.\S+$/.test(email), 'Email chưa đúng định dạng') && ok;
    ok = checkInput('k-subject', subject !== '', 'Vui lòng chọn chủ đề') && ok;
    ok = checkInput('k-message', message.length >= 10, 'Nội dung cần ít nhất 10 ký tự') && ok;
    if (!ok) return;

    // Lưu tin nhắn
    const messages = getData('messages', []);
    messages.push({ name: name, phone: phone, email: email, subject: subject, message: message, time: new Date().toLocaleString('vi-VN') });
    saveData('messages', messages);

    $('#contact-result').html(`<div class="alert alert-success mt-3 mb-0">Cảm ơn ${name}! Tin nhắn đã được ghi nhận trên trình duyệt này (bản demo, chưa gửi tới cửa hàng).</div>`);
    this.reset();
  });
});
