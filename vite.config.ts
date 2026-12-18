import path from 'node:path';
import type { UserConfigFn } from 'vite';
import { overrideVaadinConfig } from './vite.generated';

const customConfig: UserConfigFn = () => ({
  // Tailwind CSS v4 (@tailwindcss/vite) is wired automatically by Vaadin 25.4
  // via `com.vaadin.experimental.tailwindCss=true` in vaadin-featureflags.properties.
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src/main/frontend'),
    },
  },
});

export default overrideVaadinConfig(customConfig);
