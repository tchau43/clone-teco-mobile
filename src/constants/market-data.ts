export interface CoinData {
  symbol: string;
  percentage: number;
  image: string;
}

export interface CryptoData {
  name: string;
  symbol: string;
  price: number;
  changeValue?: number;
  changePercent?: number;
  image: string;
  isChecked: boolean;
  chartType: 'up' | 'down';
}

export const TOP_WINNERS: CoinData[] = [
  {
    symbol: 'UNI',
    percentage: 3.75,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/7083.png',
  },
  {
    symbol: 'Morpho',
    percentage: 1.9,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/34104.png',
  },
  {
    symbol: 'Degen',
    percentage: 2.15,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/30096.png',
  },
  {
    symbol: 'WBTC',
    percentage: 1.5,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/3717.png',
  },
  {
    symbol: 'ZRC',
    percentage: 2.5,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/29711.png',
  },
  {
    symbol: 'PEPE',
    percentage: 2.05,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/24478.png',
  },
  {
    symbol: 'COW',
    percentage: 3.6,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/34949.png',
  },
  {
    symbol: 'TRX',
    percentage: 1.8,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/1958.png',
  },
];

export const TOP_LOSERS: CoinData[] = [
  {
    symbol: 'LUNA',
    percentage: -5.75,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/4172.png',
  },
  {
    symbol: 'FTT',
    percentage: -4.9,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/4195.png',
  },
  {
    symbol: 'SHIB',
    percentage: -3.15,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/5994.png',
  },
  {
    symbol: 'DOGE',
    percentage: -2.5,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/74.png',
  },
  {
    symbol: 'ADA',
    percentage: -2.05,
    image:
      'https://s3.coinmarketcap.com/static-gravity/image/4aec70f6f1254e4f89650cc68ae49f3c.png',
  },
  {
    symbol: 'DOT',
    percentage: -1.85,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/6636.png',
  },
  {
    symbol: 'MATIC',
    percentage: -1.6,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/3890.png',
  },
  {
    symbol: 'LINK',
    percentage: -1.2,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/1975.png',
  },
];

export const POPULAR_CRYPTO: CryptoData[] = [
  {
    name: 'AAPL',
    symbol: 'AAPL',
    price: 315.2,
    changeValue: -3.97,
    changePercent: -1.26,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/1027.png',
    chartType: 'down',
    isChecked: true,
  },
  {
    name: 'Base',
    symbol: 'BASE',
    price: 355.0,
    changeValue: 44.83,
    changePercent: 12.63,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/27789.png',
    chartType: 'up',
    isChecked: true,
  },
  {
    name: 'Arbitrum',
    symbol: 'ARB',
    price: 325.6,
    changeValue: 13.12,
    changePercent: 4.03,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/11841.png',
    chartType: 'up',
    isChecked: true,
  },
  {
    name: 'Gnosis',
    symbol: 'GNO',
    price: 340.75,
    changeValue: 15.78,
    changePercent: 4.63,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/1659.png',
    chartType: 'up',
    isChecked: false,
  },
  {
    name: 'Optimism',
    symbol: 'OP',
    price: 367.9,
    changeValue: 13.54,
    changePercent: 3.68,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/11840.png',
    chartType: 'up',
    isChecked: false,
  },
  {
    name: 'Solana',
    symbol: 'SOL',
    price: 380.3,
    changeValue: 12.78,
    changePercent: 3.36,
    image: 'https://forexclub.pl/wp-content/uploads/2024/07/solana-logo.jpg',
    chartType: 'up',
    isChecked: false,
  },
  {
    name: 'Zircuit',
    symbol: 'ZRC',
    price: 400.0,
    changeValue: 20.76,
    changePercent: 5.19,
    image: 'https://s2.coinmarketcap.com/static/img/coins/200x200/29711.png',
    chartType: 'up',
    isChecked: false,
  },
  {
    name: 'Sui',
    symbol: 'SUI',
    price: 410.25,
    changeValue: 11.53,
    changePercent: 2.81,
    image:
      'https://s3.coinmarketcap.com/static-gravity/image/5bd0f43855f6434386c59f2341c5aaf0.png',
    chartType: 'up',
    isChecked: false,
  },
];

export const ETFS_DATA: CryptoData[] = [
  {
    name: 'SPDR S&P 500',
    symbol: 'SPY',
    price: 450.2,
    changeValue: 5.63,
    changePercent: 1.25,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpOV-kTvdhQCauWHkLWDCv1sC-wuMp5_N46w&s',
    chartType: 'up',
    isChecked: false,
  },
  {
    name: 'Invesco',
    symbol: 'QQQ',
    price: 380.5,
    changeValue: 7.99,
    changePercent: 2.1,
    image:
      'https://brownsdesign.com/wp-content/uploads/2022/02/Browns-Design-Invesco-Identity-6.jpg',
    chartType: 'up',
    isChecked: false,
  },
];

export const STOCKS_DATA: CryptoData[] = [
  {
    name: 'Apple Inc.',
    symbol: 'AAPL',
    price: 175.3,
    changeValue: 1.49,
    changePercent: 0.85,
    image: 'https://forexclub.pl/wp-content/uploads/2024/07/solana-logo.jpg',
    chartType: 'up',
    isChecked: false,
  },
  {
    name: 'Microsoft Corp.',
    symbol: 'MSFT',
    price: 420.15,
    changeValue: 5.04,
    changePercent: 1.2,
    image: 'https://forexclub.pl/wp-content/uploads/2024/07/solana-logo.jpg',
    chartType: 'up',
    isChecked: false,
  },
];
