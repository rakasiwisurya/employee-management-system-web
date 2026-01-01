# Employee Management System Web

This is a **Next.js 13+** web application (using the **app directory**) for managing employees, with features such as:

- Authentication (login)
- Employee CRUD
- CSV import
- Virtual Table search, sorting, and pagination
- Responsive UI with **Ant Design** and custom components
- Unit and E2E testing with **Playwright**

---

## Table of Contents

- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Testing](#testing)
- [Folder Structure](#folder-structure)
- [Dependencies](#dependencies)

---

## Project Structure

This project uses the **app directory** introduced in Next.js 13:

```
client/
├─ app/
│  ├─ (pages)/
│  │  ├─ login/
│  │  │  ├─ page.tsx
│  │  │  └─ useLogin.ts
│  │  └─ dashboard/
│  │     ├─ page.tsx
│  │     └─ useDashboard.ts
│  │
│  ├─ (server)/
│  │  └─ cookie.ts
├─ components/
│  ├─ CButton/
│  ├─ Loading/
│  ├─ ModalConfirmation/
│  └─ Navbar/
├─ hooks/
│  └─ redux.ts
├─ libs/
│  ├─ api.ts
│  ├─ formatter.ts
│  ├─ notification.ts
│  ├─ requestApi.ts
│  ├─ time.ts
│  └─ webStorage.ts
├─ assets/
│  └─ data/
├─ redux/
│  ├─ app/
│  │  └─ store.ts
│  └─ features/
│     ├─ authSlice.ts
│     └─ employeeSlice.ts
├─ public/
│  └─ csv/
│     ├─ employees10.csv
│     └─ employees20k.csv
├─ e2e/
│  ├─ import-csv.spec.ts
│  ├─ login.spec.ts
│  └─ table.spec.ts
├─ package.json
├─ tsconfig.json
└─ next.config.js
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rakasiwisurya/employee-management-system-web.git
cd employee-management-system-web
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

> This installs Chromium, Firefox, and WebKit for E2E testing.

---

## Environment Variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_BASE_API_URL=http://localhost:4000
```

> Make sure to replace with your own API URL.

---

## Available Scripts

| Command            | Description                 |
| ------------------ | --------------------------- |
| `npm run dev`      | Run the development server  |
| `npm run build`    | Build production-ready app  |
| `npm run start`    | Start the production server |
| `npm run lint`     | Run ESLint for code quality |
| `npm run test:e2e` | Run Playwright E2E tests    |

---

## Testing

### Playwright E2E Tests

End-to-end tests simulate user interactions.

```bash
npm run test:e2e
```

- Includes login flow, CSV upload, table search, sorting, and pagination.
- Make sure to run `npx playwright install` at least once to download browsers.

---

## CSV Upload

- Place your CSV files in `public/csv/`.
- Playwright tests reference the file path like:

```ts
const filePath = path.resolve(__dirname, "../public/csv/employee10.csv");
await uploadInput.setInputFiles(filePath);
```

- UI supports progress bar display using Ant Design `Progress` component.

---

## Redux Setup

- Store: `redux/app/store.ts`
- Slices: `redux/features/authSlice.ts`, `redux/features/employeeSlice.ts`
- Hooks: `hooks/redux.ts`

---

## Folder Structure Notes

- `app/(pages)/` → group pages by feature
- `components/` → reusable components like buttons, modals, loading spinner
- `hooks/` → custom hooks (e.g., Redux hooks)
- `redux/features/` → slice files
- `public/csv/` → static CSV files for upload/testing
- `e2e/` → Playwright tests

---

## Dependencies

- `next` 15+
- `react` 18+
- `react-dom` 18+
- `@reduxjs/toolkit`
- `react-redux`
- `antd`
- `@ant-design/nextjs-registry`
- `@tanstack/react-table`
- `@tanstack/react-virtual`
- `react-icons`
- `axios`
- `playwright`

---

## Notes

- Always make sure the `.env` is correct before running the app.
- Use small CSV files for testing Playwright locally to avoid timeout.
- Virtualized table may need extra wait time in E2E tests for large datasets.
