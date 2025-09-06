export interface Article {
  id: string;
  title: string;
  content: string;
  publishedAt: string;
  eyecatch?: {
    url: string;
  };
}
