export type Role = {
  id: string;
  name: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  permissionIds?: string[];
  deletedAt?: string | null | Date;
};

export type KycStatus = 'incomplete' | 'pending' | 'approved' | 'rejected';

export type User = {
  id: string;
  email?: string | null;
  phone?: string | null;
  status?: string;
  provider?: string;
  socialId?: string | null;
  verifiedAt?: string | null;
  isVerified?: boolean;
  isActive?: boolean;
  roles?: Role[];
  role?: Role | null;
  kycStatus?: KycStatus | null;
  firstName?: string | null;
  lastName?: string | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  deletedAt?: string | null | Date;
};
