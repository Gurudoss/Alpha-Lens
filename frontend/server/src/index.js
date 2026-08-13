import { createApp } from './app.js';
import { assertRequiredConfig, config } from './config.js';
import { pool } from './db.js';

assertRequiredConfig();

const app = createApp({ pool });

app.listen(config.port, () => {
  console.log(`Auth server listening on http://localhost:${config.port}`);
});
