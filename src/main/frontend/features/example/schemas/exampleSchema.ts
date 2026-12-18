import { z } from 'zod';

export const greetingRequestSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(80, 'Name must be at most 80 characters'),
  email: z.string().trim().email('Email must be valid'),
  notes: z.string().trim().max(240, 'Notes must be at most 240 characters').optional(),
});

export type ValidatedGreetingRequest = z.infer<typeof greetingRequestSchema>;
