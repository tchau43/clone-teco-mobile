export type PaymentMethodType =
  | 'viet-qr'
  | 'wire-transfer'
  | 'bank-transfer'
  | 'card';

export type PaymentMethod = {
  id: PaymentMethodType;
  title: string;
  logoUrl?: string;
  processingFee: string;
  processingTime: string;
  accessibilityLabel?: string;
};
