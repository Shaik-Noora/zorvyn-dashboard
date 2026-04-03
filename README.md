# Zorvyn Finance Dashboard

A clean, interactive, and responsive finance dashboard built with React, Vite, and Tailwind CSS.

## Features

- **Dashboard Overview**: Financial summary cards showing Total Balance, Income, and Expenses. Time-based balance trend (Area Chart) and categorical spending breakdown (Pie Chart).
- **Transactions Management**: View, filter (by type), and search transactions. 
- **Role-Based Access Control**: Simulate roles on the frontend. Switch between "Viewer Mode" (read-only) and "Admin Mode" (ability to add, edit, or delete transactions) directly from the header dropdown.
- **AI Insights**: Smart observations based on spending patterns, showing highest spend categories and savings rate analysis.
- **Dark Mode**: Interactive toggle for light/dark themes, with custom sleek CSS properties for a modern interface.
- **State Persistence**: Handles application state with [Zustand](https://github.com/pmndrs/zustand), syncing directly to local storage to ensure data persistence across reloads.
- **Responsive Layout**: Fluid experience across mobile and desktop utilizing Tailwind's responsive grids and Flexbox logic.

## Technology Stack

- **ReactJS** (with Vite for fast bundling)
- **Tailwind CSS v4** (for rapid and clean styling)
- **Zustand** (for global state management)
- **Recharts** (for data visualizations and charts)
- **Lucide React** (for beautiful system iconography) 
- **date-fns** (for date manipulation and standard formatting)

## Project Setup & Usage

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org) installed on your system.

### 2. Installation
Navigate into the project directory and install the required dependencies:
```bash
npm install
```

### 3. Running the Server Locally
To start the local Vite development server:
```bash
npm run dev
```
Navigate to the provided localhost URL (usually `http://localhost:5173/`) in your browser to interact with the dashboard.

### 4. Build for Production
To build a production-ready optimized bundle:
```bash
npm run build
npm run preview
```

## Structure & Architecture
- `src/components/layout/`: Includes foundational wrappers, sidebar navigation menu, and header with role/theme toggles. 
- `src/components/dashboard/`: Encases primary dashboard widgets such as Recharts and summary balance cards.
- `src/components/transactions/`: Encapsulates logic for viewing lists, searching/filtering, and the form to submit or edit transactions.
- `src/components/insights/`: Implements intelligent tracking cards for financial health observations and spending metrics.
- `src/store/`: Contains the global Zustand setup `useFinanceStore.js` with integrated persistence middleware.
- `src/data/`: Houses the bootstrap/mock initial data configuration.
