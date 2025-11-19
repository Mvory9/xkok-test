import { Context } from "telegraf"

export const kokAliases: string[] = ["kok", "кок"];

export const kokCommand = async (context: Context) => {
    const isPlayedToday: boolean = true; // TODO: Получать реальные данные
    const kokLength: number = 123; // TODO: Получать реальные данные

    if (isPlayedToday) {
        const text =
            `[🍆] Вы уже играли сегодня... Длина Вашего кока - ${kokLength} см`;

        await context.reply(text);
    } else {
        const addToKok = 10; // // TODO: Сделать генератор случайных чисел от 1 до 10

        const text =
            `[🍆] Ваш кок увеличился на ${addToKok} см! Теперь длина Вашего кока - ${kokLength + addToKok} см`;

        await context.reply(text);
    }
}