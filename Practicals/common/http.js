const express = require('express');

function createApp() {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  return app;
}

function finishApp(app) {
  app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const invalid = ['ValidationError', 'CastError'].includes(error.name);
    const status = error.status || (invalid ? 400 : 500);
    if (status >= 500) console.error(error);
    res.status(status).json({ error: status >= 500 ? 'The server could not complete the request.' : error.message });
  });
  return app;
}

function badRequest(message) {
  return Object.assign(new Error(message), { status: 400 });
}

function listen(app, port) {
  const server = app.listen(port, '127.0.0.1', () => {
    console.log(`Listening on http://127.0.0.1:${port}`);
  });
  server.on('error', error => {
    console.error(error.message);
    process.exit(1);
  });
  return server;
}
module.exports = { createApp, finishApp, badRequest, listen };
