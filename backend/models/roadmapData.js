import dataScience from '../roadmaps/Data-science.json' with { type: 'json' };
import cyberSecurity from '../roadmaps/cyber-security.json' with { type: 'json' };
import react from '../roadmaps/react.json' with { type: 'json' };
import webDevelopment from '../roadmaps/web-development.json' with { type: 'json' };
import nodeBackend from '../roadmaps/nodejs-backend.json' with { type: 'json' };

const roadmaps = new Map([
  ['data-science', dataScience],
  ['cyber-security', cyberSecurity],
  ['react', react],
  ['web-development', webDevelopment],
  ['nodejs-backend', nodeBackend],
]);

const nodeAliases = new Set(['nodejs', 'node-js', 'node.js', 'backend-in-nodejs', 'backend-in-node-js', 'backend-in-node.js', 'node-js-backend', 'node.js-backend']);

export function roadmapSlug(skill) {
  const slug = skill.trim().toLowerCase().replace(/\s+/g, '-');
  return nodeAliases.has(slug) ? 'nodejs-backend' : slug;
}

export function getRoadmap(skill) {
  return roadmaps.get(roadmapSlug(skill)) ?? null;
}

export function listRoadmaps() {
  return [...roadmaps].map(([slug, roadmap]) => ({ slug, title: roadmap.nodeData.topic }));
}
