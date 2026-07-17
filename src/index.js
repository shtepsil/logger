// src\index.js
import defaults from './defaults.js';
import Log from './Log.js';
import ProxyFactory from './ProxyFactory.js';

export function createLogger(options = {}) {
    const logger = new Log({
        ...defaults,

        ...options,
    });

    const factory = new ProxyFactory(logger);

    return factory.create();
}

export { Log, ProxyFactory };

export default createLogger;
