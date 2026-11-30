// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Address } from 'viem'

export interface Action {
  id: number
  actionId: number
  targetAddress: Address
  description: string
  userAddress: Address
  isExecuted: boolean
  data: `0x${string}`
  teamId: number
  createdAt?: string
}

export interface ActionResponse {
  success: boolean
  data: Action[]
  total: number
}
