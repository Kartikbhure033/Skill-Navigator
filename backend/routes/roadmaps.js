import { Router } from 'express';
import { getRoadmap, listRoadmaps, roadmapSlug } from '../models/roadmapData.js';

const router = Router();

router.get('/download', (request, response) => {
  const { skill } = request.query;
  const roadmap = typeof skill === 'string' ? getRoadmap(skill) : null;
  if (!roadmap) return response.status(404).json({ message: 'Roadmap not found.' });

  return response.attachment(`${roadmapSlug(skill)}-roadmap.json`)
    .send(JSON.stringify(roadmap, null, 2));
});

router.get('/', (request, response) => {
  const { skill } = request.query;
  if (skill === undefined) return response.json({ roadmaps: listRoadmaps() });

  const roadmap = typeof skill === 'string' ? getRoadmap(skill) : null;
  if (!roadmap) return response.status(404).json({ roadmaps: listRoadmaps() });
  return response.json({ roadmap });
});

export default router;
