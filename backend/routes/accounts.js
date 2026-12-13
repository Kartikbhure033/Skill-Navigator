import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import * as accounts from '../controllers/accounts.js';

const router = Router();
const limit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  message: { message: 'Too many account requests. Please try again later.' },
});

router.use((_request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

router.use((request, response, next) => {
  if (request.method === 'POST' && (!request.is('application/json') || request.get('Sec-Fetch-Site') === 'cross-site')) {
    return response.status(415).json({ message: 'Send a same-origin JSON request.' });
  }
  next();
});

router.post('/register', limit, accounts.register);
router.post('/login', limit, accounts.login);
router.get('/profile', accounts.profile);
router.post('/logout', accounts.logout);
router.post('/request-reset', limit, accounts.requestReset);
router.post('/reset-password', limit, accounts.resetPassword);

export default router;
