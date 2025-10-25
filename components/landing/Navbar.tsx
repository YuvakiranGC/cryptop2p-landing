export default function Navbar() {
  return (
    <nav className="flex items-center justify-between mb-20 relative z-10">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-gradient-red rounded-lg"></div>
        <span className="text-2xl font-bold text-white">CryptoP2P</span>
      </div>
      <div className="flex items-center space-x-6">
        <a href="#features" className="text-gray-300 hover:text-white transition">
          Features
        </a>
        <a href="#how-it-works" className="text-gray-300 hover:text-white transition">
          How it Works
        </a>
        <a href="#liquidity" className="text-gray-300 hover:text-white transition">
          Become a Provider
        </a>
        <button className="px-6 py-2 bg-gradient-red text-white rounded-lg font-semibold hover:opacity-90 transition">
          Launch App
        </button>
      </div>
    </nav>
  );
}
