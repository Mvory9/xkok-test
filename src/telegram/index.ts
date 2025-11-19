import { Context, Telegraf } from "telegraf";
import { Logger } from "../utils/logger";
import setupCommands from "./commands";
import Config from "../config";

export class TelegramBot {
    private bot: Telegraf<Context>;

    constructor() {
        this.bot = new Telegraf<Context>(Config.TELEGRAM_TOKEN);

        this.setupCommands();
    }

    private setupCommands(): void {
        setupCommands(this.bot);
    }

    public async startPolling(): Promise<void> {
        try {
            await this.bot.launch(() => Logger.info(`Телеграм бот успешно запущен`));
        } catch (error) {
            Logger.error(`Ошибка при запуске телеграм бота: ${error}`, 1);
        }
    }
}