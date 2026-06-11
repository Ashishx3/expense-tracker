import React from "react";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

const SummaryCards = ({ balance, income, expense }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


        <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-6 text-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-100 text-sm font-medium">
                Total Balance
              </p>
              <h2 className="mt-3 text-4xl font-bold">
                ₹{balance}
              </h2>
            </div>

            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
              <Wallet size={28} />
            </div>
          </div>
        </div>

       
        <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 p-6 text-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">
                Total Income
              </p>
              <h2 className="mt-3 text-4xl font-bold">
                ₹{income}
              </h2>
            </div>

            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
              <TrendingUp size={28} />
            </div>
          </div>
        </div>

        
        <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500 to-red-600 p-6 text-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">
                Total Expense
              </p>
              <h2 className="mt-3 text-4xl font-bold">
                ₹{expense}
              </h2>
            </div>

            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
              <TrendingDown size={28} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SummaryCards;