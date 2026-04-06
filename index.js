const createLogger = require('./logger');
const config = require('./config');

const log = createLogger();

log(`Приложение "${config.appName}" запущено`);
log('Это информационное сообщение', 'INFO');
log('Это предупреждение', 'WARN');