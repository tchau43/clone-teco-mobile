import { type I18n } from '@lingui/core';
import { msg } from '@lingui/core/macro';
import { z } from 'zod';

export const createNameSchema = (i18n: I18n) =>
  z.object({
    lastName: z
      .string()
      .min(1, i18n._(msg`Last name is required`))
      .min(2, i18n._(msg`Last name must be at least 2 characters`)),
    firstName: z
      .string()
      .min(1, i18n._(msg`First name is required`))
      .min(2, i18n._(msg`First name must be at least 2 characters`)),
    middleName: z
      .string()
      .optional()
      .refine(
        val => !val || val.trim().length === 0 || val.trim().length >= 2,
        i18n._(msg`Middle name must be at least 2 characters if provided`)
      ),
  });

export const createBirthdaySchema = (i18n: I18n) =>
  z
    .object({
      day: z
        .string()
        .min(1, i18n._(msg`Day is required`))
        .regex(/^\d+$/, i18n._(msg`Day must be a number`))
        .refine(
          val => {
            const num = parseInt(val);
            return num >= 1 && num <= 31;
          },
          i18n._(msg`Invalid day`)
        ),
      month: z
        .string()
        .min(1, i18n._(msg`Month is required`))
        .regex(/^\d+$/, i18n._(msg`Month must be a number`))
        .refine(
          val => {
            const num = parseInt(val);
            return num >= 1 && num <= 12;
          },
          i18n._(msg`Invalid month`)
        ),
      year: z
        .string()
        .min(1, i18n._(msg`Year is required`))
        .regex(/^\d+$/, i18n._(msg`Year must be a number`))
        .refine(
          val => {
            const num = parseInt(val);
            const currentYear = new Date().getFullYear();
            return num >= 1900 && num <= currentYear;
          },
          i18n._(msg`Invalid year`)
        ),
    })
    .refine(
      data => {
        const day = parseInt(data.day);
        const month = parseInt(data.month);
        const year = parseInt(data.year);
        const date = new Date(year, month - 1, day);
        return (
          date.getFullYear() === year &&
          date.getMonth() === month - 1 &&
          date.getDate() === day
        );
      },
      {
        message: i18n._(msg`Invalid date`),
        path: ['birthday'],
      }
    );

export const createEmailSchema = (i18n: I18n) =>
  z.object({
    email: z
      .string()
      .min(1, i18n._(msg`Email is required`))
      .email(i18n._(msg`Invalid email format`)),
  });

export const createAddressSchema = (i18n: I18n) =>
  z.object({
    streetAddress: z.string().min(1, i18n._(msg`Street address is required`)),
    unit: z.string().optional(),
  });

export const createCitizenshipSchema = (i18n: I18n) =>
  z.object({
    country: z.string().min(1, i18n._(msg`Country is required`)),
  });

export const createUsPersonSchema = (i18n: I18n) =>
  z.object({
    isUSPerson: z.boolean().default(false),
  });

export const createTaxIdSchema = (i18n: I18n) =>
  z.object({
    taxId: z.string().min(1, i18n._(msg`Tax ID is required`)),
  });

export const createCustomerProfileSchema = (i18n: I18n) =>
  z
    .object({
      lastName: z
        .string()
        .min(1, i18n._(msg`Last name is required`))
        .min(2, i18n._(msg`Last name must be at least 2 characters`)),
      firstName: z
        .string()
        .min(1, i18n._(msg`First name is required`))
        .min(2, i18n._(msg`First name must be at least 2 characters`)),
      middleName: z.string().optional(),
      day: z.string().min(1, i18n._(msg`Day is required`)),
      month: z.string().min(1, i18n._(msg`Month is required`)),
      year: z.string().min(1, i18n._(msg`Year is required`)),
      email: z
        .string()
        .min(1, i18n._(msg`Email is required`))
        .email(i18n._(msg`Invalid email format`)),
      streetAddress: z.string().min(1, i18n._(msg`Street address is required`)),
      unit: z.string().optional(),
      country: z.string().min(1, i18n._(msg`Country is required`)),
      taxId: z.string().optional(),
    })
    .superRefine((data, ctx) => {
      if (data.day && data.month && data.year) {
        const day = parseInt(data.day);
        const month = parseInt(data.month);
        const year = parseInt(data.year);

        if (isNaN(day) || day < 1 || day > 31) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n._(msg`Invalid day`),
            path: ['day'],
          });
        }
        if (isNaN(month) || month < 1 || month > 12) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n._(msg`Invalid month`),
            path: ['month'],
          });
        }
        if (isNaN(year) || year < 1900 || year > new Date().getFullYear()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n._(msg`Invalid year`),
            path: ['year'],
          });
        }

        if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
          const date = new Date(year, month - 1, day);
          const isValidDate =
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day;
          if (!isValidDate) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: i18n._(msg`Invalid date`),
              path: ['day'],
            });
          }
        }
      }
    })
    .superRefine((data, ctx) => {
      if (data.taxId && data.taxId.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: i18n._(msg`Tax ID is required`),
          path: ['taxId'],
        });
      }
    });

export type CustomerProfileFormData = z.infer<
  ReturnType<typeof createCustomerProfileSchema>
>;
