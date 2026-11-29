/*
 * logger.js — завдання 6: власний модуль логування подій.
 * Модуль створює об'єкт logger на базі EventEmitter, слухає події типу "log"
 * і виводить у консоль час, рівень та повідомлення у відповідному кольорі.
 */

import { EventEmitter } from 'events';
import chalk from 'chalk';

// Кольори за рівнями: info — зелений, warning — жовтий, error — червоний.
const colors = {
  info: chalk.green,
  warning: chalk.yellow,
  error: chalk.red
};

const logger = new EventEmitter();

logger.on('log', ({ level = 'info', message = '' }) => {
  const time = new Date().toLocaleString('sv-SE'); // формат YYYY-MM-DD HH:MM:SS
  const paint = colors[level] || chalk.white;

  console.log(
    `${chalk.gray(`[${time}]`)} ${paint.bold(level.toUpperCase() + ':')} ${paint(message)}`
  );
});

// Зручні скорочення, щоб не писати emit вручну в кожному місці.
export const log = {
  info: (message) => logger.emit('log', { level: 'info', message }),
  warning: (message) => logger.emit('log', { level: 'warning', message }),
  error: (message) => logger.emit('log', { level: 'error', message })
};

export default logger;
