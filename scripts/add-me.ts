import { prisma } from '../lib/prisma';
import dotenv from 'dotenv';

dotenv.config();

async function main() {
    const email = process.env.SMTP_USER;
    if (!email) {
        console.log('SMTP_USER not set in .env');
        return;
    }

    try {
        const subscriber = await prisma.subscriber.upsert({
            where: { email: email },
            update: {},
            create: { email: email },
        });
        console.log('Added subscriber:', subscriber.email);
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
