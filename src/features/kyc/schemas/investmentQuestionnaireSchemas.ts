import { type I18n } from '@lingui/core';
import { msg } from '@lingui/core/macro';
import { z } from 'zod';

export const createInvestmentValueSchema = (i18n: I18n) =>
  z.object({
    investmentValue: z
      .string()
      .min(1, i18n._(msg`Please select an investment value range`)),
  });

export const createMoneySourceSchema = (i18n: I18n) =>
  z.object({
    moneySource: z.string().min(1, i18n._(msg`Please select a money source`)),
  });

export const createEmploymentStatusSchema = (i18n: I18n) =>
  z.object({
    employmentStatus: z
      .string()
      .min(1, i18n._(msg`Please select an employment status`)),
  });

export const createEmploymentDetailsSchema = (i18n: I18n) =>
  z.object({
    companyName: z.string().optional(),
    companyAddress: z.string().optional(),
    jobTitle: z.string().optional(),
  });

export const createInvestmentQuestionnaireSchema = (i18n: I18n) =>
  z
    .object({
      investmentValue: z
        .string()
        .min(1, i18n._(msg`Please select an investment value range`)),
      moneySource: z.string().min(1, i18n._(msg`Please select a money source`)),
      employmentStatus: z
        .string()
        .min(1, i18n._(msg`Please select an employment status`)),
      companyName: z.string().optional(),
      companyAddress: z.string().optional(),
      jobTitle: z.string().optional(),
      politicallyExposed: z.boolean().optional(),
    })
    .superRefine((data, ctx) => {
      if (
        data.employmentStatus === 'employed' ||
        data.employmentStatus === 'self-employed'
      ) {
        if (!data.companyName || data.companyName.trim().length === 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n._(msg`Company name is required`),
            path: ['companyName'],
          });
        } else if (data.companyName.trim().length < 2) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n._(msg`Company name must be at least 2 characters`),
            path: ['companyName'],
          });
        }

        if (!data.companyAddress || data.companyAddress.trim().length === 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n._(msg`Company address is required`),
            path: ['companyAddress'],
          });
        } else if (data.companyAddress.trim().length < 2) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n._(msg`Company address must be at least 2 characters`),
            path: ['companyAddress'],
          });
        }

        if (!data.jobTitle || data.jobTitle.trim().length === 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n._(msg`Job title is required`),
            path: ['jobTitle'],
          });
        } else if (data.jobTitle.trim().length < 2) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: i18n._(msg`Job title must be at least 2 characters`),
            path: ['jobTitle'],
          });
        }
      }
    });

export type InvestmentQuestionnaireFormData = z.infer<
  ReturnType<typeof createInvestmentQuestionnaireSchema>
>;
