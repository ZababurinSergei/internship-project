const createLogger = require('./logger');
const config = require('./config');

const log = createLogger();

log(`Scheduler модуль инициализирован для приложения "${config.appName}"`);

function scheduleTask(name, interval, task) {
    if (typeof task !== 'function') {
        throw new Error('task must be a function');
    }

    log(`Задача "${name}" запланирована с интервалом ${interval}мс`);

    const intervalId = setInterval(() => {
        try {
            task();
        } catch (error) {
            log(`Ошибка в задаче "${name}": ${error.message}`, 'ERROR');
        }
    }, interval);

    return {
        stop: () => {
            clearInterval(intervalId);
            log(`Задача "${name}" остановлена`);
        }
    };
}

const mainTask = scheduleTask('heartbeat', 10000, () => {
    log('running');
});

module.exports = { scheduleTask };