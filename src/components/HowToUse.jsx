import React from "react";
import { PlusCircle, PieChart, Filter } from "lucide-react";

const HowToUse = () => {
  const steps = [
    {
      icon: <PlusCircle size={28} />,
      title: "Add Transactions",
      desc: "Record income and expenses with amount, category and date.",
    },
    {
      icon: <PieChart size={28} />,
      title: "Track Finances",
      desc: "Monitor balance, income and expenses in real time.",
    },
    {
      icon: <Filter size={28} />,
      title: "Manage Records",
      desc: "Filter transactions and remove unwanted entries instantly.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-slate-800">
          How It Works
        </h2>
        <p className="text-slate-500 mt-2">
          Start tracking your money in 3 simple steps
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white mb-5">
              {step.icon}
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-2">
              {step.title}
            </h3>

            <p className="text-slate-500">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowToUse;