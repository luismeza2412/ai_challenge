/**
 * ArangoDB Configuration
 * Demon Slayer - Breathing Style Encyclopedia
 */

module.exports.arangodb = {
  url: process.env.ARANGO_URL || 'http://localhost:8529',
  database: process.env.ARANGO_DB || 'demon_slayer',
  username: process.env.ARANGO_USER || 'root',
  password: process.env.ARANGO_PASS || '',

  // Document collections
  collections: [
    'users',
    'hashira',
    'breathing_styles',
    'techniques',
    'goals',
    'hunter_routes',
    'user_progress',
    'technique_poetic_logs',
  ],

  // Edge collections (graph relations)
  edgeCollections: [
    'hashira_requires_style',
    'style_has_techniques',
    'user_mastered_technique',
    'route_requires_technique',
  ],

  // Named graph definition
  graph: {
    name: 'demon_slayer_graph',
    edgeDefinitions: [
      {
        collection: 'hashira_requires_style',
        from: ['hashira'],
        to: ['breathing_styles'],
      },
      {
        collection: 'style_has_techniques',
        from: ['breathing_styles'],
        to: ['techniques'],
      },
      {
        collection: 'user_mastered_technique',
        from: ['users'],
        to: ['techniques'],
      },
      {
        collection: 'route_requires_technique',
        from: ['hunter_routes'],
        to: ['techniques'],
      },
    ],
  },
};
