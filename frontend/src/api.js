async function request(action, body, signal) {
  const options = body === undefined
    ? { signal }
    : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal };
  const response = await fetch(`/api/auth/${action}`, options);

  if (response.status === 204 || response.status === 201) return;
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'The account request failed.');
  return data;
}

export const register = (email, password, fullName) => request('register', { email, password, fullName });
export const login = (email, password, remember) => request('login', { email, password, remember });
export const requestPasswordReset = email => request('request-reset', { email });
export const resetPassword = (token, password) => request('reset-password', { token, password });
export const logout = () => request('logout', {});
export const loadProfile = signal => request('profile', undefined, signal);

export async function loadRoadmap(skill, signal) {
  const query = new URLSearchParams({ skill });
  const response = await fetch(`/api/roadmaps?${query}`, { signal });
  if (!response.ok && response.status !== 404) throw new Error('Could not load the roadmap.');
  return response.json();
}

export async function getPlaylistGroups(skill, signal) {
  const query = new URLSearchParams({ skill });
  const response = await fetch(`/api/playlists?${query}`, { signal });
  if (!response.ok) throw new Error(`Playlist request failed (${response.status})`);
  const { groups } = await response.json();
  return groups;
}
