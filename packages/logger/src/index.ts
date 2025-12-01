import pino, { Logger, LoggerOptions } from 'pino'

export type LogLevel = 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal' | 'silent'

export interface LoggerConfig {
  level?: LogLevel
  name?: string
  pretty?: boolean
}

const defaultConfig: LoggerConfig = {
  level: 'info',
  name: 'agentx',
  pretty: process.env.NODE_ENV !== 'production'
}

function createLoggerOptions(config: LoggerConfig): LoggerOptions {
  const options: LoggerOptions = {
    level: config.level || defaultConfig.level,
    name: config.name || defaultConfig.name
  }

  if (config.pretty ?? defaultConfig.pretty) {
    options.transport = {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname'
      }
    }
  }

  return options
}

export function createLogger(config: LoggerConfig = {}): Logger {
  const mergedConfig = { ...defaultConfig, ...config }
  return pino(createLoggerOptions(mergedConfig))
}

// Default logger instance
export const logger = createLogger()

// Re-export pino types
export type { Logger } from 'pino'
export default logger
