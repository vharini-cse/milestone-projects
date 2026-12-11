import React from 'react';

function Expenselist({ transactions, setTransactions }) {

  // Function to delete a transaction
  const deleteTransaction = (id) => {

    const updatedTransactions = transactions.filter(
      (transaction) => transaction.id !== id
    );

    setTransactions(updatedTransactions);
  };

  return (
    <section className="expense-list">

      <h2>History</h2>
      <h3>EXPENSE LIST</h3>

      {/* Check whether transactions are available */}
      {transactions.length === 0 ? (

        <div className="empty-state">

          <h3>No transactions yet!</h3>

          <p>
            Your transaction history is empty.
            Add your first income or expense to get started.
          </p>

        </div>

      ) : (

        /* Display transactions */
        transactions.map((transaction) => (

          <div
            className={`transaction ${
              transaction.type === 'income'
                ? 'income-item'
                : 'expense-item'
            }`}
            key={transaction.id}
          >

            <div className="transaction-details">

              <span>{transaction.description}</span>

              <p>
                {transaction.category} | {transaction.date}
              </p>

            </div>

            <div className="transaction-actions">

              <span>
                {transaction.type === 'income' ? '+' : '-'}
                ₹{transaction.amount.toFixed(2)}
              </span>

              <button
                onClick={() => deleteTransaction(transaction.id)}
              >
                Delete
              </button>

            </div>

          </div>

        ))

      )}

    </section>
  );
}

export default Expenselist;
