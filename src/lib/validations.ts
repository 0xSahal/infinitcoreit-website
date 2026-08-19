import { z } from 'zod';

/**
 * The site sells to companies (v2 decision D-016), so the enquiry types are
 * the two pillars plus training delivered to a client's own team. There is no
 * candidate option: candidates reach us through /talent-network, not here.
 *
 * `hiring` matches the ?enquiry=hiring parameter the Talent CTA carries.
 */
export const audienceOptions = [
  { value: 'project', label: 'A project to build' },
  { value: 'hiring', label: 'Engineers to hire' },
  { value: 'upskilling', label: 'Training for our team' },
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
  audience: z.enum(['project', 'hiring', 'upskilling'], {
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
