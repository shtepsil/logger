// src\time.js
function pad(value) {
    return String(value).padStart(2, '0');
}

/**
 * Возвращает текущее время
 *
 * Формат:
 *
 * 12:45:03
 */
export function getTime(date = new Date()) {
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());

    return `${hours}:${minutes}:${seconds}`;
}

/**
 * Возвращает дату + время
 *
 * Формат:
 *
 * 17.07.2026 12:45:03
 */
export function getDateTime(date = new Date()) {
    const day = pad(date.getDate());
    const month = pad(date.getMonth() + 1);
    const year = date.getFullYear();

    return `${day}.${month}.${year} ${getTime(date)}`;
}

/**
 * ISO формат
 *
 * Например:
 *
 * 2026-07-17T12:45:03.123Z
 */
export function getISOString(date = new Date()) {
    return date.toISOString();
}

/**
 * Timestamp в миллисекундах
 */
export function getTimestamp(date = new Date()) {
    return date.getTime();
}
