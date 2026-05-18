import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Alert } from 'react-native';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import TextField from '@/components/common/TextField';
import type { CustomerProfileFormData } from '@/features/kyc/schemas';

export const Step1Name: React.FC = () => {
  const { i18n } = useLingui();
  const {
    control,
    formState: { errors },
  } = useFormContext<CustomerProfileFormData>();

  return (
    <Box>
      <Controller
        control={control}
        name="lastName"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`Last name`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`Legal last name`)}
            error={errors.lastName?.message}
            autoCapitalize="words"
          />
        )}
      />
      <Controller
        control={control}
        name="firstName"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`First name`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`Legal first name`)}
            error={errors.firstName?.message}
            autoCapitalize="words"
          />
        )}
      />
      <Controller
        control={control}
        name="middleName"
        render={({ field: { onChange, value } }) => (
          <TextField
            label={i18n._(msg`Middle name`)}
            value={value || ''}
            onChangeText={onChange}
            placeholder={i18n._(msg`Middle name`)}
            error={errors.middleName?.message}
            autoCapitalize="words"
            isOptional
          />
        )}
      />
      <Button
        text={i18n._(msg`Use your ID card with NFC chip`)}
        variant="secondary"
        onPress={() =>
          Alert.alert(i18n._(msg`NFC`), i18n._(msg`NFC scanning coming soon!`))
        }
      />
    </Box>
  );
};
