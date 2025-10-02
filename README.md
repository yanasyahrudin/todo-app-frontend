# GoodEva Frontend - React Todo App

## How to Run

```bash
# Install dependencies
npm install

# Development mode
npm run dev

# Production build
npm run build
npm run preview
```

Application will run at: **http://localhost:_your_backend_port_**

## Node Version

- **Node.js**: v18.x or higher
- **npm**: v9.x or higher

## Technical Decisions

### 1. **React Query for State Management**
Chosen because it provides loading states, error handling, and automatic caching for API calls. Simpler than Redux for this use case.

### 2. **Vite as Build Tool**
Using Vite instead of Create React App for faster development server and optimal build time.

### 3. **Axios for HTTP Client**
Reliable and easy-to-use library for API calls with good interceptors and error handling.

## Features

- Add new todo
- Search/filter todos
- Toggle completion status  
- Loading & error states
- Responsive design

## Backend Connection

Frontend connects to backend at `http://localhost:_your_backend_port_/api`
Make sure backend is running before starting frontend.