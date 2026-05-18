import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Box } from '@/components/common/Layout';
import TextField from '@/components/common/TextField';
import type { CustomerProfileFormData } from '@/features/kyc/schemas';

export const Step7TaxId: React.FC = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<CustomerProfileFormData>();
  const { i18n } = useLingui();

  return (
    <Box>
      <Controller
        control={control}
        name="taxId"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`What is your Tax ID?`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`Enter your Tax ID`)}
            error={errors.taxId?.message}
            autoCapitalize="characters"
          />
        )}
      />
    </Box>
  );
};
