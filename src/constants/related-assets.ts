export type RelatedAsset = {
  name: string;
  image: string;
  percentage: number;
};

export const RELATED_ASSETS_DATA: RelatedAsset[] = [
  {
    name: 'BTC',
    image:
      'https://assets.coingecko.com/coins/images/1/large/bitcoin.png?1547033579',
    percentage: 12.34,
  },
  {
    name: 'ETH',
    image:
      'https://assets.coingecko.com/coins/images/279/large/ethereum.png?1595348880',
    percentage: -12.34,
  },
  {
    name: 'ADA',
    image:
      'https://s3.coinmarketcap.com/static-gravity/image/a0a6a1c4f2854e01b26932f7b6918eaf.jpg',
    percentage: 12.34,
  },
];
