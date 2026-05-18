import { type I18n } from '@lingui/core';
import { msg } from '@lingui/core/macro';

import type { ValidationError, ValidationState } from '../types';

export const createValidationError = (
  field: string,
  message: string
): ValidationError => ({
  field,
  message,
});

export const createValidationState = (
  isValid: boolean,
  errors: ValidationError[] = []
): ValidationState => ({
  isValid,
  errors,
});

export const validateName = (
  i18n: I18n,
  lastName: string,
  firstName: string,
  middleName?: string
): ValidationState => {
  const errors: ValidationError[] = [];

  if (!lastName?.trim()) {
    errors.push(
      createValidationError('lastName', i18n._(msg`Last name is required`))
    );
  } else if (lastName.trim().length < 2) {
    errors.push(
      createValidationError(
        'lastName',
        i18n._(msg`Last name must be at least 2 characters`)
      )
    );
  }

  if (!firstName?.trim()) {
    errors.push(
      createValidationError('firstName', i18n._(msg`First name is required`))
    );
  } else if (firstName.trim().length < 2) {
    errors.push(
      createValidationError(
        'firstName',
        i18n._(msg`First name must be at least 2 characters`)
      )
    );
  }

  if (
    middleName &&
    middleName.trim().length > 0 &&
    middleName.trim().length < 2
  ) {
    errors.push(
      createValidationError(
        'middleName',
        i18n._(msg`Middle name must be at least 2 characters`)
      )
    );
  }

  return createValidationState(errors.length === 0, errors);
};

export const validateBirthday = (
  i18n: I18n,
  day: string,
  month: string,
  year: string
): ValidationState => {
  const errors: ValidationError[] = [];

  if (!day || !month || !year) {
    errors.push(
      createValidationError('birthday', i18n._(msg`Complete date is required`))
    );
    return createValidationState(false, errors);
  }

  const dayNum = parseInt(day);
  const monthNum = parseInt(month);
  const yearNum = parseInt(year);

  if (isNaN(dayNum) || dayNum < 1 || dayNum > 31) {
    errors.push(createValidationError('day', i18n._(msg`Invalid day`)));
  }

  if (isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
    errors.push(createValidationError('month', i18n._(msg`Invalid month`)));
  }

  const currentYear = new Date().getFullYear();
  if (isNaN(yearNum) || yearNum < 1900 || yearNum > currentYear) {
    errors.push(createValidationError('year', i18n._(msg`Invalid year`)));
  }

  const date = new Date(yearNum, monthNum - 1, dayNum);
  if (
    date.getFullYear() !== yearNum ||
    date.getMonth() !== monthNum - 1 ||
    date.getDate() !== dayNum
  ) {
    errors.push(createValidationError('birthday', i18n._(msg`Invalid date`)));
  }

  const age = currentYear - yearNum;
  if (age < 18) {
    errors.push(
      createValidationError(
        'birthday',
        i18n._(msg`You must be 18 years or older`)
      )
    );
  }

  return createValidationState(errors.length === 0, errors);
};

export const validateEmail = (i18n: I18n, email: string): ValidationState => {
  const errors: ValidationError[] = [];

  if (!email?.trim()) {
    errors.push(createValidationError('email', i18n._(msg`Email is required`)));
    return createValidationState(false, errors);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    errors.push(
      createValidationError('email', i18n._(msg`Invalid email format`))
    );
  }

  return createValidationState(errors.length === 0, errors);
};

export const validateAddress = (
  i18n: I18n,
  streetAddress: string,
  city: string,
  state: string,
  postalCode: string,
  unit?: string
): ValidationState => {
  const errors: ValidationError[] = [];

  if (!streetAddress?.trim()) {
    errors.push(
      createValidationError(
        'streetAddress',
        i18n._(msg`Street address is required`)
      )
    );
  }

  if (!city?.trim()) {
    errors.push(createValidationError('city', i18n._(msg`City is required`)));
  }

  if (!state?.trim()) {
    errors.push(createValidationError('state', i18n._(msg`State is required`)));
  }

  if (!postalCode?.trim()) {
    errors.push(
      createValidationError('postalCode', i18n._(msg`Postal code is required`))
    );
  }

  return createValidationState(errors.length === 0, errors);
};

export const validateCitizenship = (
  i18n: I18n,
  country: string
): ValidationState => {
  const errors: ValidationError[] = [];

  if (!country?.trim()) {
    errors.push(
      createValidationError('country', i18n._(msg`Country is required`))
    );
  }

  return createValidationState(errors.length === 0, errors);
};
