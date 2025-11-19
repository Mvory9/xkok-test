export function getMoscowTime(): string {
    return new Date().toLocaleString('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour12: false,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}