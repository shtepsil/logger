import { createLogger } from './src/index.js';

const log = createLogger({
    enabledNamespaces: {
        socket: true,
        api: false,
    },
});

log.socket('socket works');

log.api('api hidden');

log.disableNamespace('socket');

log.socket('hidden');
