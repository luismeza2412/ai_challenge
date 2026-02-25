/**
 * HashiraController
 * Endpoints for Hashira document + graph traversals.
 */

module.exports = {

  /**
   * GET /hashira
   * Returns all Hashira documents.
   */
  async find(req, res) {
    try {
      const hashira = await ArangoService.findAll('hashira');
      return res.json(hashira);
    } catch (err) {
      return res.serverError(err);
    }
  },

  /**
   * GET /hashira/:key
   * Returns a single Hashira by _key.
   */
  async findOne(req, res) {
    try {
      const doc = await ArangoService.findByKey('hashira', req.params.key);
      return res.json(doc);
    } catch (err) {
      if (err.errorNum === 1202) return res.notFound();
      return res.serverError(err);
    }
  },

  /**
   * GET /hashira/:key/styles
   * Returns all breathing styles associated with this Hashira (1 hop).
   */
  async styles(req, res) {
    try {
      const styles = await ArangoService.getStylesByHashira(req.params.key);
      return res.json(styles);
    } catch (err) {
      return res.serverError(err);
    }
  },

  /**
   * GET /hashira/:key/techniques
   * Returns all techniques reachable from this Hashira (2 hops).
   */
  async techniques(req, res) {
    try {
      const techniques = await ArangoService.getTechniquesByHashira(req.params.key);
      return res.json(techniques);
    } catch (err) {
      return res.serverError(err);
    }
  },

};
