# Context API Project

A React + Vite web application demonstrating state management using React's native **Context API**. This project illustrates how to share global state (like user authentication or configuration) across components without props drilling.

## 🚀 Features

- **React Context API**: Configured with a `UserContext` provider and consumer structure.
- **Fast Development**: Built on top of **Vite** for super-fast Hot Module Replacement (HMR).
- **Tailwind CSS**: Pre-configured utility-first styling for quick, responsive UI development.
- **Clean Structure**: Clean Separation of concerns between Context Providers, Pages, and Components.

## 📁 Project Structure

```text
context-api-project/
├── src/
│   ├── components/
│   │   └── Navbar.jsx        # Navigation bar consuming or displaying context
│   ├── UserContext.jsx       # Context creation and Provider definition
│   ├── App.jsx               # Main App component using DataContext
│   ├── main.jsx              # Entry point of the React app
│   └── index.css             # Tailwind & custom CSS styles
├── vite.config.js            # Vite configuration
└── package.json              # Project dependencies and scripts
```

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yarnagulagauravdeep-cyber/context-api-project.git
   cd context-api-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 💡 How Context API is implemented

1. **Create the Context & Provider (`UserContext.jsx`):**
   We define `DataContext` using `createContext()`, and export a provider component `UserContext` that supplies values down the tree.
   ```javascript
   export const DataContext = createContext()
   // ...
   <DataContext.Provider value={username}>
       {children}
   </DataContext.Provider>
   ```

2. **Consume the Context (`App.jsx`):**
   We import `DataContext` and access the value using the `useContext` hook.
   ```javascript
   const data = useContext(DataContext)
   ```
