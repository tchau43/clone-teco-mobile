export type TransferStatus = 'pending' | 'completed' | 'failed';

export type Transfer = {
  id: string;
  amount: number;
  method: string;
  status: TransferStatus;
  createdAt: string;
  estimatedCompletion: string;
  reference: string;
};
