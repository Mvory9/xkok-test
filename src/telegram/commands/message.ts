import { kokAliases, kokCommand } from "./kok.command";
import { Context } from "telegraf";

export const messageHandler = async (context: Context) => {
    const message: string = (context.message as any).text;
    if (!message) return;
    const lowerCaseMessage: string = message.toLowerCase();

    if (kokAliases.includes(lowerCaseMessage)) {
        await kokCommand(context);
        return;
    }
}