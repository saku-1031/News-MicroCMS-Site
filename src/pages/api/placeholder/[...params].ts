import { NextApiRequest, NextApiResponse } from 'next';

// シンプルなプレースホルダー画像生成API
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { params } = req.query;
  
  if (!Array.isArray(params) || params.length < 2) {
    return res.status(400).json({ error: 'Invalid parameters' });
  }

  const [width, height, ...rest] = params;
  const text = rest.join('/').replace('?text=', '');
  
  // SVGで画像を生成
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#grad)"/>
      <text 
        x="50%" 
        y="50%" 
        font-family="Arial, sans-serif" 
        font-size="24" 
        fill="white" 
        text-anchor="middle" 
        alignment-baseline="middle"
        font-weight="bold"
      >
        ${decodeURIComponent(text || 'Image')}
      </text>
    </svg>
  `;

  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.status(200).send(svg);
}