'use client';

import { useState } from 'react';

export default function OrderCard() {
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');

  return (
    <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 shadow-2xl relative z-10">
      <div className="flex space-x-2 mb-6">
        <button
          onClick={() => setOrderType('buy')}
          className={`flex-1 py-3 rounded-lg font-semibold transition ${
            orderType === 'buy'
              ? 'bg-gradient-red text-white'
              : 'bg-gray-800 text-gray-400 hover:text-white'
          }`}
        >
          Buy USDC
        </button>
        <button
          onClick={() => setOrderType('sell')}
          className={`flex-1 py-3 rounded-lg font-semibold transition ${
            orderType === 'sell'
              ? 'bg-gradient-red text-white'
              : 'bg-gray-800 text-gray-400 hover:text-white'
          }`}
        >
          Sell USDC
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Amount (USDC)</label>
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-4 text-white text-2xl font-semibold focus:border-red-600 focus:outline-none transition"
          />
        </div>

        <div className="bg-black/50 rounded-lg p-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Exchange Rate</span>
            <span className="text-white font-semibold">1 USDC = $1.00</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Platform Fee</span>
            <span className="text-white font-semibold">0.1%</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-gray-800">
            <span className="text-gray-400">You {orderType === 'buy' ? 'receive' : 'pay'}</span>
            <span className="text-white font-bold">{amount || '0.00'} USDC</span>
          </div>
        </div>

        <button className="w-full py-4 bg-gradient-red text-white rounded-lg font-bold text-lg hover:opacity-90 transition shadow-lg shadow-red-600/20">
          {orderType === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
        </button>

        <p className="text-xs text-gray-500 text-center">
          Orders are filled instantly by our liquidity providers
        </p>
      </div>
    </div>
  );
}
