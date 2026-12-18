import { createGreeting, fetchExamples } from '@/features/example/api/exampleApi';
import { greetingRequestSchema } from '@/features/example/schemas/exampleSchema';
import type { ExampleItem, GreetingFormValues } from '@/features/example/types/example.types';

export async function loadExampleItems(): Promise<ExampleItem[]> {
  return fetchExamples();
}

export async function submitValidatedGreeting(values: GreetingFormValues): Promise<{
  item?: ExampleItem;
  error?: string;
}> {
  const parsed = greetingRequestSchema.safeParse({
    name: values.name,
    email: values.email,
    notes: values.notes?.trim() ? values.notes : undefined,
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? 'Invalid input',
    };
  }

  try {
    const item = await createGreeting({
      name: parsed.data.name,
      email: parsed.data.email,
      notes: parsed.data.notes,
    });
    return { item };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Request failed',
    };
  }
}
