import { Fragment, useEffect, useState } from 'react';
import { getPlaylistGroups } from '../api.js';

function PlaylistCard({ playlist }) {
  const id = encodeURIComponent(playlist.id);
  const isVideo = playlist.kind === 'video';
  const href = isVideo
    ? `https://www.youtube.com/watch?v=${id}`
    : `https://www.youtube.com/playlist?list=${id}`;

  return (
    <div className="video-card">
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        title={playlist.title}
      >
        {playlist.thumbnail && <img src={playlist.thumbnail} alt={playlist.title} />}
        <p><strong>{playlist.title}</strong></p>
        <p className="playlist-meta">{playlist.channel} • {isVideo ? 'Course video' : `${playlist.count} videos`}</p>
      </a>
    </div>
  );
}

function PlaylistResults({ skill }) {
  const [groups, setGroups] = useState(undefined);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    getPlaylistGroups(skill, controller.signal)
      .then(setGroups)
      .catch(error => {
        if (controller.signal.aborted) return;
        console.error(error);
        setError(true);
      });
    return () => controller.abort();
  }, [skill]);

  if (error) return <p>Error loading playlists.</p>;
  if (groups === undefined) return <p>Loading relevant playlists...</p>;
  if (!groups.length) return <p>No related playlists found.</p>;

  return groups.map(({ keyword, playlists }) => (
    <Fragment key={keyword}>
      {keyword && <h3 className="playlist-keyword">{keyword.toUpperCase()} Playlists</h3>}
      {playlists.map(playlist => <PlaylistCard key={playlist.id} playlist={playlist} />)}
    </Fragment>
  ));
}

export default function RelatedPlaylists({ roadmap, skill }) {
  return (
    <div id="videosContainerWrapper">
      <h2>Related Videos</h2>
      <div id="videosContainer" className="flex flex-col">
        {roadmap && <PlaylistResults skill={skill} />}
      </div>
    </div>
  );
}
