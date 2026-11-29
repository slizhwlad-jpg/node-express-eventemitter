/*
 * events-demo.js — завдання 3: базова демонстрація EventEmitter.
 * Запуск: node events-demo.js
 */

import { EventEmitter } from 'events';

const emitter = new EventEmitter();

// Підписка на подію: функція спрацює щоразу, коли подію буде згенеровано.
emitter.on('userLoggedIn', (username) => {
  console.log(`User ${username} has logged in.`);
});

// Генерація події. Другий аргумент передається слухачу як параметр.
emitter.emit('userLoggedIn', 'student01');
