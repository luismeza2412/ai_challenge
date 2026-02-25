/**
 * TechniqueController
 * Endpoints for Technique documents.
 */

module.exports = {

  /**
   * GET /techniques
   * Returns all techniques. Supports ?style=<key> filter.
   */
  async find(req, res) {
    try {
      if (req.query.style) {
        const techniques = await ArangoService.getTechniquesByStyle(req.query.style);
        return res.json(techniques);
      }
      const techniques = await ArangoService.findAll('techniques');
      return res.json(techniques);
    } catch (err) {
      return res.serverError(err);
    }
  },

  /**
   * GET /techniques/:key
   * Returns a single technique by _key.
   */
  async findOne(req, res) {
    try {
      const doc = await ArangoService.findByKey('techniques', req.params.key);
      return res.json(doc);
    } catch (err) {
      if (err.errorNum === 1202) return res.notFound();
      return res.serverError(err);
    }
  },

};
