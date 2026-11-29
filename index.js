/*
 * index.js — головний файл: сервер Express з EventEmitter, Chalk і власним логером.
 * Запуск: npm start
 */

import express from 'express';
import { EventEmitter } from 'events';
import chalk from 'chalk';
import { log } from './logger.js';

const app = express();
const emitter = new EventEmitter();
const PORT = 3000;

// Слухач подій: спрацьовує на кожен запит до сервера.
emitter.on('newRequest', (url) => {
  console.log(chalk.blue(`[Event] New request received: ${url}`));
});

// Головний маршрут
app.get('/', (req, res) => {
  emitter.emit('newRequest', req.url);
  log.info('GET / accessed');
  res.send('Chalk + EventEmitter + Express = OK');
});

// Інформаційний маршрут
app.get('/info', (req, res) => {
  emitter.emit('newRequest', req.url);
  log.info('Info endpoint accessed');
  res.send('Information page logged in green color!');
});

// Маршрут, який навмисно демонструє рівень error
app.get('/error', (req, res) => {
  emitter.emit('newRequest', req.url);
  log.error('Internal server error');
  res.status(500).send('Internal server error');
});

// Усі інші адреси — попередження
app.use((req, res) => {
  emitter.emit('newRequest', req.url);
  log.warning(`Unknown route requested: ${req.url}`);
  res.status(404).send('Not found');
});

app.listen(PORT, () => {
  console.log(chalk.yellowBright(`Server running at http://localhost:${PORT}`));
  log.info('Server started successfully');
});
