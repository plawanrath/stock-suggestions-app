import Snoowrap from 'snoowrap';

export async function getTopPosts(subreddits: string[], limit: number = 30) {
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
            console.log(`Fetching top ${limit} posts from r/${sub}...`);
            const posts = await r.getSubreddit(sub).getTop({ time: 'day', limit: limit });

            for (const p of posts) {
                // Fetch full post to get comments
                const fullPost = await p.fetch();

                // Get top 5 comments
                const topComments = fullPost.comments
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 5)
                    .map(c => ({
                        body: c.body,
                        author: c.author.name,
                        score: c.score
                    }));

                allPosts.push({
                    subreddit: sub,
                    title: p.title,
                    selftext: p.selftext,
                    url: p.url,
                    score: p.score,
                    num_comments: p.num_comments,
                    comments: topComments
                });
            }
        } catch (error) {
            console.error(`Failed to fetch from r/${sub}:`, error);
        }
    }

    return allPosts;
}
