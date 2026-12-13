import { getRoadmap, roadmapSlug } from '../models/roadmapData.js';
import { getPlaylistGroups } from '../services/youtube.js';
import { getCuratedVideoGroups } from '../roadmaps/relatedVideos.js';

export async function listPlaylists(request, response) {
  const query = request.query.skill;
  const skill = typeof query === 'string' ? roadmapSlug(query) : '';
  const roadmap = getRoadmap(skill);
  const key = process.env.YOUTUBE_API_KEY?.trim();

  if (!roadmap) return response.status(404).json({ code: 'roadmap_not_found' });
  if (!key) return response.json({ groups: getCuratedVideoGroups(skill) });

  try {
    return response.json({ groups: await getPlaylistGroups(skill, roadmap, key) });
  } catch (error) {
    console.error('Playlist request failed:', error.message);
    return response.status(502).json({ code: 'youtube_unavailable' });
  }
}
