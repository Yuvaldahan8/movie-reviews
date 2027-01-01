import User from '../models/user.js';

test('user without email is not valid', async () => {
  const user = new User({ password: '123456' });
  await expect(user.validate()).rejects.toThrow('email');
});

test('user without password is not valid', async () => {
  const user = new User({ email: 'test@example.com' });
  await expect(user.validate()).rejects.toThrow('password');
});


