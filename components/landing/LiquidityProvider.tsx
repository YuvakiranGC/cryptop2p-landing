export default function LiquidityProvider() {
  const benefits = [
    {
      title: 'Earn Trading Fees',
      description: 'Collect fees from every trade you facilitate',
    },
    {
      title: 'Set Your Own Rates',
      description: 'Full control over your pricing and spreads',
    },
    {
      title: 'Automated Matching',
      description: 'Our algorithm routes orders to you automatically',
    },
    {
      title: 'No Lock-up Period',
      description: 'Withdraw your liquidity anytime',
    },
  ];

  const stats = [
    {
      value: 'Up to 0.5%',
      label: 'Per Transaction Fee',
    },
    {
      value: '24/7',
      label: 'Automated Operations',
    },
    {
      value: '$10K+',
      label: 'Average Monthly Earnings',
    },
  ];

  return (
    <section id="liquidity" className="py-24 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-red-950/30 to-black border border-red-800/30 rounded-3xl p-12 md:p-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Become a <span className="text-gradient">Liquidity Provider</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Earn competitive fees by providing liquidity to our platform. Help users trade while generating passive income.
              </p>

              <div className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{benefit.title}</h4>
                      <p className="text-gray-400 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="px-8 py-4 bg-gradient-red text-white rounded-lg font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-red-600/30">
                Apply as Provider
              </button>
            </div>

            <div className="bg-black/50 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Provider Benefits</h3>

              <div className="space-y-6">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-red-950/20 to-transparent border-l-4 border-red-600 p-4 rounded"
                  >
                    <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
