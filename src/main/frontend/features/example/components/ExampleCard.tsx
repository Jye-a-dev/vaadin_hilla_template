import { useEffect } from 'react';
import { useSignal } from '@vaadin/hilla-react-signals';
import { Button } from '@vaadin/react-components/Button.js';
import { TextField } from '@vaadin/react-components/TextField.js';
import { EmailField } from '@vaadin/react-components/EmailField.js';
import { CheckCircle2, Send, Sparkles } from 'lucide-react';
import {
  loadExampleItems,
  submitValidatedGreeting,
} from '@/features/example/services/exampleService';
import type { ExampleItem } from '@/features/example/types/example.types';
import { cn } from '@/utils/cn';

export function ExampleCard() {
  const name = useSignal('');
  const email = useSignal('');
  const notes = useSignal('');
  const error = useSignal<string | null>(null);
  const submitting = useSignal(false);
  const items = useSignal<ExampleItem[]>([]);

  useEffect(() => {
    void loadExampleItems()
      .then((data) => {
        items.value = data;
      })
      .catch((err: unknown) => {
        error.value = err instanceof Error ? err.message : 'Failed to load items';
      });
  }, [error, items]);

  const handleSubmit = async () => {
    error.value = null;
    submitting.value = true;
    try {
      const result = await submitValidatedGreeting({
        name: name.value,
        email: email.value,
        notes: notes.value,
      });
      if (result.error) {
        error.value = result.error;
        return;
      }
      if (result.item) {
        items.value = [result.item, ...items.value];
        name.value = '';
        email.value = '';
        notes.value = '';
      }
    } finally {
      submitting.value = false;
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mb-5 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Type-safe RPC Demo
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              React 19 + Vaadin Signals + Zod + Jakarta Validation
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <TextField
            label="Name"
            placeholder="Ada Lovelace"
            required
            value={name.value}
            onValueChanged={(e) => {
              name.value = e.detail.value;
            }}
          />
          <EmailField
            label="Email"
            placeholder="ada@example.com"
            required
            value={email.value}
            onValueChanged={(e) => {
              email.value = e.detail.value;
            }}
          />
        </div>

        <div className="mt-3">
          <TextField
            label="Notes (optional)"
            placeholder="Hello from Hilla 25.4"
            className="w-full"
            value={notes.value}
            onValueChanged={(e) => {
              notes.value = e.detail.value;
            }}
          />
        </div>

        {error.value && (
          <p
            role="alert"
            className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
          >
            {error.value}
          </p>
        )}

        <div className="mt-5 flex justify-end">
          <Button
            theme="primary"
            disabled={submitting.value}
            onClick={() => {
              void handleSubmit();
            }}
          >
            <Send className="mr-1.5 h-4 w-4" slot="prefix" />
            {submitting.value ? 'Sending…' : 'Send Greeting'}
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
          Recent Greetings ({items.value.length})
        </h3>
        {items.value.map((item) => (
          <article
            key={item.id}
            className={cn(
              'flex items-start justify-between gap-4 rounded-xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/60',
            )}
          >
            <div className="min-w-0">
              <p className="font-medium text-slate-900 dark:text-slate-100">{item.message}</p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {item.name} · {item.email}
              </p>
              {item.notes && (
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{item.notes}</p>
              )}
            </div>
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
          </article>
        ))}
      </div>
    </section>
  );
}
