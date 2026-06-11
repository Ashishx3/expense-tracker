import { Trash2, Filter } from "lucide-react";

function TransactionList({
  transactions,
  deleteTransaction,
  filter,
  setFilter,
}) {

  // Categories for dropdown
  const categories = [
    "All",
    ...new Set(
      transactions.map((transaction) => transaction.category)
    ),
  ];


  let filteredTransactions = transactions;

  if (filter !== "All") {
    filteredTransactions = transactions.filter(
      (transaction) => transaction.category === filter
    );
  }

  filteredTransactions.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
<div className="h-full bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-8">
 
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Recent Transactions
          </h2>
          <p className="text-slate-500 text-sm">
            View and manage your expenses
          </p>
        </div>

        <div className="relative">
          <Filter
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-10 pr-4 py-3 rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {categories.map((category) => (
              <option key={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

      </div>

   
      {filteredTransactions.length === 0 ? (
        <div className="text-center py-16">
          <h3 className="text-lg font-semibold text-slate-600">
            No Transactions Found
          </h3>

          <p className="text-slate-400 mt-2">
            Add a transaction to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-4">

          {filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 rounded-2xl border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >

              {/* Left Side */}
              <div>
                <h3 className="font-semibold text-slate-800">
                  {transaction.description}
                </h3>

                <p className="text-sm text-slate-500">
                  {transaction.category}
                </p>

                <p className="text-xs text-slate-400 mt-1">
                  {transaction.date}
                </p>
              </div>

          
              <div className="flex items-center gap-4">

                <span
                  className={`font-bold text-lg ${
                    transaction.type === "income"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"}₹
                  {transaction.amount}
                </span>

                <button
                  onClick={() =>
                    deleteTransaction(transaction.id)
                  }
                  className="p-3 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default TransactionList;