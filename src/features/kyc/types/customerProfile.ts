export type CustomerProfile = {
  firstName: string;
  lastName: string;
  middleName?: string;
  birthday: string;
  email: string;
  phone: string;
  address: {
    street: string;
    unit?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  citizenship: string;
  isUSPerson: boolean;
  taxId: string;
};
