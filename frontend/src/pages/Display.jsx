import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import MindMap from '../components/MindMap.jsx';
import RelatedPlaylists from '../components/RelatedPlaylists.jsx';
import { loadRoadmap } from '../api.js';

export default function Display() {
  const [params] = useSearchParams();
  const skill = params.get('skill');
  const [result, setResult] = useState(null);
  const [mapFailed, setMapFailed] = useState(false);
  const roadmap = result?.roadmap;

  useEffect(() => {
    if (!skill) return;
    const controller = new AbortController();
    loadRoadmap(skill, controller.signal)
      .then(setResult)
      .catch(() => {
        if (!controller.signal.aborted) setResult({ error: true });
      });
    return () => controller.abort();
  }, [skill]);

  const handleMapError = useCallback(error => {
    console.error('Could not load the mind map:', error);
    setMapFailed(true);
  }, []);

  let title = 'Loading Roadmap...';
  if (roadmap) title = `${skill.toUpperCase()} Roadmap`;
  else if (result?.error) title = 'Could not load the roadmap. Check that the backend is running.';
  else if (result) title = `❌ No roadmap found for "${skill}"`;
  else if (!skill) title = 'Choose a skill to view its roadmap.';

  function download() {
    const query = new URLSearchParams({ skill });
    window.location.assign(`/api/roadmaps/download?${query}`);
  }

  return (
    <>
      <Link to="/roadmap.html" className="back-link block">← Back to Roadmap</Link>
      <h2 id="roadmapTitle">{title}</h2>
      {result?.roadmaps && (
        <p>
          Available roadmaps:{' '}
          {result.roadmaps.map(({ slug, title }, index) => (
            <span key={slug}>
              {index > 0 && ' · '}
              <Link to={`/display.html?skill=${slug}`} className="underline">{title}</Link>
            </span>
          ))}
        </p>
      )}
      {roadmap && (
        <>
          {mapFailed && <p role="alert">Could not load the mind map.</p>}
          <div id="contentWrapper" className="flex">
            <MindMap roadmap={roadmap} onError={handleMapError} />
            <RelatedPlaylists roadmap={roadmap} skill={skill} />
          </div>
          <button id="downloadBtn" type="button" onClick={download}>📥 Download Roadmap</button>
        </>
      )}
    </>
  );
}
