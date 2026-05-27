interface HarvestingCardsProps {
  preStcg: { profits: number; losses: number };
  preLtcg: { profits: number; losses: number };
  postStcg: { profits: number; losses: number };
  postLtcg: { profits: number; losses: number };
  preNetStcg: number;
  preNetLtcg: number;
  postNetStcg: number;
  postNetLtcg: number;
  preRealisedGains: number;
  postRealisedGains: number;
}

export default function HarvestingCards(props: HarvestingCardsProps) {
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  };

  const formatWithSign = (amount: number) => {
    if (amount < 0) return `- ${formatMoney(Math.abs(amount))}`;
    return formatMoney(amount);
  };

  const taxSavings = props.preRealisedGains - props.postRealisedGains;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-6">
      {/* PRE-HARVESTING CARD */}
      <div className="bg-white dark:bg-[#111827] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 flex flex-col justify-between transition-colors duration-200">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Pre Harvesting</h2>
        
        <div className="grid grid-cols-3 gap-4 mb-8 text-sm">
          <div className="col-span-1"></div>
          <div className="col-span-1 text-right font-medium text-gray-500 dark:text-gray-400">Short-term</div>
          <div className="col-span-1 text-right font-medium text-gray-500 dark:text-gray-400">Long-term</div>

          <div className="text-gray-600 dark:text-gray-300">Profits</div>
          <div className="text-right dark:text-gray-200">{formatMoney(props.preStcg.profits)}</div>
          <div className="text-right dark:text-gray-200">{formatMoney(props.preLtcg.profits)}</div>

          <div className="text-gray-600 dark:text-gray-300">Losses</div>
          <div className="text-right dark:text-gray-200">- {formatMoney(props.preStcg.losses)}</div>
          <div className="text-right dark:text-gray-200">- {formatMoney(props.preLtcg.losses)}</div>

          <div className="text-gray-900 dark:text-white font-semibold mt-2">Net Capital Gains</div>
          <div className="text-right font-semibold mt-2 dark:text-white">{formatWithSign(props.preNetStcg)}</div>
          <div className="text-right font-semibold mt-2 dark:text-white">{formatWithSign(props.preNetLtcg)}</div>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-bold text-gray-900 dark:text-white text-lg">Realised Capital Gains:</span>
          <span className="font-bold text-2xl text-gray-900 dark:text-white">{formatWithSign(props.preRealisedGains)}</span>
        </div>
      </div>

      {/* AFTER-HARVESTING CARD */}
      <div className="bg-[#0052FF] dark:bg-[#0045D6] rounded-xl shadow-md p-6 flex flex-col justify-between text-white transition-colors duration-200">
        <h2 className="text-lg font-bold mb-6">After Harvesting</h2>
        
        <div className="grid grid-cols-3 gap-4 mb-8 text-sm">
          <div className="col-span-1"></div>
          <div className="col-span-1 text-right font-medium text-blue-200 dark:text-blue-200/80">Short-term</div>
          <div className="col-span-1 text-right font-medium text-blue-200 dark:text-blue-200/80">Long-term</div>

          <div className="text-blue-100">Profits</div>
          <div className="text-right">{formatMoney(props.postStcg.profits)}</div>
          <div className="text-right">{formatMoney(props.postLtcg.profits)}</div>

          <div className="text-blue-100">Losses</div>
          <div className="text-right">- {formatMoney(props.postStcg.losses)}</div>
          <div className="text-right">- {formatMoney(props.postLtcg.losses)}</div>

          <div className="font-semibold mt-2">Net Capital Gains</div>
          <div className="text-right font-semibold mt-2">{formatWithSign(props.postNetStcg)}</div>
          <div className="text-right font-semibold mt-2">{formatWithSign(props.postNetLtcg)}</div>
        </div>

        <div>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-bold text-lg">Effective Capital Gains:</span>
            <span className="font-bold text-3xl">{formatWithSign(props.postRealisedGains)}</span>
          </div>
          
          {taxSavings > 0 && (
            <div className="text-sm font-medium text-blue-100 flex items-center gap-2">
              🎉 You are going to save upto <span className="font-bold text-white">{formatMoney(taxSavings)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}