# @shtepsil/logger

Лёгкий и удобный JavaScript логгер с поддержкой namespace, динамических методов, фильтрации логов и кастомного форматирования.

Создан для удобной работы в:

- React
- React Native
- Next.js
- Node.js

## Особенности

✅ Простое API

```js
log.info('Application started');
```

✅ Динамические namespace:

```js
log.socket('Connected');

log.api('Request');

log.mapMove('Camera moved');
```

✅ Не нужно создавать методы заранее

Любой вызов автоматически становится namespace.

✅ Включение / отключение отдельных логов

```js
enabledNamespaces: {
    socket: true,
    api: false,
}
```

✅ Поддержка уровней:

- debug
- info
- warn
- error

✅ История логов

✅ Динамическая настройка во время работы

✅ Кастомный formatter

---

# Установка

```bash
npm install @shtepsil/logger
```

или:

```bash
yarn add @shtepsil/logger
```

---

# Быстрый старт

```js
import { createLogger } from '@shtepsil/logger';


const log = createLogger();


log.info('Application started');

log.error('Something went wrong');
```

Вывод:

```
[APP] Application started
[APP] Something went wrong
```

---

# Namespace логирование

Главная особенность библиотеки.

Вместо создания множества методов:

```js
logger.logSocketConnected()
logger.logApiRequest()
logger.logMapMovement()
```

можно писать:

```js
log.socket('Connected');

log.api('Request started');

log.mapMove('Camera changed');
```

Вывод:

```
[socket] Connected

[api] Request started

[mapMove] Camera changed
```

Любой неизвестный метод автоматически становится namespace.

---

# Настройка namespace фильтров

Можно включать и выключать любые группы логов.

```js
import { createLogger } from '@shtepsil/logger';


const log = createLogger({

    enabledNamespaces: {

        socket: true,

        api: false,

        gps: true,

        mapMove: false,

    },

});
```

Теперь:

```js
log.socket('Connected');
```

покажет:

```
[socket] Connected
```

А:

```js
log.api('Request');
```

будет скрыт.

---

# Уровни логирования

Поддерживаются:

```js
debug()
info()
warn()
error()
```

Пример:

```js
log.debug('Debug data');

log.info('Information');

log.warn('Warning');

log.error('Error');
```

---

# Настройка уровней

```js
const log = createLogger({

    levels: {

        debug: false,

        info: true,

        warn: true,

        error: true,

    },

});
```

---

# Дочерние логгеры

Можно создавать отдельные логгеры:

```js
const apiLog = log.child('api');


apiLog.info('Request started');
```

Результат:

```
[api] Request started
```

---

# Вложенные namespace

Можно строить структуру:

```js
log.socket.connect('Connected');

log.api.response('Response received');
```

Результат:

```
[socket:connect] Connected

[api:response] Response received
```

---

# Настройка вывода

По умолчанию:

```
[namespace] message
```

Можно включить дополнительную информацию:

```js
const log = createLogger({

    showTime: true,

    showLevel: true,

    showNamespace: true,

});
```

Результат:

```
21:30:10 [socket] INFO Connected
```

---

# Кастомный formatter

Можно полностью изменить вывод.

```js
const log = createLogger({

    formatter(payload){

        return `
            ${payload.namespace}
            ${payload.args.join(' ')}
        `;

    }

});
```

---

# Управление во время работы

Можно менять настройки динамически:

## Выключить логгер

```js
log.disable();
```

Включить:

```js
log.enable();
```

---

## Управление namespace

Выключить:

```js
log.disableNamespace('socket');
```

Включить:

```js
log.enableNamespace('socket');
```

---

## Управление уровнями

Выключить:

```js
log.disableLevel('debug');
```

Включить:

```js
log.enableLevel('debug');
```

---

# История логов

Логгер сохраняет последние сообщения.

Получить:

```js
const history = log.getHistory();
```

Очистить:

```js
log.clearHistory();
```

---

# Использование в Next.js

Создайте:

```
src/lib/logger.js
```

```js
import { createLogger } from '@shtepsil/logger';


const log = createLogger({

    enabledNamespaces: {

        api: true,

        socket: true,

        database: true,

    },

    showTime: true,

    showLevel: true,

});


export default log;
```

Использование:

```js
import log from '@/lib/logger';


log.api('Loading orders');

log.socket('Connected');
```

---

# Использование в React Native

Создайте:

```
src/utils/logger.js
```

```js
import { createLogger } from '@shtepsil/logger';


export default createLogger({

    enabledNamespaces: {

        gps: true,

        socket: true,

        map: true,

    },

});
```

Использование:

```js
import log from './utils/logger';


log.gps('Location updated');

log.map('Camera moved');

log.socket('Connected');
```

---

# API

## createLogger(options)

Создаёт новый логгер.

Опции:

```js
{
    enabled: true,

    levels: {},

    enabledNamespaces: {},

    showTime: false,

    showLevel: false,

    showNamespace: true,

    formatter: null
}
```

---

# Методы

| Метод          | Описание           |
| -------------- | ------------------ |
| info()         | Информационный лог |
| debug()        | Отладочный лог     |
| warn()         | Предупреждение     |
| error()        | Ошибка             |
| child()        | Создать namespace  |
| enable()       | Включить           |
| disable()      | Выключить          |
| getHistory()   | Получить историю   |
| clearHistory() | Очистить историю   |

---

# Почему @shtepsil/logger?

Большинство логгеров требуют заранее создавать категории:

```js
logger.category('api')
logger.category('socket')
```

Здесь достаточно:

```js
log.api()
log.socket()
log.anyName()
```

Любое событие приложения может стать namespace.

---

# License

MIT
