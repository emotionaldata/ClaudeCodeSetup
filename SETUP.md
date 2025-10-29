# Project Setup Guide

This document provides step-by-step instructions for setting up this React + Vite + TypeScript web application template.

## Prerequisites

Before starting, ensure you have:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)

Verify installation:
```bash
node --version
npm --version
git --version
```

---

## Setup Steps

### Step 1: Initialize Git Repository

**Command:**
```bash
git init
```

**What it does:**
- Creates a `.git` folder to track version control
- Enables you to commit changes and push to remote repositories (GitHub, GitLab, etc.)

**Output:** `Initialized empty Git repository in .../ClaudeCodeSetup/.git/`

---

### Step 2: Create Vite + React + TypeScript Project

**Command:**
```bash
npm create vite@latest . -- --template react-ts
```

**Breakdown:**
- `npm create vite@latest` - Downloads and runs the latest Vite scaffolding tool
- `.` - Creates project in current directory (not a new folder)
- `--` - Separator between npm and Vite arguments
- `--template react-ts` - Uses React + TypeScript template

**What it creates:**
```
├── index.html              # Entry HTML file
├── package.json            # Project dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite build tool configuration
├── eslint.config.js        # Code linting rules
├── src/
│   ├── main.tsx           # JavaScript entry point
│   ├── App.tsx            # Main React component
│   ├── App.css            # Component styles
│   └── index.css          # Global styles
└── public/                # Static assets
```

---

### Step 3: Install Dependencies

**Command:**
```bash
npm install
```

**What it does:**
- Reads `package.json` and downloads all required packages
- Creates `node_modules/` folder with dependencies
- Creates `package-lock.json` to lock dependency versions

**Key dependencies installed:**
- `react` - UI library
- `react-dom` - React rendering for web
- `vite` - Build tool and dev server
- `typescript` - Type safety

**Time:** Usually takes 30-60 seconds

---

### Step 4: Install and Configure Tailwind CSS

**Commands:**
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**What each command does:**

**Command 1:** `npm install -D tailwindcss postcss autoprefixer`
- `-D` flag installs as dev dependencies (only needed during development)
- `tailwindcss` - Utility-first CSS framework
- `postcss` - Tool for transforming CSS
- `autoprefixer` - Adds browser-specific CSS prefixes automatically

**Command 2:** `npx tailwindcss init -p`
- Creates `tailwind.config.js` - Tailwind configuration
- `-p` flag also creates `postcss.config.js` - PostCSS configuration

**Configuration changes needed:**
- Update `tailwind.config.js` to scan TypeScript files
- Add Tailwind directives to CSS

---

### Step 5: Run Development Server

**Command:**
```bash
npm run dev
```

**What it does:**
- Starts Vite development server
- Usually runs on `http://localhost:5173`
- Hot Module Replacement (HMR) - changes reflect instantly
- Press `Ctrl+C` to stop the server

---

### Step 6: Build for Production

**Command:**
```bash
npm run build
```

**What it does:**
- TypeScript compilation and type checking
- Bundles all code into optimized files
- Creates `dist/` folder with production-ready files
- Minifies and tree-shakes unused code

---

## Git Workflow

### Create .gitignore

Important files to exclude from Git:
```
node_modules/
dist/
.env
.DS_Store
```

### First Commit

```bash
git add .
git commit -m "Initial commit: Vite + React + TypeScript setup"
```

### Connect to GitHub (Optional)

```bash
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

---

## Next Steps

After basic setup, you can add:
- **UI Components**: shadcn/ui, Material-UI, Ant Design
- **Data Visualization**: Recharts, Plotly, D3.js
- **Animations**: Framer Motion
- **State Management**: Zustand, Redux Toolkit
- **Forms**: React Hook Form
- **Routing**: React Router
- **API Calls**: Axios, TanStack Query

---

## Troubleshooting

### Port already in use
If port 5173 is taken, Vite will try the next available port automatically.

### TypeScript errors
Run `npm run build` to see all type errors at once.

### Dependencies issues
Delete `node_modules/` and `package-lock.json`, then run `npm install` again.

---

## Useful Commands Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Check code for errors |
| `git status` | Check current git status |
| `git log` | View commit history |

---

*Created: 2025-10-28*
