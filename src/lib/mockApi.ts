// 開発環境用のモックAPI
import { getMockApiResponse, sampleNewsData } from '../data/sampleNewsData';

export interface Article {
  id: string;
  title: string;
  content: string;
  eyecatch?: { url: string };
  publishedAt: string;
}

// 開発モードかどうかを判定
export const isDevelopment = () => {
  return process.env.NODE_ENV === 'development' || 
         process.env.API_KEY === 'your-microcms-api-key-here' ||
         !process.env.API_KEY;
};

// 単一記事を取得（モック）
export const fetchMockArticle = async (id: string): Promise<{ contents: Article[] } | null> => {
  try {
    // 遅延をシミュレート
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const article = sampleNewsData.find(item => item.id === id);
    if (article) {
      return {
        contents: [{
          id: article.id,
          title: article.title,
          content: article.content,
          eyecatch: article.eyecatch,
          publishedAt: article.publishedAt
        }]
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching mock article:', error);
    return null;
  }
};

// 全記事を取得（モック）
export const fetchMockArticles = async (): Promise<{ contents: Article[] } | null> => {
  try {
    // 遅延をシミュレート
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return getMockApiResponse();
  } catch (error) {
    console.error('Error fetching mock articles:', error);
    return null;
  }
};