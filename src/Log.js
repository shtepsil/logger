// src\Log.js
import { formatLogMessage } from './formatter.js';
import { getTime } from './time.js';

class Log {
    constructor(options = {}) {
        this.namespace = options.namespace || 'APP';

        /**
         * Общие настройки логгера
         *
         * Если передан готовый settings —
         * используем его (для child)
         *
         * Если нет — создаём новый
         */
        this.settings = options.settings || {
            enabled: options.enabled ?? true,

            levels: {
                debug: true,
                info: true,
                warn: true,
                error: true,
                ...options.levels,
            },

            enabledNamespaces: {
                ...options.enabledNamespaces,
            },

            showTime: options.showTime ?? false,

            showLevel: options.showLevel ?? false,

            showNamespace: options.showNamespace ?? true,

            formatter: options.formatter || null,

            maxHistory: options.maxHistory || 100,
        };

        /**
         * История остается отдельной
         *
         * Каждый namespace хранит свои логи
         */
        this.history = [];
    }

    /**
     * Проверка включён ли уровень логирования
     */
    isEnabled(level) {
        if (!this.settings.enabled) {
            return false;
        }

        if (!this.settings.levels[level]) {
            return false;
        }

        const namespace = this.namespace.split(':').pop();

        if (
            Object.keys(this.settings.enabledNamespaces).length &&
            this.settings.enabledNamespaces[namespace] === false
        ) {
            return false;
        }

        return true;
    }

    /**
     * Сохраняет лог в историю
     */
    saveHistory(item) {
        this.history.push(item);

        if (this.history.length > this.settings.maxHistory) {
            this.history.shift();
        }
    }

    /**
     * Базовый метод логирования
     */
    log(level, ...args) {
        if (!this.isEnabled(level)) {
            return;
        }

        const payload = {
            time: getTime(),
            level,
            namespace: this.namespace,
            args,
        };

        this.saveHistory(payload);

        const message = this.settings.formatter
            ? this.settings.formatter(payload, this.settings)
            : formatLogMessage(payload, this);

        switch (level) {
            case 'error':
                console.error(message);
                break;

            case 'warn':
                console.warn(message);
                break;

            case 'debug':
                console.debug(message);
                break;

            default:
                console.log(message);
        }

        return payload;
    }

    /**
     * Debug лог
     */
    debug(...args) {
        return this.log('debug', ...args);
    }

    /**
     * Info лог
     */
    info(...args) {
        return this.log('info', ...args);
    }

    /**
     * Warning лог
     */
    warn(...args) {
        return this.log('warn', ...args);
    }

    /**
     * Error лог
     */
    error(...args) {
        return this.log('error', ...args);
    }

    /**
     * Получить историю логов
     */
    getHistory() {
        return [...this.history];
    }

    /**
     * Очистить историю
     */
    clearHistory() {
        this.history = [];
    }

    /**
     * Включить логирование
     */
    enable() {
        this.settings.enabled = true;
    }

    /**
     * Выключить логирование
     */
    disable() {
        this.settings.enabled = false;
    }

    config(options = {}) {
        const { levels, enabledNamespaces, ...rest } = options;

        if (levels) {
            Object.assign(this.settings.levels, levels);
        }

        if (enabledNamespaces) {
            Object.assign(this.settings.enabledNamespaces, enabledNamespaces);
        }

        Object.assign(this.settings, rest);
    }

    enableAllNamespaces() {
        Object.keys(this.settings.enabledNamespaces).forEach((key) => {
            this.settings.enabledNamespaces[key] = true;
        });
    }

    disableAllNamespaces() {
        Object.keys(this.settings.enabledNamespaces).forEach((key) => {
            this.settings.enabledNamespaces[key] = false;
        });
    }

    enableNamespace(name) {
        this.settings.enabledNamespaces[name] = true;
    }

    disableNamespace(name) {
        this.settings.enabledNamespaces[name] = false;
    }

    enableLevel(level) {
        this.settings.levels[level] = true;
    }

    disableLevel(level) {
        this.settings.levels[level] = false;
    }

    getConfig() {
        return {
            enabled: this.settings.enabled,

            levels: {
                ...this.settings.levels,
            },

            enabledNamespaces: {
                ...this.settings.enabledNamespaces,
            },

            showTime: this.settings.showTime,

            showLevel: this.settings.showLevel,

            showNamespace: this.settings.showNamespace,

            maxHistory: this.settings.maxHistory,
        };
    }

    /**
     * Создать дочерний логгер
     *
     * Например:
     *
     * const apiLog = log.child('API');
     *
     * apiLog.info('Request');
     *
     */
    child(namespace) {
        return new Log({
            namespace: `${this.namespace}:${namespace}`,

            // передаем тот же объект
            settings: this.settings,
        });
    }
}

export default Log;
