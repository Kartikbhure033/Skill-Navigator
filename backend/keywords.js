const technicalTerms = [
  'html', 'css', 'javascript', 'js', 'react', 'vue', 'angular',
  'node', 'nodejs', 'express', 'mongodb', 'mysql', 'postgresql',
  'database', 'api', 'rest', 'graphql', 'git', 'github', 'gitlab',
  'npm', 'yarn', 'webpack', 'babel', 'docker', 'kubernetes',
  'aws', 'azure', 'gcp', 'cloud', 'devops', 'cicd', 'testing',
  'jest', 'mocha', 'cypress', 'selenium', 'frontend', 'backend',
  'fullstack', 'mobile', 'android', 'ios', 'flutter', 'reactnative',
  'python', 'java', 'c++', 'csharp', 'php', 'ruby', 'go', 'rust',
  'typescript', 'scala', 'kotlin', 'swift', 'dart', 'r', 'matlab',
  'tensorflow', 'pytorch', 'keras', 'scikit', 'pandas', 'numpy',
  'machinelearning', 'deeplearning', 'ai', 'datascience', 'analytics',
  'tableau', 'powerbi', 'excel', 'sql', 'nosql', 'firebase',
  'authentication', 'authorization', 'jwt', 'oauth', 'security',
  'cybersecurity', 'encryption', 'blockchain', 'web3', 'ethereum',
  'smartcontracts', 'nft', 'cryptocurrency', 'bitcoin', 'solidity',
  'ui', 'ux', 'design', 'figma', 'sketch', 'adobe', 'photoshop',
  'illustrator', 'xd', 'prototype', 'wireframe', 'responsive',
  'bootstrap', 'tailwind', 'materialui', 'antd', 'chakraui',
  'nextjs', 'nuxtjs', 'gatsby', 'angular', 'svelte', 'preact',
  'deployment', 'hosting', 'vercel', 'netlify', 'heroku', 'aws',
  'digitalocean', 'linux', 'ubuntu', 'windows', 'macos', 'bash',
  'powershell', 'shell', 'scripting', 'automation', 'cron',
  'monitoring', 'logging', 'performance', 'optimization',
  'microservices', 'architecture', 'patterns', 'agile', 'scrum',
  'projectmanagement', 'jira', 'confluence', 'slack', 'teams'
];

const technologyPatterns = /js|app|web|server|client|framework|library|tool/;

export function extractKeywords({ nodeData }) {
  const keywords = new Set();

  function visit(node) {
    const words = (node.topic ?? '').toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\d+/g, '').split(/\s+/);
    for (const word of words) {
      if (word.length > 2 && (technologyPatterns.test(word) || technicalTerms.some(term => word.includes(term) || term.includes(word)))) {
        keywords.add(word);
      }
    }
    node.children?.forEach(visit);
  }

  visit(nodeData);
  return [...keywords];
}
