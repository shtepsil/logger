// src/formatter.js

const LEVEL_NAMES = {
    debug: 'DEBUG',
    info: 'INFO',
    warn: 'WARN',
    error: 'ERROR',
};

/**
 * Форматтер по умолчанию
 *
 * @param payload
 * @param config
 *
 * Пример:
 *
 * [socket] connected
 *
 * или:
 *
 * 21:30:12 [socket] INFO connected
 */
export function defaultFormatter(payload, config = {}) {
    const parts = [];

    if (config.showTime) {
        parts.push(payload.time);
    }

    if (config.showNamespace !== false) {
        const namespace = payload.namespace.split(':').pop();

        parts.push(`[${namespace}]`);
    }

    if (config.showLevel) {
        parts.push(LEVEL_NAMES[payload.level] || payload.level.toUpperCase());
    }

    parts.push(payload.args.map(formatArgument).join(' '));

    return parts.join(' ');
}

/**
 * Основной форматтер
 *
 * Оставляем для обратной совместимости
 */
export function formatLogMessage(payload, config) {
    return defaultFormatter(payload, config);
}

/**
 * Преобразование аргументов
 */
function formatArgument(value) {
    if (typeof value === 'string') {
        return value;
    }

    if (typeof value === 'number' || typeof value === 'boolean') {
        return String(value);
    }

    if (value === null) {
        return 'null';
    }

    if (value === undefined) {
        return 'undefined';
    }

    if (value instanceof Error) {
        return value.stack || value.message;
    }

    try {
        return JSON.stringify(value, null, 2);
    } catch (e) {
        return '[Unserializable Object]';
    }
}

/**
 * Форматирование объекта лога
 *
 * Для отправки на сервер
 */
export function formatLogObject(payload) {
    return {
        timestamp: payload.time,

        level: payload.level,

        namespace: payload.namespace,

        message: payload.args.map(formatArgument).join(' '),
    };
}
