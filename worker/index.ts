import { prisma } from '../lib/prisma';
import { getTopPosts } from './reddit';
import { analyzeAndSummarize } from './gemini';
import { sendNewsletter } from './email';

async function main() {
    console.log('Starting background worker...');

    // 1. Fetch Subreddits
    const subreddits = await prisma.subreddit.findMany();
    if (subreddits.length === 0) {
        console.log('No subreddits to monitor. Exiting.');
        return;
    }
    const subredditNames = subreddits.map((s: { name: string }) => s.name);
    console.log(`Monitoring subreddits: ${subredditNames.join(', ')}`);

    // 2. Fetch Subscribers
    const subscribers = await prisma.subscriber.findMany();
    if (subscribers.length === 0) {
        console.log('No subscribers. Exiting.');
        return;
    }
    const subscriberEmails = subscribers.map((s: { email: string }) => s.email);

    // 3. Crawl Reddit
    console.log('Fetching top posts...');
    const posts = await getTopPosts(subredditNames, 30);
    console.log(`Fetched ${posts.length} posts.`);

    if (posts.length === 0) {
        console.log('No posts found. Exiting.');
        return;
    }

    // 4. Analyze & Summarize
    console.log('Analyzing and summarizing...');
    let analysis;
    try {
        analysis = await analyzeAndSummarize(posts);
    } catch (error) {
        console.error('Analysis failed:', error);
        return;
    }

    // 5. Send Emails
    console.log('Sending emails...');
    await sendNewsletter(subscriberEmails, analysis);

    // 6. Log
    await prisma.newsletterLog.create({
        data: {
            content: JSON.stringify(analysis),
            status: 'SENT',
        },
    });

    console.log('Worker finished successfully.');
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
