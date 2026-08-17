const { Pool, types } = require('pg');
const env = require('../config/env');

// DATE (OID 1082): keep as raw 'YYYY-MM-DD' string. Letting node-pg parse it
// into a JS Date would attach a local-timezone midnight, and converting that
// back to a string later (e.g. toISOString) can shift the date by a day for
// timezones like Asia/Kolkata (UTC+5:30). We only ever store/compare plain
// date strings, so no parsing is needed.
types.setTypeParser(1082, (val) => val);

const pool = new Pool({
  connectionString: env.databaseUrl,
});

pool.on('error', (err) => {
  // eslint-disable-next-line no-console
  console.error('Unexpected PostgreSQL client error:', err);
});

module.exports = pool;
