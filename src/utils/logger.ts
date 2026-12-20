import { appEnv } from "@/config/env";

type LogLevel = "debug" | "info" | "warn" | "error";

const isProduction: boolean = appEnv.NODE_ENV === "production";

// Terminal me rangeen text. Production logs me plain text, taaki escape codes na dikhein
const colorize =
  (colorCode: number) =>
  (text: string): string =>
    isProduction ? text : `\x1b[${colorCode}m${text}\x1b[0m`;

export const logColors = {
  default: colorize(36), // cyan
  success: colorize(32), // green
  warning: colorize(33), // yellow
  error: colorize(31), // red
};

// message string bhi ho sakta hai ya object bhi (jaise { Error, Payload })
const writeLog = (
  level: LogLevel,
  message: unknown,
  ...meta: unknown[]
): void => {
  // debug logs sirf development me dikhenge
  if (level === "debug" && isProduction) {
    return;
  }

  const timestamp: string = new Date(
    performance.timeOrigin + performance.now(),
  ).toISOString();
  const prefix: string = `[${timestamp}] [${level.toUpperCase()}]`;

  if (typeof message === "string") {
    console[level](`${prefix} ${message}`, ...meta);
  } else {
    console[level](prefix, message, ...meta);
  }
};

export const logger = {
  debug: (message: unknown, ...meta: unknown[]): void =>
    writeLog("debug", message, ...meta),
  info: (message: unknown, ...meta: unknown[]): void =>
    writeLog("info", message, ...meta),
  warn: (message: unknown, ...meta: unknown[]): void =>
    writeLog("warn", message, ...meta),
  error: (message: unknown, ...meta: unknown[]): void =>
    writeLog("error", message, ...meta),
};
