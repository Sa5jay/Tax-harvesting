import { useState } from 'react';
import type { Holding } from '../api';

interface HoldingsTableProps {
  holdings: Holding[];
  selectedCoins: Set<string>;
  onToggleCoin: (coinId: string) => void;
  onToggleSelectAll: () => void;
}

export default function HoldingsTable({ holdings, selectedCoins, onToggleCoin, onToggleSelectAll }: HoldingsTableProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const formatMoney = (amount: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(amount);

  const displayedHoldings = isExpanded ? holdings : holdings.slice(0, 6);

  return (
    <div className="bg-white dark:bg-[#111827] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden mb-12 transition-colors duration-200">
      <div className="p-6 border-b border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Holdings</h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-600 dark:text-gray-400">
          <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-[#1F2937]/50 border-b border-gray-200 dark:border-gray-800">
            <tr>
              <th className="px-6 py-4">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded text-[#0052FF] bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 focus:ring-[#0052FF] cursor-pointer"
                  checked={selectedCoins.size === holdings.length && holdings.length > 0}
                  onChange={onToggleSelectAll}
                />
              </th>
              <th className="px-6 py-4">Asset</th>
              <th className="px-6 py-4 text-right">Holdings<br/><span className="text-[10px] font-normal lowercase">Current Market Rate</span></th>
              <th className="px-6 py-4 text-right">Total Current Value</th>
              <th className="px-6 py-4 text-right">Short-term</th>
              <th className="px-6 py-4 text-right">Long-Term</th>
              <th className="px-6 py-4 text-right">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {displayedHoldings.map((coin) => {
              const isSelected = selectedCoins.has(coin.coin);
              
              return (
                <tr key={coin.coin} className={`border-b dark:border-gray-800 transition-colors ${isSelected ? 'bg-[#F0F6FF] dark:bg-[#0052FF]/10' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}>
                  <td className="px-6 py-4">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded text-[#0052FF] bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 focus:ring-[#0052FF] cursor-pointer"
                      checked={isSelected}
                      onChange={() => onToggleCoin(coin.coin)}
                    />
                  </td>
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden border border-gray-200 dark:border-gray-700">
                       <img src={coin.logo} alt={coin.coin} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-gray-100">{coin.coinName}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{coin.coin}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="font-medium text-gray-900 dark:text-gray-200">{coin.totalHolding.toFixed(5)} {coin.coin}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{formatMoney(coin.currentPrice)}/{coin.coin}</div>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900 dark:text-gray-200">
                    {formatMoney(coin.totalHolding * coin.currentPrice)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className={coin.stcg.gain >= 0 ? "text-green-500 dark:text-green-400" : "text-red-500 dark:text-red-400"}>
                      {coin.stcg.gain >= 0 ? '+' : ''}{formatMoney(coin.stcg.gain)}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{coin.stcg.balance.toFixed(4)} {coin.coin}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className={coin.ltcg.gain >= 0 ? "text-green-500 dark:text-green-400" : "text-red-500 dark:text-red-400"}>
                      {coin.ltcg.gain >= 0 ? '+' : ''}{formatMoney(coin.ltcg.gain)}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{coin.ltcg.balance.toFixed(4)} {coin.coin}</div>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900 dark:text-gray-200">
                    {isSelected ? `${coin.totalHolding.toFixed(4)} ${coin.coin}` : '-'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {holdings.length > 6 && (
        <div className="p-4 bg-gray-50 dark:bg-[#111827] border-t border-gray-200 dark:border-gray-800 transition-colors">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm font-medium text-[#0052FF] dark:text-[#3B82F6] hover:underline focus:outline-none"
          >
            {isExpanded ? 'View less' : 'View all'}
          </button>
        </div>
      )}
    </div>
  );
}