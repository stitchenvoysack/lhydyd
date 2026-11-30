// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Address } from 'viem'
import type { MaybeRef } from 'vue'
import { erc20Abi } from 'viem'
import { useContractWritesV3 } from '@/composables/contracts/useContractWritesV3'

export function useERC20Approve(tokenAddress: MaybeRef<Address | undefined>) {
  return useContractWritesV3({
    contractAddress: tokenAddress,
    abi: erc20Abi,
    functionName: 'approve'
  })
}

export function useERC20Transfer(tokenAddress: MaybeRef<Address | undefined>) {
  return useContractWritesV3({
    contractAddress: tokenAddress,
    abi: erc20Abi,
    functionName: 'transfer'
  })
}
