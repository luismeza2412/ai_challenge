/**
 * ArangoDB Index Creation Script
 * Demon Slayer — Graph Model Optimisation
 *
 * Run once after seed:
 *   ARANGO_PASS=arango node backend/db/indexes.js
 *
 * Idempotent: ArangoDB ignores duplicate index definitions.
 */

'use strict';

const { Database } = require('arangojs');

const DB_URL  = process.env.ARANGO_URL  || 'http://localhost:8529';
const DB_NAME = process.env.ARANGO_DB   || 'demon_slayer';
const DB_USER = process.env.ARANGO_USER || 'root';
const DB_PASS = process.env.ARANGO_PASS || '';

async function createIndexes() {
  const db = new Database({
    url: DB_URL,
    databaseName: DB_NAME,
    auth: { username: DB_USER, password: DB_PASS },
  });

  // ── hashira ──────────────────────────────────────────────────────────────
  const hashira = db.collection('hashira');
  await hashira.ensureIndex({ type: 'persistent', fields: ['element'],    name: 'idx_hashira_element' });
  await hashira.ensureIndex({ type: 'persistent', fields: ['difficulty'], name: 'idx_hashira_difficulty' });
  console.log('[indexes] hashira: element, difficulty');

  // ── breathing_styles ─────────────────────────────────────────────────────
  const styles = db.collection('breathing_styles');
  await styles.ensureIndex({ type: 'persistent', fields: ['element'], name: 'idx_styles_element' });
  console.log('[indexes] breathing_styles: element');

  // ── techniques ───────────────────────────────────────────────────────────
  const techniques = db.collection('techniques');
  await techniques.ensureIndex({ type: 'persistent', fields: ['rank'],       name: 'idx_tech_rank' });
  await techniques.ensureIndex({ type: 'persistent', fields: ['difficulty'], name: 'idx_tech_difficulty' });
  console.log('[indexes] techniques: rank, difficulty');

  // ── users ─────────────────────────────────────────────────────────────────
  const users = db.collection('users');
  await users.ensureIndex({ type: 'persistent', fields: ['email'], unique: true, name: 'idx_users_email' });
  console.log('[indexes] users: email (unique)');

  // ── hunter_routes ─────────────────────────────────────────────────────────
  const routes = db.collection('hunter_routes');
  await routes.ensureIndex({ type: 'persistent', fields: ['userId'],   name: 'idx_routes_userId' });
  await routes.ensureIndex({ type: 'persistent', fields: ['hashiraId'], name: 'idx_routes_hashiraId' });
  console.log('[indexes] hunter_routes: userId, hashiraId');

  // ── user_progress ─────────────────────────────────────────────────────────
  const progress = db.collection('user_progress');
  await progress.ensureIndex({ type: 'persistent', fields: ['userId', 'hashiraId'], name: 'idx_progress_user_hashira' });
  console.log('[indexes] user_progress: userId+hashiraId');

  // ── edge: user_mastered_technique ─────────────────────────────────────────
  const mastered = db.collection('user_mastered_technique');
  await mastered.ensureIndex({ type: 'persistent', fields: ['_from', '_to'], name: 'idx_mastered_from_to' });
  console.log('[indexes] user_mastered_technique: _from+_to');

  console.log('\n✅ All indexes created successfully.');
}

createIndexes().catch((err) => {
  console.error('[indexes] ERROR:', err.message);
  process.exit(1);
});
