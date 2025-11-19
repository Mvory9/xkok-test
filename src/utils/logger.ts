import { getMoscowTime } from "./time";

export enum ExitStatusesEnum {
    SUCCESS,
    ERROR,
    CRITICAL_ERROR
}

export class Logger {
    public static info(message: string) {
        const date: string = getMoscowTime();

        console.log(`[INFO] ${date}: ${message}`);
    }

    public static error(message: string, exitStatus?: ExitStatusesEnum) {
        const date: string = getMoscowTime();

        console.error(`[ERROR] ${date}: ${message}`);

        if (exitStatus) process.exit(exitStatus);
    }
}