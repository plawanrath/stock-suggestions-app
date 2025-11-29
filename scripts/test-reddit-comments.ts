import Snoowrap from 'snoowrap';
import dotenv from 'dotenv';

dotenv.config();

async function main() {
    const r = new Snoowrap({
        userAgent: 'stock-suggestions-app:v1.0.0 (by /u/test)',
        clientId: process.env.REDDIT_CLIENT_ID,
        clientSecret: process.env.REDDIT_CLIENT_SECRET,
        username: process.env.REDDIT_USERNAME,
        password: process.env.REDDIT_PASSWORD,
    });

    try {
        console.log('Fetching from r/investing...');
        const posts = await r.getSubreddit('investing').getTop({ time: 'day', limit: 5 });
        console.log('Posts object type:', typeof posts);
        console.log('Is array?', Array.isArray(posts));
        console.log('Posts length:', posts.length);

        if (posts.length > 0) {
            const post = posts[0];
            console.log('Post Title:', post.title);
            console.log('Post Keys:', Object.keys(post));

            // Check if comments are available directly
            // @ts-ignore
            if (post.comments) {
                console.log('Comments property exists.');
                // @ts-ignore
                console.log('Comments length:', post.comments.length);
                // @ts-ignore
                if (post.comments.length > 0) {
                    // @ts-ignore
                    console.log('First comment body:', post.comments[0].body);
                }
            } else {
                console.log('Comments property does NOT exist or is empty.');
            }

            // Try fetching the submission explicitly to get comments
            console.log('Fetching submission explicitly...');
            const fullPost = await post.fetch();
            console.log('Full Post Keys:', Object.keys(fullPost));
            if (fullPost.comments) {
                console.log('Full Post Comments length:', fullPost.comments.length);
                if (fullPost.comments.length > 0) {
                    console.log('First comment body:', fullPost.comments[0].body);
                }
            }
        } else {
            console.log('No posts found.');
        }

    } catch (error) {
        console.error('Error:', error);
    }
}

main();
