import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { homedir } from 'os'
import { join } from 'path'

export interface AppConfig {
  theme?: 'light' | 'dark' | 'system'
  language?: string
  autoLaunch?: boolean
  [key: string]: unknown
}

const CONFIG_DIR = join(homedir(), '.agentx')
const CONFIG_FILE = join(CONFIG_DIR, 'config.json')

function ensureConfigDir(): void {
  if (!existsSync(CONFIG_DIR)) {
    mkdirSync(CONFIG_DIR, { recursive: true })
  }
}

export function getConfigPath(): string {
  return CONFIG_FILE
}

export function getConfigDir(): string {
  return CONFIG_DIR
}

export function loadConfig(): AppConfig {
  ensureConfigDir()

  if (!existsSync(CONFIG_FILE)) {
    return {}
  }

  try {
    const content = readFileSync(CONFIG_FILE, 'utf-8')
    return JSON.parse(content) as AppConfig
  } catch {
    return {}
  }
}

export function saveConfig(config: AppConfig): void {
  ensureConfigDir()
  writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf-8')
}

export function getConfigValue<T>(key: string, defaultValue?: T): T | undefined {
  const config = loadConfig()
  return (config[key] as T) ?? defaultValue
}

export function setConfigValue<T>(key: string, value: T): void {
  const config = loadConfig()
  config[key] = value
  saveConfig(config)
}

export { CONFIG_DIR, CONFIG_FILE }
