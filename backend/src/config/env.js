require('dotenv').config();

const env = {
  port: process.env.PORT || 5000,
  databaseUrl: process.env.DATABASE_URL,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
};

if (!env.databaseUrl) {
  // Fail fast with a clear message instead of a confusing pg connection error.
  // eslint-disable-next-line no-console
  console.error('Missing DATABASE_URL. Copy .env.example to .env and configure it.');
  process.exit(1);
}

module.exports = env;
