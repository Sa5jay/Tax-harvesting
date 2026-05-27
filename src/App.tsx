import { useState, useEffect, useMemo } from 'react';
import { fetchHoldings, fetchCapitalGains, type Holding, type CapitalGains } from './api';
import Disclaimer from './components/Disclaimer';
import HarvestingCards from './components/HarvestingCards';
import HoldingsTable from './components/HoldingsTable';

export default function App() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [baseGains, setBaseGains] = useState<CapitalGains | null>(null);
  const [selectedCoins, setSelectedCoins] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  // 1. Fetch data on component mount
  useEffect(() => {
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([holdingsData, gainsData]) => {
        setHoldings(holdingsData);
        setBaseGains(gainsData.capitalGains);
      })
      .finally(() => setIsLoading(false));
  }, []);

  // 2. Pre-Harvesting Calculations
  const preNetStcg = baseGains ? baseGains.stcg.profits - baseGains.stcg.losses : 0;
  const preNetLtcg = baseGains ? baseGains.ltcg.profits - baseGains.ltcg.losses : 0;
  const preRealisedGains = preNetStcg + preNetLtcg;

  // ... your other state variables
  const [isDarkMode, setIsDarkMode] = useState(false);

  // This function adds or removes the 'dark' class from the very root of your HTML
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // 3. Post-Harvesting Calculations (Updates dynamically when selectedCoins changes)
  const postGains = useMemo(() => {
    if (!baseGains) return null;

    let newStcgProfits = baseGains.stcg.profits;
    let newStcgLosses = baseGains.stcg.losses;
    let newLtcgProfits = baseGains.ltcg.profits;
    let newLtcgLosses = baseGains.ltcg.losses;

    selectedCoins.forEach((coinId) => {
      const coin = holdings.find(h => h.coin === coinId);
      if (!coin) return;

      // Handle Short Term: Gains add to profits, losses add to losses
      if (coin.stcg.gain > 0) newStcgProfits += coin.stcg.gain;
      else if (coin.stcg.gain < 0) newStcgLosses += Math.abs(coin.stcg.gain); 

      // Handle Long Term: Gains add to profits, losses add to losses
      if (coin.ltcg.gain > 0) newLtcgProfits += coin.ltcg.gain;
      else if (coin.ltcg.gain < 0) newLtcgLosses += Math.abs(coin.ltcg.gain);
    });

    const netStcg = newStcgProfits - newStcgLosses;
    const netLtcg = newLtcgProfits - newLtcgLosses;

    return {
      stcg: { profits: newStcgProfits, losses: newStcgLosses },
      ltcg: { profits: newLtcgProfits, losses: newLtcgLosses },
      netStcg,
      netLtcg,
      realisedGains: netStcg + netLtcg
    };
  }, [baseGains, selectedCoins, holdings]);

  // 4. Table Selection Handlers
  const toggleCoinSelection = (coinId: string) => {
    const newSelection = new Set(selectedCoins);
    if (newSelection.has(coinId)) newSelection.delete(coinId);
    else newSelection.add(coinId);
    setSelectedCoins(newSelection);
  };

  const toggleSelectAll = () => {
    if (selectedCoins.size === holdings.length) setSelectedCoins(new Set());
    else setSelectedCoins(new Set(holdings.map(h => h.coin)));
  };

  // 5. Loading State
  if (isLoading || !baseGains || !postGains) {
    return <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-gray-500 font-medium">Fetching API Data...</div>;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1426] dark:text-white text-gray-900 font-sans">
      
      {/* 🟢 NEW: TOP NAVBAR */}
      <nav className="bg-white dark:bg-[#111827] border-b border-gray-200 dark:border-gray-800 px-4 md:px-8 py-4 transition-colors">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-start font-bold text-2xl tracking-tight cursor-pointer">
            <span className="text-[#0052FF]">Koin</span>
            <span className="text-[#F5B50A]">X</span>
            <sup className="text-[#F5B50A] text-xs font-bold ml-0.5 mt-1">®</sup>
          </div>

          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors focus:outline-none"
          >
            {isDarkMode ? (
              // Sun Icon
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              // Moon Icon
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <div className="p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          
          <div className="mb-6 flex items-baseline gap-4">
            <h1 className="text-2xl font-bold">Tax Harvesting</h1>
            
            {/* Hover Tooltip */}
            <div className="relative group">
              <span className="text-sm font-medium text-[#0052FF] hover:underline cursor-pointer">
                How it works?
              </span>
              <div className="absolute left-0 top-full mt-2 w-80 p-4 bg-[#0F172A] text-gray-200 text-xs rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.
                <div className="absolute -top-1.5 left-8 w-3 h-3 bg-[#0F172A] transform rotate-45"></div>
              </div>
            </div>
          </div>
          
          <Disclaimer />
          
          <HarvestingCards 
            preStcg={baseGains.stcg}
            preLtcg={baseGains.ltcg}
            preNetStcg={preNetStcg}
            preNetLtcg={preNetLtcg}
            preRealisedGains={preRealisedGains}
            postStcg={postGains.stcg}
            postLtcg={postGains.ltcg}
            postNetStcg={postGains.netStcg}
            postNetLtcg={postGains.netLtcg}
            postRealisedGains={postGains.realisedGains}
          />

          <HoldingsTable 
            holdings={holdings} 
            selectedCoins={selectedCoins} 
            onToggleCoin={toggleCoinSelection}
            onToggleSelectAll={toggleSelectAll}
          />
        </div>
      </div>
    </div>
  );
}