const users = require('../users.json');

exports.login = (req, res) => {
  const { email, password } = req.body;

  // Kiểm tra thiếu thông tin
  if (!email || !password) {
    return res.status(400).json({ message: "Vui lòng nhập đầy đủ" });
  }

  // Tìm người dùng
  const user = users.find(u => u.email === email);

  // Kiểm tra email
  if (!user) {
    return res.status(401).json({ message: "Tài khoản không tồn tại" });
  }

  // Kiểm tra mật khẩu
  if (user.password !== password) {
    return res.status(401).json({ message: "Sai mật khẩu" });
  }

  return res.status(200).json({ message: "Đăng nhập thành công" });
};
