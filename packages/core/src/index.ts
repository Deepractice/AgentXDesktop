import { createLogger, type Logger } from '@agentx/logger'

// Create core logger instance
const logger: Logger = createLogger({ name: 'agentx-core' })

export interface AgentXOptions {
  debug?: boolean
}

export class AgentX {
  private _options: AgentXOptions
  private _logger: Logger

  constructor(options: AgentXOptions = {}) {
    this._options = options
    this._logger = createLogger({
      name: 'agentx',
      level: options.debug ? 'debug' : 'info'
    })
  }

  public initialize(): void {
    this._logger.info('AgentX initialized')
  }

  public getVersion(): string {
    return '0.1.0'
  }

  public get options(): AgentXOptions {
    return this._options
  }
}

export function createAgentX(options?: AgentXOptions): AgentX {
  return new AgentX(options)
}

export { logger }
export default AgentX
