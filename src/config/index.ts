import "dotenv/config";

export interface IConfig {
    TELEGRAM_TOKEN: string;
}

const Config: IConfig = {
    TELEGRAM_TOKEN: process.env.TELEGRAM_TOKEN!,
}

export default Config;