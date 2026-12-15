import { fileURLToPath } from 'node:url';
import express from 'express';
import accounts from './routes/accounts.js';
import playlists from './routes/playlists.js';
import roadmaps from './routes/roadmaps.js';

const app = express();
const port = process.env.PORT || 3001;
const host = process.env.HOST || '127.0.0.1';
const dist = fileURLToPath(new URL('../frontend/dist/', import.meta.url));
const index = fileURLToPath(new URL('../frontend/dist/index.html', import.meta.url));

app.disable('x-powered-by');
if (process.env.RENDER === 'true') app.set('trust proxy', 1);
app.get('/healthz', (_request, response) => response.sendStatus(200));
app.use(express.json({ limit: '8kb' }));
app.use('/api/auth', accounts);
app.use('/api/playlists', playlists);
app.use('/api/roadmaps', roadmaps);
app.use('/api', (_request, response) => response.status(404).json({ code: 'not_found' }));
app.use(express.static(dist));
app.get(['/index.html', '/roadmap.html', '/display.html', '/login.html', '/loginin.html', '/signup.html', '/reset-password'], (_request, response) => {
  response.sendFile(index);
});
app.use((error, _request, response, next) => {
  if (response.headersSent) return next(error);
  const status = error.status ?? 500;
  if (status >= 500) console.error(error.message);
  const message = status === 500 ? 'Something went wrong. Please try again.' : error.message;
  return response.status(status).json({ message });
});

app.listen(port, host, () => {
  console.log(`Skill Navigator backend listening at http://${host}:${port}`);
});
