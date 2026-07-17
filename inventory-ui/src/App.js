import React, { useState } from "react";
import "./App.css";

import PurchaseEntry from "./components/PurchaseEntry";
import FetchReport from "./components/FetchReport";

function App() {
  const [page, setPage] = useState("purchase");

  return (
    <div className="app-container">
      {/* Header */}

      <div className="header">
        <h1>Inventory Management System</h1>

        <p>Material Purchase Management</p>
      </div>

      {/* Navigation */}

      <div className="navigation">
        <button
          className={page === "purchase" ? "nav-button active" : "nav-button"}
          onClick={() => setPage("purchase")}
        >
          Add Purchase Entry
        </button>

        <button
          className={page === "report" ? "nav-button active" : "nav-button"}
          onClick={() => setPage("report")}
        >
          Fetch Report
        </button>
      </div>

      {/* Main Content */}

      <div className="main-content">
        {page === "purchase" ? <PurchaseEntry /> : <FetchReport />}
      </div>

      {/* Footer */}

      <div className="footer">
        Inventory Management System | React + Spring Boot :)
      </div>
    </div>
  );
}

export default App;
