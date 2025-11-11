const request = require('supertest');
const app = require('../app');

describe('Kiểm thử module đăng nhập', () => {
  test('✅ Đăng nhập thành công', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ email: 'user@gmail.com', password: '123456' });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Đăng nhập thành công");
  });

  test('❌ Sai mật khẩu', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ email: 'user@gmail.com', password: 'sai' });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("Sai mật khẩu");
  });

  test('⚠️ Thiếu thông tin', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ email: '' });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Vui lòng nhập đầy đủ");
  });
});
