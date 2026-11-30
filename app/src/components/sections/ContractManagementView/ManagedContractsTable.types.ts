// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ManagedContractReadModel } from '@/composables/contracts/readManagedContracts'
import type { User } from '@/types'

export interface ContractActionState {
  pendingActionCount: number
  canManage: boolean
  canTogglePause: boolean
  canReviewPendingActions: boolean
}

export type ManagedContractRow = ManagedContractReadModel

export interface ContractTableRow {
  contract: ManagedContractRow
  owner: User
  holdsValue: boolean
  actionState?: ContractActionState
}
