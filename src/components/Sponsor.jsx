import React from 'react';
import { Star, Trophy } from 'lucide-react';

const Sponsor = () => {
  const tiers = [
    {
      category: "Platinum",
      contribution: "₹1,00,000",
      recognition:
        "Prominent logo display, speaking opportunity, special recognition at event",
      color: "from-yellow-400 to-yellow-600"
    },
    {
      category: "Gold",
      contribution: "₹75,000",
      recognition:
        "Logo on event materials, certificate of appreciation, verbal recognition",
      color: "from-amber-400 to-amber-500"
    },
    {
      category: "Silver",
      contribution: "₹50,000",
      recognition:
        "Logo on website & brochure, certificate of appreciation",
      color: "from-gray-400 to-gray-500"
    },
    {
      category: "Bronze",
      contribution: "₹25,000",
      recognition:
        "Acknowledgment on website & brochure",
      color: "from-orange-400 to-orange-500"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-3 pb-2">
          Sponsorship Tiers
        </h1>
        <p className="text-xl text-gray-600">
          Contribute to support the event and get recognized across platforms.
        </p>
      </div>

      {/* Sponsor Tiers */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {tiers.map((tier, index) => (
          <div
            key={index}
            className={`rounded-xl shadow-lg p-6 bg-white hover:shadow-2xl transition-shadow border-t-8 bg-gradient-to-br ${tier.color}`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">
                {tier.category}
              </h2>
              <Trophy className="w-6 h-6 text-yellow-500" />
            </div>
            <p className="text-gray-700 font-semibold mb-2">
              Contribution: <span className="text-blue-600">{tier.contribution}</span>
            </p>
            <p className="text-gray-600 text-sm">{tier.recognition}</p>
          </div>
        ))}
      </div>

      {/* Contact for Sponsorship */}
      <div className="mt-16 bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Interested in Sponsoring?</h2>
        <p className="text-gray-600 mb-4">
          Reach out to us for sponsorship details and customized packages.
        </p>
        <div className="flex items-center text-gray-700">
          <Star className="w-5 h-5 text-blue-600 mr-3" />
          <span className="font-medium">Email: rakesh.s@iiitdmj.ac.in</span>
        </div>
      </div>
    </div>
  );
};

export default Sponsor;
