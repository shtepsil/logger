// src/defaults.js
const defaults = {
    namespace: 'APP',

    enabled: true,

    maxHistory: 200,

    levels: {
        debug: true,

        info: true,

        warn: true,

        error: true,
    },

    enabledNamespaces: {},

    showTime: false,

    showLevel: false,

    showNamespace: true,

    formatter: null,
};

export default defaults;
