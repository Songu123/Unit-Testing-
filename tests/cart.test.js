const request = require('supertest');
const app = require('../app');
const { clearCart } = require('../controllers/cartController');

beforeEach(() => {
  clearCart(); // Reset giỏ hàng trước mỗi test
});

describe('Kiểm thử module giỏ hàng', () => {

  test('✅ Thêm sản phẩm hợp lệ', async () => {
    const res = await request(app)
      .post('/api/cart')
      .send({ productId: 'p1', quantity: 2 });

    expect(res.statusCode).toBe(201);
    expect(res.body.cart[0].productId).toBe('p1');
    expect(res.body.cart[0].quantity).toBe(2);
  });

  test('❌ Thêm sản phẩm không tồn tại', async () => {
    const res = await request(app)
      .post('/api/cart')
      .send({ productId: 'p999', quantity: 1 });

    expect(res.statusCode).toBe(404);
    expect(res.body.message).toBe("Sản phẩm không tồn tại");
  });

  test('⚠️ Thêm số lượng vượt tồn kho', async () => {
    const res = await request(app)
      .post('/api/cart')
      .send({ productId: 'p2', quantity: 10 });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Số lượng vượt quá tồn kho");
  });

  test('⚠️ Thêm số lượng = 0', async () => {
    const res = await request(app)
      .post('/api/cart')
      .send({ productId: 'p1', quantity: 0 });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Số lượng phải lớn hơn 0");
  });

  test('⚠️ Thiếu thông tin', async () => {
    const res = await request(app)
      .post('/api/cart')
      .send({ productId: 'p1' }); // quantity missing

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Vui lòng nhập đầy đủ thông tin");
  });

  test('✅ Cập nhật số lượng cho sản phẩm đã có trong giỏ', async () => {
    await request(app).post('/api/cart').send({ productId: 'p1', quantity: 2 });
    const res = await request(app).post('/api/cart').send({ productId: 'p1', quantity: 3 });

    expect(res.statusCode).toBe(201);
    expect(res.body.cart[0].quantity).toBe(5); // 2+3
  });

});
