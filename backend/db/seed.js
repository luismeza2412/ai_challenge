/**
 * Seed Script — Demon Slayer Encyclopedia
 * Run: node db/seed.js
 *
 * Inserts: hashira, breathing_styles, techniques
 * Creates edges: hashira_requires_style, style_has_techniques
 */

const { Database } = require('arangojs');

const cfg = {
  url: process.env.ARANGO_URL || 'http://localhost:8529',
  database: process.env.ARANGO_DB || 'demon_slayer',
  username: process.env.ARANGO_USER || 'root',
  password: process.env.ARANGO_PASS || '',
};

// ─── SEED DATA ─────────────────────────────────────────────────────────────

const hashiraData = [
  { _key: 'water_hashira',   name: 'Giyu Tomioka',     title: 'Water Hashira',   element: 'Water',   difficulty: 7, description: 'La calma antes del corte.' },
  { _key: 'flame_hashira',   name: 'Rengoku Kyojuro',  title: 'Flame Hashira',   element: 'Flame',   difficulty: 9, description: 'El fuego que nunca se extingue.' },
  { _key: 'wind_hashira',    name: 'Sanemi Shinazugawa', title: 'Wind Hashira',  element: 'Wind',    difficulty: 8, description: 'La tormenta que todo lo destruye.' },
  { _key: 'stone_hashira',   name: 'Gyomei Himejima',  title: 'Stone Hashira',   element: 'Stone',   difficulty: 10, description: 'Inamovible como la montaña.' },
  { _key: 'insect_hashira',  name: 'Shinobu Kocho',    title: 'Insect Hashira',  element: 'Insect',  difficulty: 6, description: 'El veneno más dulce es el de la flor.' },
  { _key: 'sound_hashira',   name: 'Tengen Uzui',      title: 'Sound Hashira',   element: 'Sound',   difficulty: 7, description: 'Extravagante como el trueno.' },
  { _key: 'love_hashira',    name: 'Mitsuri Kanroji',  title: 'Love Hashira',    element: 'Love',    difficulty: 7, description: 'El amor es el filo más afilado.' },
  { _key: 'mist_hashira',    name: 'Muichiro Tokito',  title: 'Mist Hashira',    element: 'Mist',    difficulty: 8, description: 'La niebla que oculta la hoja.' },
  { _key: 'serpent_hashira', name: 'Obanai Iguro',     title: 'Serpent Hashira', element: 'Serpent', difficulty: 8, description: 'La serpiente que nunca yerra.' },
];

const breathingStylesData = [
  { _key: 'water_breathing',   name: 'Water Breathing',   hashiraKey: 'water_hashira',   forms: 10 },
  { _key: 'flame_breathing',   name: 'Flame Breathing',   hashiraKey: 'flame_hashira',   forms: 9  },
  { _key: 'wind_breathing',    name: 'Wind Breathing',    hashiraKey: 'wind_hashira',    forms: 9  },
  { _key: 'stone_breathing',   name: 'Stone Breathing',   hashiraKey: 'stone_hashira',   forms: 6  },
  { _key: 'insect_breathing',  name: 'Insect Breathing',  hashiraKey: 'insect_hashira',  forms: 4  },
  { _key: 'sound_breathing',   name: 'Sound Breathing',   hashiraKey: 'sound_hashira',   forms: 7  },
  { _key: 'love_breathing',    name: 'Love Breathing',    hashiraKey: 'love_hashira',    forms: 6  },
  { _key: 'mist_breathing',    name: 'Mist Breathing',    hashiraKey: 'mist_hashira',    forms: 7  },
  { _key: 'serpent_breathing', name: 'Serpent Breathing', hashiraKey: 'serpent_hashira', forms: 5  },
];

