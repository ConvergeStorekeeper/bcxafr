// free signals: https://194-242-56-10.sslip.io/m/gh
import type { DataSourcesResponse } from './api'

export function findDataSource(
  sources: DataSourcesResponse | undefined,
  name: string | undefined,
) {
  if (!sources || !name) return undefined
  return sources.builtin.find(source => source.name === name)
    ?? sources.plugins.find(source => source.name === name)
    ?? sources.custom.find(source => source.name === name)
}
