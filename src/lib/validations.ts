import { z } from 'zod';

export const audienceOptions = [
  { value: 'candidate', label: 'Looking for a role' },
  { value: 'employer', label: 'Hiring talent' },
  { value: 'training', label: 'Interested in training' },
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(80),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .max(20)
    .optional()
    .or(z.literal(''))
    .refine((v) => !v || /^[\d\s()+-]{7,20}$/.test(v), 'Please enter a valid phone number.'),
  audience: z.enum(['candidate', 'employer', 'training'], {
    message: 'Please tell us which applies to you.',
  }),
  message: z
    .string()
    .trim()
    .min(20, 'A sentence or two about what you need helps us route this properly.')
    .max(2000),
  /** Honeypot. Real users never see it; bots fill it in. Parsed, then discarded. */
  website: z.string().max(200).optional().or(z.literal('')),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.'),
  /** Honeypot. Real users never see it; bots fill it in. Parsed, then discarded. */
  website: z.string().max(200).optional().or(z.literal('')),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;
