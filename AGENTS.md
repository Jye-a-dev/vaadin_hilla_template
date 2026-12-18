# Project Rules — Vaadin Hilla 25.4 Template

- Stack: Java 21 LTS, Spring Boot 4.2.1, Vaadin Hilla 25.4.0, React 19.3.1, TypeScript Strict, Tailwind CSS v4.
- Explicitly declare `com.vaadin:hilla-spring-boot-starter` and `com.vaadin:hilla-maven-plugin` in `pom.xml`.
- Keep `com.vaadin:vaadin-spring-boot-starter` declared alongside Hilla (it is `provided` scope in Hilla 25.4).
- Include `org.springframework.boot:spring-boot-starter-webmvc` (modularized in Spring Boot 4.x).
- Never use legacy `@Endpoint` (Hilla 1.x), Lit-only boilerplate, `javax.*`, or `tailwind.config.js`.
- Use `@BrowserCallable` on Spring services under `src/main/java/com/example/app/modules/<feature>/`.
- Enforce Jakarta Validation (`@NotBlank`, `@Email`, `@Valid`) and JSpecify (`@NullMarked`, `@Nullable`) on all RPC boundaries.
- Frontend lives in `src/main/frontend/` using file-based routing in `views/` with `export const config: ViewConfig`.
- Keep `views/` thin; put feature logic in `src/main/frontend/features/<feature>/` (`api/`, `components/`, `schemas/`, `services/`, `types/`).
- Import generated RPC clients from `Frontend/generated/*` only; never hand-edit generated files.
- Use `useSignal` (`@vaadin/hilla-react-signals`), `@vaadin/react-components`, `lucide-react`, `zod`, and `cn()` (`clsx` + `tailwind-merge`).
- Styling: Aura theme (`@StyleSheet(Aura.STYLESHEET)` + `@ColorScheme(ColorScheme.Value.LIGHT_DARK)`) and Tailwind CSS v4 (`@import 'tailwindcss';`).
- TypeScript: keep `"strict": true`, `@/*` path alias, zero `any`, and no deprecated `baseUrl`.
- Port policy: keep `PORT=5000`, `APP_URL=http://localhost:5000`, `API_BASE_URL=http://localhost:8000/api` in `.env` and `.env.example`.
- Never commit `.env` or secrets. Keep `vaadin.launch-browser=false` in `application.properties`.
- Use Maven Wrapper (`mvnw` / `mvnw.cmd`) via `npm` scripts (`scripts/maven-run.mjs`).

## Verification Workflow

1. `npm run type-check` — TypeScript strict check.
2. `npm run lint` — ESLint flat config check.
3. `npm run format:check` — Prettier + Spotless check.
4. `npm run build` — Production build (`-Pproduction clean package -DskipTests`).

## Git & Commits

- Follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).
- Husky runs `lint-staged` on pre-commit and `commitlint` on commit-msg.
