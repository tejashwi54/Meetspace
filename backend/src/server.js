const app = require('./app');
const env = require('./config/env');

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`MeetSpace backend running on http://localhost:${env.port}`);
});
