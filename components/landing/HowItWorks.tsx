export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Place Your Order',
      description: 'Choose buy or sell, enter the amount of USDC you want to trade, and review the exchange rate.',
    },
    {
      number: '2',
      title: 'Get Matched',
      description: 'Our smart contract instantly matches you with the best liquidity provider for optimal rates.',
    },
    {
      number: '3',
      title: 'Complete Trade',
      description: 'Confirm the transaction in your wallet and receive your funds instantly. That\'s it!',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-xl text-gray-400">Trading made simple in 3 easy steps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-gradient-red rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-3xl font-bold text-white">{step.number}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-gradient-red text-white rounded-lg font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-red-600/30">
            Start Trading Now
          </button>
        </div>
      </div>
    </section>
  );
}
