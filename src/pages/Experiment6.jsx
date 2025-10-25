import React from "react";
import { Link } from "react-router-dom";
import { FaLaptop } from "react-icons/fa";

const Experiment6 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">
        
        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 1.6 - Case Study: Factors to Consider While Buying a Computer
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Prepare a report on important factors to be considered while buying a computer based on purpose and budget.
        </p>

        {/* Case Study Table */}
        <div className="mb-8 p-4 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-indigo-700 mb-4">
            <FaLaptop /> Purpose-based Computer Selection
          </h2>

          <table className="w-full border text-sm md:text-base shadow-lg rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-indigo-200 text-gray-800">
                <th className="border p-2">Purpose</th>
                <th className="border p-2">Processor</th>
                <th className="border p-2">RAM</th>
                <th className="border p-2">Storage</th>
                <th className="border p-2">Graphics</th>
                <th className="border p-2">Brands/Models</th>
                <th className="border p-2">Approx. Budget (INR)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["General Use", "Intel Core i3 / AMD Ryzen 3", "4GB-8GB", "256GB SSD or 1TB HDD", "Integrated Graphics", "Dell Inspiron, HP 15s, Lenovo Ideapad", "Rs.25,000 - Rs.40,000"],
                ["Professional / AI Use", "Intel Core i5/i7 or AMD Ryzen 5/7", "8GB-16GB", "512GB SSD or 1TB SSD", "Integrated or mid-level GPU", "HP Pavilion, Lenovo Thinkpad, Dell Vostro", "Rs.45,000 - Rs.80,000"],
                ["Gaming", "Intel Core i5/7 or AMD Ryzen", "16GB+", "512GB SSD + 1TB HDD", "Dedicated GPU (NVIDIA GTX/RTX, AMD Radeon)", "ASUS TUF Gaming, HP Omen, Lenovo Legion, Acer Nitro", "Rs.70,000 - Rs.1,50,000+"],
                ["Portability (Students/Frequent Travellers)", "Intel Core i3/i5 or AMD Ryzen 3/5", "8GB", "256GB-512GB SSD", "Integrated Graphics", "Apple MacBook Air, HP Envy, ASUS VivoBook, Dell XPS", "Rs.50,000 - Rs.1,00,000"],
              ].map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-indigo-50" : "bg-white"}>
                  {row.map((cell, idx) => (
                    <td key={idx} className="border p-2">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Notes */}
          <div className="mt-6 bg-indigo-100 p-4 rounded-lg border border-indigo-200">
            <h3 className="font-semibold mb-2 text-indigo-800">Note:</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Processor: Choose latest generation for better performance (Intel 12th/13th Gen or AMD Ryzen 5000/7000 series).</li>
              <li>RAM: Upgradeable options are recommended for future needs.</li>
              <li>Storage: SSD is preferred for faster boot and file access; HDD offers more space at a lower cost.</li>
              <li>Graphics: Dedicated GPU is necessary for gaming and high-end graphic tasks.</li>
              <li>Brands: Listed brands are reliable and commonly available in India.</li>
              <li>Budget: Prices vary based on offers, location, and configuration; approximate values are provided.</li>
            </ul>
          </div>
        </div>

       

        {/* Back Button */}
        <Link
          to="/"
          className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Experiment6;
