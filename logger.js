const config = require('./config');

function createLogger() {
    return function log(message, level = 'INFO') {
        const timestamp = new Date().toISOString();
        console.log(`[${timestamp}] [${config.appName}] [${level}] ${message}`);
    };
}

module.exports = createLogger;