export default function Features() {
  const features = [
    {
      icon: '⚡',
      title: 'Instant Settlement',
      description: 'Orders are filled instantly by our network of liquidity providers. No waiting, no delays.',
    },
    {
      icon: '🔒',
      title: 'Secure & Non-Custodial',
      description: 'Your funds stay in your wallet until the trade is complete. Full custody, zero compromise.',
    },
    {
      icon: '💰',
      title: 'Best Rates',
      description: 'Competitive rates with minimal fees. Only 0.1% platform fee on all transactions.',
    },
    {
      icon: '🌐',
      title: 'Global Access',
      description: 'Trade from anywhere in the world. No geographic restrictions, no KYC hassles.',
    },
    {
      icon: '📊',
      title: 'Transparent',
      description: 'All trades on-chain. Fully transparent, auditable, and verifiable transactions.',
    },
    {
      icon: '⚙️',
      title: 'Easy to Use',
      description: 'Simple, intuitive interface. Start trading in seconds with just a few clicks.',
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Why Choose <span className="text-gradient">CryptoP2P</span>
          </h2>
          <p className="text-xl text-gray-400">Secure, fast, and reliable P2P trading</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl p-8 hover:border-red-600/50 transition"
            >
              <div className="w-12 h-12 bg-gradient-red rounded-lg mb-6 flex items-center justify-center text-2xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
