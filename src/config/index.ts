export interface IConfig {
    TELEGRAM_TOKEN: string;
}

const config: IConfig = {
    TELEGRAM_TOKEN: process.env.TELEGRAM_TOKEN!,
}

export default config;