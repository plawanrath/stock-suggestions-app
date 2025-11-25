import { prisma } from '../lib/prisma';

async function main() {
    try {
        const sub = await prisma.subreddit.upsert({
            where: { name: 'wallstreetbets' },
            update: {},
            create: { name: 'wallstreetbets' },
        });
        console.log('Added subreddit:', sub.name);

        const subscriber = await prisma.subscriber.upsert({
            where: { email: 'test@example.com' },
            update: {},
            create: { email: 'test@example.com' },
        });
        console.log('Added subscriber:', subscriber.email);
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
