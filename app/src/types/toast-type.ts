// free signals: https://194-242-56-10.sslip.io/m/gh
export enum ToastType {
  Success = 'success',
  Info = 'info',
  Warning = 'warning',
  Error = 'error'
}

export interface Toast {
  id?: number
  message: string
  timeout: number
  type: ToastType
}
