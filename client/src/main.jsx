import React from "react";
import ReactDOM from "react-dom/client";

import { TransactionProvider } from "./context/TransactionsContext.jsx";
import "./index.css";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <TransactionProvider>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </TransactionProvider>
);
