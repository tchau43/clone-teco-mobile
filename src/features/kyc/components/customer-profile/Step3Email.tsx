import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Box } from '@/components/common/Layout';
import TextField from '@/components/common/TextField';
import type { CustomerProfileFormData } from '@/features/kyc/schemas';

export const Step3Email: React.FC = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<CustomerProfileFormData>();
  const { i18n } = useLingui();

  return (
    <Box>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`Email`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`phong@tekoinvest.com`)}
            error={errors.email?.message}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        )}
      />
    </Box>
  );
};
