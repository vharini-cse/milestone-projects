
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddExpense({ setTransactions }) {

  // State variables for form inputs
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  // State for error messages
  const [error, setError] = useState('');

  const navigate = useNavigate();

  // Function to add a transaction
  const addTransaction = (e) => {

    e.preventDefault();

    // Check empty fields
    if (
      description.trim() === '' ||
      amount.trim() === '' ||
      type === '' ||
      category === '' ||
      date === ''
    ) {
      setError('Please fill in all fields.');
      return;
    }

    // Convert amount into a number
    const numericAmount = Number(amount);

    // Check whether amount is valid and positive
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount greater than zero.');
      return;
    }

    // Clear error message
    setError('');

    // Create transaction object
    const newTransaction = {
      id: Date.now(),
      description: description.trim(),
      amount: numericAmount,
      type: type,
      category: category,
      date: date
    };

    // Update parent transactions state
    setTransactions((prevTransactions) => [
      ...prevTransactions,
      newTransaction
    ]);

    // Clear form fields
    setDescription('');
    setAmount('');
    setType('');
    setCategory('');
    setDate('');

    // Return to home page
    navigate('/');
  };

  return (
    <section className="add-expense">

      <h2>Add New Transaction</h2>
      <h3>ADD EXPENSE</h3>

      <form className="form-box" onSubmit={addTransaction}>

        {/* Description */}
        <label>Description</label>

        <input
          type="text"
          placeholder="Enter description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Amount */}
        <label>Amount</label>

        <input
          type="number"
          placeholder="Enter amount..."
          min="0.01"
          step="any"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {/* Transaction type */}
        <label>Transaction Type</label>

        <div className="radio-option">

          <input
            type="radio"
            name="transactionType"
            value="income"
            checked={type === 'income'}
            onChange={(e) => setType(e.target.value)}
          />

          <span>Income</span>

        </div>

        <div className="radio-option">

          <input
            type="radio"
            name="transactionType"
            value="expense"
            checked={type === 'expense'}
            onChange={(e) => setType(e.target.value)}
          />

          <span>Expense</span>

        </div>

        {/* Category */}
        <label>Category</label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >

          <option value="">Select category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Education">Education</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>

        </select>

        {/* Date */}
        <label>Date</label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Error message */}
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {/* Submit button */}
        <button type="submit">
          Add Transaction
        </button>

      </form>

    </section>
  );
}

export default AddExpense;
