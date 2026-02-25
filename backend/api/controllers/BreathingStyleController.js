/**
 * BreathingStyleController
 * Endpoints for Breathing Style documents + adjacent graph nodes.
 */

module.exports = {

  /**
   * GET /breathing-styles
   * Returns all breathing styles.
   */
  async find(req, res) {
    try {
      const styles = await ArangoService.findAll('breathing_styles');
      return res.json(styles);
    } catch (err) {
      return res.serverError(err);
    }
  },

  /**
   * GET /breathing-styles/:key
   * Returns a single breathing style by _key.
   */
  async findOne(req, res) {
    try {
      const doc = await ArangoService.findByKey('breathing_styles', req.params.key);
      return res.json(doc);
    } catch (err) {
      if (err.errorNum === 1202) return res.notFound();
      return res.serverError(err);
    }
  },

  /**
   * GET /breathing-styles/:key/techniques
   * Returns all techniques for a given breathing style (1 hop).
   */
  async techniques(req, res) {
    try {
      const techniques = await ArangoService.getTechniquesByStyle(req.params.key);
      return res.json(techniques);
    } catch (err) {
      return res.serverError(err);
    }
  },

};
