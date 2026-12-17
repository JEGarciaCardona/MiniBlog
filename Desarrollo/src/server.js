require('dotenv').config();
const app = require('./app');
const pool = require('./config/database');

const port = process.env.PORT || 3000;
const server = app.listen(port, '0.0.0.0', () => {
  console.log(`MiniBlog API escuchando en el puerto ${port}`);
});

async function shutdown() {
  console.log('Cerrando servidor...');
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
