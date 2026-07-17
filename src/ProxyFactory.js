// src\ProxyFactory.js
import Log from './Log.js';

/**
 * Создаёт Proxy над логгером
 *
 * Позволяет делать:
 *
 * log.info('message')
 *
 * log.api.info('request')
 *
 * log.socket.error('disconnect')
 *
 */
class ProxyFactory {
    constructor(logInstance) {
        this.log = logInstance;
    }

    create(namespace = null) {
        const logger = namespace ? this.log.child(namespace) : this.log;

        return new Proxy(logger, {
            get: (target, prop) => {
                /**
                 * Если это существующий метод Log:
                 *
                 * log.info()
                 * log.error()
                 * log.child()
                 */
                if (prop in target) {
                    const value = target[prop];

                    if (typeof value === 'function') {
                        return value.bind(target);
                    }

                    return value;
                }

                /**
                 * Если неизвестное свойство —
                 * создаём дочерний namespace
                 *
                 * Например:
                 *
                 * log.socket
                 *
                 * превращается в:
                 *
                 * log.child('socket')
                 */
                const child = this.create(String(prop));

                // функция по умолчанию = info()
                const fn = (...args) => child.info(...args);

                // чтобы работало:
                // log.moveMap.warn()
                // log.moveMap.error()
                // log.moveMap.debug()
                return new Proxy(fn, {
                    get(_, key) {
                        return child[key];
                    },
                });
            },
        });
    }
}

export default ProxyFactory;
