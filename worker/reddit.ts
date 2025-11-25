import Snoowrap from 'snoowrap';

export async function getTopPosts(subreddits: string[]) {
    const r = new Snoowrap({
        userAgent: 'stock-suggestions-app:v1.0.0 (by /u/yourusername)',
        clientId: process.env.REDDIT_CLIENT_ID,
        clientSecret: process.env.REDDIT_CLIENT_SECRET,
        username: process.env.REDDIT_USERNAME,
        password: process.env.REDDIT_PASSWORD,
    });

    const allPosts: any[] = [];

    for (const sub of subreddits) {
        try {
            const posts = await r.getSubreddit(sub).getTop({ time: 'day', limit: 10 });
            allPosts.push(...posts.map(p => ({
                subreddit: sub,
                title: p.title,
                selftext: p.selftext,
                url: p.url,
                score: p.score,
                num_comments: p.num_comments,
            })));
        } catch (error) {
            console.error(`Failed to fetch from r/${sub}:`, error);
        }
    }

    return allPosts;
}
