import type { ViewConfig } from '@vaadin/hilla-file-router/types.js';
import { ExampleCard } from '@/features/example/components/ExampleCard';

export const config: ViewConfig = {
  title: 'Home — Vaadin Hilla Template',
};

export default function HomeView() {
  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Vaadin Hilla 25.4 Starter
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Spring Boot 4.2 + Java 21 LTS + React 19 + TypeScript Strict + Tailwind CSS v4
        </p>
      </div>
      <ExampleCard />
    </div>
  );
}
