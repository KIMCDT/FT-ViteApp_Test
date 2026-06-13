import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your full name.').max(80),
  email: z.string().email('Enter a valid work email address.'),
  company: z.string().min(2, 'Company name is required.').max(120),
  role: z.string().max(120).optional(),
  interest: z.enum(['close-consolidation', 'fpa', 'treasury', 'tax', 'erp-transformation', 'epm', 'risk-controls', 'general'], {
    errorMap: () => ({ message: 'Pick an area of interest.' }),
  }),
  message: z.string().min(15, 'Add at least a sentence or two of context.').max(2000),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'You need to acknowledge this is a demo.' }),
  }),
});

export type ContactInput = z.infer<typeof contactSchema>;
