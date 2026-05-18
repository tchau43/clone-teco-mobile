import { type I18n } from '@lingui/core';
import { msg } from '@lingui/core/macro';
import { z } from 'zod';

const DIGITS_ONLY_REGEX = /^\d+$/;

export const createLoginSchema = (i18n: I18n) =>
  z.object({
    email: z
      .string({
        required_error: i18n._(msg`Email is required`),
      })
      .min(1, i18n._(msg`Email is required`))
      .email(i18n._(msg`Invalid email format`))
      .transform(val => val.toLowerCase()),
    password: z
      .string({
        required_error: i18n._(msg`Password is required`),
      })
      .min(6, i18n._(msg`Password must be at least 6 characters`)),
  });

export const createRegisterSchema = (i18n: I18n) =>
  z
    .object({
      email: z
        .string({
          required_error: i18n._(msg`Email is required`),
        })
        .min(1, i18n._(msg`Email is required`))
        .email(i18n._(msg`Invalid email format`))
        .transform(val => val.toLowerCase()),
      password: z
        .string({
          required_error: i18n._(msg`Password is required`),
        })
        .min(6, i18n._(msg`Password must be at least 6 characters`)),
      confirmPassword: z
        .string({
          required_error: i18n._(msg`Please confirm your password`),
        })
        .min(1, i18n._(msg`Please confirm your password`)),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
    })
    .refine(data => data.password === data.confirmPassword, {
      message: i18n._(msg`Passwords must match`),
      path: ['confirmPassword'],
    });

export const createResetPasswordSchema = (i18n: I18n) =>
  z
    .object({
      password: z
        .string({
          required_error: i18n._(msg`Password is required`),
        })
        .min(6, i18n._(msg`Password must be at least 6 characters`)),
      confirmPassword: z
        .string({
          required_error: i18n._(msg`Please confirm your password`),
        })
        .min(1, i18n._(msg`Please confirm your password`)),
    })
    .refine(data => data.password === data.confirmPassword, {
      message: i18n._(msg`Passwords must match`),
      path: ['confirmPassword'],
    });

export type LoginInput = z.infer<ReturnType<typeof createLoginSchema>>;
export type RegisterInput = z.infer<ReturnType<typeof createRegisterSchema>>;
export type ResetPasswordInput = z.infer<
  ReturnType<typeof createResetPasswordSchema>
>;

export const createPhoneRegisterSchema = (i18n: I18n) =>
  z.object({
    phoneNumber: z
      .string({
        required_error: i18n._(msg`Phone number is required`),
      })
      .min(10, i18n._(msg`Phone number must be at least 10 digits`))
      .max(15, i18n._(msg`Phone number is too long`))
      .regex(
        DIGITS_ONLY_REGEX,
        i18n._(msg`Phone number must contain only digits`)
      ),
    countryCode: z
      .string({
        required_error: i18n._(msg`Country code is required`),
      })
      .min(2, i18n._(msg`Invalid country code`)),
  });

export type PhoneRegisterInput = z.infer<
  ReturnType<typeof createPhoneRegisterSchema>
>;

export const createVerifyOtpSchema = (i18n: I18n) =>
  z.object({
    otp: z
      .string({
        required_error: i18n._(msg`OTP code is required`),
      })
      .length(6, i18n._(msg`OTP code must be 6 digits`))
      .regex(DIGITS_ONLY_REGEX, i18n._(msg`OTP code must contain only digits`)),
    phoneNumber: z.string().min(1, i18n._(msg`Phone number is required`)),
    sessionId: z.string().min(1, i18n._(msg`Session ID is required`)),
  });

export type VerifyOtpInput = z.infer<ReturnType<typeof createVerifyOtpSchema>>;

export const createPinSchema = (i18n: I18n) =>
  z
    .object({
      pin: z
        .string({
          required_error: i18n._(msg`PIN is required`),
        })
        .length(6, i18n._(msg`PIN must be 6 digits`))
        .regex(DIGITS_ONLY_REGEX, i18n._(msg`PIN must contain only digits`)),
      confirmPin: z
        .string({
          required_error: i18n._(msg`Please confirm your PIN`),
        })
        .min(1, i18n._(msg`Please confirm your PIN`)),
    })
    .refine(data => data.pin === data.confirmPin, {
      message: i18n._(msg`PINs must match`),
      path: ['confirmPin'],
    });

export type CreatePinInput = z.infer<ReturnType<typeof createPinSchema>>;
