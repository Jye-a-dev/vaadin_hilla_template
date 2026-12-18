# Vaadin Hilla 25.4 Template

Template full-stack hiện đại sử dụng **Vaadin Hilla 25.4.0**, **React 19**, **TypeScript Strict**, **Tailwind CSS v4**, **Java 21 LTS** và **Spring Boot 4.2.1** với Maven Wrapper.

## Phiên bản chính

- **Backend**: Java `21` LTS, Spring Boot `4.2.1`, Vaadin Hilla `25.4.0` (`hilla-spring-boot-starter`, `vaadin-spring-boot-starter`, `hilla-maven-plugin`), `dotenv-java` `3.3.0`, Spotless `3.12.0`
- **Frontend**: React `19.3.1`, TypeScript `5.9.3` (strict), Tailwind CSS `4.3.5` + `@tailwindcss/vite` `4.3.5`, Zod `4.6.7`, `lucide-react` `1.94.0`, `clsx` `2.1.1`, `tailwind-merge` `3.7.3`
- **Tooling**: ESLint `10.17.0`, Prettier `3.10.3` + `prettier-plugin-tailwindcss` `0.8.1`, Husky `9.1.7`, `lint-staged` `17.7.0`, Commitlint `21.3.0`

## Yêu cầu hệ thống

- Java **21 LTS** (OpenJDK/Temurin)
- Node.js **>= 22** (xem `.nvmrc`)
- Không cần cài Maven toàn cục — dự án tích hợp sẵn Maven Wrapper (`mvnw`, `mvnw.cmd`).

## Khởi động nhanh (Quick Start)

```bash
# 1. Cài đặt dependencies frontend
npm install

# 2. Chạy server development (tự động đọc .env, mặc định cổng 5000)
npm run dev

# 3. Build production
npm run build
```

Truy cập ứng dụng tại `http://localhost:5000`.

## Biến môi trường (`.env`)

Sao chép `.env.example` sang `.env` (nếu chưa có). File `.env` được bỏ qua trong git.

| Biến | Mặc định | Mô tả |
| :--- | :--- | :--- |
| `PORT` | `5000` | Cổng chạy Spring Boot (`server.port=${PORT:5000}`) |
| `APP_URL` | `http://localhost:5000` | URL gốc của ứng dụng |
| `API_BASE_URL` | `http://localhost:8000/api` | URL API backend bên ngoài (nếu dùng) |

> Có thể ghi đè cổng tạm thời khi chạy mà không sửa `.env`, ví dụ trên PowerShell: `$env:PORT='5002'; npm run dev`.

## Cấu trúc thư mục

```text
vaadin_hilla_template/
├── .github/pull_request_template.md
├── .husky/
├── .mvn/wrapper/
├── .vscode/
├── scripts/maven-run.mjs
├── src/main/
│   ├── frontend/
│   │   ├── features/example/
│   │   │   ├── api/            # Gọi RPC từ Frontend/generated/*
│   │   │   ├── components/     # UI component sử dụng Signals & Vaadin React Components
│   │   │   ├── schemas/        # Zod validation schemas
│   │   │   ├── services/       # Business logic & error handling
│   │   │   └── types/          # TypeScript interfaces
│   │   ├── styles/index.css    # @import 'tailwindcss';
│   │   ├── utils/cn.ts         # clsx + tailwind-merge
│   │   └── views/              # File-based routes (@layout.tsx, @index.tsx)
│   ├── java/com/example/app/
│   │   ├── Application.java    # AppShellConfigurator + Aura + ColorScheme + dotenv
│   │   └── modules/example/    # @BrowserCallable, DTO, JSpecify, Jakarta Validation
│   └── resources/
│       ├── application.properties
│       └── vaadin-featureflags.properties
├── AGENTS.md
├── CLAUDE.md
├── commitlint.config.mjs
├── eslint.config.mjs
├── package.json
├── pom.xml
├── tsconfig.json
└── vite.config.ts
```

## Scripts (`package.json`)

- `npm run dev`: Chạy `spring-boot:run` qua `scripts/maven-run.mjs` (nạp `.env`).
- `npm run build`: Build production (`-Pproduction clean package -DskipTests`).
- `npm run preview`: Chạy ứng dụng với profile `production`.
- `npm run type-check`: Kiểm tra kiểu TypeScript (`tsc --noEmit`).
- `npm run lint`: Chạy ESLint trên `src/main/frontend/**/*.{ts,tsx}`.
- `npm run format`: Định dạng frontend (Prettier) và Java (Spotless).
- `npm run format:check`: Kiểm tra định dạng frontend và Java.

## Conventional Commits

Dự án sử dụng Husky + Commitlint (`@commitlint/config-conventional`). Định dạng commit:

```text
<type>(<scope>): <subject>
```

Ví dụ: `feat(example): add greeting validation`, `fix(rpc): handle empty notes`, `chore: update dependencies`.
