import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const schema = {
    description: "Stock analysis and market sentiment",
    type: SchemaType.OBJECT,
    properties: {
        stocks: {
            type: SchemaType.ARRAY,
            description: "List of top stocks discussed",
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    ticker: { type: SchemaType.STRING, description: "Stock ticker symbol" },
                    name: { type: SchemaType.STRING, description: "Company name" },
                    sentiment: { type: SchemaType.STRING, description: "Bullish, Bearish, or Neutral" },
                    summary: { type: SchemaType.STRING, description: "Brief summary of the discussion" },
                },
                required: ["ticker", "name", "sentiment", "summary"],
            },
        },
        market_sentiment: {
            type: SchemaType.STRING,
            description: "Overall market sentiment based on the posts",
        },
    },
    required: ["stocks", "market_sentiment"],
} as any;

export async function analyzeAndSummarize(posts: any[]) {
    const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: schema,
        },
    });

    const postsText = posts.map(p => `
    Subreddit: r/${p.subreddit}
    Title: ${p.title}
    Content: ${p.selftext.substring(0, 500)}...
    Score: ${p.score}
  `).join('\n---\n');

    const prompt = `
    You are a financial analyst assistant. 
    Analyze the following Reddit posts from the last 24 hours.
    1. Identify the top 2-3 stocks that are being discussed most positively or with most interest.
    2. For each stock, provide a brief summary of the sentiment and key points discussed.
    
    Posts:
    ${postsText}
  `;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return JSON.parse(text);
}
