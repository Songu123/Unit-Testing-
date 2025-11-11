const products = require('../products.json');
let cart = [];

exports.addToCart = (req, res) => {
  const { productId, quantity } = req.body;

  // Kiểm tra dữ liệu nhập
  if (!productId || quantity == null) {
    return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin" });
  }

  if (quantity <= 0) {
    return res.status(400).json({ message: "Số lượng phải lớn hơn 0" });
  }

  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: "Sản phẩm không tồn tại" });
  }

  if (quantity > product.stock) {
    return res.status(400).json({ message: "Số lượng vượt quá tồn kho" });
  }

  // Kiểm tra sản phẩm đã có trong giỏ chưa
  const item = cart.find(i => i.productId === productId);
  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }

  return res.status(201).json({ message: "Thêm vào giỏ hàng thành công", cart });
};

exports.clearCart = () => {
  cart = [];
};
