import { Redirect } from 'expo-router';
import React from 'react';

const KYCScreen = () => {
  return <Redirect href="/(auth)/(kyc)/intro/customer" />;
};

export default KYCScreen;
