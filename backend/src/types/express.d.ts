// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { User } from '../generated/prisma/client';
import { Address } from 'viem';

declare global {
  namespace Express {
    interface Request {
      address: Address;
      user: User;
    }
  }
}
