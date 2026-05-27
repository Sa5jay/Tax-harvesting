export interface Holding {
  coin: string;
  coinName: string;
  logo: string;

  currentPrice: number;
  totalHolding: number;
  averageBuyPrice: number;
  stcg: { balance: number; gain: number };
  ltcg: { balance: number; gain: number };
}

export interface CapitalGains {
  stcg: { profits: number; losses: number };
  ltcg: { profits: number; losses: number };
}

const mockCapitalGains = {
  capitalGains: {
    stcg: { profits: 70200.88, losses: 1548.53 },
    ltcg: { profits: 5020, losses: 3050 },
  }
};

const mockHoldings: Holding[] = [
  { coin: "BTC", coinName: "Bitcoin", logo: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png", currentPrice: 55320.15, totalHolding: 0.63776, averageBuyPrice: 45000, stcg: { balance: 0.338, gain: -1200 }, ltcg: { balance: 0.3, gain: 2400 } },
  { coin: "ETH", coinName: "Ethereum", logo: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png", currentPrice: 1620.15, totalHolding: 5.6736, averageBuyPrice: 1200, stcg: { balance: 2.332, gain: 55320.15 }, ltcg: { balance: 3.245, gain: 8239.29 } },
  { coin: "USDT", coinName: "Tether", logo: "https://coin-images.coingecko.com/coins/images/325/large/Tether.png", currentPrice: 1.00, totalHolding: 3096.54, averageBuyPrice: 1.00, stcg: { balance: 3096.54, gain: -1200 }, ltcg: { balance: 0, gain: 2400 } },
  { coin: "MATIC", coinName: "Polygon", logo: "https://coin-images.coingecko.com/coins/images/4713/large/polygon.png", currentPrice: 2.31, totalHolding: 2210, averageBuyPrice: 1.5, stcg: { balance: 802, gain: -1200 }, ltcg: { balance: 1402, gain: 2400 } },
  { coin: "SOL", coinName: "Solana", logo: "https://coin-images.coingecko.com/coins/images/4128/large/solana.png", currentPrice: 145.20, totalHolding: 15.5, averageBuyPrice: 85, stcg: { balance: 10.5, gain: 450.50 }, ltcg: { balance: 5.0, gain: 250.75 } },
  { coin: "USDC", coinName: "USDC", logo: "https://coin-images.coingecko.com/coins/images/6319/large/usdc.png", currentPrice: 1.00, totalHolding: 5000, averageBuyPrice: 1.00, stcg: { balance: 5000, gain: 0 }, ltcg: { balance: 0, gain: 0 } },
  { coin: "ADA", coinName: "Cardano", logo: "https://coin-images.coingecko.com/coins/images/975/large/cardano.png", currentPrice: 0.45, totalHolding: 10000, averageBuyPrice: 0.60, stcg: { balance: 5000, gain: -400 }, ltcg: { balance: 5000, gain: -350 } },
  { coin: "DOT", coinName: "Polkadot", logo: "https://coin-images.coingecko.com/coins/images/12171/large/polkadot.png", currentPrice: 6.75, totalHolding: 450.2, averageBuyPrice: 5.00, stcg: { balance: 200, gain: 150 }, ltcg: { balance: 250.2, gain: 320 } },
  { coin: "AVAX", coinName: "Avalanche", logo: "https://coin-images.coingecko.com/coins/images/12559/large/Avalanche_Circle_RedWhite_Trans.png", currentPrice: 35.40, totalHolding: 120, averageBuyPrice: 40.00, stcg: { balance: 120, gain: -552 }, ltcg: { balance: 0, gain: 0 } },
  { coin: "DOGE", coinName: "Dogecoin", logo: "https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png", currentPrice: 0.15, totalHolding: 50000, averageBuyPrice: 0.05, stcg: { balance: 10000, gain: 1000 }, ltcg: { balance: 40000, gain: 4000 } },
  { coin: "SHIB", coinName: "Shiba Inu", logo: "https://coin-images.coingecko.com/coins/images/11939/large/shiba.png", currentPrice: 0.000025, totalHolding: 100000000, averageBuyPrice: 0.000010, stcg: { balance: 0, gain: 0 }, ltcg: { balance: 100000000, gain: 1500 } },
  { coin: "UNI", coinName: "Uniswap", logo: "https://coin-images.coingecko.com/coins/images/12504/large/uniswap-uni.png", currentPrice: 7.25, totalHolding: 350, averageBuyPrice: 10.00, stcg: { balance: 350, gain: -962.5 }, ltcg: { balance: 0, gain: 0 } },
  { coin: "LTC", coinName: "Litecoin", logo: "https://coin-images.coingecko.com/coins/images/2/large/litecoin.png", currentPrice: 82.50, totalHolding: 45.5, averageBuyPrice: 60.00, stcg: { balance: 25.5, gain: 573.75 }, ltcg: { balance: 20, gain: 450 } },
  { coin: "ATOM", coinName: "Cosmos", logo: "https://coin-images.coingecko.com/coins/images/1481/large/cosmos_hub.png", currentPrice: 8.90, totalHolding: 600, averageBuyPrice: 12.00, stcg: { balance: 300, gain: -930 }, ltcg: { balance: 300, gain: -930 } },
  { coin: "XMR", coinName: "Monero", logo: "https://coin-images.coingecko.com/coins/images/69/large/monero_logo.png", currentPrice: 130.20, totalHolding: 12, averageBuyPrice: 150.00, stcg: { balance: 12, gain: -237.60 }, ltcg: { balance: 0, gain: 0 } },
  { coin: "XLM", coinName: "Stellar", logo: "https://coin-images.coingecko.com/coins/images/100/large/Stellar_symbol_black_RGB.png", currentPrice: 0.11, totalHolding: 25000, averageBuyPrice: 0.08, stcg: { balance: 15000, gain: 450 }, ltcg: { balance: 10000, gain: 300 } },
  { coin: "ALGO", coinName: "Algorand", logo: "https://coin-images.coingecko.com/coins/images/4380/large/download.png", currentPrice: 0.18, totalHolding: 15000, averageBuyPrice: 0.25, stcg: { balance: 15000, gain: -1050 }, ltcg: { balance: 0, gain: 0 } },
  { coin: "VET", coinName: "VeChain", logo: "https://coin-images.coingecko.com/coins/images/1167/large/VET_Token_Icon.png", currentPrice: 0.035, totalHolding: 80000, averageBuyPrice: 0.02, stcg: { balance: 30000, gain: 450 }, ltcg: { balance: 50000, gain: 750 } },
  { coin: "FIL", coinName: "Filecoin", logo: "https://coin-images.coingecko.com/coins/images/12817/large/filecoin.png", currentPrice: 5.60, totalHolding: 220, averageBuyPrice: 8.00, stcg: { balance: 100, gain: -240 }, ltcg: { balance: 120, gain: -288 } },
  { coin: "NEAR", coinName: "NEAR Protocol", logo: "https://coin-images.coingecko.com/coins/images/10365/large/near.png", currentPrice: 7.10, totalHolding: 400, averageBuyPrice: 3.50, stcg: { balance: 400, gain: 1440 }, ltcg: { balance: 0, gain: 0 } }
];


export const fetchHoldings = (): Promise<Holding[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(mockHoldings), 500));
};

export const fetchCapitalGains = (): Promise<{ capitalGains: CapitalGains }> => {
  return new Promise((resolve) => setTimeout(() => resolve(mockCapitalGains), 500));
};