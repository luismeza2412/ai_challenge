/**
 * hunterRouteApi
 * HTTP client for the Sails backend running on localhost:1338.
 */

const BASE_URL = process.env.GATSBY_API_URL || 'http://localhost:1337';

/**
 * POST /hunter-route
 * Creates a personalised route for the chosen Hashira.
 *
 * @param {string} hashiraId
 * @param {string} [userId]
 * @returns {Promise<{ route, requiredTechniques, difficulty, estimatedTime }>}
 */
export async function createHunterRoute(hashiraId, userId) {
  const body = { hashiraId };
  if (userId) body.userId = userId;

  const res = await fetch(`${BASE_URL}/hunter-route`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }

  return res.json();
}

/**
 * GET /hunter-route/:key
 * Fetches a previously saved route with its techniques.
 *
 * @param {string} routeKey
 */
export async function getHunterRoute(routeKey) {
  const res = await fetch(`${BASE_URL}/hunter-route/${routeKey}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/**
 * GET /hashira
 */
export async function getHashira() {
  const res = await fetch(`${BASE_URL}/hashira`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/**
 * GET /hashira/:key/techniques
 */
export async function getHashiraTechniques(hashiraKey) {
  const res = await fetch(`${BASE_URL}/hashira/${hashiraKey}/techniques`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
