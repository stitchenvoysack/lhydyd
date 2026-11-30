// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { vi } from 'vitest'

export const mockLog = {
  error: vi.fn(),
  warn: vi.fn(),
  info: vi.fn(),
  debug: vi.fn()
}

export const resetUtilsMocks = () => {
  mockLog.error.mockClear()
  mockLog.warn.mockClear()
  mockLog.info.mockClear()
  mockLog.debug.mockClear()
}
