import { TelegramBot } from "./telegram";

async function main(): Promise<void> {
    const bot = new TelegramBot();

    await bot.startPolling();
}

main();