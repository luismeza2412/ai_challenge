/**
 * HunterRouteController
 * Manages Hunter Route creation and retrieval.
 */

module.exports = {

  /**
   * POST /hunter-route
   *
   * Body: { "hashiraId": "water_hashira", "userId": "user_01" }
   *
   * Response:
   * {
   *   "route": { ... },
   *   "requiredTechniques": [...],
   *   "difficulty": 7,
   *   "estimatedTime": "3 months"
   * }
   */
  async create(req, res) {
    const { hashiraId, userId } = req.body;

    if (!hashiraId) {
      return res.badRequest({ error: 'hashiraId is required' });
    }

    try {
      const result = await HunterRouteService.build(hashiraId, userId);
      return res.status(201).json(result);
    } catch (err) {
      if (err.errorNum === 1202) {
        return res.notFound({ error: `Hashira '${hashiraId}' not found` });
      }
      return res.serverError(err);
    }
  },

  /**
   * GET /hunter-route/:key
   * Returns a saved route with its required techniques.
   */
  async findOne(req, res) {
    try {
      const result = await HunterRouteService.getWithTechniques(req.params.key);
      return res.json(result);
    } catch (err) {
      if (err.errorNum === 1202) return res.notFound();
      return res.serverError(err);
    }
  },

  /**
   * GET /hunter-route
   * Returns all saved routes. Supports ?userId=<key> and ?hashiraId=<key> filters.
   */
  async find(req, res) {
    try {
      const filters = {};
      if (req.query.userId)   filters.userId   = req.query.userId;
      if (req.query.hashiraId) filters.hashiraId = req.query.hashiraId;

      const routes = Object.keys(filters).length
        ? await ArangoService.findByFilter('hunter_routes', filters)
        : await ArangoService.findAll('hunter_routes');

      return res.json(routes);
    } catch (err) {
      return res.serverError(err);
    }
  },

};
