import { Router } from 'express';
import { listPlaylists } from '../controllers/playlists.js';

const router = Router();
router.get('/', listPlaylists);

export default router;
