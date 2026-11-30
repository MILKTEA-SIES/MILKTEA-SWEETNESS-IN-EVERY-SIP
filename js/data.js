// ============================================================
// data.js – DỮ LIỆU CỦA CỬA HÀNG
// Muốn thêm / sửa món: chỉ cần sửa trong file này.
// ============================================================

// ----- 4 danh mục -----
const CATEGORIES = [
  { id: 'milk',    name: 'Trà sữa',          desc: 'Đậm vị trà, béo sữa tươi',     image: 'assets/images/categories/category-milk-tea.jpg' },
  { id: 'fruit',   name: 'Trà trái cây',     desc: 'Tươi mát, trái cây thật',      image: 'assets/images/categories/category-fruit-tea.jpg' },
  { id: 'matcha',  name: 'Matcha',           desc: 'Matcha Nhật, sữa tươi',        image: 'assets/images/categories/category-matcha.jpg' },
  { id: 'special', name: 'Đồ uống đặc biệt', desc: 'Kem cheese, đường đen, nướng', image: 'assets/images/categories/category-special.jpg' }
];

// ----- 24 sản phẩm -----
// price: giá size S
// tag:   'best' = Bán chạy, 'new' = Mới, '' = không có nhãn
const PRODUCTS = [
  { id: 1,  name: 'Trà sữa trân châu đường đen', category: 'milk', price: 45000, tag: 'best', image: 'assets/images/products/tra-sua-duong-den.jpg',    desc: 'Sữa tươi và hồng trà, vệt đường đen chảy dọc thành ly, trân châu nấu đường nâu.' },
  { id: 2,  name: 'Trà sữa truyền thống',        category: 'milk', price: 35000, tag: 'best', image: 'assets/images/products/tra-sua-truyen-thong.jpg', desc: 'Công thức cơ bản: hồng trà ủ đậm, sữa béo vừa, trân châu đen.' },
  { id: 3,  name: 'Trà sữa ô long',              category: 'milk', price: 40000, tag: '',     image: 'assets/images/products/tra-sua-o-long.jpg',       desc: 'Ô long rang nhẹ cho hậu vị thơm, kèm trân châu trắng giòn.' },
  { id: 4,  name: 'Trà sữa khoai môn',           category: 'milk', price: 42000, tag: 'new',  image: 'assets/images/products/tra-sua-khoai-mon.jpg',    desc: 'Khoai môn nghiền mịn, màu tím tự nhiên, béo bùi.' },
  { id: 5,  name: 'Trà sữa socola',              category: 'milk', price: 42000, tag: '',     image: 'assets/images/products/tra-socola.jpg',           desc: 'Cacao nguyên chất hòa cùng hồng trà và sữa tươi.' },
  { id: 6,  name: 'Trà sữa caramel',             category: 'milk', price: 43000, tag: '',     image: 'assets/images/products/tra-caramel.jpg',          desc: 'Caramel tự nấu, lớp kem sữa và trân châu đen.' },

  { id: 7,  name: 'Trà đào cam sả',     category: 'fruit', price: 45000, tag: 'best', image: 'assets/images/products/tra-dao-cam-sa.jpg',     desc: 'Trà đen ủ sả, đào miếng giòn và lát cam tươi.' },
  { id: 8,  name: 'Trà vải hoa hồng',   category: 'fruit', price: 45000, tag: 'new',  image: 'assets/images/products/tra-vai-hoa-hong.jpg',   desc: 'Vải thiều bóc vỏ, hương hồng nhẹ, nền trà xanh nhài.' },
  { id: 9,  name: 'Trà dâu tây',        category: 'fruit', price: 42000, tag: '',     image: 'assets/images/products/tra-dau-tay.jpg',        desc: 'Dâu tây tươi, trà xanh lạnh, chua ngọt cân bằng.' },
  { id: 10, name: 'Trà chanh dây',      category: 'fruit', price: 39000, tag: '',     image: 'assets/images/products/tra-chanh-day.jpg',      desc: 'Chanh dây nguyên hạt, vị chua sáng, rất mát.' },
  { id: 11, name: 'Trà xoài nhiệt đới', category: 'fruit', price: 45000, tag: '',     image: 'assets/images/products/tra-xoai-nhiet-doi.jpg', desc: 'Xoài cát chín cắt khối cùng trà ô long thanh.' },
  { id: 12, name: 'Trà dưa hấu',        category: 'fruit', price: 39000, tag: 'new',  image: 'assets/images/products/tra-dua-hau.jpg',        desc: 'Dưa hấu ép tươi, trà nhài, thêm khối dưa hấu.' },

  { id: 13, name: 'Matcha Latte',      category: 'matcha', price: 45000, tag: 'best', image: 'assets/images/products/matcha-latte.jpg',      desc: 'Matcha Nhật đánh tay rót trên nền sữa tươi lạnh.' },
  { id: 14, name: 'Matcha dâu',        category: 'matcha', price: 49000, tag: '',     image: 'assets/images/products/matcha-dau.jpg',        desc: 'Hai tầng: sữa dâu hồng và matcha xanh.' },
  { id: 15, name: 'Matcha kem cheese', category: 'matcha', price: 49000, tag: '',     image: 'assets/images/products/matcha-kem-cheese.jpg', desc: 'Matcha đậm phủ lớp kem cheese mặn béo.' },
  { id: 16, name: 'Matcha dừa',        category: 'matcha', price: 47000, tag: 'new',  image: 'assets/images/products/matcha-dua.jpg',        desc: 'Nước cốt dừa và matcha, béo thơm.' },
  { id: 17, name: 'Matcha sữa rang',   category: 'matcha', price: 47000, tag: '',     image: 'assets/images/products/matcha-sua-rang.jpg',   desc: 'Trà rang thơm khói nhẹ, sữa tươi và trân châu.' },
  { id: 18, name: 'Matcha trân châu',  category: 'matcha', price: 49000, tag: '',     image: 'assets/images/products/matcha-tran-chau.jpg',  desc: 'Matcha latte kèm trân châu đường nâu.' },

  { id: 19, name: 'Cacao sữa',           category: 'special', price: 39000, tag: '',     image: 'assets/images/products/cacao-sua.jpg',           desc: 'Cacao đậm, sữa tươi, phủ socola vụn.' },
  { id: 20, name: 'Sữa tươi đường đen',  category: 'special', price: 45000, tag: 'best', image: 'assets/images/products/sua-tuoi-duong-den.jpg',  desc: 'Không trà: sữa tươi, đường đen và trân châu.' },
  { id: 21, name: 'Hồng trà kem cheese', category: 'special', price: 45000, tag: '',     image: 'assets/images/products/hong-tra-kem-cheese.jpg', desc: 'Hồng trà nguyên vị, lớp kem cheese dày.' },
  { id: 22, name: 'Trà sữa nướng',       category: 'special', price: 45000, tag: '',     image: 'assets/images/products/tra-sua-nuong.jpg',       desc: 'Lớp crème brûlée khò lửa trên trà sữa đậm.' },
  { id: 23, name: 'Socola kem cheese',   category: 'special', price: 49000, tag: 'new',  image: 'assets/images/products/socola-kem-cheese.jpg',   desc: 'Socola đen đậm, kem cheese mặn.' },
  { id: 24, name: 'Khoai môn dừa',       category: 'special', price: 47000, tag: '',     image: 'assets/images/products/khoai-mon-dua.jpg',       desc: 'Khoai môn, nước cốt dừa và trân châu.' }
];

// ----- Tùy chọn khi mua -----
const SIZES = [
  { name: 'S', price: 0 },
  { name: 'M', price: 6000 },
  { name: 'L', price: 10000 }
];
const SUGARS = ['0%', '30%', '50%', '70%', '100%'];
const ICES = ['Không đá', 'Ít đá', 'Bình thường'];
const TOPPINGS = [
  { name: 'Trân châu đen',   price: 5000 },
  { name: 'Trân châu trắng', price: 7000 },
  { name: 'Pudding trứng',   price: 8000 },
  { name: 'Thạch dừa',       price: 6000 },
  { name: 'Kem cheese',      price: 10000 }
];

// ----- Mã giảm giá và phí giao hàng -----
const COUPONS = {
  MILKTEA10: { type: 'percent',  value: 10,    text: 'Giảm 10% tạm tính' },
  GIAM20K:   { type: 'money',    value: 20000, min: 100000, text: 'Giảm 20.000đ cho đơn từ 100.000đ' },
  FREESHIP:  { type: 'freeship', value: 0,     text: 'Miễn phí giao hàng' }
};
const SHIPPING_FEE = 15000;     // phí giao hàng
const FREE_SHIP_FROM = 200000;  // đơn từ mức này được miễn phí giao
