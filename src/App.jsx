import React from 'react'
import { useState } from 'react'
import Navbar from './components/Navbar'
import SummaryCards from './components/SummaryCards'
import TransactionForm from './components/TransanctionForm'
import TransactionList from './components/TransactionList'
import HowToUse from './components/HowToUse'
import Footer from './components/Footer'
  
const App = () => {

  const [transactions, setTransactions] = useState([]);
const [filter, setFilter] = useState("All");

  const addTransaction = (newTx) => {
    setTransactions([...transactions, newTx]);
  };

  
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

const deleteTransaction = (id) => {
  setTransactions(
    transactions.filter((tx) => tx.id !== id)
  );
};
  return (
    <div>
      <Navbar/>
        <SummaryCards
        balance={balance}
        income={income}
        expense={expense}
      />
<div className="max-w-7xl mx-auto px-6 py-8">
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

    
    <div className="lg:col-span-1">
      <TransactionForm addTransaction={addTransaction} />
    </div>

  
    <div className="lg:col-span-2">
      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
        filter={filter}
        setFilter={setFilter}
      />
    </div>

  </div>
</div>

<HowToUse/>
<Footer/>
    </div>
  )
}

export default App
