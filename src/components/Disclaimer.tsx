import { useState } from 'react';

export default function Disclaimer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#111827] border border-blue-200 dark:border-gray-800 rounded-lg mb-6 overflow-hidden transition-colors duration-200">
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between text-sm font-medium text-gray-900 dark:text-gray-100 bg-[#F0F6FF] dark:bg-[#1F2937]/50 hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors focus:outline-none"
      >
        <div className="flex items-center gap-2">
          {/* Info Icon */}
          <svg className="w-5 h-5 text-blue-600 dark:text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Important Notes & Disclaimers
        </div>
        
        {/* Chevron Icon */}
        <svg 
          className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Accordion Dropdown Content */}
      {isOpen && (
        <div className="p-4 text-xs text-gray-600 dark:text-gray-400 border-t border-blue-100 dark:border-gray-800 bg-[#F8FAFC] dark:bg-[#111827] transition-colors duration-200">
          <ul className="list-disc pl-5 space-y-2">
            <li>Tax-loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.</li>
            <li>Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.</li>
            <li>Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.</li>
            <li>Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.</li>
            <li>Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.</li>
          </ul>
        </div>
      )}
      
    </div>
  );
}