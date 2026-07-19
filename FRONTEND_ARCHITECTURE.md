# Arbor (The VC Brain) - Frontend Architecture

This document provides a detailed overview of the frontend architecture for **The VC Brain** (Arbor desktop shell) to assist backend developers in integration, API design, and feature development.

## 1. Tech Stack
- **Framework**: React 19 + Vite
- **Routing**: `react-router-dom` (using `HashRouter` for Electron compatibility)
- **Styling**: Vanilla CSS (Global variables + CSS Modules)
- **Icons**: `lucide-react`
- **Linting**: `oxlint`

## 2. Directory Structure

```text
frontend/src/
├── assets/          # Static assets (images, icons)
├── components/      # Reusable UI components (e.g., Sidebar, Modal, Timeline)
├── data/            # Mock data sources (to be replaced by backend integrations)
├── layouts/         # Layout wrappers (e.g., AppLayout)
├── pages/           # Route-level view components
├── styles/          # Global styles and CSS variables
├── App.jsx          # Router configuration and main App component
└── main.jsx         # React application entry point
```

## 3. State Management & Data Flow
Currently, the application does **not** use a global state management library like Redux, Zustand, or React Query. 
- **Component State**: Managed locally via React hooks (`useState`, `useEffect`).
- **Mock Data**: Data is statically imported from files in `src/data/` (e.g., `companies.js`, `founders.js`, `memos.js`, `portfolio.js`).
- **Future Integration**: The backend will need to provide data that replaces these static files. For an Electron context, this means exposing data either via IPC (Inter-Process Communication) or a local HTTP server.

## 4. Routing
The app uses `HashRouter` (in `App.jsx`) which is ideal for Electron apps serving local `file://` URLs. 
The main wrapper is `AppLayout.jsx`, which provides the persistent Sidebar, Header, and Notification Center.

**Defined Routes:**
- `/` - Dashboard
- `/founders` - Founders Directory
- `/founders/:id` - Founder Workspace (Dynamic Route)
- `/companies` - Companies Directory
- `/compare` - Compare View
- `/portfolio` - Portfolio Management
- `/intelligence` - Intelligence Feed
- `/search` - Universal Search
- `/memos` - Investment Memos
- `/thesis` - Thesis Engine
- `/analyst` - VC Analyst (AI features)
- `/settings` - Settings Page

## 5. Styling and Theming
- **Global Variables**: Defined in `src/styles/global.css`. Contains design tokens for colors, spacing, typography, and radii.
- **Dark Mode**: Managed in `AppLayout.jsx` by toggling the `data-theme` attribute on the `<html>` element between `'light'` and `'dark'`. The CSS uses `[data-theme='dark']` to override color variables.
- **Component Styles**: Implemented using CSS Modules (e.g., `AppLayout.module.css`).

## 6. IPC and Backend Integration
The frontend runs within an Electron `BrowserWindow` and uses a secure context bridge (`preload.js`).
The `preload.js` script exposes `window.api` with the following whitelist for IPC communication:

```javascript
window.api.invoke(channel, data)
```

**Whitelisted IPC Channels:**
- `system:ping` - Simple health check.
- `system:getInfo` - Retrieves platform/system details.
- `hermes:invoke` - Likely intended for AI/LLM operations.
- `db:query` - Intended for local database interactions (e.g., SQLite).

### Backend Development Action Items:
1. **Implement IPC Handlers**: The main process (`electron/main.js` and `electron/ipc/index.js`) must implement `ipcMain.handle()` listeners for the whitelisted channels (`db:query`, `hermes:invoke`, etc.).
2. **Replace Mock Data**: Review the shape of the data in `frontend/src/data/*.js`. The backend will need to return matching JSON structures when `window.api.invoke('db:query', { ... })` is called.
3. **Extend IPC Whitelist**: If new channels are needed (e.g., `auth:login`, `file:save`), update the whitelist in `electron/preload.js` accordingly.
