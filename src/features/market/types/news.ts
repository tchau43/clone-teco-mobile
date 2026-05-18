export interface AssetNewsArticle {
  id: string;
  headline: string;
  summary: string;
  source: string;
  url: string;
  image: string;
  publishedAt: string;
  symbols: string[];
}

export interface AssetNewsResponse {
  articles: AssetNewsArticle[];
}
