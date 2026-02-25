/**
 * HunterRouteService
 * Builds a personalised Hunter Route from a chosen Hashira:
 *  1. Traverse the graph to collect required techniques.
 *  2. Calculate accumulated difficulty.
 *  3. Estimate time to mastery.
 *  4. Persist the route + edges in ArangoDB.
 */

'use strict';

// ── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Estimate training time based on Hashira difficulty (1-10).
 * @param {number} difficulty
 * @returns {string}
 */
function estimateTime(difficulty) {
  if (difficulty <= 3) return '1 month';
  if (difficulty <= 6) return '2 months';
  if (difficulty <= 8) return '3 months';
  return '6 months';
}

/**
 * Accumulate difficulty from techniques.
 * Uses technique.difficulty if present, otherwise falls back to hashira difficulty.
 * @param {object[]} techniques
 * @param {number} hashiraDifficulty
 * @returns {number}
 */
function accumulateDifficulty(techniques, hashiraDifficulty) {
  if (!techniques.length) return hashiraDifficulty;
  const techDiffs = techniques
    .map((t) => (typeof t.difficulty === 'number' ? t.difficulty : hashiraDifficulty))
    .reduce((sum, d) => sum + d, 0);
  return Math.round(techDiffs / techniques.length);
}

// ── Service ──────────────────────────────────────────────────────────────────

module.exports = {

  /**
   * Build and persist a Hunter Route.
   *
   * @param {string} hashiraId  - _key of the chosen Hashira
   * @param {string} [userId]   - optional _key of the user
   * @returns {object}  { route, requiredTechniques, difficulty, estimatedTime }
   */
  async build(hashiraId, userId) {
    // 1. Load Hashira
    const hashira = await ArangoService.findByKey('hashira', hashiraId);

    // 2. Graph traversal: collect required techniques (hashira → styles → techniques)
    const requiredTechniques = await ArangoService.getTechniquesByHashira(hashiraId);

    // 3. Calculations
    const difficulty = accumulateDifficulty(requiredTechniques, hashira.difficulty || 5);
    const estimatedTime = estimateTime(hashira.difficulty || difficulty);

    // 4. Persist route document
    const routeDoc = {
      hashiraId,
      hashiraName: hashira.name,
      difficulty,
      estimatedTime,
      totalTechniques: requiredTechniques.length,
      createdAt: Date.now(),
    };
    if (userId) routeDoc.userId = userId;

    const route = await ArangoService.insert('hunter_routes', routeDoc);

    // 5. Create route_requires_technique edges
    for (const tech of requiredTechniques) {
      await ArangoService.createEdge(
        'route_requires_technique',
        `hunter_routes/${route._key}`,
        `techniques/${tech._key}`
      );
    }

    return {
      route,
      requiredTechniques,
      difficulty,
      estimatedTime,
    };
  },

  /**
   * Retrieve an existing route with its techniques.
   * @param {string} routeKey
   * @returns {object}
   */
  async getWithTechniques(routeKey) {
    const db = sails.arangodb;
    const route = await ArangoService.findByKey('hunter_routes', routeKey);

    const cursor = await db.query(
      `FOR r IN hunter_routes
         FILTER r._key == @routeKey
         FOR tech IN OUTBOUND r route_requires_technique
           RETURN tech`,
      { routeKey }
    );
    const techniques = await cursor.all();

    return { route, techniques };
  },

};
