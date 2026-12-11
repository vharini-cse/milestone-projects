import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ExpenseSummary from './components/ExpenseSummary';
import ExpenseList from './components/Expenselist';
import AddExpense from './components/AddExpense';

import './App.css';

function App() {

  // Store all transactions in one state
  const [transactions, setTransactions] = useState([]);

  return (
    <BrowserRouter>

      <Routes>

        {/* Home page */}
        <Route
          path="/"
          element={
            <div className="expense-tracker">

              <ExpenseSummary
                transactions={transactions}
              />

              <ExpenseList
                transactions={transactions}
                setTransactions={setTransactions}
              />

              <AddExpense
                setTransactions={setTransactions}
              />

            </div>
          }
        />

        {/* Add transaction page */}
        <Route
          path="/add"
          element={
            <div className="expense-tracker">

              <AddExpense
                setTransactions={setTransactions}
              />

            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
