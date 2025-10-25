'use client';

import LiquidEther from '@/components/LiquidEther';
import Navbar from './Navbar';
import OrderCard from './OrderCard';

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen">
      {/* LiquidEther Background */}
      <div className="absolute inset-0" style={{ width: '100%', height: '100%' }}>
        <LiquidEther
          colors={['#dc2626', '#ef4444', '#991b1b']}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <Navbar />

        {/* Hero Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              P2P Trading,{' '}
              <span className="text-gradient">Simplified</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Buy and sell USDC instantly with the best rates. Direct peer-to-peer trading powered by trusted liquidity providers.
            </p>
            <div className="flex items-center space-x-4">
              <button className="px-8 py-4 bg-gradient-red text-white rounded-lg font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-red-600/30">
                Start Trading
              </button>
              <button className="px-8 py-4 border-2 border-red-600 text-white rounded-lg font-semibold text-lg hover:bg-red-600/10 transition">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-gray-700">
              <div>
                <div className="text-3xl font-bold text-gradient">$2.4B+</div>
                <div className="text-sm text-gray-400 mt-1">Trading Volume</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">50K+</div>
                <div className="text-sm text-gray-400 mt-1">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">0.1%</div>
                <div className="text-sm text-gray-400 mt-1">Platform Fee</div>
              </div>
            </div>
          </div>

          <OrderCard />
        </div>
      </div>
    </section>
  );
}
