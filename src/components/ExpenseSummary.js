import React from 'react';

function ExpenseSummary({ transactions }) {

  // Calculate total income
  const income = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => {
      return total + transaction.amount;
    }, 0);

  // Calculate total expenses
  const expense = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => {
      return total + transaction.amount;
    }, 0);

  // Calculate balance
  const balance = income - expense;

  return (
    <section className="summary">

      <h2>Expense Tracker</h2>

      <div className="summary-box">

        {/* Balance */}
        <div className="balance">

          <p>YOUR BALANCE</p>

          <h1>
            ₹{balance.toFixed(2)}
          </h1>

        </div>

        <h3>SUMMARY</h3>

        <div className="income-expense">

          {/* Income */}
          <div>

            <h4>TOTAL INCOME</h4>

            <p className="income">
              ₹{income.toFixed(2)}
            </p>

          </div>

          {/* Expense */}
          <div>

            <h4>TOTAL EXPENSES</h4>

            <p className="expense">
              ₹{expense.toFixed(2)}
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ExpenseSummary;
