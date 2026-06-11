import React from "react";

const Navbar = () => {
  const currentDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <nav className="w-full bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <h1 className="text-2xl font-bold tracking-wide">
          Expense Tracker
        </h1>

        <div className="flex items-center gap-6">
          <span className="text-sm text-slate-300">
            {currentDate}
          </span>

          <button className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-medium">
            Login
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;