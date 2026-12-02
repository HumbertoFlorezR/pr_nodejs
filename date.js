const dateFormatter = require('para_fechas');

console.log('Timestamp: ', dateFormatter.getTimestamp());
console.log('Fecha en Español: ', dateFormatter.getLongTime());
console.log('Fecha en inglés: ', dateFormatter.getLongTime('en-US'));