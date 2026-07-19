# The VC Brain — Desktop Shell

This is the secure Electron desktop runtime environment for **The VC Brain**, a high-density, professional operating system built for venture capital investors.

---

## Project Structure

```
vc-brain/
├── frontend/              # React (Vite) frontend application
├── electron/
│   ├── main.js            # Electron Main Process entry point
│   ├── preload.js         # Secure context bridge exposing IPC whitelist
│   ├── ipc/
│   │   └── index.js       # Inter-process communication handler scaffold
│   ├── utils/
│   │   └── window.js      # Window configuration preferences
│   └── assets/            # Native desktop assets (icons, etc.)
├── package.json           # Root package script controller
└── README.md              # Documentation
```

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

Install both the root desktop toolchain and the React local app dependencies:

```bash
# Install root dependencies (Electron, concurrently, wait-on)
npm install

# Install frontend dependencies
cd frontend
npm install
```

---

## Development Workflow

To start the local developer runtime, run:

```bash
npm run dev
```

This script will concurrently:
1. Start the React/Vite development server at `http://localhost:5173`.
2. Wait for the server to become active.
3. Automatically launch Electron to load the live React app inside the desktop shell window.

---

## Production Build & Run

To build the React application for local deployment and run it inside the desktop package:

```bash
# 1. Compile the React build inside frontend/dist/
npm run build

# 2. Launch Electron reading from the compiled local assets
npm run start
```

---

## Security Architecture

We enforce Electron security best practices at all levels:
- **Disabled Node Integration:** The renderer process has no direct access to Node.js APIs (`nodeIntegration: false`).
- **Context Isolation:** Execution contexts of the preload script and renderer are separated (`contextIsolation: true`).
- **Sandbox Mode:** Preloaded webviews are sandboxed where applicable.
- **Whitelisted IPC:** Preload only exposes a restricted list of valid IPC invocation channels (`window.api.invoke` / `window.api.ping`).
