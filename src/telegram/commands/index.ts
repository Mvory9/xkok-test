import { Context, Telegraf } from "telegraf";
import { messageHandler } from "./message";

const setupCommands = (bot: Telegraf<Context>)=> {
    bot.on("message", messageHandler);
}

export default setupCommands;