const techniquesData = [
  // Water Breathing
  { _key: 'water_1',  name: 'First Form: Water Surface Slash',  styleKey: 'water_breathing',   form: 1, difficulty: 3 },
  { _key: 'water_2',  name: 'Second Form: Water Wheel',         styleKey: 'water_breathing',   form: 2, difficulty: 4 },
  { _key: 'water_3',  name: 'Third Form: Flowing Dance',        styleKey: 'water_breathing',   form: 3, difficulty: 5 },
  { _key: 'water_10', name: 'Tenth Form: Constant Flux',        styleKey: 'water_breathing',   form: 10, difficulty: 9 },
  // Flame Breathing
  { _key: 'flame_1',  name: 'First Form: Unknowing Fire',       styleKey: 'flame_breathing',   form: 1, difficulty: 4 },
  { _key: 'flame_3',  name: 'Third Form: Blazing Universe',     styleKey: 'flame_breathing',   form: 3, difficulty: 7 },
  { _key: 'flame_9',  name: 'Ninth Form: Rengoku',              styleKey: 'flame_breathing',   form: 9, difficulty: 10 },
  // Wind Breathing
  { _key: 'wind_1',   name: 'First Form: Dust Whirlwind Cutter', styleKey: 'wind_breathing',  form: 1, difficulty: 4 },
  { _key: 'wind_5',   name: 'Fifth Form: Cold Mountain Wind',   styleKey: 'wind_breathing',   form: 5, difficulty: 7 },
  // Stone Breathing
  { _key: 'stone_1',  name: 'First Form: Serpentinite Bipolar', styleKey: 'stone_breathing',  form: 1, difficulty: 6 },
  { _key: 'stone_5',  name: 'Fifth Form: Arcs of Justice',      styleKey: 'stone_breathing',  form: 5, difficulty: 10 },
  // Insect Breathing
  { _key: 'insect_1', name: 'Dance of the Bee Sting: Fierce Stinger', styleKey: 'insect_breathing', form: 1, difficulty: 5 },
  { _key: 'insect_4', name: 'Dance of the Centipede: Hundred-Legged Zigzag', styleKey: 'insect_breathing', form: 4, difficulty: 8 },
  // Sound Breathing
  { _key: 'sound_1',  name: 'First Form: Roar',                 styleKey: 'sound_breathing',   form: 1, difficulty: 5 },
  { _key: 'sound_5',  name: 'Fifth Form: String Performance',   styleKey: 'sound_breathing',   form: 5, difficulty: 8 },
  // Love Breathing
  { _key: 'love_1',   name: 'First Form: Shivers of First Love', styleKey: 'love_breathing',   form: 1, difficulty: 4 },
  { _key: 'love_6',   name: 'Sixth Form: Cat-Legged Winds of Love', styleKey: 'love_breathing', form: 6, difficulty: 8 },
  // Mist Breathing
  { _key: 'mist_1',   name: 'First Form: Low Clouds, Distant Haze', styleKey: 'mist_breathing', form: 1, difficulty: 4 },
  { _key: 'mist_7',   name: 'Seventh Form: Obscuring Clouds',   styleKey: 'mist_breathing',   form: 7, difficulty: 9 },
  // Serpent Breathing
  { _key: 'serpent_1', name: 'First Form: Winding Serpent Slash', styleKey: 'serpent_breathing', form: 1, difficulty: 5 },
  { _key: 'serpent_5', name: 'Fifth Form: Slithering Serpent',  styleKey: 'serpent_breathing', form: 5, difficulty: 9 },
];

// ─── MAIN ──────────────────────────────────────────────────────────────────

async function seed() {
  // Connect to _system to ensure target database exists
  const systemDb = new Database({
    url: cfg.url,
    auth: { username: cfg.username, password: cfg.password },
  });
  const databases = await systemDb.listDatabases();
  if (!databases.includes(cfg.database)) {
    await systemDb.createDatabase(cfg.database);
    console.log(`🗄  Database '${cfg.database}' created.\n`);
  }

  const db = new Database({
    url: cfg.url,
    databaseName: cfg.database,
    auth: { username: cfg.username, password: cfg.password },
  });

  // Ensure collections exist
  const docCollections = ['users','hashira','breathing_styles','techniques','goals','hunter_routes','user_progress','technique_poetic_logs'];
  const edgeCols = ['hashira_requires_style','style_has_techniques','user_mastered_technique','route_requires_technique'];
  const existing = (await db.listCollections()).map((c) => c.name);
  for (const name of docCollections) {
    if (!existing.includes(name)) await db.createCollection(name);
  }
  for (const name of edgeCols) {
    if (!existing.includes(name)) await db.createEdgeCollection(name);
  }

  console.log('🌱 Starting seed...\n');

  // Insert hashira
  for (const h of hashiraData) {
    try {
      await db.collection('hashira').save(h);
      console.log(`  ✅ hashira: ${h.name}`);
    } catch (e) {
      if (e.errorNum === 1210) console.log(`  ⏭  hashira: ${h.name} (already exists)`);
      else throw e;
    }
  }

  // Insert breathing styles
  for (const s of breathingStylesData) {
    try {
      await db.collection('breathing_styles').save(s);
      console.log(`  ✅ style: ${s.name}`);
    } catch (e) {
      if (e.errorNum === 1210) console.log(`  ⏭  style: ${s.name} (already exists)`);
      else throw e;
    }
  }

  // Insert techniques
  for (const t of techniquesData) {
    try {
      await db.collection('techniques').save(t);
      console.log(`  ✅ technique: ${t.name}`);
    } catch (e) {
      if (e.errorNum === 1210) console.log(`  ⏭  technique: ${t.name} (already exists)`);
      else throw e;
    }
  }

  // Create edges: hashira → style
  console.log('\n  Creating edges hashira → style...');
  for (const s of breathingStylesData) {
    try {
      await db.collection('hashira_requires_style').save({
        _from: `hashira/${s.hashiraKey}`,
        _to: `breathing_styles/${s._key}`,
      });
      console.log(`  ✅ edge: ${s.hashiraKey} → ${s._key}`);
    } catch (e) {
      if (e.errorNum === 1210) console.log(`  ⏭  edge already exists`);
      else throw e;
    }
  }

  // Create edges: style → technique
  console.log('\n  Creating edges style → technique...');
  for (const t of techniquesData) {
    try {
      await db.collection('style_has_techniques').save({
        _from: `breathing_styles/${t.styleKey}`,
        _to: `techniques/${t._key}`,
      });
      console.log(`  ✅ edge: ${t.styleKey} → ${t._key}`);
    } catch (e) {
      if (e.errorNum === 1210) console.log(`  ⏭  edge already exists`);
      else throw e;
    }
  }

  console.log('\n🎉 Seed complete.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
