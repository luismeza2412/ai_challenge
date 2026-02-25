/**
 * ArangoDB Hook
 * Initializes connection, creates database, collections and graph on startup.
 */

const { Database } = require('arangojs');

module.exports = function defineArangoHook(sails) {
  return {
    defaults: {},

    async initialize() {
      const cfg = sails.config.arangodb;

      // Connect to system DB first to ensure our DB exists
      const systemDb = new Database({
        url: cfg.url,
        auth: { username: cfg.username, password: cfg.password },
      });

      // Create target database if it doesn't exist
      const databases = await systemDb.listDatabases();
      if (!databases.includes(cfg.database)) {
        await systemDb.createDatabase(cfg.database);
        sails.log.info(`[ArangoDB] Database '${cfg.database}' created.`);
      }

      // Connect to target database
      const db = new Database({
        url: cfg.url,
        databaseName: cfg.database,
        auth: { username: cfg.username, password: cfg.password },
      });

      // Create document collections
      const existingCollections = (await db.listCollections()).map((c) => c.name);

      for (const name of cfg.collections) {
        if (!existingCollections.includes(name)) {
          await db.createCollection(name);
          sails.log.info(`[ArangoDB] Collection '${name}' created.`);
        }
      }

      // Create edge collections
      for (const name of cfg.edgeCollections) {
        if (!existingCollections.includes(name)) {
          await db.createEdgeCollection(name);
          sails.log.info(`[ArangoDB] Edge collection '${name}' created.`);
        }
      }

      // Create named graph if it doesn't exist
      const graphNames = (await db.listGraphs()).map((g) => g.name);
      if (!graphNames.includes(cfg.graph.name)) {
        await db.createGraph(cfg.graph.name, cfg.graph.edgeDefinitions);
        sails.log.info(`[ArangoDB] Graph '${cfg.graph.name}' created.`);
      }

      // Expose db instance globally via sails
      sails.arangodb = db;
      sails.log.info('[ArangoDB] Connected and ready.');
    },
  };
};
