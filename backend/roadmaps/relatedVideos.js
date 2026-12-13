const courses = {
  'web-development': [
    ['dX8396ZmSPk', 'Web Development with HTML and CSS'],
    ['jS4aFq5-91M', 'JavaScript Programming Full Course'],
  ],
  react: [
    ['x4rFhThSX04', 'Learn React JS with Practice Projects'],
    ['u6gSSpfsoOQ', 'Project-Based React Course for Beginners'],
  ],
  'data-science': [
    ['ua-CiDNNj30', 'Data Science for Beginners'],
    ['r-uOLxNrNk8', 'Data Analysis with Python'],
    ['HXV3zeQKqGY', 'SQL Course for Beginners'],
  ],
  'cyber-security': [
    ['fQbBPa0ADvs', 'Computer Networking Fundamentals'],
    ['STM3EUvL7wg', 'Security Controls for CompTIA Security+', 'Professor Messer'],
  ],
  'nodejs-backend': [
    ['Oe421EPjeBE', 'Node.js and Express.js Full Course'],
    ['5MQWjWl16bs', 'Build a REST API with Node.js and Express', 'insidewebdev'],
    ['-bt_y4Loofg', 'MongoDB in 100 Seconds', 'Fireship'],
  ],
};

export function getCuratedVideoGroups(skill) {
  const videos = courses[skill];
  if (!videos) return [];

  return [{
    keyword: '',
    playlists: videos.map(([id, title, channel = 'freeCodeCamp.org']) => ({
      id,
      title,
      kind: 'video',
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      channel,
    })),
  }];
}
