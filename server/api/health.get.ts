import type { HealthStatus } from '~~/shared/types/health'
// AI modified: the production bundle already declares a process binding.
import { uptime } from 'node:process'

export default defineEventHandler((): HealthStatus => ({
  status: 'ok',
  uptime: Math.floor(uptime()),
  timestamp: new Date().toISOString(),
}))
