import { useState } from "react";
import { PlusCircle, Wallet, Calendar, FileText, Tag } from "lucide-react";

const categories = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Salary", "Other"];

function TransactionForm({ addTransaction }) {
  const [form, setForm] = useState({
    type: "expense",
    amount: "",
    category: "Food",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || !form.description) return;

    addTransaction({
      ...form,
      id: Date.now(),
      amount: Number(form.amount),
    });

    setForm({ ...form, amount: "", description: "" });
  };

  const inputStyle =
  "w-full p-3 rounded-xl border border-slate-200 outline-none focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="w-full h-[500px] bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-slate-200 p-6">

      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <PlusCircle size={20} />
        </div>

        <div>
          <h2 className="text-xl font-bold">Add Transaction</h2>
          <p className="text-sm text-slate-500">Track expenses & income</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className={inputStyle}
        >
          <option value="expense">💸 Expense</option>
          <option value="income">💰 Income</option>
        </select>

        <div className="relative">
          <Wallet size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className={`${inputStyle} pl-10`}
          />
        </div>

        <div className="relative">
          <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className={`${inputStyle} pl-10`}
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="relative">
          <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className={`${inputStyle} pl-10`}
          />
        </div>

        <div className="relative">
          <FileText size={16} className="absolute left-3 top-4 text-slate-400" />
          <textarea
            rows="2"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className={`${inputStyle} pl-10 resize-none`}
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:scale-[1.02] transition"
        >
          Add Transaction
        </button>

      </form>
    </div>
  );
}

export default TransactionForm;