import React from "react";

const Footer = () => {
  return (
    <footer className="relative mt-20">
      
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 blur-3xl opacity-20"></div>

      <div className="relative bg-slate-950 text-white">
        
        <div className="max-w-7xl mx-auto px-6 py-16">

          <div className="grid md:grid-cols-3 gap-10">

            <div>
              <h2 className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Expense Tracker
              </h2>

              <p className="mt-4 text-gray-400 leading-relaxed">
                Smart expense management for students, professionals and anyone who wants better financial control.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">
                Features
              </h3>

              <ul className="space-y-2 text-gray-400">
                <li>✓ Income Tracking</li>
                <li>✓ Expense Monitoring</li>
                <li>✓ Category Filtering</li>
                <li>✓ Financial Summary</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">
                Project Info
              </h3>

              <p className="text-gray-400">
                Built using React.js and Tailwind CSS.
              </p>

              <div className="flex gap-4 mt-6">
                <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center hover:scale-110 transition cursor-pointer">
                  ⚡
                </div>

                <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center hover:scale-110 transition cursor-pointer">
                  🚀
                </div>

                <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center hover:scale-110 transition cursor-pointer">
                  💎
                </div>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-800 mt-12 pt-6 text-center">
            <p className="text-gray-500">
              © 2026 Expense Tracker • Coded By Palak 
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;