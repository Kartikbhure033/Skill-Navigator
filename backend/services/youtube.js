import { extractKeywords } from '../keywords.js';

const playlistCache = new Map();
const cacheDuration = 10 * 60 * 1000;

async function search(keyword, limit, apiKey) {
  const params = new URLSearchParams({
    part: 'snippet',
    type: 'playlist',
    maxResults: String(limit),
    q: `${keyword} full course tutorial complete`,
    order: 'relevance',
  });
  const response = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`, {
    headers: { 'X-Goog-Api-Key': apiKey },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) throw new Error(`YouTube returned HTTP ${response.status}`);

  const { items = [] } = await response.json();
  return items.filter(item => item.id?.playlistId && item.snippet).map(({ id, snippet }) => ({
    id: id.playlistId,
    title: snippet.title,
    thumbnail: snippet.thumbnails?.medium?.url ?? snippet.thumbnails?.default?.url,
    channel: snippet.channelTitle,
    count: snippet.videoCount || 'Multiple',
  }));
}

export function getPlaylistGroups(skill, roadmap, apiKey) {
  const cached = playlistCache.get(skill);
  if (cached && cached.expires > Date.now()) return cached.result;

  const keywords = extractKeywords(roadmap).slice(0, 3);
  const searches = keywords.length
    ? keywords.map(keyword => ({ keyword, query: keyword, limit: 3 }))
    : [{ keyword: '', query: skill.replaceAll('-', ' '), limit: 5 }];

  const result = Promise.all(searches.map(async ({ keyword, query, limit }) => ({
    keyword,
    playlists: await search(query, limit, apiKey),
  }))).then(groups => groups.filter(({ playlists }) => playlists.length > 0))
    .catch(error => {
      if (playlistCache.get(skill)?.result === result) playlistCache.delete(skill);
      throw error;
    });

  playlistCache.set(skill, { result, expires: Date.now() + cacheDuration });
  return result;
}
