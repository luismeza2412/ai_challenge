/**
 * ArangoService
 * Generic CRUD wrapper + graph query helpers for all collections.
 */

module.exports = {

  // ─── CRUD ────────────────────────────────────────────────────────────────

  async findAll(collection) {
    const db = sails.arangodb;
    const cursor = await db.query(`FOR doc IN ${collection} RETURN doc`);
    return cursor.all();
  },

  async findByKey(collection, key) {
    const db = sails.arangodb;
    return db.collection(collection).document(key);
  },

  async findByFilter(collection, filters) {
    const db = sails.arangodb;
    const filterEntries = Object.entries(filters);
    const filterStr = filterEntries
      .map(([k]) => `doc.${k} == @${k}`)
      .join(' AND ');
    const bindVars = { ...filters };
    const cursor = await db.query(
      `FOR doc IN ${collection} FILTER ${filterStr} RETURN doc`,
      bindVars
    );
    return cursor.all();
  },

  async insert(collection, data) {
    const db = sails.arangodb;
    const result = await db.collection(collection).save(data, { returnNew: true });
    return result.new;
  },

  async update(collection, key, data) {
    const db = sails.arangodb;
    const result = await db.collection(collection).update(key, data, { returnNew: true });
    return result.new;
  },

  async remove(collection, key) {
    const db = sails.arangodb;
    return db.collection(collection).remove(key);
  },

  // ─── EDGE ────────────────────────────────────────────────────────────────

  async createEdge(edgeCollection, fromId, toId, data = {}) {
    const db = sails.arangodb;
    return db.collection(edgeCollection).save({ _from: fromId, _to: toId, ...data });
  },

  // ─── GRAPH QUERIES ───────────────────────────────────────────────────────

  /**
   * Get all breathing styles linked to a given Hashira (1 hop)
   */
  async getStylesByHashira(hashiraKey) {
    const db = sails.arangodb;
    const cursor = await db.query(
      `FOR h IN hashira
         FILTER h._key == @hashiraKey
         FOR style IN OUTBOUND h hashira_requires_style
           RETURN DISTINCT style`,
      { hashiraKey }
    );
    return cursor.all();
  },

  /**
   * Get all techniques for a given breathing style (1 hop)
   */
  async getTechniquesByStyle(styleKey) {
    const db = sails.arangodb;
    const cursor = await db.query(
      `FOR s IN breathing_styles
         FILTER s._key == @styleKey
         FOR tech IN OUTBOUND s style_has_techniques
           RETURN DISTINCT tech`,
      { styleKey }
    );
    return cursor.all();
  },

  /**
   * Get all techniques required for a given Hashira
   * Traverses: hashira → breathing_styles → techniques
   */
  async getTechniquesByHashira(hashiraKey) {
    const db = sails.arangodb;
    const cursor = await db.query(
      `FOR h IN hashira
         FILTER h._key == @hashiraKey
         FOR style IN OUTBOUND h hashira_requires_style
           FOR tech IN OUTBOUND style style_has_techniques
             RETURN DISTINCT tech`,
      { hashiraKey }
    );
    return cursor.all();
  },

  /**
   * Get mastered techniques for a user
   */
  async getMasteredTechniques(userKey) {
    const db = sails.arangodb;
    const cursor = await db.query(
      `FOR u IN users
         FILTER u._key == @userKey
         FOR tech IN OUTBOUND u user_mastered_technique
           RETURN tech`,
      { userKey }
    );
    return cursor.all();
  },

  /**
   * Calculate mastery percentage for a user toward a hashira
   */
  async calculateDomain(userKey, hashiraKey) {
    const [required, mastered] = await Promise.all([
      this.getTechniquesByHashira(hashiraKey),
      this.getMasteredTechniques(userKey),
    ]);

    const masteredKeys = new Set(mastered.map((t) => t._key));
    const completed = required.filter((t) => masteredKeys.has(t._key)).length;

    return {
      completed,
      total: required.length,
      domain: required.length > 0 ? completed / required.length : 0,
    };
  },

};
